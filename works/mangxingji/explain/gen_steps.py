"""Generate the data for "一行 Python 是怎么跑起来的" from real CPython.

Tokens come from `tokenize`, the tree from `ast`, the bytecode from `dis`. The value stack is not visible from
Python, so this script steps through the bytecode with a small interpreter for the opcodes these examples use,
and refuses to write anything unless the final variables equal what a real `exec` of the same line produces.
Run with the CPython version printed on the page (3.13); other versions emit different bytecode.
"""
import ast, dis, io, json, sys, tokenize
from pathlib import Path

EXAMPLES = [
    {"id": "arith", "src": "total = price * qty + 1", "env": {"price": 3, "qty": 4},
     "note": "先乘后加不是靠记忆，是语法树的形状决定的。"},
    {"id": "call", "src": "nums.append(len(nums))", "env": {"nums": [1, 2]},
     "note": "括号里面的先算：len(nums) 算完是 2，才轮到 append。"},
    {"id": "ifexp", "src": "x = 'py' * 2 if ok else ''", "env": {"ok": False},
     "note": "'py' * 2 在编译时就算好了；ok 为假，虚拟机直接跳过那一段。"},
    {"id": "swap", "src": "a, b = b, a", "env": {"a": 1, "b": 2},
     "note": "交换两个变量不需要临时变量：两个值先上栈，SWAP 一下再存回去。"},
    {"id": "fmt", "src": "s = f'{n:>3}|'", "env": {"n": 3},
     "note": ">3 表示右对齐、宽 3，所以 3 前面补两个空格。蟒行记里有张卡就考这个。"},
]

OP_DOC = {
    "RESUME": "准备开始执行（解释器内部的起点标记，不做计算）。",
    "LOAD_NAME": "按名字查变量，把它的值压到栈顶。",
    "LOAD_CONST": "把一个常量压到栈顶。",
    "BINARY_OP": "弹出栈顶两个值，做运算，把结果压回去。",
    "STORE_NAME": "弹出栈顶的值，存进这个名字。",
    "RETURN_CONST": "这一行跑完了。",
    "LOAD_ATTR": "取出方法 append，连同 nums 本身一起放上栈，等着调用。",
    "PUSH_NULL": "放一个空位，表示接下来调用的是普通函数，不是方法。",
    "CALL": "弹出函数和参数，调用它，把返回值压回去。",
    "POP_TOP": "扔掉栈顶的值（append 返回 None，没人要）。",
    "TO_BOOL": "把栈顶的值变成 True 或 False。",
    "POP_JUMP_IF_FALSE": "弹出栈顶；如果是 False，就跳到别处继续。",
    "SWAP": "交换栈顶两个值。",
    "FORMAT_WITH_SPEC": "弹出值和格式说明，按格式变成字符串。",
    "BUILD_STRING": "把栈顶几段字符串拼成一个。",
}

NULL = "<NULL>"


def show(v):
    if v is NULL:
        return "NULL"
    if isinstance(v, tuple) and v[0] == "method":
        return "ƒ " + v[1]
    if callable(v):
        return "ƒ " + getattr(v, "__name__", str(v))
    return repr(v)


def tokens(src):
    out = []
    for t in tokenize.generate_tokens(io.StringIO(src).readline):
        if t.type in (tokenize.NEWLINE, tokenize.NL, tokenize.ENDMARKER, tokenize.INDENT, tokenize.DEDENT):
            continue
        out.append({"type": tokenize.tok_name[t.type], "text": t.string, "a": t.start[1], "b": t.end[1]})
    return out


def tree(node):
    label = type(node).__name__
    extra = {
        ast.Name: lambda n: f" '{n.id}'",
        ast.Constant: lambda n: f" {n.value!r}",
        ast.BinOp: lambda n: " " + {ast.Mult: "*", ast.Add: "+", ast.Sub: "-", ast.Div: "/"}[type(n.op)],
        ast.Attribute: lambda n: f" .{n.attr}",
    }.get(type(node))
    if extra:
        label += extra(node)
    kids = []
    for name, value in ast.iter_fields(node):
        if name in ("ctx", "op", "id", "value", "attr", "kind", "conversion", "type_comment") and not isinstance(value, ast.AST):
            continue
        for child in (value if isinstance(value, list) else [value]):
            if isinstance(child, ast.AST) and not isinstance(child, (ast.expr_context, ast.operator)):
                kids.append(tree(child))
    return {"label": label, "a": getattr(node, "col_offset", None), "b": getattr(node, "end_col_offset", None), "kids": kids}


def run(src, fresh):
    """fresh() returns a new copy of the starting variables, so the simulation and the real exec never share a list."""
    env = fresh()
    code = compile(src, "<line>", "exec")
    ins = list(dis.get_instructions(code))
    by_offset = {i.offset: k for k, i in enumerate(ins)}
    ns, stack, steps, pc = dict(env), [], [], 0
    ns_copy = lambda: {k: repr(v) for k, v in ns.items()}
    while True:
        i = ins[pc]
        op, nxt, extra = i.opname, pc + 1, ""
        if op == "RESUME":
            pass
        elif op == "LOAD_NAME":
            stack.append(ns[i.argval] if i.argval in ns else __builtins__[i.argval] if isinstance(__builtins__, dict) else getattr(__builtins__, i.argval))
        elif op == "LOAD_CONST":
            stack.append(i.argval)
        elif op == "BINARY_OP":
            r, l = stack.pop(), stack.pop()
            sym = i.argrepr
            stack.append({"*": lambda: l * r, "+": lambda: l + r, "-": lambda: l - r}[sym]())
            extra = f"{l!r} {sym} {r!r} = {stack[-1]!r}"
        elif op == "STORE_NAME":
            ns[i.argval] = stack.pop()
        elif op == "LOAD_ATTR":
            obj = stack.pop()
            assert i.arg & 1, "only method loads are used here"
            stack += [("method", f"{type(obj).__name__}.{i.argval}", getattr(type(obj), i.argval)), obj]
        elif op == "PUSH_NULL":
            stack.append(NULL)
        elif op == "CALL":
            args = [stack.pop() for _ in range(i.arg)][::-1]
            self_or_null, fn = stack.pop(), stack.pop()
            if self_or_null is not NULL:
                args = [self_or_null] + args
            f = fn[2] if isinstance(fn, tuple) else fn
            result = f(*args)
            stack.append(result)
            extra = f"{fn[1] if isinstance(fn, tuple) else fn.__name__}({', '.join(map(repr, args))}) → {result!r}"
        elif op == "POP_TOP":
            stack.pop()
        elif op == "TO_BOOL":
            stack.append(bool(stack.pop()))
        elif op == "POP_JUMP_IF_FALSE":
            v = stack.pop()
            if v is False:
                nxt = by_offset[i.argval]
                extra = "是 False，跳过 'pypy' 那一段"
            else:
                extra = "是 True，不跳"
        elif op == "SWAP":
            stack[-1], stack[-i.arg] = stack[-i.arg], stack[-1]
        elif op == "FORMAT_WITH_SPEC":
            spec, v = stack.pop(), stack.pop()
            stack.append(format(v, spec))
            extra = f"format({v!r}, {spec!r}) → {stack[-1]!r}"
        elif op == "BUILD_STRING":
            parts = [stack.pop() for _ in range(i.arg)][::-1]
            stack.append("".join(parts))
        elif op == "RETURN_CONST":
            steps.append({"pc": pc, "stack": [], "ns": ns_copy(), "extra": ""})
            break
        else:
            raise SystemExit(f"opcode {op} not handled; refusing to guess")
        steps.append({"pc": pc, "stack": [show(v) for v in stack], "ns": ns_copy(), "extra": extra})
        pc = nxt
    real = fresh()
    exec(code, {}, real)
    assert {k: repr(v) for k, v in real.items()} == ns_copy(), (src, real, ns)
    listing = [{"op": i.opname, "arg": i.argrepr, "a": i.positions.col_offset, "b": i.positions.end_col_offset,
                "doc": OP_DOC[i.opname]} for i in ins]
    return listing, steps


def main(out):
    data = {"python": sys.version.split()[0], "examples": []}
    for ex in EXAMPLES:
        fresh = lambda ex=ex: {k: (list(v) if isinstance(v, list) else v) for k, v in ex["env"].items()}
        listing, steps = run(ex["src"], fresh)
        data["examples"].append({**ex, "env": {k: repr(v) for k, v in ex["env"].items()}, "tokens": tokens(ex["src"]),
                                 "tree": tree(ast.parse(ex["src"]).body[0]), "code": listing, "steps": steps})
    Path(out).write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"ok: {len(data['examples'])} examples, python {data['python']}, steps {[len(e['steps']) for e in data['examples']]}")


if __name__ == "__main__":
    assert sys.version_info[:2] == (3, 13), "bytecode on the page is CPython 3.13's"
    main(sys.argv[1] if len(sys.argv) > 1 else "steps.json")
