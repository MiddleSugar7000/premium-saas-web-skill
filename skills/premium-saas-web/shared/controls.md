# Controls and patterns: choosing the part that fits

A page looks dated when its controls are the browser's defaults with a border, and generated when they are the same kit everyone uses. Both come from choosing a component before knowing the job. This file is about choosing. The movement is in `shared/smooth.md`.

## Think in this order

1. **What is the person doing?** Reading, comparing, choosing, adjusting, committing. Reading wants open text, comparing wants things side by side, adjusting wants an immediate result, committing wants certainty.
2. **What changes when they act?** That one thing moves. The frame around it stays still.
3. **What is the plainest control that shows the change?** Start from the native element and restyle it. Add more only when it can't do the job.
4. **What would this trade call it, and in what units?** Real words, units and defaults do more for "made for this" than any styling: *Net 14*, *27% áfa*, *cone 6*, *until someone approves*.
5. **Could the same part sit on a rival's page?** Then change its content, its scale or its place, not its corner radius.

*Worked example.* "The user picks a due date." Default: a date input. But people who send invoices think "in two weeks", not "9 January". So the control is three answers (8, 15, 30 days) with the resulting date written beside them, and the calendar for exceptions. For a pottery studio the same question becomes "next glaze firing", and for a server log "last hour". One line of thought, three different controls.

## Fields that feel current

A field is a **surface you write on**, not a box with an outline. Tone at rest, clear ring on focus, unit inside, label always visible. Large enough to be the subject when the form is the hero (48–56px high, 16–18px text).

```html
<label class="f"><span>Net price</span><span class="in"><input inputmode="numeric" value="120 000"><em>Ft</em></span></label>
<label class="f"><span>VAT</span><span class="in"><select data-pick><option>27%</option><option>5%</option><option>Exempt</option></select></span></label>
<div class="f"><span id="q">Hours</span><span class="in step" role="group" aria-labelledby="q"><button type="button" aria-label="One less">−</button><input inputmode="numeric" value="3" aria-labelledby="q"><button type="button" aria-label="One more">+</button></span></div>
<div class="f"><span id="d">Due</span><span class="picks" role="group" aria-labelledby="d"><button type="button" aria-pressed="false">8 days</button><button type="button" aria-pressed="true">15 days</button><button type="button" aria-pressed="false">30 days</button></span></div>
```
```css
.f{display:grid;gap:8px;font-size:14px;color:var(--fg-2)}
.in{display:flex;align-items:center;gap:8px;height:52px;padding:0 16px;border-radius:12px;background:var(--field,var(--bg-2));color:var(--fg);font-size:17px;
  box-shadow:inset 0 0 0 1px transparent;transition:background var(--quick),box-shadow var(--quick)}
.in:hover{background:var(--field-2,var(--bg-3))}
.in:focus-within{background:var(--bg);box-shadow:inset 0 0 0 2px var(--accent)}
.in input,.in select{flex:1;min-width:0;width:100%;height:100%;border:0;outline:0;background:none;color:inherit;font:inherit;font-variant-numeric:tabular-nums}
.in em{font-style:normal;color:var(--fg-2)}
.step{padding:0 4px;gap:0}.step input{text-align:center}
.step button{width:44px;height:44px;border:0;border-radius:9px;background:none;color:inherit;font-size:20px;cursor:pointer;transition:background var(--quick)}.step button:hover{background:var(--bg)}
.picks{display:flex;gap:6px}.picks button{flex:1;height:52px;border:0;border-radius:12px;background:var(--field,var(--bg-2));color:var(--fg);font:inherit;font-size:16px;cursor:pointer;transition:background var(--move),color var(--move)}
.picks [aria-pressed=true]{background:var(--fg);color:var(--bg)}
```
The VAT field uses the menu below. Errors sit under the field in words that say what to do. Sums update as you type, in `tabular-nums`, and only the changed figure moves.

**The form as a hero** (invoice, booking, quote). Three different answers to the same brief:
- *The document is the form.* People write straight onto the sheet the customer will get. Fields show themselves on hover and focus.
- *Ask one thing, build the rest.* A single sentence with fillable parts ("Bill **Kovács Kft.** for **3 hours** at **15 000 Ft**"), and the invoice assembles beside it.
- *Compact fields, large result.* The controls are small, the result is the big thing and changes live.

## Choosing from a list: always your own menu

**Never let the browser draw the open list.** The system menu (white box, blue row, tiny text) breaks any design the moment someone clicks, and a styled closed field makes the contrast worse. This holds for every `<select>`, also an invisible one laid over custom text, and for `<datalist>`. `appearance:base-select` isn't enough either: browsers without it fall back to the system menu.

First ask whether it needs a menu at all: 2–4 short options are better as a sliding choice (`smooth.md`). For the rest, keep the `<select data-pick>` in the HTML, so forms and pages without JavaScript work, and let this replace it. The value, `change` event and label stay the same.

```css
.pick-btn{display:inline-flex;align-items:center;justify-content:space-between;gap:.5em;border:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer}
.pick-btn::after{content:"";flex:none;width:8px;height:8px;margin:-4px 4px 0;border:solid currentColor;border-width:0 1.5px 1.5px 0;rotate:45deg;transition:rotate var(--move) var(--ease),translate var(--move) var(--ease)}
.pick-btn[aria-expanded=true]::after{rotate:225deg;translate:0 4px}
.in .pick-btn{flex:1;height:100%;outline:0}
.pick-list{position:fixed;inset:auto;margin:0;padding:6px;border:0;border-radius:14px;overflow:auto;overscroll-behavior:contain;background:var(--menu,var(--bg));color:var(--fg);font-size:17px;line-height:1.35;
  box-shadow:0 0 0 1px var(--line,rgb(0 0 0/.08)),0 18px 48px -12px rgb(0 0 0/.35);opacity:0;translate:0 var(--from,-6px);
  transition:opacity var(--quick),translate var(--move) var(--ease),display var(--move) allow-discrete,overlay var(--move) allow-discrete}
.pick-list:popover-open{opacity:1;translate:0 0}
@starting-style{.pick-list:popover-open{opacity:0;translate:0 var(--from,-6px)}}
.pick-list [role=option]{display:flex;align-items:center;justify-content:space-between;gap:24px;min-height:44px;padding:8px 12px;border-radius:9px;cursor:pointer}
.pick-list .pick-at{background:var(--menu-on,var(--bg-2))}
.pick-list [aria-selected=true]::after{content:"";flex:none;width:6px;height:11px;margin:-3px 3px 0;border:solid currentColor;border-width:0 1.75px 1.75px 0;rotate:45deg}
.pick-list [aria-disabled=true]{opacity:.45;cursor:default}
```
```js
document.querySelectorAll('select[data-pick]').forEach((s, n) => {
  const el = (t, a) => { const e = document.createElement(t); for (const k in a) e.setAttribute(k, a[k]); return e; }, id = 'pick' + n;
  const name = s.getAttribute('aria-label') || [...s.labels].map(l => { const c = l.cloneNode(true); c.querySelectorAll('select').forEach(x => x.remove()); return c.textContent.trim(); }).join(' ');
  const b = el('button', { type: 'button', class: 'pick-btn', role: 'combobox', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', 'aria-controls': id, 'aria-label': name });
  const list = el('div', { id, class: 'pick-list', role: 'listbox', popover: 'manual', 'aria-label': name }), text = b.appendChild(el('span', {}));
  const items = [...s.options].map((o, i) => { const e = list.appendChild(el('div', { role: 'option', id: id + '-' + i, 'aria-disabled': o.disabled })); e.textContent = o.label; return e; });
  let at = 0, typed = '', last = 0; const isOpen = () => list.matches(':popover-open');
  const sync = () => { text.textContent = s.selectedOptions[0]?.label || ''; b.disabled = s.disabled; items.forEach((e, i) => e.setAttribute('aria-selected', i === s.selectedIndex)); };
  const move = i => { items[at]?.classList.remove('pick-at'); at = i; items[i].classList.add('pick-at'); items[i].scrollIntoView({ block: 'nearest' }); b.setAttribute('aria-activedescendant', items[i].id); };
  const step = d => { let i = at; do i += d; while (items[i] && s.options[i].disabled); if (items[i]) move(i); };
  const place = () => { const r = (b.closest('.in') || b).getBoundingClientRect(), under = innerHeight - r.bottom - 20, up = under < Math.min(list.scrollHeight, 240) && r.top > under;
    list.style.minWidth = Math.min(r.width, 420, innerWidth - 24) + 'px'; list.style.maxWidth = innerWidth - 24 + 'px'; list.style.maxHeight = Math.min(380, up ? r.top - 20 : under) + 'px';
    list.style.left = Math.max(12, Math.min(r.left, innerWidth - list.offsetWidth - 12)) + 'px'; list.style.top = (up ? r.top - list.offsetHeight - 8 : r.bottom + 8) + 'px'; list.style.setProperty('--from', up ? '6px' : '-6px'); };
  const open = () => { b.focus(); list.showPopover(); b.setAttribute('aria-expanded', 'true'); place(); move(Math.max(0, s.selectedIndex)); };
  const close = () => { if (!isOpen()) return; list.hidePopover(); b.setAttribute('aria-expanded', 'false'); b.removeAttribute('aria-activedescendant'); };
  const choose = i => { if (s.options[i].disabled) return; const c = i !== s.selectedIndex; s.selectedIndex = i; sync(); close(); if (c) for (const t of ['input', 'change']) s.dispatchEvent(new Event(t, { bubbles: true })); };
  b.onclick = () => isOpen() ? close() : open();
  b.onblur = close;
  document.addEventListener('pointerdown', e => { if (!b.contains(e.target) && !list.contains(e.target)) close(); });      // Safari doesn't focus a clicked button
  b.onkeydown = e => { const k = e.key, o = isOpen();
    if (k === 'Tab') { if (o) choose(at); return; }
    if (k === 'Escape') { if (o) { e.preventDefault(); close(); } return; }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' '].includes(k)) { e.preventDefault();
      if (!o) open(); else if (k === 'Enter' || k === ' ') choose(at); else if (k === 'Home') { at = -1; step(1); } else if (k === 'End') { at = items.length; step(-1); } else step(k === 'ArrowDown' ? 1 : -1); return; }
    if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { typed = e.timeStamp - last > 700 ? k : typed + k; last = e.timeStamp; if (!o) open(); const i = [...s.options].findIndex(x => !x.disabled && x.label.toLowerCase().startsWith(typed.toLowerCase())); if (i >= 0) move(i); } };
  list.onpointerdown = e => e.preventDefault();                       // focus stays on the button
  list.onpointermove = e => { const i = items.indexOf(e.target); if (i >= 0 && i !== at && !s.options[i].disabled) move(i); };
  list.onclick = e => { const i = items.indexOf(e.target); if (i >= 0) choose(i); };
  addEventListener('scroll', e => { if (isOpen() && e.target !== list) place(); }, { passive: true, capture: true }); addEventListener('resize', () => isOpen() && place());
  s.addEventListener('change', sync); s.form?.addEventListener('reset', () => setTimeout(sync));
  s.before(b); s.hidden = true; s.style.display = 'none'; (s.closest('dialog') || document.body).append(list); sync();
});
```
Set `--menu` one clear step lighter than the page on dark grounds. Menu text stays at reading size (16–18px) even when the field sits in a headline. If a script changes `s.value`, dispatch `change` so the label follows. With more than about 12 options add a search field, and in React use the project's listbox (Base UI, Radix, React Aria).

## Showing several features

See the table in `directions/quiet-precision/style.md` ("Showing several features"). It applies to every direction. The strongest default is **a list beside one large stage**, but it only works when the stage is full: real content, large enough to read, with a different *kind* of view per item (a thread, a calendar, a document), not three rows in the same grey panel. With only two features, compare them. With unrelated features, don't force them into one window.

Other shapes to consider: *before and after in one frame* (messy email → finished invoice), *one record followed through the day*, *a sentence whose words open the feature they name*, *a control that changes the whole scene*.

## Questions

| The answers are… | Form |
|---|---|
| 3–5 short objections | open, in large type, no clicks. Question in ink, answer in the second grey |
| something the product can show | the question list drives a stage where the product answers |
| about one object (invoice, contract, box) | notes pinned to that object, each at the part it concerns |
| 6–15, mixed | topic filter with sliding selection, rows that open smoothly |
| long and legal | index left, reading pane right |

Word them as a sceptic would: "What if I make a mistake on an invoice I've already sent?" not "Is it easy to use?"

## Smaller parts

- **Pricing:** raise the recommended plan by surface (a solid ink card on a light page), not by a glowing border and badge. Yearly/monthly slides, the figure changes in place, and the billing terms stand next to the number. One plan needs no grid.
- **Button with a state:** fix its width for the longest label, swap the label inside (*Send → Sending → Sent*), announce it with `aria-live="polite"`.
- **Undo beats "Are you sure?"** for anything reversible: a short message with *Undo* that doesn't take the focus.
- **Menus and phone navigation:** native `popover` and `<dialog>`, which already handle Escape, focus and layering. The main action stays outside the menu.
- **Waiting:** placeholders in the final shape and height, only where something really loads.
- **Expandable rows** for history, changelogs and lists where one extra line of detail is enough.

## Parts that now read as generated

Beams travelling along borders, sparkles, meteors, starfields, magnetic or tilting cards, logo marquees, count-up stats, text that types itself in the headline, a command palette on a page with four headings. If removing it makes the page clearer, remove it.

## In a React project

Use what the project already has. Starting fresh:

| Need | Look at |
|---|---|
| unstyled, accessible behaviour to design on | Base UI, Radix, React Aria (best for dates, numbers, languages), Ark UI (also Vue, Svelte, Solid) |
| source you own and restyle | shadcn/ui |
| one thing done well | NumberFlow (figures), Sonner (messages), cmdk (command menu), Motion (shared layout, springs) |

The library gives behaviour, never the look: a page in default shadcn styling is as recognisable as a template. Restyle surface, size and type from your own tokens. Animate UI and React Bits carry a Commons Clause: fine inside a finished site, not for redistribution as components. Check the current version, licence and docs before installing.
