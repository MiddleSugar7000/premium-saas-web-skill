# Tells: what makes a page look generated

None of these is broken, which is why they survive review. Each is a default that turns up when nobody decided. **This file overrides recipes in the kits and other shared files.** An item is allowed when the brief asks for it, or when you can say in one sentence what it does here that nothing else would.

## Layout

| Tell | Instead |
|---|---|
| The whole look (ground, typeface, layout, cards) matches one kit | Go back to the product's world and make your own decisions (`own-style.md`) |
| Headline left, UI panel floating on a blank ground at the right | Put the product in its place, or let it fill the screen (`first-screen.md`, "Give the product a home") |
| Badge or pill above the headline | Start with the headline. A real release note can be a plain link in the nav |
| Small label above every section heading | Delete it. The heading should say it |
| Three (or six) equal cards: icon, title, two lines | Tiles with a large, cropped piece of the product in each, unequal in size and ground (`quiet-precision`, "Showing several features"). Good cards are welcome: the tell is the empty kind |
| Icons in tinted rounded squares | No icon, or the real UI element |
| Strip of three or four big numbers | One number, in the scene where it is proved |
| 01 / 02 / 03 on things that aren't steps | Nothing. For real steps, words |
| Everything centred, every section the same height | Different roles and scales (`scenes.md`) |
| Grid of dark boxes with 1px grey outlines | Shape the section by what the features have in common (`quiet-precision`, "Showing several features"). Separate by surface, not outline |
| Hairline FAQ accordion with plus signs | Pick the form by the kind of answer (`controls.md`, "Questions") |
| Giant brand name across the footer, by default | An ending that belongs to this page (`scenes.md`) |
| Border around every block | Space and alignment. Borders only where something is separate or clickable |
| Coloured line on a card's left edge | Remove |
| Two filled buttons side by side | One filled, the other a text link |

## Surface

| Tell | Instead |
|---|---|
| Purple–blue gradient, gradient text, glowing blobs | Light with a source and a direction, or flat colour |
| Near-black with a glowing orange, purple or acid accent | On a quiet page: neutral dark, neutral light source, colour only for product state. Dark itself is not a tell |
| Landscape, painting or full-colour ground under a software product, with no reason | The product UI, or just type and space |
| Cream, serif, terracotta | Same: is it from the brief? |
| Glass cards | Only with something real behind them |
| Glow or floating chips orbiting a device | The device, bigger, with better content |
| Sparkle icon for AI, pulsing status dots | Say what it does. Show real state in the product UI only |
| Uppercase, spaced or monospaced labels | Sentence case in the text face. Monospace for code and machine output |
| Half of the headline greyed out | Full strength. Cut words if it's too long |
| Hairlines and tiny captions as "editorial" decoration | Fewer, larger elements |

## Motion

| Tell | Instead |
|---|---|
| A custom field that opens the system's white-and-blue option list | Your own menu, always (`controls.md`) |
| Controls that jump between states: the highlight vanishes here and appears there | It travels (`smooth.md`) |
| Every section fades up | One signature scene, the rest still |
| Endless logo or text marquee | A still row of real logos, or nothing |
| Numbers counting up | The number |
| Content that pushes other content around | Reserve the space |
| Buttons that lift, stretch or chase the cursor | Colour, light or border only |

## Words

- **Stock verbs and praise:** supercharge, unlock, elevate, seamless, effortless, powerful, next-generation, "built for modern teams". Say what happens: "Answers the phone when the front desk is closed."
- **Contrast frames:** "Not a tool. A teammate.", "X, without the Y", "Less A, more B". One per page at most, better none.
- **Two-beat headings:** "Fast. Simple." or "Built for speed. Made for you."
- **Invented precision:** "saves 11.4 hours", "99.98% accurate", "trusted by 2,000+ teams". Only numbers the user gave you.
- **Default cast:** Sarah Chen, Acme, Jane Doe, john@example.com. Use names that fit the buyer's country and trade, and label sample data where it could be taken for a real customer.
- **Same-length triplets** in every sentence and list. Vary them.
- Em dashes as a habit, and `A · B · C` metadata rows.
- Button labels that name nothing: "Get started", "Learn more". Better: "Hear a sample call".

## Mockups

- About 110 words in a desktop window, 45 on a phone. Real text at 12 px or more, no grey bars.
- Believable, uneven data: different name lengths, one late item, one exception. Not 100%, 50%, 25%.
- One selected or active state that tells the story. One chart, one series.
- Controls in the mockup that look clickable either work or are marked `aria-hidden` and `inert`.

## Don't over-correct

Removing all of this and stopping leaves an empty page with neat type, which is the next cliché. On a scenic page every removal makes room for the subject: something large, specific and detailed. On a quiet page the first screen may stay empty, but then the type is exact and the product UI below is rich. Decoration goes; substance stays.

The opposite mistake is as common: adding a scene, an object and a demo to every first screen to prove the page isn't a template. A calm first screen with one good sentence is not a tell.
