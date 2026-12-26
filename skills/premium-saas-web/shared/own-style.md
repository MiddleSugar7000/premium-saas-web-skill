# Your own style: how to think when no kit fits

Most briefs deserve a look that isn't in `directions/`. The kits are seven answers to seven old briefs. This file is how such an answer is found, so you can reach an eighth that is just as considered. The result still belongs to the same family, premium software pages, but its parts are its own.

## What stays, what is open

**Stays, whatever the style.** This is what makes a page read as premium:
- one dominant subject per screen, and the real product doing its job
- a clear step between headline, text and detail, and spacing from one scale
- colour with a job (one accent, or a small set where each colour means something), readable contrast, familiar places for nav, action and price
- one kind of movement, controls that glide, details that line up
- the hard rules in `SKILL.md` and everything in `tells.md`

**Open.** Ground, light, typefaces, shape, depth, density, how the product is framed, how sections meet, and the form of every component. If all of these match a kit, you picked a template. If none of the first list holds, you made an experiment, not a product page.

## 1. Find a source

A style needs somewhere to come from, or it falls back on habit. Write down two or three candidates from the product's own world and take the one that gives you the most *decisions*, not the one that is prettiest:

- **What the work leaves behind:** a form, ticket, label, chart, log, proof sheet, receipt.
- **How the product thinks:** it stacks, routes, compares, waits, counts down, fits things together.
- **The place and hour of use:** a bright counter at noon, a night shift, a train seat.
- **A craft with rules of its own:** timetables, maps, scores, type specimens, instrument panels, packaging.
- **What the user said:** a word, a dislike, a site they admire. "Not like the others" is a brief too: name what the others do, then turn the most repeated part around.

Take the source's *rules*, not its costume. From a railway timetable take the strict columns, the one bold time, the thin leading lines. Don't take a station photo or an old paper texture. **Test:** would the style still work if nobody noticed the source? If it needs the joke, it's a costume.

## 2. A moodboard in words

Ten minutes, a few lines, no picture wall. It keeps the style from sliding back to the average.

- **Three words it must be, and three it must not become.** The second set is the nearby failure, not the opposite: *unhurried, not sleepy; exact, not cold; friendly, not cute.* A word nobody would argue with ("modern") is not a word.
- **Four to six references.** At least one from outside software, and at least one that isn't a website at all: a sign, a package, a building, a printed form, a film still. Prefer something from the buyers' own country and trade. Only things you have really seen or been given; describe them, never make one up.
- **One line each:** *take this one thing / leave the rest.* "The way the price sits inside the headline", not "nice typography".
- **Mix two that don't belong together, on different axes:** the type discipline of one with the colour world of the other, or the density of one with the product framing of the other. One reference alone gives a copy. Three or more give a collage.

The mix must agree with the source from step 1. If it fights it, change a reference.

## 3. Turn it into decisions

Answer each line from the source, in one phrase, with a value you could type into CSS. "Clean" and "modern" are not answers.

| Decision | Ask the source | The range to choose from |
|---|---|---|
| Ground | What does it sit on? | white, grey, tinted, dark, one full colour, a painted or photographed place |
| Colour | What is coloured there, and what does colour *mean*? | one accent for state · a small coded set · two flat inks · colour only in the product |
| Type | Is the voice spoken, printed, engineered, handwritten? | grotesque, humanist, slab, serif, mono, condensed, wide; one family or a pair with real contrast |
| Scale | What is read from far, what from near? | poster headline and small detail · modest and even · one giant number |
| Shape | How is it cut? | square, slightly eased, round, cut corner, tab, notch, strip |
| Separation | What keeps things apart? | space, rules, tone, overlap, a fold, alignment alone |
| Depth | Is it flat, stacked, or lit? | flat ink, one soft shadow, layers, a real light direction |
| Density | How much does an expert want to see at once? | one thing per screen up to a confident, full table |
| Product frame | Where would you meet it? | full-bleed, cropped by an edge, no frame at all, inside its real place, a single part at huge size |
| Movement | How do things move there? | slide along a track, flip, stamp, unroll, count, settle |

Then give it priorities:
- **One bold decision, two that support it, the rest calm.** Four bold ones fight. If you can't say which is the bold one, there isn't one.
- **Change at least one *structural* decision** (scale, separation, density, product frame) compared with the nearest kit. A new colour and font on a kit's layout is still that kit.
- **Check the pair.** Friendly source with sharp shapes, or serious source with bouncy movement, only works on purpose.

## 4. Invent the components

This is where a page becomes its own, and where it usually slips back to three cards and an accordion. For each section ask, in this order:

1. **What is the content doing?** Comparing, ordering, happening over time, belonging to a place, adding up, answering.
2. **What form does that take in the source?** Things over time in a timetable are rows with a time on the left. Adding up on a receipt is a column with a total.
3. **Which known control is underneath?** Keep its behaviour, keyboard use and place on the page. Only the form is new. If a visitor has to learn how to use it, go back to the plain one.

Make **two** components that are really yours, one of them in the scene that carries the page. The others can be ordinary and well spaced. `controls.md` helps choose the behaviour, `smooth.md` moves it.

Reuse one small idea from the style in several sizes (the way a row aligns, a cut corner, a tick mark), so the parts look related. Use it about three times; on every element it becomes wallpaper.

## 5. Borrow techniques, not looks

Kits and recipes are still useful for *how*: a shadow that looks physical, a crop that bleeds properly, a readable dark grey scale. Take the technique by its job and restate it in your own values. Two borrowed techniques from different kits are fine when they serve the same source. Never carry a kit's palette, typeface *and* hero together.

## 6. Prove it on one small piece

Before building the page, make one strip at real size: headline, sentence, button, one of your own components with real content, and a piece of the product. Render it and look:

- **Belongs together:** do all five look made by the same hand?
- **Distance:** describe it in one sentence without the brand name. Does that sentence also describe a kit, or the page any model would make? Then make the bold decision bolder or change a structural one.
- **Fit:** would the buyer trust it with their money and work? If it's clever but doubtful, calm everything except the bold decision.
- **Stretch:** can you picture pricing, questions and the footer in it? A style that only makes a hero isn't finished.

Then write the tokens in `:root` and the decisions as a short comment above them, so every later section follows the same logic.

## Three examples of the thinking

These show how a source becomes decisions. They are not options to pick from.

**Shift planning for cafés.** *Source:* the paper rota by the coffee machine. *Bold:* the week is the page. A seven-column grid runs from top to bottom, and headlines, text and product occupy days in it. *Supports:* names as flat blocks in four soft inks, where a colour means a person; the columns do the separating, so there are no cards. *Own components:* pricing as a filled-in week, a swap you make by dragging a name. *Calm:* one humanist sans, white ground, no shadows.

**Contract review for legal teams.** *Source:* a marked-up draft. *Bold:* wide margins that do the talking. The main column is quiet text, and the product speaks in the margin beside the exact words. *Supports:* a sturdy text serif with a small sans for notes; one correction ink. *Own components:* features as margin notes tied to a clause, questions answered beside the sentence that raises them. *Calm:* pale grey ground, almost no movement, notes simply slide to their line.

**Error tracking for developers.** *Source:* a signal box, where many lines run and one is lit. *Bold:* one continuous line runs down the page, carries the request, and breaks where the error is. *Supports:* mid-grey ground instead of black; a condensed sans at large size. *Own components:* the trace as the page's route, plans as three line lengths by event volume. *Calm:* everything else is plain rows; red appears once.

Same family each time: clear, exact, one subject, real product. No two share a ground, a separation or a component.

## When not to invent

- The user names a look, sends a reference or has a brand system: that is the source. Use this file only for the parts it leaves open.
- They want "like Vercel" or something plain: do that very well. Your own style may then be one component and one typographic decision.
- A small edit: follow the page that exists.
