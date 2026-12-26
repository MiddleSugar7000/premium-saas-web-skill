# Calm Illustrated (from telli, Flynt, Calendly, WorkOS Atlas and painted-landscape SaaS heroes)

**Why it works:** Every other direction gets its "premium" from light effects, drama or ink. This one gets it from *calm*: a bright, warm-white page, a painted landscape (sky, hills, canyon, sea) that gives the brand a world, and the real product UI floating over that world as crisp white cards. The painting is emotional and specific; the UI is rational and exact. That pairing tells a non-technical buyer "this is serious software, and it won't stress you out". The layout itself is deliberately conventional (centered hero, logo grid, tabs, cards, one dark trust band) because a familiar skeleton reads as trustworthy in the first 50 ms (`shared/principles.md` §1); all the originality lives in the illustration and the type.

Pick it for: B2B tools bought by operations, finance, support, HR, health, legal, scheduling, voice/AI agents for customer service, project management; anything where the buyer is not a developer and "trustworthy, calm, clear" beats "futuristic". Also when the brief says light, airy, friendly-but-professional, painted, illustrated, Ghibli-like, watercolor, or names Calendly / telli / Flynt / Atlas. Avoid it for dev tools and infra (Ember Dark), agencies and luxury (Editorial Mono), indie desktop utilities (Warm Playful).

## Tokens

```css
:root{
  --page:#FBFAF7;          /* warm white body */
  --page-2:#F4F2EC;        /* alternate section */
  --card:#FFFFFF;
  --ink:#101828;           /* headings, primary button: deep navy-ink, not pure black */
  --ink-2:rgb(16 24 40/.78);  /* body: 11:1 on --page */
  --ink-3:rgb(16 24 40/.62);  /* secondary: 4.9:1 on --page. Don't go lower for text */
  --line:rgb(16 24 40/.08);
  --accent:#3158C9;        /* links, active tab, small highlights. Re-derive from the painting (see below) */
  --accent-wash:rgb(49 88 201/.08);
  --sky-1:#EAF2FA; --sky-2:#CFE3F5;   /* fallback scene + tinted panels */
  --shadow-float:0 1px 2px rgb(16 24 40/.04),0 12px 32px -8px rgb(16 24 40/.12),0 32px 64px -24px rgb(16 24 40/.18);
  --shadow-soft:0 1px 2px rgb(16 24 40/.04),0 8px 24px -12px rgb(16 24 40/.10);
}
```

- **Accent comes from the painting.** Sample the dominant mid-tone of the illustration (sky blue, canyon terracotta, meadow green), then darken it until it passes 4.5:1 on white. One accent only; the painting is where color lives, so the UI around it stays almost neutral.
- **Fonts:** a light, high-contrast serif for display + a quiet grotesk for everything else. Google: **Newsreader** (300/400, optical size on) or **Young Serif** / **Gloock** for display; **Hanken Grotesk** or **Onest** (400/500/600) for body and UI. An all-sans variant (one grotesk, display at 500) is fine for more corporate brands. Two families max.
- **Display:** H1 `clamp(40px,5.6vw,72px)` / weight 300–400 / `letter-spacing:-.02em` / line-height 1.08, `text-wrap:balance`, max 2 lines. Not giant: the painting is the spectacle. H2 `clamp(30px,3.6vw,44px)` same face. Optional: one word of the H1 in italic (Newsreader italic), never a gradient.
- **Body:** 16–17px / 1.6 / `--ink-2`, `max-width:60ch`. Eyebrow: 12px / 600 / uppercase / `letter-spacing:.08em` / `--ink-3`.
- **Radii:** 999px buttons and chips, 20px cards and mockups, 12px inner elements, 28px for the big hero frame. Use the squircle enhancement from `shared/polish.md` §4 on cards and mockups.
- **Buttons:** primary = solid `--ink`, white 15px/500 label, `padding:12px 22px`, `box-shadow:inset 0 1px 0 rgb(255 255 255/.12),0 1px 2px rgb(16 24 40/.2)`; hover = background lightens to `#1D2939`. Secondary = white, `1px solid var(--line)`, `--ink` label. Sentence case. On the painting, the primary button can be white with `--ink` text if it reads better.

## Signature pieces

1. **Painted scene hero.** Full-bleed illustration (recipe below) behind a centered H1 + subcopy + two buttons, all placed in the calm sky area. The product UI floats on the lower half of the painting as a white card (`--shadow-float`, 20px radius), with up to two small satellite cards overlapping its edges (a status toast, a calendar slot, a "call answered" chip). The painting's bottom dissolves into `--page` so the next section starts without a hard edge.
2. **Real UI, simplified.** The floating cards are built in HTML/CSS from the real product (table rows with status pills, a chat turn, a booking slot), 60–80% of real density, real-sounding data. See `shared/product-proof.md` for the mini-UI patterns.
3. **Logo grid, not marquee.** Customer or "works with" logos in a static grid of hairline cells (`border:1px solid var(--line)`, 6 columns desktop / 3 mobile), grayscale at 55% opacity, full color on hover. Calmer than a marquee and reads as audited. Real logos only (`shared/logos.md`).
4. **Tabbed showcase.** "Build / Run / Improve" style tabs (pill segmented control, active tab = white pill with `--shadow-soft`) above one large card: illustration-tinted panel on one side with a floating UI fragment, two to four short feature blocks below. Tabs crossfade (250 ms), no slide.
5. **Feature cards with painted crops.** Three cards whose top half is a crop of the same painting (different area of it), each with one floating UI fragment on it; title + one line below. Same image language everywhere (`shared/polish.md`: one image language).
6. **One dark trust band.** A single `--ink` section (radius 28px, inset from the page edges) with a white serif heading ("Your customers' data stays yours."), two lines of plain facts, and line-icon certification marks: only certifications the company actually holds.
7. **Closing scene.** The final CTA reprises the painting: a different crop or time of day (hero = morning, close = golden hour). This is the page's end peak (`shared/principles.md` §4, peak-end).

## The painted scene

### With image generation

Generate one wide master painting (at least 2400×1400) and crop it for the hero, feature cards and close. Prompt template:

```
Hand-painted [watercolor / gouache / soft anime-background] landscape, [scene tied to the product's world: rolling green hills with a small path / sunlit canyon / calm coastline / meadow with wildflowers], soft morning light, airy pale [blue] sky with a few large soft clouds.
Composition: very low horizon, the top 55% is open calm sky with no objects (text will sit there), detail and color concentrated in the bottom third and the far left and right edges, gentle depth with atmospheric haze.
Palette: [sky #CFE3F5 to #EAF2FA], muted greens, warm highlights, low contrast, no pure black.
No people, no text, no buildings with signage, no logos, no frame, no vignette.
```
Then a second pass at golden hour for the closing section ("same scene, golden-hour light, warmer sky"). Tie the scene to the product when you can (a call-center AI → a quiet coastline with a lighthouse; a finance tool → a clear canyon trail; a project tool → a path through hills), but keep it a landscape, not a metaphor diagram.

### CSS layers (both with and without a generated image)

```css
.scene{position:relative;isolation:isolate;padding:140px 24px 0;text-align:center;overflow:hidden}
.scene-bg{position:absolute;inset:0;z-index:-1;background:url(hero.webp) center 70%/cover no-repeat;
  -webkit-mask-image:linear-gradient(#000 70%,transparent);mask-image:linear-gradient(#000 70%,transparent)}
.scene h1{color:var(--ink)}                    /* check contrast on the actual sky crop; add a soft halo if needed: */
.scene .halo{position:absolute;inset:8% 20% auto;height:40%;z-index:-1;background:radial-gradient(closest-side,rgb(251 250 247/.7),transparent);filter:blur(20px)}
.scene .ui{position:relative;max-width:980px;margin:56px auto 0;border-radius:20px;background:var(--card);box-shadow:var(--shadow-float)}
.scene .sat{position:absolute;border-radius:14px;background:#fff;box-shadow:var(--shadow-float);padding:12px 14px;font-size:13px}
@media (prefers-reduced-motion:no-preference){
  @supports (animation-timeline: scroll()){
    .scene-bg{animation:drift linear both;animation-timeline:scroll();animation-range:0 600px}
    @keyframes drift{to{transform:translateY(40px) scale(1.03)}}
  }
}
```
Keep `background-position` around `center 70%` so the busy bottom of the painting stays visible behind the UI and the calm sky sits behind the headline.

### Fallback without image generation

Never leave the hero as a flat gradient. Build a simple scene in SVG: a sky gradient, three overlapping hill paths in muted greens (farthest = lightest and bluest, for atmospheric depth), and three or four large blurred white ellipses as clouds. Add the noise overlay from `shared/light.md` at 3–4% opacity so it reads painted rather than vector.

```html
<svg class="scene-bg" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE3F5"/><stop offset=".7" stop-color="#EEF4F8"/></linearGradient>
  <filter id="soft"><feGaussianBlur stdDeviation="24"/></filter></defs>
  <rect width="1440" height="800" fill="url(#sky)"/>
  <g filter="url(#soft)" fill="#fff" opacity=".85"><ellipse cx="260" cy="190" rx="220" ry="60"/><ellipse cx="1180" cy="140" rx="260" ry="70"/><ellipse cx="760" cy="260" rx="180" ry="44"/></g>
  <path d="M0 560 C240 500 420 520 640 560 S1080 620 1440 540 V800 H0Z" fill="#B9CFB0"/>
  <path d="M0 640 C300 580 520 600 760 650 S1180 700 1440 620 V800 H0Z" fill="#9DBB86"/>
  <path d="M0 720 C260 680 560 690 820 730 S1240 760 1440 700 V800 H0Z" fill="#7FA36A"/>
</svg>
```
Tint the three greens toward the accent family if the accent isn't blue/green (canyon: `#E8C3A0 / #D99B6C / #B8714A`).

## Motion

Quiet. Hero copy fades up 12px (500 ms, ease-out, 80 ms stagger); floating cards follow 150 ms later; satellites settle with a 6px drift. Sections fade up once on enter. The painting drifts a little with scroll (above). No scroll-fill text, no marquees, no counters unless the number is the point, no smooth-scroll library needed. All of it off under `prefers-reduced-motion`.

## Page rhythm

painted hero with floating UI → logo grid → case-study cards (two big photo/illustration cards with a "Watch story" link, only with real customers) → tabbed showcase → three painted feature cards → dark trust band → testimonials as plain quote cards (real only) → pricing (if any) → FAQ → closing painted scene with CTA → calm footer. Backgrounds: `--page` with one `--page-2` band and the one dark band. Section padding 112–144px desktop.

## Don'ts specific to this direction

- No glows, neon, glass blur (except the nav), or gradient text. Light comes from the painting and soft shadows.
- Don't put UI cards over the sky area where the headline is, and never put body text directly on the painting.
- One painting style per page. Don't mix a watercolor hero with 3D renders or stock photos in features.
- No people in the painting unless the user supplies real photos; painted faces drift uncanny fast.
- Don't let the accent creep into big fills. The navy-ink primary button carries the action; the accent marks links, the active tab and one highlight per section at most.
