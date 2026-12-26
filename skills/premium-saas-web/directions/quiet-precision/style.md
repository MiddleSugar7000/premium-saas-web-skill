# Quiet Precision (measured from Linear, Vercel and Resend)

**Why it works:** nothing competes. A neutral ground, one confident headline, one real thing to look at, and a lot of space held on purpose. It reads as expensive because every edge lines up, every grey is chosen, and the product UI is sharp enough to read. The skill is in what is left out and how exact the rest is.

For AI agents, developer tools, infrastructure, B2B software, and any brief that says minimal, clean, professional, dark, "Vercel / Linear style". Dark or light: same rules, tokens below for both.

## What the three sites do at 1440 (Dec 2026)

| | Linear | Vercel | Resend |
|---|---|---|---|
| Ground | near-black panel | `#000` | `#000` |
| H1 | 44px / 590 / −0.01em | 64px / 400 / −0.06em, lh 1 | 96px serif / 400 / −0.01em, lh 1 |
| H2 | 32px / 590, lh 1.25 | 56px / 450 / −0.06em, lh 1 | 56px / 400 / −0.05em, lh 1.2 |
| Text white | `#F7F8F8` | `#EDEDED` | `#F0F0F0` |
| Borders | white 8% | white 14% | cool white 15–19% |
| Main button | light fill, dark text, pill, 40px high | same | dark fill, light text |
| The one thing in the hero | the product window, bleeding off the bottom | the logo, lit from behind | a faint beam of light |

Shared by all three: headline left-aligned, H1 of two to seven words on two lines, no accent colour in the hero, no pictures. Copy these relationships, not their marks.

## Tokens

```css
:root{ /* dark */
  --bg:#08090A; --bg-1:#0E0F11; --bg-2:#141518; --bg-3:#1C1D21;       /* page, section, panel, raised */
  --fg:#EDEEF0; --fg-2:#A0A3AA; --fg-3:#7C8088;                        /* text, secondary, captions only */
  --line:rgb(255 255 255/.08); --line-2:rgb(255 255 255/.14);
  --btn:#EDEEF0; --btn-fg:#08090A;
  --accent:#8AA4FF;                                                    /* product state only. Take it from the brand if there is one */
  --r-s:6px; --r-m:10px; --r-l:16px;
}
:root.light{
  --bg:#FFFFFF; --bg-1:#FAFAFA; --bg-2:#F4F4F5; --bg-3:#FFFFFF;
  --fg:#111214; --fg-2:#5B5E66; --fg-3:#6E717A; --line:rgb(0 0 0/.08); --line-2:rgb(0 0 0/.14);
  --btn:#111214; --btn-fg:#FFFFFF; --accent:#2F55E0;
}
```
- **Type:** one sans (Geist, Inter, Instrument Sans, Schibsted Grotesk…), weight 400–590, tracking −0.03 to −0.05em at display size, 0 for body. A single contrasting serif in the H1 is the one allowed flourish. Mono only for code, IDs and keys.
- **Greys:** three text levels at most. Never a fourth "slightly dimmer" one.
- **Colour:** the page itself is neutral. Colour appears inside the product UI, where it means something (running, waiting, failed), and in real third-party logos.
- **Space:** see "Scale and space" below. It decides whether this style looks expensive or unfinished.

## Scale and space

Emptiness is measured against what stands in it. The same 190px gap that looks composed next to a large, sharp window looks like a mistake next to 15px grey text. So fix the *content* first, then the gap.

**1. Give every block a role, then a size.** Text to read, the evidence, a set of siblings, small print. Text has a comfortable width and stays there. *Evidence* is what fills the screen. On a large monitor, ask "what must stay narrow, and what may widen?"

Measured on 26 Dec 2026, 1440 → 1920 px wide:

| | Content column | Main product visual |
|---|---|---|
| Linear | 1333 → 1344 px | 1440 → **1920 px**, edge to edge |
| Notion | 1252 px, fixed | 1252 × 783 px, 87% of a 1440 screen |
| Slack | 1280 px, fixed | 800 px video, but full-width coloured bands |

None of them enlarges everything, and none leaves *small* things in the middle. Three ways to hold a big screen: let the hero visual run edge to edge, let one bold frame anchor the centre, or let bands of tone run the full width. Pick per scene.

**2. Let distance say what belongs together.** Would the groups still be clear with every line and background removed? Notion's home page steps 16 → 24 → 40 → 160 px: inside a card, between cards, heading to visual, topic to topic. The last jump is by far the largest. That contrast is what makes a page legible, and pages where 24, 32 and 48 are used everywhere look muddled.

```css
:root{
  --wrap:min(100% - 2*clamp(20px,4vw,64px),1360px);  --wide:min(100% - 2*clamp(12px,2vw,40px),1760px);   /* text and grids / the evidence */
  --in:clamp(10px,1vw,16px); --sib:clamp(16px,1.7vw,28px); --head:clamp(28px,2.9vw,48px); --scene:clamp(96px,10vw,176px);
  --h1:clamp(44px,5.4vw,96px); --h2:clamp(32px,3.6vw,60px); --body:clamp(16px,1.1vw,19px); --ui:clamp(13px,1vw,17px);
}
```
These are a starting ladder, not a law: a dense tool can sit tighter inside and break wider outside.

**3. Calm is less noise, not less content.** Linear's team describes redesigning to cut visual noise while making navigation *denser*, and dimming the sidebar a few notches so the work stands out. Remove lines, badges and labels first. If what remains looks thin, the section needs a stronger piece of evidence or should go. Never shrink or grey the evidence to look minimal.

**4. Dim the surroundings, never the subject.** Headline and proof at full contrast. The step from page to panel must be visible at arm's length (at least 5–6 points of OKLCH lightness), or the panel's area reads as empty too.

**5. Vary the pause.** Linear's gaps range from about 85 to 265 px, with the longest before the closing scene. Identical gaps make a page feel stamped. Related scenes sit closer, a change of subject gets the long pause.

**6. Fill or shrink.** Evidence spans at least two thirds of its row and about half the screen height. With less to show, make the scene shorter or merge it with a neighbour. In a split, the text column takes 4–5 of 12 and the evidence 7–8. Scroll scenes need 60–80vh per step.

What *doesn't* carry over from the products themselves: tiny text, dense rows and dimmed navigation work for daily users who know where things are. A first-time visitor needs the opposite.

Test: zoom out to 25% and squint. You should see a few solid blocks with clear gaps, not crumbs on a black sheet. Then look at 1920×1080 the same way.

## Hero: three quiet forms

Choose one. Nav, headline, one sentence, one filled button and at most one quiet button. Nothing else.

1. **Headline + product window.** Headline left, window below, cut by the fold. The window is full detail, everything around it is empty. Best default for software with a UI.
2. **Headline + one lit thing.** The mark, a single object, or one line of the product (a command, one message, one row) in a large dark field with one soft neutral light behind it.
3. **Headline alone.** 72–112px, two lines, with exact spacing and a very faint light or grid. Only when the sentence is really good. The next scene must show at the fold.

Specificity comes from the *headline and the content of the UI*, not from scenery. "Hand the busywork to agents in Slack, Notion and Gmail" over a real run beats a landscape with a plane in it.

## Light without the glow cliché

One source per page, neutral or barely tinted, behind an edge: it explains the shape in front of it. If you remove the object and the light still "works", it's decoration.

```css
.lit{position:relative;isolation:isolate}
.lit::before{content:"";position:absolute;z-index:-1;inset:-18% 8% 40%;border-radius:50%;
  background:radial-gradient(closest-side,rgb(214 224 255/.16),transparent);filter:blur(40px)}
.window{background:var(--bg-1);border-radius:var(--r-l);box-shadow:0 0 0 1px var(--line),inset 0 1px 0 rgb(255 255 255/.07),0 40px 120px -40px #000;overflow:hidden}
.window.cut{border-bottom-left-radius:0;border-bottom-right-radius:0;margin-bottom:-1px;
  mask-image:linear-gradient(#000 70%,transparent)}      /* dissolves into the page: don't let it hide a control */
```
Saturated orange, purple or blue glow bands are this kit's cliché. A strong colour light is allowed in **one** place, normally the closing scene, if the brand owns that colour.

## Showing several features

A grid of dark boxes, each with a 1px grey outline, is now the most common generated look of this style. Don't start from "cards". Ask **what the features have in common**, and let that shape the section:

| The features are… | Then show them as |
|---|---|
| things the same product does | **one large window, a list beside it.** Choosing a feature slides the highlight and swaps the window's content (`shared/smooth.md`) |
| steps or hours of one day | one timeline that the reader moves along |
| very different in kind | **tiles of unequal size, each with its own ground**: one light, one tinted, one a full-bleed crop of the UI, one just a sentence in large type |
| one strong, some small | the strong one full width, the rest as a plain two-column list with no boxes |
| all small | a sentence. They don't need a section |

If you do use tiles:
- They separate by **surface, not outline**: a clear tone step from the page, no border. A border is for things you can press or type in.
- The UI fragment is **cropped by the tile's edge** and large enough to read, as if the tile were a window onto the product. A small complete widget centred in a box is the weak version.
- At least one tile breaks the pattern in scale or ground. Something in each responds: hover plays the fragment's next state.

```css
.tiles{display:grid;grid-template-columns:repeat(12,1fr);gap:var(--sib)}
.tile{position:relative;overflow:hidden;border-radius:24px;padding:var(--head);background:var(--bg-2);min-height:clamp(340px,34vw,600px)}
.tile.light{background:#ECEDEF;color:#111214}
.tile .crop{position:absolute;left:var(--head);top:44%;width:112%;border-radius:14px 0 0 0}      /* runs off the right and bottom edge */
```

## Section sentence

A section can open with a claim followed by its explanation in the same size and a second grey: "Review before it sends. Every message waits until someone approves it." The claim is `--fg`, the rest `--fg-2` (6:1 or better, so it stays readable). This is for H2s, where the grey part is a *second sentence*. Greying half of one sentence, or any of the H1, is the generated-looking version.

## The scene that carries the page

The hero is quiet, so the second or third scene is where the page gets rich. Keep the palette and put the effort into behaviour: one real task running start to finish while the reader scrolls (`shared/scenes.md`), with the state visible in the UI.

## Close

End as strongly as you began, still quiet: one large sentence, the button, then a calm footer. One option is a full-width wordmark cut by the bottom edge (`shared/components.md`), in `--bg-2` or a vertical fade; another is the page's main product view in its finished state. It may be lit by the page's one light.

## Fails when

- It's only dark and empty: grey text on black with no sharp product UI anywhere.
- UI fragments are vague ("Task 1", grey bars). In this style the content of the mockup *is* the artwork.
- Edges don't line up. With nothing else to look at, a 4px error shows.
- Every section is headline-left plus window-right.
- It's a narrow column of small things in the middle of a big dark screen.

## Questions

Hairline accordions with a plus sign are the default everywhere. Choose the form by what the answers are: `shared/controls.md`, "Questions".
