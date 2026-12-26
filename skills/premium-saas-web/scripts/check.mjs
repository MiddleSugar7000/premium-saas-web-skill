#!/usr/bin/env node
// Renders a page at four widths, saves screenshots, reports FAIL (broken) and WARN (weak or generic).
// Usage: node check.mjs <file.html | http://localhost:3000> [--out shots] [--json]
//        node check.mjs <url> --capture app.png [--size 1280x800] [--only "css selector"]   one sharp picture, no check
// Needs Node 22+ and an installed Chrome, Edge or Chromium. No npm packages. Exit code 1 if anything FAILs.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Git Bash sometimes passes /c/Users/... unconverted, which Windows would read as C:\c\Users\...
const args = process.argv.slice(2).map(a => process.platform === 'win32' ? a.replace(/^\/([a-z])\//i, '$1:/') : a);
const flag = n => { const i = args.indexOf(n); return i < 0 ? null : args.splice(i, 2)[1]; };
const out = resolve(flag('--out') || 'shots');
const capture = flag('--capture'), size = (flag('--size') || '1440x900').split('x').map(Number), only = flag('--only');
const json = args.includes('--json');
const target = args.find(a => !a.startsWith('--'));
if (!target) { console.error('Usage: node check.mjs <file.html | url> [--out shots] [--json]'); process.exit(2); }
if (typeof WebSocket === 'undefined') { console.error('Node 22 or newer is required.'); process.exit(2); }
const isUrl = /^https?:/.test(target);
if (!isUrl && !existsSync(target)) { console.error('Not found: ' + target); process.exit(2); }
const url = isUrl ? target : pathToFileURL(resolve(target)).href;

const env = process.env;
const browser = [
  env.CHROME_PATH,
  ...[env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA].filter(Boolean)
    .flatMap(d => [join(d, 'Google/Chrome/Application/chrome.exe'), join(d, 'Microsoft/Edge/Application/msedge.exe')]),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge',
].find(p => p && existsSync(p));
if (!browser) { console.error('No Chrome or Edge found. Set CHROME_PATH.'); process.exit(2); }

const sleep = ms => new Promise(r => setTimeout(r, ms));
const VIEWS = [[1440, 900], [768, 1024], [390, 844], [320, 640]];

// ---------- runs inside the page ----------
function audit() {
  const res = [], W = innerWidth, H = innerHeight;
  const add = (level, id, msg, el) => res.push({ level, id, msg, el: el ? name(el) : '' });
  const name = e => {
    const t = (e.innerText || e.alt || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/)[0] : '') + (t ? ` "${t}"` : '');
  };
  const cs = e => getComputedStyle(e);
  const shown = e => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getBoundingClientRect().width > 1;
  const mock = e => !!e.closest('[aria-hidden=true],[inert]');
  const all = [...document.body.querySelectorAll('*')].filter(shown);
  const own = e => [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
  const text = all.filter(e => own(e).length > 1 && !e.closest('svg,script,style'));
  const top = e => e.getBoundingClientRect().top + scrollY;

  // --- broken ---
  const de = document.documentElement;
  scrollTo({ left: 9999, behavior: 'instant' }); const slid = Math.max(scrollX, document.body.scrollLeft); scrollTo({ left: 0, behavior: 'instant' });
  if (slid > 1) {
    const worst = all.filter(e => e.getBoundingClientRect().right > W + 1)
      .sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right)[0];
    add('FAIL', 'overflow', `page is ${de.scrollWidth}px wide in a ${W}px window`, worst);
  }
  document.querySelectorAll('img').forEach(i => {
    if (i.complete && !i.naturalWidth) add('FAIL', 'broken-image', 'image did not load: ' + (i.getAttribute('src') || '').slice(0, 60), i);
    if (!i.hasAttribute('alt')) add('FAIL', 'alt', 'image has no alt attribute', i);
  });
  if (document.querySelectorAll('h1').length !== 1) add('FAIL', 'h1', `${document.querySelectorAll('h1').length} h1 elements, expected 1`);
  // Opacity is ignored on purpose: an invisible select over custom text still opens the system menu
  document.querySelectorAll('select:not([multiple]),input[list]').forEach(e => { const r = e.getBoundingClientRect(); if (r.width > 2 && r.height > 2 && !(e.size > 1) && cs(e).visibility !== 'hidden' && cs(e).pointerEvents !== 'none') add('FAIL', 'native-select', "opens the browser's own list: use the menu in shared/controls.md", e); });
  if (!de.lang) add('FAIL', 'lang', '<html> has no lang attribute');
  if (!document.querySelector('meta[name=viewport]')) add('FAIL', 'viewport', 'no viewport meta tag');

  // Headings in particular must not be cut. Elements that clip on purpose (ellipsis) are skipped.
  text.filter(e => /^(H[1-4]|P|A|BUTTON|LI|LABEL)$/.test(e.tagName) && !mock(e)).forEach(e => {
    const r = document.createRange(); r.selectNodeContents(e);
    const b = r.getBoundingClientRect();
    if (cs(e).textOverflow === 'ellipsis') return;
    const scroller = (() => { for (let n = e.parentElement; n && n !== document.body; n = n.parentElement) if (/auto|scroll/.test(cs(n).overflowX) || cs(n).animationName !== 'none') return true; return false; })();
    // Panels that slide in while scrolling are fine if they were fully inside at some point (marked by CUT)
    if (!scroller && b.width && !e.__whole && (e.__out || b.left < -2 || b.right > W + 2)) add('FAIL', 'cut-text', 'text runs outside the window', e);
    else if (/hidden|clip/.test(cs(e).overflowX) && e.scrollWidth > e.clientWidth + 2) add('FAIL', 'cut-text', 'text is cut by its own box', e);
  });

  // Contrast, only where the background is a plain colour. Colours go through a canvas so oklch() etc. work.
  const cx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
  const memo = new Map();
  const rgba = c => { if (!memo.has(c)) { cx.clearRect(0, 0, 1, 1); cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; memo.set(c, [d[0], d[1], d[2], d[3] / 255]); } return memo.get(c); };
  const lum = c => { const f = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
  const over = (f, b) => [0, 1, 2].map(i => f[i] * f[3] + b[i] * (1 - f[3]));
  // A canvas, image or video positioned behind the text makes the background unknown.
  const media = all.filter(e => /^(CANVAS|VIDEO|IMG|svg)$/i.test(e.tagName) || cs(e).backgroundImage !== 'none').map(e => [e, e.getBoundingClientRect()]);
  const ground = e => {
    const layers = [], r = e.getBoundingClientRect();
    for (let n = e; n; n = n.parentElement) {
      const s = cs(n); if (s.backgroundImage !== 'none') return null;
      const c = rgba(s.backgroundColor); if (c[3] > 0) layers.push(c);
      if (c[3] > .98) return layers.reduceRight((b, l) => over(l, b), [255, 255, 255]);
      // A sliding highlight lies behind the label as a separate, absolutely placed sibling
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      const slab = n.parentElement && [...n.parentElement.children].find(m => { if (m === n || m.textContent.trim() || cs(m).position !== 'absolute' || rgba(cs(m).backgroundColor)[3] < .98 || !m.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
        const b = m.getBoundingClientRect(); return b.left <= x && b.right >= x && b.top <= y && b.bottom >= y; });
      if (slab) return layers.reduceRight((b, l) => over(l, b), rgba(cs(slab).backgroundColor).slice(0, 3));
      if (media.some(([m, b]) => m !== n && n.parentElement?.contains(m) && !n.contains(m) && b.left < r.right && b.right > r.left && b.top < r.bottom && b.bottom > r.top)) return null;
    }
    return layers.reduceRight((b, l) => over(l, b), [255, 255, 255]);
  };
  let unknown = 0;
  text.forEach(e => {
    const s = cs(e); if (mock(e) || s.webkitTextFillColor === 'rgba(0, 0, 0, 0)' || e.closest(':disabled')) return;
    const g = ground(e); if (!g) { unknown++; return; }
    let o = 1; for (let n = e; n; n = n.parentElement) o *= +cs(n).opacity;
    const f = [...rgba(s.color)]; f[3] *= o;
    const [hi, lo] = [lum(over(f, g)), lum(g)].sort((a, b) => b - a), cr = (hi + .05) / (lo + .05);
    const px = parseFloat(s.fontSize), need = px >= 24 || (px >= 18.6 && +s.fontWeight >= 700) ? 3 : 4.5;
    if (cr < need - .05) add('FAIL', 'contrast', `contrast ${cr.toFixed(1)}:1, needs ${need}`, e);
  });

  // Buttons that move on hover
  const moves = r => ['transform', 'translate', 'scale', 'rotate'].some(p => { const v = r.style.getPropertyValue(p); return v && v !== 'none'; });
  const walk = rules => { for (const r of rules) {
    if (r.selectorText?.includes(':hover') && moves(r)) r.selectorText.split(',').filter(s => s.includes(':hover')).forEach(sel => {
      const host = sel.split(':hover')[0].replace(/::?[\w-]+(\([^)]*\))?$/, '').trim(); let hit = null;
      try { hit = [...document.querySelectorAll(host || '*')].find(e => e.matches('button,[role=button],a[class*=btn],a[class*=button],a[class*=cta]')); } catch { /* unusual selector */ }
      if (hit) add('FAIL', 'button-moves', 'button moves on hover: ' + sel.trim(), hit);
    });
    if (r.cssRules?.length) walk(r.cssRules);
  } };
  for (const sh of document.styleSheets) { try { walk(sh.cssRules); } catch { /* cross-origin */ } }

  // --- weak ---
  const small = text.filter(e => parseFloat(cs(e).fontSize) < 12 && !mock(e));
  if (small.length) add('WARN', 'tiny-text', `${small.length} texts under 12px`, small[0]);
  if (W < 768) all.filter(e => e.matches('button,[role=button],input:not([type=hidden]),select,a') && !mock(e)).forEach(e => {
    const r = e.getBoundingClientRect(); if (e.tagName === 'A' && cs(e).display === 'inline') return;
    if (r.height < 40) add('WARN', 'tap-target', `${Math.round(r.height)}px tall, aim for 44`, e);
  });
  const filled = all.filter(e => { if (!e.matches('button,[role=button],a') || mock(e)) return false;
    const r = e.getBoundingClientRect(), s = cs(e), c = rgba(s.backgroundColor);
    return r.top < H && r.bottom > 0 && r.height > 32 && r.width > 80 && parseFloat(s.fontSize) > 0 && c[3] > .9 && own(e) && (() => { const g = e.parentElement && ground(e.parentElement); return !g || Math.abs(lum(c) - lum(g)) > .15; })(); });
  if (filled.length > 2) add('WARN', 'many-buttons', `${filled.length} filled buttons on the first screen`, filled[1]);

  // A short line sitting directly above a heading, in smaller type
  const eyebrow = [...document.querySelectorAll('h1,h2')].filter(shown).filter(h => { const p = h.previousElementSibling;
    if (!p || !shown(p) || /^(H\d|NAV|IMG|FIGURE|UL)$/.test(p.tagName)) return false; const t = (p.innerText || '').trim();
    return t && t.length < 45 && p.getBoundingClientRect().height < 48 && parseFloat(cs(p).fontSize) <= 18; });
  if (eyebrow.some(h => h.tagName === 'H1')) add('WARN', 'badge', 'badge or label above the main headline', eyebrow.find(h => h.tagName === 'H1').previousElementSibling);
  if (eyebrow.length > 1) add('WARN', 'eyebrows', `${eyebrow.length} headings have a small label above them`, eyebrow.at(-1).previousElementSibling);

  const caps = text.filter(e => !mock(e) && cs(e).textTransform === 'uppercase' && parseFloat(cs(e).fontSize) < 16);
  if (caps.length > 2) add('WARN', 'caps-labels', `${caps.length} small uppercase labels`, caps[0]);
  const mono = text.filter(e => !mock(e) && /mono|courier|consolas|menlo/i.test(cs(e).fontFamily.split(',')[0]) && !e.closest('code,pre,kbd,samp'));
  if (mono.length > 2) add('WARN', 'mono-labels', `${mono.length} monospaced texts outside code`, mono[0]);
  const grad = text.filter(e => cs(e).webkitBackgroundClip === 'text');
  if (grad.length) add('WARN', 'gradient-text', `${grad.length} gradient texts`, grad[0]);
  const faded = [...document.querySelectorAll('h1 *')].filter(e => shown(e) && own(e) && e.closest('h1') && (+cs(e).opacity < .75 || rgba(cs(e).color)[3] < .75));
  if (faded.length) add('WARN', 'faded-headline', 'part of the headline is greyed out', faded[0]);

  // Rows of equal boxes: same parent, same size, each with a heading-like child
  let grids = 0;
  if (W > 1000) all.forEach(p => { const k = [...p.children].filter(shown); if (k.length < 3 || k.length > 12 || mock(p)) return;
    const b = k.map(e => e.getBoundingClientRect()), row = b.filter(r => Math.abs(r.top - b[0].top) < 4);
    if (row.length < 3 || row[0].width < 160 || row[0].height < 110) return;
    if (row.every(r => Math.abs(r.width - row[0].width) < 6 && Math.abs(r.height - row[0].height) < 6) && k.every(e => e.querySelector('h2,h3,h4,strong,b')) && k.every(e => (e.innerText || '').trim().length < 400)) { grids++; if (grids === 2) add('WARN', 'card-grids', 'second row of equal cards on the page', p); } });

  // The outlined-box grid: several large boxes told apart from the page by a thin line only
  if (W > 1000) { const box = all.filter(e => { const r = e.getBoundingClientRect(); if (mock(e) || r.width < 280 || r.width > W * .75 || r.height < 180 || e.matches('input,textarea,button')) return false;
      const s = cs(e), line = parseFloat(s.borderTopWidth) === 1 && parseFloat(s.borderLeftWidth) === 1 && rgba(s.borderTopColor)[3] > .03 || /(^|\s)0px 0px 0px 1px/.test(s.boxShadow);
      if (!line) return false; const c = rgba(s.backgroundColor), g = e.parentElement && ground(e.parentElement); return !g || c[3] < .1 || Math.max(...[0, 1, 2].map(i => Math.abs(c[i] - g[i]))) < 14; });
    const by = new Map(); box.forEach(e => by.set(e.parentElement, (by.get(e.parentElement) || 0) + 1));
    if ([...by.values()].some(n => n > 2)) add('WARN', 'outlined-cards', 'three or more boxes separated from the page only by a 1px line', box[0]); }

  const fonts = new Set(text.filter(e => !mock(e)).map(e => cs(e).fontFamily.split(',')[0].replace(/["']/g, '')));
  if (fonts.size > 3) add('WARN', 'fonts', 'typefaces: ' + [...fonts].join(', '));
  const radii = new Set(all.filter(e => !mock(e)).map(e => parseFloat(cs(e).borderTopLeftRadius)).filter(r => r > 0 && r < 60));
  if (radii.size > 5) add('WARN', 'radii', 'corner radii: ' + [...radii].sort((a, b) => a - b).join(', '));

  text.filter(e => /^(P|LI|DD)$/.test(e.tagName) && own(e).length > 120).forEach(e => { const r = document.createRange(); r.selectNodeContents(e);
    const lines = new Set([...r.getClientRects()].map(x => Math.round(x.top / 6))).size, n = own(e).length / Math.max(1, lines);
    if (lines > 1 && n > 85) add('WARN', 'long-lines', `about ${Math.round(n)} characters per line`, e); });

  const words = document.body.innerText;
  const stock = words.match(/\b(supercharge|unlock|elevate|seamless(ly)?|effortless(ly)?|next-gen(eration)?|game.?chang\w+|revolutioni[sz]\w+|cutting-edge|streamline|empower)\b/gi);
  if (stock) add('WARN', 'stock-words', [...new Set(stock.map(s => s.toLowerCase()))].join(', '));
  if (/lorem ipsum|acme|jane doe|john doe|sarah chen|example\.com/i.test(words)) add('WARN', 'placeholder', 'placeholder names or text: ' + words.match(/lorem ipsum|acme|jane doe|john doe|sarah chen|example\.com/i)[0]);
  const dash = (words.match(/ — /g) || []).length; if (dash > 2) add('WARN', 'dashes', `${dash} em dashes`);

  // First screen: how much is something other than text on a flat colour
  let big = 0; const seen = [];
  all.forEach(e => { const r = e.getBoundingClientRect(); if (r.top >= H || r.bottom <= 0) return;
    const visual = /^(IMG|VIDEO|CANVAS|SVG|PICTURE|IFRAME)$/i.test(e.tagName) || e.matches('[data-subject]') || /url\(/.test(cs(e).backgroundImage) || e.matches('input,textarea');
    if (!visual || seen.some(s => s.contains(e))) return; seen.push(e);
    big += Math.max(0, Math.min(r.right, W) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0)); });
  const h1 = document.querySelector('h1'), h1px = h1 ? parseFloat(cs(h1).fontSize) : 0;
  const quiet = document.documentElement.dataset.volume === 'quiet';
  if (quiet && W > 1000) { // calm means few things to read and press before the product itself
    const f = e => { const r = e.getBoundingClientRect(); return r.top < H && r.bottom > 0 && !mock(e) && !e.closest('header,nav,[data-subject]'); };
    const n = text.filter(f).reduce((k, e) => k + own(e).split(/\s+/).length, 0), c = all.filter(e => e.matches('a,button,input,textarea,select,[role=button]') && f(e)).length;
    if (n > 60 || c > 4) add('WARN', 'busy-hero', `quiet page, but the first screen has ${n} words and ${c} controls outside the nav and the product`); }
  if (quiet && W > 1000) { // a quiet first screen stands on a neutral ground
    const at = document.elementsFromPoint(24, H * .6).map(e => rgba(cs(e).backgroundColor)).find(k => k[3] > .9);
    if (at && Math.max(at[0], at[1], at[2]) - Math.min(at[0], at[1], at[2]) > 24) add('WARN', 'loud-ground', `quiet page on a coloured first screen: rgb(${at.slice(0, 3)})`); }
  if (!quiet && big / (W * H) < .25 && h1px < W * .085) add('WARN', 'no-subject', `pictures, canvas and marked subjects cover ${Math.round(big / W / H * 100)}% of the first screen (mark an HTML-built subject with data-subject)`);
  const act = all.find(e => e.matches('main a,main button,main input,main textarea,header a[class*=btn],header a[class*=cta]') && !mock(e) && e.getBoundingClientRect().bottom <= H && e.getBoundingClientRect().top > 0);
  if (W < 768 && document.querySelector('main') && !act) add('WARN', 'action-below', 'no action visible on the first phone screen');
  if (!document.querySelector('main')) add('WARN', 'landmark', 'no <main> element');

  // Empty stretches: no text, media or control for more than ~60% of a screen
  const boxes = all.filter(e => own(e) || /^(IMG|VIDEO|CANVAS|SVG|INPUT|IFRAME)$/i.test(e.tagName) || e.matches('[data-subject]'))
    .map(e => [top(e), top(e) + e.getBoundingClientRect().height]);
  // A sticky scene fills the whole height of its parent while you scroll through it
  all.filter(e => cs(e).position === 'sticky' && e.offsetHeight > H * .5).forEach(e => { const p = e.parentElement; boxes.push([top(p), top(p) + p.offsetHeight]); });
  boxes.sort((a, b) => a[0] - b[0]); let end = 0;
  for (const [a, b] of boxes) { if (a - end > H * .6) add('WARN', 'empty', `${Math.round(a - end)}px of empty page from y=${Math.round(end)}`); end = Math.max(end, b); }

  return { res, unknown, height: de.scrollHeight };
}

// Large text cut by the window edge at the current scroll position (sticky stages change while scrolling)
const CUT = `[...document.querySelectorAll('h1,h2,h3,h4,p,a,button,li,label')].filter(e=>e.checkVisibility({opacityProperty:true,visibilityProperty:true})&&!e.closest('[aria-hidden=true],[inert]')).filter(e=>{
  for(let n=e.parentElement;n&&n!==document.body;n=n.parentElement){const s=getComputedStyle(n);if(/auto|scroll/.test(s.overflowX)||s.animationName!=='none')return false}
  const r=document.createRange();r.selectNodeContents(e);const b=r.getBoundingClientRect();if(!b.width||b.bottom<=0||b.top>=innerHeight)return false;const out=b.right>innerWidth+2||b.left<-2;if(!out)e.__whole=true;else e.__out=true;return false}).map(e=>e.tagName.toLowerCase()+' "'+e.textContent.trim().replace(/\\s+/g,' ').slice(0,40)+'"')`;

async function fastClicks() {
  const out = [], pause = ms => new Promise(r => setTimeout(r, ms));
  const tag = e => e.tagName.toLowerCase() + ' "' + (e.getAttribute('aria-label') || e.innerText || e.parentElement?.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 40) + '"';
  const usable = e => e.isConnected && !e.disabled && !e.closest('[inert],[aria-hidden=true],a[href]') && e.getClientRects().length && e.checkVisibility({ visibilityProperty: true });
  // Things that open and close: two quick clicks must end where they began
  const open = e => e.tagName === 'SUMMARY' ? e.parentElement.open : (e.getAttribute('aria-expanded') ?? e.getAttribute('aria-checked')) === 'true';
  for (const e of [...document.querySelectorAll('summary,[aria-expanded],[role=switch]')].filter(usable).slice(0, 20)) {
    e.scrollIntoView({ block: 'center', behavior: 'instant' }); await pause(60);
    const was = open(e); e.click(); await pause(20); if (open(e) === was) continue;          // not a simple toggle
    await pause(90); e.click(); await pause(700);
    if (e.isConnected && open(e) !== was) out.push({ msg: 'a second click during the movement is ignored or lost', el: tag(e) });
    else { const b = e.getBoundingClientRect(), t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
      if (t && !e.contains(t) && !t.contains(e) && !e.parentElement.contains(t)) out.push({ msg: 'after closing, something still covers the control', el: tag(e) }); }
  }
  // Choices: third option pressed before the second has settled
  const on = e => e.matches('input') ? e.checked : (e.getAttribute('aria-selected') ?? e.getAttribute('aria-pressed') ?? e.getAttribute('aria-checked')) === 'true';
  const groups = new Map();
  document.querySelectorAll('input[type=radio],[role=tab],[role=radio],button[aria-pressed]').forEach(e => { if (!usable(e)) return;
    const k = e.name ? e.form ? e.form.id + e.name : e.name : e.closest('[role=tablist],[role=radiogroup],[role=group],ul') || e.parentElement; groups.set(k, [...(groups.get(k) || []), e]); });
  for (const g of [...groups.values()].filter(x => x.length > 1).slice(0, 15)) {
    if (g.filter(on).length !== 1) continue;
    const first = g.find(on), rest = g.filter(e => e !== first), a = rest[0], b = rest[1] || first;
    a.scrollIntoView({ block: 'center', behavior: 'instant' }); a.click(); await pause(20);
    if (!a.isConnected || g.filter(on).length !== 1 || !on(a)) { if (a.isConnected && on(a) && g.filter(on).length === 2) a.click(); continue; }   // several may be chosen, or not a simple group
    await pause(70); b.click(); await pause(700);
    if (b.isConnected && (!on(b) || g.filter(on).length !== 1)) out.push({ msg: 'a quick second choice is ignored or two stay selected', el: tag(b) });
  }
  return out;
}

function longWords() {
  const out = [], W = innerWidth, tag = e => e.tagName.toLowerCase() + ' "' + e.textContent.trim().replace(/\s+/g, ' ').slice(0, 40) + '"';
  const leaf = [...document.querySelectorAll('button,a,label,li,td,th,dt,dd,h3,h4,span')].filter(e => !e.children.length && !e.closest('[aria-hidden=true],[inert],svg,script,style,h1,h2,p') && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && /\p{L}{3}/u.test(e.textContent) && e.textContent.trim().length < 60);
  const wide = () => { scrollTo({ left: 9999, behavior: 'instant' }); const x = Math.max(scrollX, document.body.scrollLeft); scrollTo({ left: 0, behavior: 'instant' }); return x; };
  const cut = e => { const s = getComputedStyle(e); return s.textOverflow !== 'ellipsis' && e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 3; };
  const before = wide(), ok = new Set(leaf.filter(e => !cut(e)));
  leaf.forEach(e => { const t = e.textContent.trim(); e.textContent = t + ' ' + t.slice(0, Math.max(3, Math.ceil(t.length * .35))).trim(); });
  if (before < 2 && wide() > 1) { const e = leaf.filter(x => x.getBoundingClientRect().right > W + 1).sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right)[0]; out.push({ msg: 'with 35% longer words the page scrolls sideways', el: e ? tag(e) : '' }); }
  const c = leaf.filter(e => ok.has(e) && e.matches('button,a,td,th,label') && cut(e)); if (c.length) out.push({ msg: `with 35% longer words ${c.length} labels run out of their box`, el: tag(c[0]) });
  return out;
}

// ---------- browser control ----------
const profile = mkdtempSync(join(tmpdir(), 'saas-check-'));
const proc = spawn(browser, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + profile, '--no-first-run',
  '--no-default-browser-check', '--hide-scrollbars', '--mute-audio', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
let ws; const findings = []; let failed = false;
// On Windows chrome.exe hands over to a second process, so killing the child is not enough: ask the browser to close.
const quit = async () => { try { ws.send('{"id":999999999,"method":"Browser.close"}'); await Promise.race([new Promise(r => { ws.onclose = r; }), sleep(4000)]); } catch { /* never connected */ }
  proc.kill(); await sleep(300);
  for (let i = 0; i < 5; i++) try { rmSync(profile, { recursive: true, force: true }); break; } catch { await sleep(300); } };

try {
  const endpoint = await new Promise((ok, no) => { let buf = ''; const t = setTimeout(() => no(new Error('browser did not start')), 20000);
    proc.stderr.on('data', d => { buf += d; const m = buf.match(/ws:\/\/\S+/); if (m) { clearTimeout(t); ok(m[0]); } }); proc.on('error', no); });
  ws = new WebSocket(endpoint); await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = () => no(new Error('cannot reach the browser')); });
  let id = 0; const wait = new Map(), handlers = new Map();
  ws.onmessage = m => { const d = JSON.parse(m.data);
    if (d.id) { const w = wait.get(d.id); if (!w) return; wait.delete(d.id); d.error ? w.no(new Error(d.error.message)) : w.ok(d.result); } else handlers.get(d.sessionId)?.(d); };
  const send = (method, params = {}, sessionId) => new Promise((ok, no) => { const n = ++id; wait.set(n, { ok, no });
    setTimeout(() => { if (wait.delete(n)) no(new Error(method + ' timed out')); }, 30000).unref(); ws.send(JSON.stringify({ id: n, method, params, sessionId })); });
  mkdirSync(out, { recursive: true });

  const open = async (w, h, { reduce = false, js = true, dpr = 1 } = {}) => {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId: s } = await send('Target.attachToTarget', { targetId, flatten: true });
    const c = (m, p) => send(m, p, s), errors = []; let loaded; const load = new Promise(r => { loaded = r; });
    handlers.set(s, e => {
      if (e.method === 'Page.loadEventFired') loaded();
      if (e.method === 'Runtime.exceptionThrown') errors.push(e.params.exceptionDetails.exception?.description?.split('\n')[0] || e.params.exceptionDetails.text);
      if (e.method === 'Page.javascriptDialogOpening') c('Page.handleJavaScriptDialog', { accept: true });
    });
    await Promise.all([c('Page.enable'), c('Runtime.enable'),
      c('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dpr, mobile: w < 768 }),
      c('Emulation.setFocusEmulationEnabled', { enabled: true }),
      c('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduce ? 'reduce' : 'no-preference' }] }),
      js ? null : c('Emulation.setScriptExecutionDisabled', { value: true }),
      c('Page.addScriptToEvaluateOnNewDocument', { source: 'window.__cls=0;new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__cls+=e.value}).observe({type:"layout-shift",buffered:true})' })]);
    await c('Page.navigate', { url }); await Promise.race([load, sleep(12000)]);
    const run = async expression => { const r = await c('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
    const shot = async (file, clip) => { const { data } = await c('Page.captureScreenshot', { format: 'jpeg', quality: 82, ...(clip && { clip: { ...clip, scale: 1 }, captureBeyondViewport: true }) });
      writeFileSync(join(out, file), Buffer.from(data, 'base64')); };
    return { c, run, shot, errors, close: () => send('Target.closeTarget', { targetId }) };
  };

  if (capture) {
    const p = await open(size[0], size[1], { dpr: 2 }); await sleep(2000);
    const clip = only ? await p.run(`(()=>{const e=document.querySelector(${JSON.stringify(only)});if(!e)return null;e.scrollIntoView({block:'center',behavior:'instant'});const b=e.getBoundingClientRect();return{x:b.left+scrollX,y:b.top+scrollY,width:b.width,height:b.height}})()`) : null;
    if (only && !clip) throw new Error('nothing matches ' + only);
    await sleep(400); const { data } = await p.c('Page.captureScreenshot', { format: 'png', ...(clip && { clip: { ...clip, scale: 1 }, captureBeyondViewport: true }) });
    writeFileSync(resolve(capture), Buffer.from(data, 'base64')); console.log('Saved ' + resolve(capture)); await quit(); process.exit(0);
  }

  // Large monitor: does the page grow, or sit in the middle as a narrow column?
  const wide = async () => { const p = await open(1920, 1080); await sleep(1500); await p.shot('1920-first.jpg');
    const used = await p.run(`(()=>{const L=[],R=[];document.querySelectorAll('main *').forEach(e=>{if(!e.checkVisibility()||![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))return;const b=e.getBoundingClientRect();if(b.left<0||b.right>innerWidth)return;L.push(b.left);R.push(b.right)});L.sort((a,b)=>a-b);R.sort((a,b)=>b-a);const i=Math.floor(L.length*.04);const big=[...document.querySelectorAll('main *')].some(e=>{const b=e.getBoundingClientRect(),s=getComputedStyle(e);return b.height>420&&b.width>innerWidth*.7&&e.checkVisibility()&&(/^(IMG|VIDEO|CANVAS|SVG)$/i.test(e.tagName)||s.backgroundImage!=='none'||!/, 0\\)$|^transparent$/.test(s.backgroundColor))});return L.length&&!big?(R[i]-L[i])/innerWidth:0})()`);
    if (used > 0 && used < .68) findings.push({ w: 1920, level: 'WARN', id: 'narrow-on-wide', msg: `content uses ${Math.round(used * 100)}% of a 1920px window: keep the text column, but let a product visual or a band of tone widen`, el: '' });
    await p.close(); return null; };

  const view = async ([w, h]) => {
    const p = await open(w, h); await sleep(1800);
    await p.shot(`${w}-first.jpg`);
    const cls = await p.run('window.__cls');
    // Scroll through so lazy images load and scroll-triggered content reaches its end state.
    const height = await p.run('document.documentElement.scrollHeight'), step = h * .9, stops = Math.min(24, Math.ceil(height / step));
    for (let i = 0; i < stops; i++) { await p.run(`scrollTo({top:${Math.round(i * step)},behavior:"instant"})`); await sleep(i ? 420 : 150);
      await p.run(CUT);
      if (w === 1440 || w === 390) await p.shot(`${w}-${String(i + 1).padStart(2, '0')}.jpg`); }
    await p.run('scrollTo({top:0,behavior:"instant"})'); await sleep(500);
    const a = await p.run(`(${audit})()`);
    // A phone widens its window instead of scrolling when something is too wide, so compare with the width asked for
    const grown = await p.run('innerWidth');
    if (grown > w + 1 && !a.res.some(r => r.id === 'overflow')) a.res.push({ level: 'FAIL', id: 'overflow', msg: `something is ${grown}px wide on a ${w}px phone`, el: await p.run(`(()=>{const e=[...document.querySelectorAll('body *')].filter(e=>e.checkVisibility()&&e.getBoundingClientRect().right>=innerWidth-1&&e.getBoundingClientRect().left>0).pop();return e?e.tagName.toLowerCase()+' "'+e.textContent.trim().slice(0,40)+'"':''})()`) });
    if (cls > .1) a.res.push({ level: 'FAIL', id: 'layout-shift', msg: `content moved while loading (CLS ${cls.toFixed(2)})`, el: '' });
    p.errors.forEach(e => a.res.push({ level: 'FAIL', id: 'js-error', msg: e, el: '' }));
    if (height / step > 24) a.res.push({ level: 'WARN', id: 'length', msg: `page is ${Math.round(height / h)} screens long; only the first 24 were captured`, el: '' });
    a.res.forEach(r => findings.push({ w, ...r })); await p.close(); return a;
  };

  // Impatient visitor: click again before the first movement has finished. The last click has to win.
  const hasty = async () => { const p = await open(1440, 900); await sleep(1500);
    const bad = await p.run(`(${fastClicks})()`); bad.forEach(b => findings.push({ w: 1440, level: 'WARN', id: 'fast-clicks', msg: b.msg, el: b.el }));
    p.errors.forEach(e => findings.push({ w: 1440, level: 'FAIL', id: 'js-error', msg: 'after fast clicks: ' + e, el: '' })); await p.close(); };

  // Longer words, as in a translation or with real customer data
  const longer = async w => { const p = await open(w, 900); await sleep(1200);
    const bad = await p.run(`(${longWords})()`); bad.forEach(b => findings.push({ w, level: 'WARN', id: 'long-content', msg: b.msg, el: b.el })); await p.close(); };

  // Text that only appears with motion or JavaScript
  const still = async (label, o) => {
    const p = await open(1440, 900, o); await sleep(1200);
    const seen = async () => p.run(`[...document.querySelectorAll('h1,h2,main p')].filter(e=>!e.closest('[aria-hidden=true],[inert],[hidden],details:not([open])')&&e.textContent.trim()).filter(e=>e.getClientRects().length&&!e.checkVisibility({opacityProperty:true,visibilityProperty:true})).filter(e=>{const b=e.getBoundingClientRect();return ![...e.parentElement.children].some(m=>{const c=m.getBoundingClientRect();return m!==e&&m.textContent.trim()&&m.checkVisibility({opacityProperty:true,visibilityProperty:true})&&c.top<b.bottom-4&&c.bottom>b.top+4&&c.left<b.right-4&&c.right>b.left+4})}).map(e=>e.tagName.toLowerCase()+' "'+e.textContent.trim().replace(/\\s+/g,' ').slice(0,40)+'"')`);
    const lost = await seen();
    if (lost.length) findings.push({ w: 1440, level: 'FAIL', id: label, msg: `${lost.length} texts stay invisible`, el: lost[0] });
    await p.close();
  };

  // Two at a time: heavy pages starve each other when every width renders at once
  const jobs = [...VIEWS.map(v => () => view(v)), wide, hasty, () => longer(390), () => longer(1440), () => still('reduced-motion', { reduce: true }), () => still('no-javascript', { js: false })], results = [];
  let next = 0; const worker = async () => { while (next < jobs.length) { const i = next++; results[i] = await jobs[i](); } };
  await Promise.all([worker(), worker()]);

  // Merge the same finding across widths
  const merged = new Map();
  for (const f of findings) { const k = f.level + f.id + (/overflow|tap|tiny|subject|empty|shift|caps|mono|gradient|eyebrows|length|long-content/.test(f.id) ? '' : f.el + f.msg); const m = merged.get(k); m ? m.widths.add(f.w) : merged.set(k, { ...f, widths: new Set([f.w]) }); }
  const list = [...merged.values()].map(({ w, ...f }) => ({ ...f, widths: [...f.widths].sort((a, b) => b - a) })).sort((a, b) => a.level.localeCompare(b.level) || a.id.localeCompare(b.id));
  const fails = list.filter(f => f.level === 'FAIL').length; failed = fails > 0;
  if (json) console.log(JSON.stringify({ url, out, fails, warns: list.length - fails, findings: list }, null, 1));
  else {
    const per = {};
    for (const f of list) { per[f.id] = (per[f.id] || 0) + 1; if (per[f.id] <= 4) console.log(`${f.level}  ${f.id.padEnd(15)} ${f.msg}${f.el ? '  ← ' + f.el : ''}  [${f.widths.join(', ')}]`); }
    for (const [k, n] of Object.entries(per)) if (n > 4) console.log(`      ${k}: ${n - 4} more`);
    console.log(`\n${fails} FAIL, ${list.length - fails} WARN. Screenshots: ${out}`);
    if (results[0].unknown) console.log(`${results[0].unknown} texts sit on an image, canvas or gradient: judge their contrast in the screenshots.`);
    console.log('A clean result means nothing measurable is wrong. Open the screenshots before calling it done.');
  }
} catch (e) { console.error('Check could not finish: ' + e.message); await quit(); process.exit(2); }
await quit();
process.exit(failed ? 1 : 0);
