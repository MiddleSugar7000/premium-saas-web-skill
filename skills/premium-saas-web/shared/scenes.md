# Scenes: the page after the first screen

A page is a sequence of scenes, not a stack of sections. Each scene answers one new question the buyer has at that point, with one piece of evidence. If two scenes answer the same question, merge them.

## Plan

One line per scene: **question → evidence → what it looks like → how it hands over.** Example for a clinic phone assistant:

| Question | Evidence | Role |
|---|---|---|
| What is it? | the 7 pm call being answered | bleed |
| Does it sound right? | a call you can play, with the transcript following | screen (carries the page) |
| What happens in my calendar? | the slot filling in the week view | screen, continued |
| What if it doesn't know? | the handover note a receptionist receives | quiet |
| What does it cost? | one table with full prices | practical |
| How do I start? | the three things needed on day one, and the button | bleed, echoes the opening |

Five to nine scenes suit most products. Leave out anything you have no evidence for: no customers yet means no testimonial scene and no logo strip.

## Roles, and changing them

- **Bleed**: a picture, ground or colour across the full width.
- **Object**: one thing, very large, partly cropped.
- **Screen**: product UI big enough to read.
- **Display**: a sentence at poster size.
- **Split**: two things that need comparing.
- **Quiet**: a small amount of text with room around it.
- **Practical**: price, specs, questions. Dense, plain, easy to scan.

Neighbouring scenes have different roles. Change scale sharply at least twice, and change the ground at least once for a reason (night to morning, theirs to ours). A page of equal-height sections with centred headings is a list, however well finished. Software with several real features gets one scene that shows its breadth: choose the shape in `controls.md`, "Showing several features". A second one is usually a repeat.

On a quiet page the ground may stay the same throughout. Change scale and density instead: one line of large type, then a dense window, then space.

## The scene that carries the page

One scene gets two to four screens of scroll and most of your effort. Choose one:

- **Turn it**: the object rotates or opens as you scroll and shows its parts.
- **Go inside**: zoom from the whole into the detail that matters.
- **One task, start to finish**: the same screen stays put while its state moves on, with captions beside it.
- **Take the controls**: a slider, a switch or a real input that changes the result.
- **The day passes**: light and content change with the hours the product covers.
- **Draw the explanation**: a line or diagram builds as each part is named.

Tie it to scroll position (scrubbed), so readers control the speed, and don't take the scroll over. A `position: sticky` stage with a tall parent does most of it without a library:

```css
.state{padding:64px 0}                                 /* default: states simply follow each other */
@media (prefers-reduced-motion:no-preference) and (min-height:600px){
  .js .stage{height:calc(100svh + (var(--steps) - 1)*75vh)}          /* <html class="js"> is set by an inline script in <head> */
  .js .stage-in{position:sticky;top:0;height:100svh;overflow:hidden}
  .js .state{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .35s,visibility .35s}
  .js .state.on{opacity:1;visibility:visible}
}
```
```js
// <section class="stage" style="--steps:4"><div class="stage-in"><article class="state on">…
document.querySelectorAll('.stage').forEach(s => { let q = false; const st = [...s.querySelectorAll('.state')];
  const set = () => { q = false; const r = s.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    s.style.setProperty('--p', p.toFixed(4)); const i = Math.min(st.length - 1, Math.floor(p * st.length)); st.forEach((x, k) => x.classList.toggle('on', k === i)); };
  addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(set); } }, { passive: true }); set(); });
```
Drive continuous change from `--p` and discrete states from `.on`. Without JavaScript, with reduced motion and on very short windows, the states follow each other as normal content. Every state has to fill its screen: a word and a caption on a flat colour is not a scene.

Every scene then needs only quiet motion, or none. Don't fade in every section: content that is simply there reads as confident and is faster to read.

**Silhouette test.** Picture the whole page as grey shapes. No three neighbouring scenes may have the same outline.

## Handovers

Two or three per page are enough, the rest are clean cuts:
- the next scene slides over the current one (`position: sticky` on the first, a higher `z-index` on the second);
- the ground changes colour while one element stays in place;
- an element grows to become the next scene's background;
- an object from one scene is carried into the next in a new role.

## Phone

Plan it as its own page: same order of questions, new compositions. Sticky stages get shorter or become a stack of states. Side-by-side becomes "one, then the other", or a switch. Product UI is cropped to the part that matters, with text at 12 px or more, never a shrunken desktop. Tables turn into rows with labels.

## Common failures

- A small picture floating in a large empty field. Make it bigger, crop it or cut the scene.
- Screenshot after screenshot on the same pale ground.
- The strongest thing is in the hero and nothing after it is worth scrolling for.
- The ending is a slogan and a small link row. **Give the footer the same care as the hero**, and end with something this page has taught the visitor to read: the opening scene changed by what the product did, the object put away, the visitor's own result. The button stays the loudest thing on that screen.
- A full-width wordmark cut by the bottom edge, out of habit. It has become the default ending. Use it when the name itself carries the idea or the user likes it (`components.md`, Footer wordmark), and then below the button's screen, not competing with it.

## Demos that people don't touch

Most visitors never click a demo. Plan for them first, then for the ones who do.

- **The resting state proves the headline.** If the heading says an empty berth can be let, the first thing shown is the let berth, not the switch that would show it. The "before" state is the second option.
- **The hint sits on the thing itself:** a handle that looks grabbable, a few words beside it. Not small grey text in the corner.
- **The visitor's own result looks like the page.** If the page explained itself with overlapping sheets, their answer is drawn with overlapping sheets, not as three numbers on a panel.
- **The main action follows right there,** carrying what they entered ("Start with these three cities"). This is the moment they're most convinced.
- **On a phone, a control and what it changes share one screen.**

## One world, one set of facts

- A name, number or place that appears in several scenes agrees everywhere. Someone who works in the trade will check. Write the sample data down once and draw every scene from it.
- An accent colour has one meaning. If it marks visitors, nothing else on the page wears it.
- Before the final button, a buyer needs the price, what it works with and what happens after the click. If you don't know, don't invent it: ask, or name the gap in the handover.
