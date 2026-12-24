# I build tools for checking what AI agents actually did.

**An agent says the file is ready. What happens if it changes before you open it?**

[**Contract Gate**](https://github.com/Lyrapower/contract-gate) · [Run the offline demo](https://github.com/Lyrapower/contract-gate#try-it-locally) · [Read the MCP experiment](https://github.com/Lyrapower/contract-gate/blob/main/mcp-broker/EVALUATION.md)

[![Contract Gate checks a handoff, a replay and a changed file](https://raw.githubusercontent.com/Lyrapower/contract-gate/main/mcp-broker/handoff.gif)](https://github.com/Lyrapower/contract-gate)

| What could go wrong? | Project |
| --- | --- |
| A verified file changes before handoff | [Contract Gate](https://github.com/Lyrapower/contract-gate) checks the bytes again and rejects replay. |
| A proposed fix breaks the original output | [Maker–Checker](https://github.com/Lyrapower/ple-maker-checker) tests rollback in a local benchmark harness. |
| A payment reply disappears | [Payables Desk](https://github.com/Lyrapower/payables-desk) lets you reconcile a simulated payment before retrying. |

## Try my browser projects

Speak into a particle field or mark a spot on a 3D body.

<table>
<tr>
<td valign="top"><a href="https://lyrapower.github.io/voice-garden/"><img src="https://raw.githubusercontent.com/Lyrapower/voice-garden/main/docs/demo.gif" width="300" alt="Voice Garden: 100,000 particles turning as a gold, magenta and cyan spiral"></a><br><a href="https://lyrapower.github.io/voice-garden/"><b>▶ Voice Garden</b></a>: particles that move with your voice or music</td>
<td valign="top"><a href="https://lyrapower.github.io/bodymap/"><img src="https://raw.githubusercontent.com/Lyrapower/bodymap/main/docs/demo.gif" width="140" alt="RELAE: turning a 3D body and tapping the left shoulder to mark it"></a><br><a href="https://lyrapower.github.io/bodymap/"><b>▶ RELAE</b></a>: tap where it hurts</td>
</tr>
</table>

**Three more browser projects** ([all works](https://lyrapower.github.io/Lyrapower/))

<table>
<tr>
<td valign="top" width="33%"><a href="https://lyrapower.github.io/Lyrapower/mangxingji/"><img src="https://raw.githubusercontent.com/Lyrapower/Lyrapower/main/works/mangxingji/docs/hero.webp" width="200" alt="MangXingJi: a snake walking a night path collecting fireflies, then swiping Python code cards"></a><br><a href="https://lyrapower.github.io/Lyrapower/mangxingji/"><b>▶ 蟒行记 MangXingJi</b></a>: predict the output, then flip a card. 327 code cards, every answer checked by running real Python</td>
<td valign="top" width="33%"><a href="https://lyrapower.github.io/Lyrapower/earth-online-guide/"><img src="https://raw.githubusercontent.com/Lyrapower/Lyrapower/main/works/earth-online-guide/docs/hero.webp" width="200" alt="Earth Online player's guide: Laozi riding an ox, the water chapter, Zhuangzi's butterfly dream, ask-this-book"></a><br><a href="https://lyrapower.github.io/Lyrapower/earth-online-guide/"><b>▶ 地球Online · 玩家指南</b></a>: seven Chinese classics in full, Chinese and English, illustrated and narrated</td>
<td valign="top" width="33%"><a href="https://lyrapower.github.io/Lyrapower/night-shift/"><img src="https://raw.githubusercontent.com/Lyrapower/Lyrapower/main/works/night-shift/docs/intro_reveal.jpg" width="200" alt="Night Shift: a rainy port signal box at night"></a><br><a href="https://lyrapower.github.io/Lyrapower/night-shift/"><b>▶ Night Shift · 港城夜班</b></a>: a bilingual night shift at a port signal box. Decide without knowing; no score</td>
</tr>
</table>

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
