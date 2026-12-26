# I build tools for checking what AI agents actually did.

I also build interactive experiments in geometry, sound and code.

<a href="https://lyrapower.github.io/"><img src="https://raw.githubusercontent.com/Lyrapower/lyrapower.github.io/main/public/card.jpg" width="100%" alt="Lyra Wang, beside the Ring Nebula drawn in particles. Opens the portfolio."></a>

[**Open the portfolio**](https://lyrapower.github.io/): scroll, and the nebula turns into each project · [中文](https://lyrapower.github.io/?lang=zh)

## Does a diamond plug seal a square hole?

**Four corners stay open.** A CAD kernel that fills them reports 16 instead of **15.5**.

[**Try the interactive cross-section →**](https://lyrapower.github.io/#diamond-plug) · [Exact geometry](https://github.com/bmander/brep-bench/blob/main/cases/boolean/diamond-plug-square-bore.md) · [Benchmark board](https://brepbench.org/)

I contributed [the regression case and OCCT implementation](https://github.com/bmander/brep-bench/pull/320) to brep-bench. Three contributors subsequently added implementations and reported passes in merged PRs for [next.BREP](https://github.com/bmander/brep-bench/pull/337), [SolidCraft](https://github.com/bmander/brep-bench/pull/350) and [SpringRep](https://github.com/bmander/brep-bench/pull/352).

## Open one, right in the browser

<table>
<tr>
<td valign="top" width="50%"><a href="https://lyrapower.github.io/bodymap/"><img src="https://raw.githubusercontent.com/Lyrapower/bodymap/main/docs/hero.webp" width="100%" alt="Where does it hurt? A 3D body turns, a tap marks the shoulder, down to the muscle and the bone"></a><br><a href="https://lyrapower.github.io/bodymap/"><b>▶ RELAE</b></a>: point to where it hurts, hand your doctor one page · <a href="https://github.com/Lyrapower/bodymap">code</a></td>
<td valign="top" width="50%"><a href="https://lyrapower.github.io/voice-garden/"><img src="https://raw.githubusercontent.com/Lyrapower/voice-garden/main/docs/hero.webp" width="100%" alt="Make a sound and watch it become a galaxy of 100,000 particles"></a><br><a href="https://lyrapower.github.io/voice-garden/"><b>▶ Voice Garden</b></a>: make a sound, watch it become a galaxy · <a href="https://github.com/Lyrapower/voice-garden">code</a></td>
</tr>
<tr>
<td valign="top" width="50%"><a href="https://lyrapower.github.io/Lyrapower/earth-online-guide/"><img src="https://raw.githubusercontent.com/Lyrapower/earth-online-guide/main/docs/hero-wide.webp" width="100%" alt="Four painted zones: Tao Te Ching, Art of War, Shan Hai Jing, Zhuangzi"></a><br><a href="https://lyrapower.github.io/Lyrapower/earth-online-guide/"><b>▶ 地球Online · 玩家指南</b></a>: 七部古籍，七本玩家攻略 · Seven Chinese classics, illustrated and narrated · <a href="https://github.com/Lyrapower/earth-online-guide">code</a></td>
<td valign="top" width="50%"><a href="https://lyrapower.github.io/Lyrapower/mangxingji/"><img src="https://raw.githubusercontent.com/Lyrapower/mangxingji/main/docs/hero-wide.webp" width="100%" alt="Five seconds: what does the last line of Python print?"></a><br><a href="https://lyrapower.github.io/Lyrapower/mangxingji/"><b>▶ 蟒行记 MangXingJi</b></a>: 给你五秒，猜它打印什么 · Guess what Python prints · <a href="https://github.com/Lyrapower/mangxingji">code</a></td>
</tr>
</table>

Also: <a href="https://lyrapower.github.io/Lyrapower/night-shift/"><b>▶ Night Shift · 港城夜班</b></a>: a bilingual night shift at a port signal box. Decide without knowing; no score · [all works](https://lyrapower.github.io/Lyrapower/)

## Checking agent work

**An agent says the file is ready. What happens if it changes before you open it?**

[**Contract Gate**](https://github.com/Lyrapower/contract-gate) · [Run the offline demo](https://github.com/Lyrapower/contract-gate#try-it-locally) · [Read the MCP experiment](https://github.com/Lyrapower/contract-gate/blob/main/mcp-broker/EVALUATION.md)

[![Contract Gate checks a handoff, a replay and a changed file](https://raw.githubusercontent.com/Lyrapower/contract-gate/main/mcp-broker/handoff.gif)](https://github.com/Lyrapower/contract-gate)

| What could go wrong? | Project |
| --- | --- |
| A verified file changes before handoff | [Contract Gate](https://github.com/Lyrapower/contract-gate) checks the bytes again and rejects replay. |
| A proposed fix breaks the original output | [Maker–Checker](https://github.com/Lyrapower/ple-maker-checker) tests rollback in a local benchmark harness. |
| A payment reply disappears | [Payables Desk](https://github.com/Lyrapower/payables-desk) lets you reconcile a simulated payment before retrying. |

| Project | What it is |
| --- | --- |
| [RELAE](https://github.com/Lyrapower/bodymap) | Open source. Tap where it hurts on a 3D human body (Z-Anatomy: skin, muscle, bone) and keep a record a doctor can read. Records stay on your device. [Live demo](https://lyrapower.github.io/bodymap/) |
| [voice-garden](https://github.com/Lyrapower/voice-garden) | Open source. A 100,000-particle Three.js spiral that turns and glows with your voice or music, in the browser. [Live demo](https://lyrapower.github.io/voice-garden/) |
| [蟒行记 MangXingJi](https://github.com/Lyrapower/mangxingji) | Open source. Learn Python in five-minute sessions: a swipe-style card reel with spaced repetition and a pixel platformer. Works offline after one visit. [Play](https://lyrapower.github.io/Lyrapower/mangxingji/) |
| [地球Online · 玩家指南](https://github.com/Lyrapower/earth-online-guide) | Open source. Tao Te Ching, Art of War, Shan Hai Jing, Huangdi Neijing, Zhuangzi, I Ching, Shiji: collated originals, Legge/Giles English, narration, ask-this-book. [Open](https://lyrapower.github.io/Lyrapower/earth-online-guide/) |
| [Night Shift · 港城夜班](https://github.com/Lyrapower/Lyrapower/tree/main/works/night-shift) | Open source. Bilingual interactive fiction where the world keeps moving and the truth stays hidden. [Play](https://lyrapower.github.io/Lyrapower/night-shift/) |
| [voice-garden-render](https://github.com/Lyrapower/voice-garden-render) | Open source. One command turns any song into a particle music video (MP4), frame-exact and offline. |
| [quant-research-showcase](https://github.com/Lyrapower/quant-research-showcase) | Research case study with a private engine. lineage, IC gates, point-in-time data, shadow-ledger settlement. |
| [rwa-onchain-reader-showcase](https://github.com/Lyrapower/rwa-onchain-reader-showcase) | Tokenized-treasury supply, published only when two RPC witnesses agree bit-for-bit on the same block. |
| [bounty-agent-showcase](https://github.com/Lyrapower/bounty-agent-showcase) | An agent that submits only where the repo's written policy allows AI, and always says so. |

**A hypothesis I'm testing.** In my setting, standard RAG distorts meaning across two hops. I key memory with protocol-level content hashes, so recall never depends on embedding-model compatibility.

**Verification by default.** Local private key, signature, traceable record. Anyone doing compliance needs that same chain.

**What's not public yet.** Happy to go deeper on tuning and codec details. I also have a more aggressive causal-patch approach that I haven't published.
