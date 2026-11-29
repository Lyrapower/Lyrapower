"""Build how-python-runs.html: generate the step data from real CPython 3.13, then inline it into the template."""
import json, subprocess, sys, tempfile
from pathlib import Path

here = Path(__file__).parent
out = Path(sys.argv[1]) if len(sys.argv) > 1 else here / "dist" / "index.html"
with tempfile.TemporaryDirectory() as tmp:
    data = Path(tmp) / "steps.json"
    subprocess.run([sys.executable, str(here / "gen_steps.py"), str(data)], check=True)
    payload = json.dumps(json.loads(data.read_text(encoding="utf-8")), ensure_ascii=False, separators=(",", ":"))
page = (here / "template.html").read_text(encoding="utf-8").replace("__DATA__", payload.replace("</", "<\\/"))
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(page, encoding="utf-8")
print(f"wrote {out} ({out.stat().st_size:,} bytes)")
