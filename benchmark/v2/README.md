# Benchmark: premium-saas-web v2 against v1.4

**Model:** Claude Opus 5.6 (`claude-opus-5-6`) · **Date:** 2026-12-26 · **Builds:** 4 prompts × 2 versions, plus 2 prompts with v2 only

**Result:** in a blind pairwise comparison, v2 was preferred in 8 of 8 judgements (4 clear, 4 slight).

v1.4 was a local version that was never released on GitHub. It is close to the last public version 1.

## Prompts

Each prompt was followed by "Put everything in a single index.html file in this folder."

| Product | Prompt |
|---|---|
| Flowpilot | Make a website for a software called Flowpilot. It uses AI agents to automate teams' work in Slack, Notion and Gmail. |
| Számlakör | Csinálj landing page-et a Számlakör nevű online számlázó programhoz kisvállalkozásoknak. |
| Clipnest | Make a landing page for Clipnest, a $9 one-time-purchase clipboard manager for Mac and Windows that lives in the menu bar. It's offline, no account. I want it to feel friendly and trustworthy, not corporate. |
| Kilnly | Landing page for Kilnly, software that helps shared pottery studios plan kiln firings and tells members when their pieces are ready to pick up. |
| Overlap (v2 only) | Landing page for Overlap, a meeting scheduler for teams spread across time zones. I don't want any of the usual SaaS looks, I want a style of our own, but it still has to feel clean and premium. |
| Harbourbook (v2 only) | Landing page for Harbourbook, software small marinas use to manage berths and visiting boats. |

## Method

- **Builds:** each one is a separate `claude -p "/premium-saas-web <prompt>"` process in an empty folder, with project settings only, no MCP servers and no memory. Tools: Bash, Read, Write, Edit, Glob, Grep. The pages in [`pages/`](pages/) are unedited.
- **Which v2 build:** v2 changed while it was being tested. For each product, the comparison uses the latest build made without manual edits. The final release has rules that none of these pages had yet.
- **Blind comparison:** [`judge.py`](judge.py) gives a fresh Claude Opus 5.6 session the first screen, the full laptop page and the phone page of both versions, marked only A and B. Every pair is judged twice with the order swapped. The judge is told not to reward length, colour or elaborateness. Answers: [`judging.json`](judging.json).
- **Page check:** `skills/premium-saas-web/scripts/check.mjs`, the same version for all pages. Results: [`checks/`](checks/).
- **Robustness:** [`../check_robust.py`](../check_robust.py), ten browser checks written for version 1. Results: [`robust.json`](robust.json).
- **Independent review:** two v2 pages were reviewed from screenshots by a session that had not seen the skill's notes: [Harbourbook](reviews/harbourbook.md), [Overlap](reviews/overlap.md). The findings changed the skill, not the pages.

## Results

| Page | Check: fail / warn | Robustness | Minutes | API cost |
|---|---|---|---|---|
| Flowpilot v1.4 | 2 / 6 | 10/10 | 12.1 | $2.86 |
| Flowpilot v2 | 4 / 0 | 10/10 | 11.4 | $3.06 |
| Számlakör v1.4 | 0 / 3 | 10/10 | 9.8 | $2.65 |
| Számlakör v2 | 1 / 0 | 9/10 | 8.9 | $2.67 |
| Clipnest v1.4 | 28 / 2 | 10/10 | 9.0 | $2.03 |
| Clipnest v2 | 0 / 0 | 10/10 | 10.3 | $2.89 |
| Kilnly v1.4 | 0 / 2 | 10/10 | 12.8 | $2.85 |
| Kilnly v2 | 0 / 0 | 10/10 | about 27 | $3.44 |
| Overlap v2 | 0 / 1 | 10/10 | 11.0 | $3.09 |
| Harbourbook v2 | 0 / 0 | 10/10 | 13.4 | $3.33 |

Notes on the failures:

- **Clipnest v1.4:** all 28 are contrast failures in text the page dims on purpose until it is scrolled into view.
- **Flowpilot v2:** four plain browser dropdowns. The rule against them was written because of this page.
- **Számlakör v2:** the headline is 356 px wide on a 320 px phone. `check_robust.py` found it; `check.mjs` had missed it because a phone browser widens its window instead of scrolling. It now checks for that.
- **Kilnly v2:** the long time may come from browser processes being closed on the same machine during the build.

## Limitations

- Four products and one build per version: a small test, not a statistical proof.
- The judge is the same model that built the pages. Models can prefer their own habits, and people may choose differently.
- `check.mjs` measures the rules v2 teaches, and v2 builds could run it while working.
- Flowpilot, Számlakör and Clipnest were also used to tune v2. Overlap and Harbourbook were new to it.
- There is no comparison with plain Opus 5.6 without a skill.

## Reproduce

```bash
# from the folder that holds pages/, one check per page (needs Node 22+ and Chrome)
node ../../skills/premium-saas-web/scripts/check.mjs pages/kilnly-v2/index.html --out shots/kilnly-v2
# after all pages have screenshots in shots/ (needs the claude CLI, Python 3 and Pillow)
python judge.py .
python ../check_robust.py pages/*/index.html
```
