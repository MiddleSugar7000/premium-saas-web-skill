# First screen: structures and grounds

The first screen has one dominant subject, one short headline, one action, and usually nothing else. **On a quiet page (SKILL.md step 3) that subject may be the headline itself, or a product window under it; use rows 1, 3, 4, 6 or 7 and the forms in `directions/quiet-precision/style.md`.** Rows 2, 5 and 8 are for scenic pages. Pick a structure by what the product *is*, then change its material, crop and scale until it belongs to this brief.

## Structures

| # | Structure | What fills the screen | Fits | Fails when |
|---|---|---|---|---|
| 1 | **Use it here** | The product's own input (prompt box, upload, dial, search) at a size you can't miss, with 3–4 starting examples | AI tools, generators, calculators, search | the box does nothing or just links to sign-up |
| 2 | **Living ground** | A full-bleed moving or painted scene; words anchored to an edge or corner | Brand-led, atmospheric, agencies, AI labs | the scene is an abstract glow with no link to the product |
| 3 | **One object** | A single thing from the buyer's world, cropped large, that changes when touched or scrolled | Tools that replace a thing, hardware, finance, ops | the object is small in an empty field |
| 4 | **The product at work** | The real UI, large, playing one task from start to result | Workflow, collaboration, dev tools | it is a dashboard nobody can read |
| 5 | **Before → after** | The mess and the result in one frame, with a divider, a drag or a scroll between them | Automation, editing, cleanup | both halves look equally tidy |
| 6 | **Type is the picture** | A sentence at poster size, with the product inside, behind or between the letters | Strong claims, studios, editorial | the sentence could be anyone's |
| 7 | **On your desk** | A real desktop, phone or browser edge running off the screen, with the app in its natural place | Menu-bar apps, extensions, mobile apps | a floating phone at a tilt with a glow |
| 8 | **A place** | A scene with depth (room, street, counter, landscape) where the product's moments happen | Local, health, travel, non-technical buyers | stock-photo people with laptops |

**Give the product a home (row 7).** A panel cut out of its surroundings shows *features*. The same panel in its place shows *a moment*, and that is what makes a small app likeable. What to put in the scene, with a clipboard manager as the example:
- **The place, cropped with confidence:** a laptop wider than its column, running off the left edge. Not a complete little laptop in the middle.
- **An atmosphere that belongs to the brand:** a simple painted wallpaper in two or three tones of its colour. This is where the page's colour lives, so the rest can stay calm.
- **Someone's half-finished task:** a message to Sam that says "Dinner's sorted! Here's everything:" and then a blinking cursor. The viewer sees what is missing.
- **The product finishing it:** click a clip and it lands in that message. Cause and effect in one frame.
- **One human touch:** a short handwritten note with an arrow ("go on, click one"), or the app's icon above the headline. One or two, not all of them.

Same thinking elsewhere: a recipe app is a phone propped against a flour bag, mid-step, with the timer running. A focus timer is a desk at dusk, one window left open. A browser extension is a real, messy tab bar that it tidies. Change the place, the hour, the crop and the side to suit the product: the laptop on the left is an example, not a layout.

**Draw the edge of the place.** Loose windows over a gradient, blobs or a pattern are still floating panels: that version came out of this skill once and read as a template again. The bezel of the laptop, the rim of the phone or the lip of the desk is what turns a backdrop into somewhere. Then let the scene take the larger share of the width and the headline the smaller.

**Test:** cover the headline. Can you still tell what the product does *and* when you'd want it? If you only see a list in a white box, it has no home yet.

The rows are starting points. A structure that comes out of your own style (`own-style.md`) may replace any of them if it keeps one dominant subject and a clear action.

Three concepts must come from three different rows. Combining two is fine when one clearly dominates (1 on 2 is common right now: a prompt box over a painted ground. It is common, so the ground and the examples have to carry something specific).

**Composition**
- Centred-over-centred is the habit. Try the headline bottom-left with the action bottom-right, a column against one edge, or words in the calm area of the scene.
- The headline is at most ~8 words over 1–3 lines. Subcopy is one sentence. One filled button, and at most one quiet text link.
- No badge above the headline. All words at full strength: don't grey out half of it.
- Scenic: the dominant subject covers at least half of the screen, or bleeds off an edge.
- Quiet: empty space is part of the composition. Large type on a flat ground is finished when the sentence is specific, the spacing exact, and the next scene shows at the fold. Don't add an object to fill room.
- **Never stack supports.** A demo *and* examples *and* a note *and* an illustration around one headline is four subjects. Keep the best, move the rest to the next scene.
- Show the edge of the next scene at 1440×900, so the page visibly goes on.

**Phone.** Compose it again, don't shrink it. Choose the one crop or state that tells the story at 390 px, put the words in the free area, and keep the action within the first screen.

## Use it here: a demo that earns its place

- Let a visitor get a result without an account. Handle a few inputs for real in JS, or run a prepared example and label it "Sample run".
- Examples are tasks from the buyer's day ("Move Friday's 3 pm to a free slot"), not "Summarize a document".
- Show the work as it happens and end on a finished artefact: the booked slot, the filed invoice, the diff.
- Reserve the result's space up front, so nothing jumps. The empty state must look finished too.
- Give the field a visible label or `aria-label`, submit on Enter, and announce the result with `aria-live="polite"`.

## Living ground: painted, without a library

A full-bleed surface that looks like pigment or cloth, not a gradient blob. Take the four colours from the concept (a dusk, a material, a place). About 2 KB, no dependencies. It draws one still frame first and moves slowly after that.

```html
<section class="hero"><canvas class="ground" aria-hidden="true"></canvas><div class="hero-copy">…</div></section>
```
```css
.hero{position:relative;isolation:isolate;min-height:100svh;overflow:hidden;
  background:linear-gradient(160deg,#2b1b2e,#7a3b2c 60%,#d98f4e)}      /* fallback in the same four colours */
.ground{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
```
```js
(() => {
  const cv = document.querySelector('.ground'), gl = cv.getContext('webgl', { antialias: false });
  if (!gl) return;                                                         // the CSS ground stays
  const PALETTE = ['#2b1b2e', '#7a3b2c', '#d98f4e', '#f1d3a1'];             // dark → light
  const frag = `precision highp float; uniform vec2 r; uniform float t; uniform vec3 c[4];
    float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
    float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    float fbm(vec2 p){ float v=0.,a=.5; for(int i=0;i<4;i++){ v+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return v; }
    void main(){ vec2 p=gl_FragCoord.xy/r.y; float a=r.x/r.y;
      vec2 w=vec2(fbm(p*1.4+t*.03),fbm(p*1.4+7.3-t*.02));                   // slow folds
      float f=fbm(p*1.1+w*1.9);
      float ang=(f-.5)*3.2; vec2 d=vec2(cos(ang),sin(ang));                 // brush follows the folds
      float brush=n(vec2(dot(p,d)*7.,dot(p,vec2(-d.y,d.x))*150.));
      float v=clamp(f*1.25+(1.-p.y)*.35-.28+(brush-.5)*.11,0.,1.);          // lighter toward the bottom
      vec3 k=mix(c[0],c[1],smoothstep(.12,.42,v)); k=mix(k,c[2],smoothstep(.4,.7,v)); k=mix(k,c[3],smoothstep(.72,1.,v));
      gl_FragColor=vec4(k+(h(gl_FragCoord.xy)-.5)*.035,1.); }`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, frag)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.remove(); return; }
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = k => gl.getUniformLocation(pr, k);
  gl.uniform3fv(U('c'), PALETTE.flatMap(x => [1,3,5].map(i => parseInt(x.slice(i, i+2), 16) / 255)));
  const uR = U('r'), uT = U('t'), still = matchMedia('(prefers-reduced-motion: reduce)');
  let on = true, paused = false, raf = 0, last = 0;
  const draw = ms => { gl.uniform1f(uT, 20 + ms / 1000); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const size = () => { const s = Math.min(devicePixelRatio, innerWidth < 768 ? 1 : 1.25);
    cv.width = cv.clientWidth * s; cv.height = cv.clientHeight * s; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(uR, cv.width, cv.height); draw(last); };
  const loop = ms => { raf = 0; if (!on || paused || still.matches) return; if (ms - last > 33) draw(last = ms); raf = requestAnimationFrame(loop); };  // 30 fps is plenty
  const go = () => { if (!raf) raf = requestAnimationFrame(loop); };
  new ResizeObserver(size).observe(cv);
  new IntersectionObserver(([e]) => { on = e.isIntersecting; go(); }).observe(cv);
  document.querySelector('[data-pause]')?.addEventListener('click', e => { paused = !paused; e.currentTarget.setAttribute('aria-pressed', paused); go(); });
})();
```
Tune it by eye: the `150.` is brush fineness, `1.9` is how much it folds, `.35` is the light at the bottom. Put type on the darkest or calmest part, and check its contrast in the screenshot. Move the light if it fails; a blurred dark box behind the text is the last resort.

**Variant: daylight through a window.** For light, calm pages. Sun and leaf shadows move across a desk or wall, and real HTML objects lie on it with shadows falling the same way. Keep the setup code, replace `fbm` and `main`, and use two tones close in lightness so dark text stays readable everywhere:

```glsl
float leaf(vec2 p){ float v=0.; for(int i=0;i<3;i++){ float a=float(i)*1.1+.5; vec2 d=vec2(cos(a),sin(a));
  vec2 q=vec2(dot(p,d)*3.,dot(p,vec2(-d.y,d.x))*9.)+float(i)*17.; q.x+=sin(t*.5+float(i))*.12; q.y+=sin(t*.37+q.x*.6)*.35;
  v+=smoothstep(.46,.78,n(q)); } return clamp(v,0.,1.); }
void main(){ vec2 p=gl_FragCoord.xy/r.y, q=vec2(p.x+p.y*.55,p.y+p.x*.16), g=vec2(fract(q.x/.46+.1),fract(q.y/.5+.12));
  float b=.07+.06*p.x, L=smoothstep(.05,.05+b,g.x)*smoothstep(1.,1.-b,g.x)*smoothstep(.04,.04+b,g.y)*smoothstep(1.,1.-b,g.y);
  L*=1.-.62*leaf(q*1.25);
  gl_FragColor=vec4(mix(c[0],c[1],L*.88)+(h(gl_FragCoord.xy)-.5)*.018,1.); }   // c[0] shadow, c[1] sunlit, e.g. #b8cdc9, #f8f7e5
```

A ground alone isn't an idea. Put the product or an object *in* it, take the light from it, or let it change with the product's state (listening, working, done).

## Video ground

- Use footage the user owns, generated for this page, or licensed. Never hotlink a video from a template or another site.
- `autoplay muted loop playsinline`, a `poster` of the first frame with the same crop, `preload="metadata"`, under ~4 MB for 1080p, and a smaller file for phones.
- A visible pause button. With reduced motion, show only the poster.
- Pick footage with one moving subject and a calm area for words. If the loop has a visible seam, cross-fade the ends in the file.

## Entrance

One staged entrance, about a second in total: the ground is there from the first frame, then the headline, then the action, then the subject finishes its first state. Same easing throughout (`cubic-bezier(.16,1,.3,1)` suits it). The headline must be readable within half a second, and text never waits for a video or a canvas.
