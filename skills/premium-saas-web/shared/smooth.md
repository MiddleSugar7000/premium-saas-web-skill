# Smooth: every state change is a movement, not a swap

What separates a finished interface from a mockup is what happens *between* two states. If something changes because of a click, the eye should be able to follow it from where it was to where it went.

**How to think about it.** For each control ask: what is the *one thing* that changed? Move that thing, and let the rest cross-fade.
- The selection moved from A to B → the highlight **travels** from A to B. It never goes out in one place and lights up in another.
- Something opened → it **grows from what opened it**, and its neighbours make room at the same speed.
- Content was replaced → old out quickly, new in a little slower, **in a box that keeps or eases its height**.
- A value changed → only the value moves. The label stays still.
- Something was confirmed → the button itself changes state (label, tick), nothing pops up elsewhere.

**One feel per page.** Three tokens, used everywhere. Don't invent a timing per component.
```css
:root{--quick:140ms;--move:320ms;--enter:700ms;--ease:cubic-bezier(.22,1,.36,1)}
```
Quick: hover, press, colour. Move: anything that travels, opens or swaps. Enter: the first load. Frequent actions stay near the short end: smooth must never mean waiting, so the control reacts on press and never blocks the next click.

## Sliding selection (tabs, segmented controls, filters, option lists)

One highlight per group, behind the labels. Works for native radios, buttons with `aria-pressed`, or tabs, horizontal or vertical.

```html
<div class="seg" data-slide role="radiogroup" aria-label="Send an email">
  <label><input type="radio" name="mail"><span>On its own</span></label>
  <label><input type="radio" name="mail" checked><span>Asks first</span></label>
  <label><input type="radio" name="mail"><span>Never</span></label>
</div>
```
```css
.seg{position:relative;isolation:isolate;display:inline-flex;padding:4px;border-radius:12px;background:var(--bg-2)}
.seg label{position:relative;cursor:pointer}.seg input{position:absolute;inset:0;opacity:0;cursor:pointer}
.seg span{display:flex;align-items:center;height:40px;padding:0 16px;color:var(--fg-2);transition:color var(--move) var(--ease)}
.seg :checked+span{color:var(--fg)}
.seg:not(.ready) :checked+span{background:var(--bg-3);border-radius:8px}        /* before or without JS */
.seg:has(:focus-visible){outline:2px solid var(--accent);outline-offset:2px}
.thumb{position:absolute;z-index:-1;left:0;top:0;width:var(--w);height:var(--h);translate:var(--x) var(--y);border-radius:8px;background:var(--bg-3)}
.ready .thumb{transition:translate var(--move) var(--ease),width var(--move) var(--ease),height var(--move) var(--ease)}
```
```js
document.querySelectorAll('[data-slide]').forEach(g => {
  const t = document.createElement('i'); t.className = 'thumb'; t.setAttribute('aria-hidden', 'true'); g.prepend(t);
  const place = () => { const a = g.querySelector(':checked,[aria-pressed=true],[aria-selected=true]'); if (!a) return;
    const e = a.matches('input') ? a.parentElement : a, r = e.getBoundingClientRect(), b = g.getBoundingClientRect();
    for (const [k, v] of [['--x', r.left - b.left - g.clientLeft], ['--y', r.top - b.top - g.clientTop], ['--w', r.width], ['--h', r.height]]) t.style.setProperty(k, v + 'px'); };
  place(); requestAnimationFrame(() => requestAnimationFrame(() => g.classList.add('ready')));     // no slide on load
  g.addEventListener('change', place); g.addEventListener('click', () => requestAnimationFrame(place));
  new ResizeObserver(place).observe(g); document.fonts?.ready.then(place);
});
```
Animating `width` is fine here: it is one small, absolutely placed box. The text that explains the setting next to it cross-fades with the same `--move`.

## Swapping content in place

```css
.swap{display:grid}.swap>*{grid-area:1/1;opacity:0;visibility:hidden;translate:0 6px;transition:opacity var(--quick),translate var(--quick),visibility var(--quick)}
.swap>.on{opacity:1;visibility:visible;translate:0 0;transition:opacity var(--move) var(--ease) 80ms,translate var(--move) var(--ease) 80ms,visibility 0s}
```
All states share one grid cell, so the box is as tall as the tallest and nothing below moves. Use it for tab panels, the detail pane of a list, captions, and button labels ("Approve" → "Sent").

## Opening and closing

```css
:root{interpolate-size:allow-keywords}
details::details-content{height:0;overflow:clip;opacity:0;transition:height var(--move) var(--ease),opacity var(--move) var(--ease),content-visibility var(--move) allow-discrete}
details[open]::details-content{height:auto;opacity:1}
summary .mark{transition:rotate var(--move) var(--ease)}details[open] summary .mark{rotate:45deg}
```
Native `<details name="faq">` closes the previous one at the same time. Browsers without support just open instantly.

## When people change their mind halfway

People close a menu while it is still opening, and click a third tab before the second has settled. Every control has to turn round from where it is.

- **State changes on the click, never when an animation ends.** The animation shows the state, it doesn't decide it.
- **Never block or ignore a click** with a disabled button or an `isAnimating` flag.
- **Anything that can be reversed uses a `transition`**, with `@starting-style` for its entrance. `@keyframes` always start from their first frame, so a quick second click makes them jump. Keep keyframes for things that only run once or loop.
- **A closing layer lets clicks through at once:** `pointer-events:none` from the first frame of closing.
- **Cancel old timers** on every change, and check the current state before removing anything.

## Several things moving at once

- Decide the **lead**, the one thing people must notice. It moves first and furthest. Supporting parts move less, decoration only fades, everything else stays still. Two leads means the layout has no clear order, and motion won't fix that.
- **One entrance per container.** If a panel slides in, its contents are already inside. Items in a menu, a tab or a list that is opened often appear together.
- **Together by default.** Overlap only when the order means something, and wait for the end only when two states would visibly collide.
- What leaves gives up its space at once, so its neighbours close the gap while it fades. Leaving is quicker and simpler than arriving.
- Next goes one way, Back goes the other.

## First load

The page arrives; it doesn't perform. About 0.9 s in total, once, first screen only.

1. Ground, nav and layout are there in the first frame, at final size. Fonts are preloaded or embedded, so nothing re-flows.
2. Headline first, moving furthest (14px). Sentence and action follow closely as one group, moving less. The product window comes last. Small things only fade. Equal steps look mechanical, so let importance set the gaps (see the `--i` values below).
3. Then the product takes its first step (a row ticks, the selection arrives), so the page hands over to the interface.

```css
@media (prefers-reduced-motion:no-preference){
  .in{animation:in var(--enter) var(--ease) both;animation-delay:calc(var(--i,0)*70ms)}
  @keyframes in{from{opacity:0;translate:0 var(--rise,14px)}}
}
```
CSS only, so it can't get stuck hidden if a script fails. Headline `--i:0`, sentence `--i:1.4;--rise:8px`, action `--i:1.8;--rise:8px`, product `--i:3`, decoration `--rise:0px`. Never a preloader, and never hold the headline back beyond 200 ms. Images fade in over their own average colour, in reserved space.

Between pages of the same site: `@view-transition{navigation:auto}` gives a soft cross-fade for free.

## Scrolling

- Native scrolling by default. Anchor links: `html{scroll-behavior:smooth;scroll-padding-top:96px}`.
- In a scroll-driven scene, ease the *value*, not the page: `shown += (target - shown) * .12` per frame, so wheel steps don't show. Stop the loop when it settles.

## Reduced motion

Everything lands at once, nothing travels:
```css
@media (prefers-reduced-motion:reduce){*,*::before,*::after,::details-content{animation:none!important;transition-duration:.01ms!important;transition-delay:0s!important;scroll-behavior:auto!important}}
```

## Check

Click every control twice, fast, and once more at about a third of the way through the movement. Does it end in the state of the last click? Does the highlight follow? (`check.mjs` tries this too and reports `fast-clicks`.) Does anything below jump? Is any change instant while its neighbour glides? The odd one out is what people feel as "not smooth".
