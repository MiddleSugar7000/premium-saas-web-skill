<div align="center">

<a href="https://middlesugar7000.github.io/premium-saas-web-skill/"><img src="assets/v2/hero.jpg" alt="Six landing pages for six products, each with its own design, built by Claude Code with the premium-saas-web Agent Skill from one-line prompts" width="100%"></a>

# premium-saas-web: a landing page design skill for Claude Code, Codex and Cursor

**One sentence in. A SaaS website with its own design out, not another AI template.**

[![License: MIT](https://img.shields.io/badge/license-MIT-15171A?style=flat-square)](LICENSE)
[![Version 2.0.0](https://img.shields.io/badge/version-2.0.0-15171A?style=flat-square)](#whats-new-in-version-2)
[![Tested with Claude Opus 5.6](https://img.shields.io/badge/tested_with-Claude_Opus_5.6-15171A?style=flat-square)](#benchmark)
[![Agent Skills standard](https://img.shields.io/badge/Agent_Skills-SKILL.md-15171A?style=flat-square)](skills/premium-saas-web/SKILL.md)
[![Security: A — Skills Directory](https://www.skillsdirectory.com/api/skills/middlesugar7000-premium-saas-web/badge)](https://www.skillsdirectory.com/skills/middlesugar7000-premium-saas-web)

[Live demo](https://middlesugar7000.github.io/premium-saas-web-skill/) · [Install](#install) · [Benchmark](#benchmark) · [How it works](#how-does-it-work) · [FAQ](#faq)

</div>

```bash
npx skills add MiddleSugar7000/premium-saas-web-skill
```

## What is premium-saas-web?

**premium-saas-web is a free, open-source Agent Skill that teaches AI coding agents to design and build premium websites for SaaS products, AI tools, apps, agencies and portfolios.** It works out a concept and a visual style from the product itself, shows the product doing its job, then opens the finished page in a real browser and fixes what looks wrong.

It is a folder of Markdown instructions plus one checking script, in the open [`SKILL.md`](https://agentskills.io) format. It is documented for Claude Code, OpenAI Codex, Cursor and Google Antigravity, and it is MIT licensed.

| | |
|---|---|
| **Use it for** | Landing pages, homepages, pricing pages, waitlists, product pages, portfolios, redesigns |
| **Input** | One sentence is enough. Screenshots, a brand or a reference site help |
| **Output** | A single HTML file, or code in your existing stack (Next.js, React, Vue, Svelte, Astro) |
| **Typical build** | 9 to 13 minutes and about $3 of API usage per page with Claude Opus 5.6 |
| **Languages** | Any language you write the request in. One of the benchmark pages is Hungarian |
| **Price** | Free, including commercial work |

## Why do AI-generated websites all look the same?

Current models rarely build a broken page. They build the *same* page: a badge, a centred headline, a glow, three equal cards with icons, a strip of big numbers. Each part is a default that appears when nobody made a decision.

premium-saas-web replaces those defaults with decisions:

| The usual AI landing page | What this skill does instead |
|---|---|
| Picks a familiar look, then adds the product | Finds the style in the product's own world: a marina plan, a kiln, overlapping working days |
| Describes the product with icons and cards | Shows the product at work, large, often usable in the first screen |
| Repeats one section layout | Gives every scene one question to answer and its own composition |
| Uses the browser's plain dropdowns | Builds menus, sliders and switches that match the page and move smoothly |
| Invents customers, reviews and numbers | Uses only facts you gave, and lists every assumption for you to confirm |
| Stops when the code is written | Checks the page at five widths, then gets a review from someone who hasn't seen the brief |

## Examples: six prompts, six designs

Every page below is **unedited output** from Claude Opus 5.6 in a fresh session. The prompt is all it got. Click a picture to open the live page.

| | |
|---|---|
| <a href="https://middlesugar7000.github.io/premium-saas-web-skill/demos/v2/harbourbook/"><img src="docs/img/v2/harbourbook-v2.jpg" alt="Harbourbook marina management SaaS landing page with an interactive scale plan of the berths" width="420"></a><br>**Harbourbook.** *"Landing page for Harbourbook, software small marinas use to manage berths and visiting boats."* | <a href="https://middlesugar7000.github.io/premium-saas-web-skill/demos/v2/overlap/"><img src="docs/img/v2/overlap-v2.jpg" alt="Overlap time zone meeting scheduler landing page, where translucent sheets show shared working hours" width="420"></a><br>**Overlap.** *"…a meeting scheduler for teams spread across time zones. I don't want any of the usual SaaS looks, I want a style of our own, but it still has to feel clean and premium."* |
| <a href="https://middlesugar7000.github.io/premium-saas-web-skill/demos/v2/kilnly/"><img src="docs/img/v2/kilnly-v2.jpg" alt="Kilnly pottery studio software landing page set inside a glowing kiln" width="420"></a><br>**Kilnly.** *"…software that helps shared pottery studios plan kiln firings and tells members when their pieces are ready to pick up."* | <a href="https://middlesugar7000.github.io/premium-saas-web-skill/demos/v2/flowpilot/"><img src="docs/img/v2/flowpilot-v2.jpg" alt="Flowpilot AI agent automation landing page, dark and minimal, showing Gmail, Notion and Slack working together" width="420"></a><br>**Flowpilot.** *"Make a website for a software called Flowpilot. It uses AI agents to automate teams' work in Slack, Notion and Gmail."* |
| <a href="https://middlesugar7000.github.io/premium-saas-web-skill/demos/v2/clipnest/"><img src="docs/img/v2/clipnest-v2.jpg" alt="Clipnest clipboard manager landing page with a working menu bar demo" width="420"></a><br>**Clipnest.** *"…a $9 one-time-purchase clipboard manager for Mac and Windows… friendly and trustworthy, not corporate."* | <a href="https://middlesugar7000.github.io/premium-saas-web-skill/demos/v2/szamlakor/"><img src="docs/img/v2/szamlakor-v2.jpg" alt="Számlakör online invoicing landing page in Hungarian with an editable invoice in the first screen" width="420"></a><br>**Számlakör** (Hungarian). *"Make a landing page for Számlakör, an online invoicing program for small businesses."* |

The products are fictional. Prompts are shortened here where you see "…"; the full texts are in [`benchmark/v2`](benchmark/v2/README.md).

## Install

**One command, any agent**, through the [skills CLI](https://github.com/vercel-labs/skills):

```bash
npx skills add MiddleSugar7000/premium-saas-web-skill
```

**Claude Code plugin:**

```
/plugin marketplace add MiddleSugar7000/premium-saas-web-skill
/plugin install premium-saas-web@middlesugar7000
```

**By hand:** copy `skills/premium-saas-web` into your agent's skills folder.

| Agent | For all projects | For one project | Guide |
|---|---|---|---|
| **Claude Code** | `~/.claude/skills/` | `.claude/skills/` | [Claude Code guide](guides/claude-code.md) |
| **OpenAI Codex** | `~/.codex/skills/` | `.codex/skills/` | [Codex guide](guides/codex.md) |
| **Cursor** | `~/.cursor/skills/` | `.cursor/skills/` | [Cursor guide](guides/cursor.md) |
| **Google Antigravity** | `~/.gemini/antigravity/skills/` | `.agents/skills/` | [Antigravity guide](guides/antigravity.md) |

The automatic page check needs Node.js 22 or newer and an installed Chrome, Edge or Chromium. It has no npm dependencies. Without them the skill still works, but the agent has to check the page another way.

## How do I use it?

Ask for a page the way you would ask a designer. The skill loads by itself when the request fits.

```text
Build a landing page for Flowpilot, an AI agent that automates Slack, Notion and Gmail work.
Make a waitlist page for my app. It should feel calm and exact, like Linear, but not a copy.
Redesign this pricing page. It looks AI-generated.
Why does this homepage feel cheap? Fix the three worst things.
```

To call it by name, use `/premium-saas-web` in Claude Code or `$premium-saas-web` in Codex.

**To get the best result,** give it real material: screenshots, a running app, true numbers, your logo, a page you like and what you like about it. If you ask for a certain look, your words win over the skill's.

## How does it work?

1. **Understands the product.** Who buys it, what they need to believe, and what real material exists.
2. **Rejects the obvious page.** It writes down what it would build without thinking and rules that out.
3. **Chooses a concept.** It sketches three first screens with different structures and keeps one.
4. **Works out a style.** Type, colour, shape and at least two components come from the product's world, with one bold decision. [`own-style.md`](skills/premium-saas-web/shared/own-style.md) explains the method.
5. **Builds in scenes.** Each one answers a buyer's question with one piece of evidence.
6. **Checks in a real browser.** [`check.mjs`](skills/premium-saas-web/scripts/check.mjs) renders the page at 1440, 768, 390, 320 and 1920 px. It looks for sideways scrolling, low contrast, cut text, layout shift, script errors, browser-default dropdowns, controls that break on fast clicks, and signs of a generic page.
7. **Gets a second opinion.** A separate reviewer sees only the screenshots and gives a verdict with at most six findings.

You can run the check on any page, including one you wrote yourself:

```bash
node skills/premium-saas-web/scripts/check.mjs http://localhost:3000
```

## Benchmark

**In a blind comparison, version 2 was preferred over version 1.4 in 8 out of 8 judgements.** The same four prompts were built with both versions by Claude Opus 5.6 in separate, empty sessions. A judge saw screenshots marked only A and B, and judged every pair twice with the order swapped.

| Product | Preferred, 1st order | Preferred, swapped | What the judge gave the older page credit for |
|---|---|---|---|
| Flowpilot | v2, clear | v2, slight | States the product at once, covers pricing and questions |
| Számlakör | v2, slight | v2, slight | Transparent pricing, a memorable illustration |
| Clipnest | v2, clear | v2, clear | Price, offline use and no account shown beside the button |
| Kilnly | v2, clear | v2, slight | Shows the real weekly kiln schedule in the first screen |

| Four shared prompts | v1.4 | v2 |
|---|---|---|
| Blind preference | 0 of 8 | **8 of 8** |
| Generic-look warnings ([`check.mjs`](skills/premium-saas-web/scripts/check.mjs)) | 13 | **0** |
| Failures (`check.mjs`) | 30 ¹ | 5 ² |
| Independent robustness test ([`check_robust.py`](benchmark/check_robust.py), older than v2) | **40 of 40** | 39 of 40 ² |
| Mean API cost per page | **$2.60** | $3.02 |

¹ 28 of these are contrast failures on Clipnest, in text that the page deliberately dims until you scroll to it.
² Four are plain browser dropdowns on Flowpilot; that rule was added because of this page. The fifth is a headline too wide for a 320 px phone on Számlakör, the one point lost in the robustness test. The skill's checker missed it at first and now catches it.

**Please read these numbers with care:**

- It is a small test: four products, one build per version.
- The judge was also Claude Opus 5.6, not a panel of people.
- `check.mjs` measures the rules version 2 teaches, so it favours version 2.
- The pages come from snapshots taken while version 2 was being developed. Some prompts were used to tune it, and the last additions (independent review, moodboard, difficult-content test) came after these builds.
- Version 2 was not compared with plain Opus 5.6 without a skill.

**With and without a skill:** the original version was tested against plain Claude Opus 5.5 in October 2026. It passed 97.5% of ten automated checks, against 75% without the skill. It also took longer (about 11 minutes against 2.3) and cost more ($2.66 against $0.72). Those checks rewarded techniques the skill taught.

All pages, scores, judge answers and scripts are public: [version 2 benchmark](benchmark/v2/README.md) · [original benchmark](benchmark/README.md) · [version 1.3 motion test](benchmark/v1.3/README.md).

## What's new in version 2?

Version 1 chose one of five ready-made styles. Version 2 starts from the product, and the styles became optional material.

- **A style per product.** A method for finding a visual idea and inventing matching components.
- **Quiet or scenic.** Minimal software pages and illustrated, scene-led ones get different rules.
- **A usable product in the first screen**, shown where people really use it.
- **Own controls.** Menus, switches and forms that fit the page, with smooth movement you can interrupt.
- **An automatic check** at five widths and an independent review.
- **A list of AI-looking habits** to avoid, each with a better option: [`tells.md`](skills/premium-saas-web/shared/tells.md).
- **Two new style kits:** Quiet Precision and Calm Illustrated.

## What's inside?

```
skills/premium-saas-web/
├── SKILL.md            the workflow
├── scripts/check.mjs   renders and checks a page, no dependencies
├── directions/         seven style kits, opened only when useful
└── shared/             sixteen guides, read when a step needs them
```

| Topic | Files |
|---|---|
| **Idea and structure** | [first-screen](skills/premium-saas-web/shared/first-screen.md) · [scenes](skills/premium-saas-web/shared/scenes.md) · [principles](skills/premium-saas-web/shared/principles.md) · [own-style](skills/premium-saas-web/shared/own-style.md) |
| **Product proof** | [product-proof](skills/premium-saas-web/shared/product-proof.md) · [logos](skills/premium-saas-web/shared/logos.md) |
| **Interface** | [components](skills/premium-saas-web/shared/components.md) · [controls](skills/premium-saas-web/shared/controls.md) · [typography](skills/premium-saas-web/shared/typography.md) · [light](skills/premium-saas-web/shared/light.md) · [polish](skills/premium-saas-web/shared/polish.md) |
| **Motion** | [smooth](skills/premium-saas-web/shared/smooth.md) · [motion](skills/premium-saas-web/shared/motion.md) · [webgl](skills/premium-saas-web/shared/webgl.md) |
| **Quality** | [tells](skills/premium-saas-web/shared/tells.md) · [review](skills/premium-saas-web/shared/review.md) |

The seven kits are worked examples, not a menu:

| Kit | Useful for |
|---|---|
| [Quiet Precision](skills/premium-saas-web/directions/quiet-precision/style.md) | Minimal, exact software pages, dark or light, in the spirit of Linear and Vercel |
| [Calm Illustrated](skills/premium-saas-web/directions/calm-illustrated/style.md) | A painted world around the product, for non-technical buyers |
| [Ember Dark](skills/premium-saas-web/directions/ember-dark/style.md) | A dark room with one shaped light, AI and developer tools |
| [Tactile Light](skills/premium-saas-web/directions/tactile-light/style.md) | Pressable surfaces on light neutrals, B2B software |
| [Editorial Mono](skills/premium-saas-web/directions/editorial-mono/style.md) | Poster-size type and a strict grid, studios |
| [Noir Spotlight](skills/premium-saas-web/directions/noir-spotlight/style.md) | One person or object against black, portfolios |
| [Warm Playful](skills/premium-saas-web/directions/warm-playful/style.md) | Small apps with a maker's voice |

## FAQ

### What is an Agent Skill?

An Agent Skill is a folder with a `SKILL.md` file that teaches an AI agent how to do one kind of work. The agent always sees the short description and loads the full instructions only when a request matches, so an unused skill takes up very little context.

### Is there a Claude Code skill for landing pages?

Yes. premium-saas-web is a Claude Code skill made for landing pages, homepages, pricing pages and portfolios. Install it with `npx skills add MiddleSugar7000/premium-saas-web-skill`, then ask Claude Code for the page you need.

### How do I stop AI from making generic-looking websites?

Give it real product material, rule out the first idea it would reach for, and check the rendered page instead of the code. premium-saas-web builds these steps into the agent's work and lists common AI-looking habits with a better option for each.

### Which AI coding agents does it work with?

There are install guides for Claude Code, OpenAI Codex, Cursor and Google Antigravity, and any agent that reads the `SKILL.md` format can use it. The published benchmarks were run only in Claude Code.

### Does it work with Next.js, React, Vue or Tailwind CSS?

Yes. In an existing project the skill follows your stack, components and conventions. In an empty folder it writes a single HTML file that opens without a build step.

### Can it make a minimal website like Linear or Vercel?

Yes. Ask for a minimal, quiet or exact page. The Quiet Precision kit holds sizes, spacing and colours measured from Linear, Vercel and Resend. The skill borrows those proportions, not their brand or layout.

### Can it redesign or review an existing website?

Yes. Ask it to redesign a page, or to find out why one feels cheap, dated or AI-generated. It can also run its browser check on a local address or a public URL.

### How much does a page cost to build?

The six version 2 benchmark pages cost $2.67 to $3.44 each in API usage with Claude Opus 5.6. Most took 9 to 13 minutes, and one took about 27. A subscription plan counts this as normal usage. The independent review adds about $0.45.

### Can I use it for client work?

Yes. The MIT license allows commercial use. Check the facts on the finished page before you publish it: the agent lists what it assumed.

### Does the skill send my data anywhere?

The skill has no server and no tracking. Its script opens the page you name in a local browser and saves screenshots to your disk. Your AI agent still sends your request to its own provider, as it always does.

## Contributing

Found a page that still looks generic? [Open an issue](https://github.com/MiddleSugar7000/premium-saas-web-skill/issues) with the prompt, the model and a screenshot. To add a style kit, follow [`directions/README.md`](skills/premium-saas-web/directions/README.md).

If the skill made your page better, a [star](https://github.com/MiddleSugar7000/premium-saas-web-skill/stargazers) helps other people find it.

## Credits and license

Version 2 learned from other open skills and wrote its own rules: [taste-skill](https://github.com/Leonxlnx/taste-skill), [Hallmark](https://github.com/Nutlope/hallmark), [Impeccable](https://github.com/pbakaus/impeccable), [Emil Kowalski's skills](https://github.com/emilkowalski/skills), [no-slop-design](https://github.com/agshinrajabov/no-slop-design) and Anthropic's [frontend-design](https://github.com/anthropics/skills). Some style kits were measured from public demos of commercial templates (OptimAI, Aigocy, Adon, Davies) and from public product websites. This project is not affiliated with any of them, and it contains none of the templates' code or assets.

[MIT](LICENSE) © 2026 MiddleSugar7000
