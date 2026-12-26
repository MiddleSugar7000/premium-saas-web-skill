# Polish pass: the details that make a page read as finished

Run this with SKILL.md step 6. `scripts/check.mjs` covers the measurable part at four widths; use the console audit below when the script can't run. It catches the small faults that make a page feel "almost right". Each one is cheap to fix and costs trust if left (see `shared/principles.md` §3: polish *is* the trust signal). Most items come from a real before/after product-page teardown, generalized so they apply to any landing, pricing or product page.

Do it in this order: run the console audit, fix what it flags, then walk the checklist by eye at 1440px and 390px.

## 1. Console audit (paste into DevTools on the built page)

It flags what can be measured: long lines, tight leading, low contrast, too many fonts and radii, uppercase buttons without tracking, buttons that move on hover, small tap targets, missing alt text, horizontal overflow. It can't judge taste; the checklist below does that.

```js
(()=>{const out=[],q=s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent||e===document.body);
const own=e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>1);
const rgb=s=>{const m=s.match(/[\d.]+/g)||[0,0,0];return[+m[0],+m[1],+m[2],m[3]===undefined?1:+m[3]]};
const L=([r,g,b])=>{const f=v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4;return .2126*f(r)+.7152*f(g)+.0722*f(b)};
const bgOf=e=>{for(let n=e;n;n=n.parentElement){const cs=getComputedStyle(n);if(cs.backgroundImage!=='none')return null;const c=cs.backgroundColor;if(c.startsWith('rgb')){const v=rgb(c);if(v[3]>.9)return v}}return[255,255,255,1]};
const ctx=document.createElement('canvas').getContext('2d');
q('p,li,dd,blockquote').forEach(e=>{const t=e.textContent.trim();if(t.length<120)return;const cs=getComputedStyle(e);if(/flex|grid/.test(cs.display))return;
  ctx.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;const cpl=e.clientWidth/(ctx.measureText(t).width/t.length);
  if(cpl>80)out.push(['line length ~'+Math.round(cpl)+' chars (aim 50–75)',e]);
  const fs=parseFloat(cs.fontSize),lh=parseFloat(cs.lineHeight);if(fs<=20&&lh&&lh/fs<1.4)out.push(['body line-height '+(lh/fs).toFixed(2)+' (aim 1.5–1.65)',e])});
q('p,li,a,button,span,h1,h2,h3,h4,label,small,td,dd').filter(own).forEach(e=>{const cs=getComputedStyle(e);if(!cs.color.startsWith('rgb'))return;
  const bg=bgOf(e);if(!bg)return;const f=rgb(cs.color),a=f[3]*parseFloat(cs.opacity);const fg=[0,1,2].map(i=>f[i]*a+bg[i]*(1-a));
  const [hi,lo]=[L(fg),L(bg)].sort((x,y)=>y-x),cr=(hi+.05)/(lo+.05),fs=parseFloat(cs.fontSize),big=fs>=24||(fs>=18.6&&+cs.fontWeight>=700);
  if(cr<(big?3:4.5))out.push(['contrast '+cr.toFixed(2)+':1 (need '+(big?3:4.5)+')',e])});
const fonts=new Set(q('body *').filter(own).map(e=>getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g,'').trim()));
if(fonts.size>3)out.push(['font families: '+[...fonts].join(', ')+' (max 2 + mono)',document.body]);
const radii=new Set(q('body *').map(e=>getComputedStyle(e).borderTopLeftRadius).filter(r=>r!=='0px'&&!r.includes('%')));
if(radii.size>5)out.push(['radius values: '+[...radii].join(' ')+' (pick a scale of ≤5)',document.body]);
q('button,a[class*=btn],a[class*=button],[role=button]').forEach(e=>{const cs=getComputedStyle(e),r=e.getBoundingClientRect();
  if(cs.textTransform==='uppercase'&&(parseFloat(cs.letterSpacing)||0)/parseFloat(cs.fontSize)<.03)out.push(['UPPERCASE button without tracking',e]);
  if(innerWidth<768&&r.height<40)out.push(['tap target '+Math.round(r.height)+'px tall (aim ≥44)',e])});
for(const sh of document.styleSheets){let rules;try{rules=sh.cssRules}catch{continue}
  for(const r of rules){if(r.selectorText&&/:hover/.test(r.selectorText)&&/btn|button|cta/i.test(r.selectorText)&&(r.style.transform||r.style.translate||r.style.scale||r.style.rotate))out.push(['button moves on hover: '+r.selectorText,document.body])}}
q('img').filter(i=>!i.hasAttribute('alt')).forEach(i=>out.push(['img without alt',i]));
if(document.documentElement.scrollWidth>innerWidth)out.push(['horizontal overflow: '+document.documentElement.scrollWidth+'px > '+innerWidth+'px',document.body]);
console.log(out.length?out.length+' issues':'audit clean');out.forEach(([m,e])=>console.log(m,e));return out.length})();
```

Known limits: line length is checked only on text blocks, not on flex/grid rows (UI mock-ups); contrast is skipped for text on images or gradients (check those by eye); `opacity` is read only on the element itself; cross-origin stylesheets (Tailwind CDN) can't be scanned for hover rules.

## 2. Checklist by eye

### Alignment and spacing
- [ ] **One edge.** Text, icons, prices and buttons in a block share the same left margin (e.g. all 24px from the card edge). Squint: any element that starts 2–6px off looks like a mistake, not a choice.
- [ ] **Spacing tells what belongs together.** Space inside a group < space between groups (roughly 1:2 or 1:3). Section gaps that are too large make a page fall apart into islands; too small and it's a wall. If two sections feel unrelated, tighten the gap before adding a divider.
- [ ] **Dividers whisper.** 1px at 6–12% alpha of the ink color. A dark, thick line chops the page; if a divider is the loudest thing in its area, lighten it or replace it with space.

### Type
- [ ] **One family can do it.** Hierarchy comes from size, weight, color/opacity and line-height before it comes from a second typeface. A second family must have a job (display vs body, or mono for data).
- [ ] **Headline proportion.** A product or section title stands out without dwarfing its content: if the heading is taller than the content block it introduces, step it down.
- [ ] **Paragraphs rest.** Body slightly lower contrast than headings (ink at ~80%, still ≥4.5:1) and line-height 1.5–1.65, so it doesn't compete with the headings for attention.
- [ ] **Small caps labels get air.** Eyebrows, category tags and badges in uppercase need `letter-spacing: .04–.08em`. Lowercase/sentence-case labels need none.
- [ ] **Buttons in sentence case.** "Start free trial", not "START FREE TRIAL". All-caps buttons read as shouting and are slower to read.

### Content that earns its place
- [ ] **Remove redundant labels.** "Price: €24" → "€24". "Email:" above a field with an email placeholder → keep one. If the format already says what it is, the label is noise.
- [ ] **Badges say one thing.** "20% OFF DISCOUNT 🔥" → "20% off". One fact, no icon unless the icon *is* the information.
- [ ] **No contradictions.** A fixed quantity in a name ("Team plan, 5 seats") next to a seat selector, an "annual" price under a "monthly" toggle, a screenshot showing a different plan than the copy: each one makes the reader stop and doubt. The variable part lives in the control, not in the title.
- [ ] **Trust signal next to the claim it supports.** A rating goes right under the product/plan name; a security note next to the button that sends data; a guarantee next to the price. Proof that's far from its claim doesn't get connected to it.
- [ ] **The deciding facts are together.** Name, price and rating (or name, price and what's included) are visible in one glance, above the fold of that section, not split by a description.

### Visual consistency
- [ ] **One icon set.** Same style (all outline or all filled), same stroke (1.5px), same size grid, one or two colors. Mixed filled/outlined icons are the fastest "template" tell.
- [ ] **One image language.** All product shots / illustrations share lighting, background, angle and crop. A busy lifestyle photo next to a clean cut-out looks like two different companies. Images must match what's sold (no single piece shown for a per-kg price, no Pro features in a Free plan screenshot).
- [ ] **Calm color.** Saturated colors are for one accent and status. Large areas get muted, slightly warm or cool neutrals; the product UI and illustration carry the color.
- [ ] **Icons over images stay visible.** A back arrow, heart or play button on top of a photo or illustration sits in a small container (`background: rgb(255 255 255/.8); backdrop-filter: blur(8px); border: 1px solid rgb(0 0 0/.06)`) so it stays readable on any image, light or dark.

### The action
- [ ] **Controls next to the button they change.** Quantity, seats, billing period sit directly beside or above the CTA, not elsewhere on the page. Exception: on a multi-plan pricing table, one shared selector directly above the cards is fine, as long as every card's button shows its own total.
- [ ] **The button states the outcome and the total.** "Start Team plan · €48/mo" or "Add to cart · €18.40". Units live in the selector ("5 seats", "1 kg"), the total lives on the button. No surprise at the next step (`principles.md` §4: no drip pricing).
- [ ] **Presets before steppers.** Offer the 2–4 most common amounts as one-tap chips (5 / 10 / 25 seats; 500 g / 1 kg / 2 kg), with a stepper for anything else. Pick the presets from real usage if the user knows it; otherwise ask, or list them as an assumption.

## 3. Advanced patterns (use when the page is long or the action matters)

**Sticky context.** When the identifying block (product name, plan, hero) scrolls out of view, its name appears in the top bar and stays, so the reader always knows what they're looking at. Optionally the content sits on a rounded card that slides up over the hero image as you scroll.

```css
.ctx-title{opacity:0;transform:translateY(6px);transition:opacity .25s ease-out,transform .25s ease-out}
.nav.show-ctx .ctx-title{opacity:1;transform:none}
.sheet{position:relative;margin-top:-32px;border-radius:28px 28px 0 0;background:var(--card,#fff)}  /* slides over the hero image */
```
```js
const hero=document.querySelector('[data-ctx-anchor]'),nav=document.querySelector('.nav');
new IntersectionObserver(([e])=>nav.classList.toggle('show-ctx',!e.isIntersecting),{rootMargin:'-64px 0px 0px 0px'}).observe(hero);
```

**Sticky action bar (mobile).** After the main CTA scrolls away, a bar with the selector and the button docks to the bottom so the reader can act from anywhere. Hide it while the original CTA is visible (no duplicate buttons on screen) and pad for the home indicator.

```css
.action-bar{position:fixed;inset:auto 0 0;display:flex;gap:12px;padding:12px 16px calc(12px + env(safe-area-inset-bottom));
  background:rgb(255 255 255/.86);backdrop-filter:blur(16px);border-top:1px solid rgb(0 0 0/.06);
  transform:translateY(100%);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.action-bar.on{transform:none}
@media (min-width:768px){.action-bar{display:none}}
body:has(.action-bar.on){padding-bottom:84px}   /* never cover the footer */
```
```js
const cta=document.querySelector('[data-main-cta]'),bar=document.querySelector('.action-bar');
new IntersectionObserver(([e])=>bar.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(cta);
```
The bar is the one place a sliding element is fine: it moves on scroll, never under the cursor on hover.

**Preset chips + stepper.**
```html
<div class="qty" role="group" aria-label="Seats">
  <button class="chip" aria-pressed="false">5</button><button class="chip" aria-pressed="true">10</button><button class="chip" aria-pressed="false">25</button>
  <div class="stepper"><button aria-label="Fewer">−</button><output>10 seats</output><button aria-label="More">+</button></div>
</div>
<button class="btn-primary" data-main-cta>Start Team plan · €96/mo</button>
```

## 4. Corners: continuous curves and nested radii

**Continuous (G2) corners.** Chrome/Edge 139+ support `corner-shape`, Safari and Firefox don't yet (2026). Use it as progressive enhancement over a normal radius. A squircle corner at the same radius looks *tighter* than a round one, so raise the radius inside `@supports` until it matches visually (start at ~1.5×).

```css
:root{--r-btn:999px;--r-card:24px;--r-inner:14px;--r-chip:10px}
.card{border-radius:var(--r-card)}
@supports (corner-shape: squircle){
  .card,.price-card,.mock{corner-shape:squircle;border-radius:calc(var(--r-card)*1.5)}
}
```
Pill buttons (999px) stay round; squircle matters on cards, images, mockups and app icons. For an exact iOS-style shape everywhere, the fallback is an SVG `clip-path`, but that clips shadows and borders; only worth it for one hero element.

**Nested radii.** An element inside a rounded container gets `inner radius = outer radius − padding` (minimum ~4px). A card with 24px radius and 8px padding holds an image with 16px radius. Same radius inside and outside makes the gap look thick at the corners and thin on the sides.
