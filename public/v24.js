// v24 scenes. Observers only: this module never scrolls the page and never owns scroll input.
// Hidden start states exist only under html.v24-ready, so a failed module leaves every scene readable.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const fine = matchMedia('(hover:hover) and (pointer:fine)');
const quiet = () => root.classList.contains('motion-light');
root.classList.add('v24-ready');

// Whole-line arrivals and photographic reveals: once, when the element is actually reached.
const arrival = new IntersectionObserver(entries => entries.forEach(entry => {
 if (!entry.isIntersecting) return;
 entry.target.classList.add('is-in');
 arrival.unobserve(entry.target);
}), {threshold: .18, rootMargin: '0px 0px -6% 0px'});
$$('.v-arrive,[data-reveal],[data-edit],.film-chapter-video,.film-chapter-stills figure,.origin-person,.craft-copy,.film-next-link,.worlds-head,.crafts-head').forEach(el => arrival.observe(el));

// Photographs used as CSS fills (aperture words, letters) are never lazy by nature: assign them only when their scene is near.
const fillObserver = new IntersectionObserver((entries, io) => entries.forEach(entry => {
 if (!entry.isIntersecting) return;
 io.unobserve(entry.target);
 $$('[data-photo]', entry.target).forEach(el => {
  const name = el.dataset.photoVar;
  el.style.setProperty(`--${name}`, `url("${el.dataset.photo}")`);
  el.style.setProperty(`--${name}-sm`, `url("${el.dataset.photoSm}")`);
 });
}), {rootMargin: '1200px 0px'});
$$('[data-montage],[data-crafts]').forEach(section => fillObserver.observe(section));

// A scene element is "central" when it crosses the middle band of the viewport. Works without hover.
function centreWatch(elements, onEnter) {
 const io = new IntersectionObserver(entries => entries.forEach(e => {if (e.isIntersecting) onEnter(e.target);}), {rootMargin: '-46% 0px -46% 0px', threshold: 0});
 elements.forEach(el => io.observe(el));
 return io;
}

/* Approach: the light cue follows the note the existing scroll owner has selected. */
const approach = $('[data-approach]');
if (approach) {
 const notes = $$('[data-approach-note]', approach);
 const sync = () => {const i = notes.findIndex(n => n.classList.contains('is-active')); if (i >= 0 && approach.dataset.cue !== String(i)) approach.dataset.cue = String(i);};
 const watch = new MutationObserver(sync);
 notes.forEach(n => watch.observe(n, {attributes: true, attributeFilter: ['class']}));
 sync();
}

/* Worlds index: the active project floods the whole stage; its title stays the brightest thing on it. */
const worlds = $('[data-worlds]');
if (worlds) {
 const rows = $$('[data-world-row]', worlds);
 const floods = new Map($$('[data-flood]', worlds).map(f => [f.dataset.flood, f]));
 let current = rows.find(r => r.classList.contains('is-active'))?.dataset.worldRow, pointerInside = false, token = 0;
 const ready = img => img.complete && img.naturalWidth ? Promise.resolve() : (img.loading = 'eager', img.decode().catch(() => {}));
 function activate(id) {
  if (!id || id === current) return;
  const fig = floods.get(id), img = $('img', fig), mine = ++token;
  current = id;
  rows.forEach(r => r.classList.toggle('is-active', r.dataset.worldRow === id));
  ready(img).then(() => {
   if (mine !== token) return;
   floods.forEach((f, key) => {f.classList.toggle('is-active', key === id); if (key === id) f.classList.remove('was-active'); });
  });
 }
 rows.forEach(row => {
  row.addEventListener('pointerenter', () => activate(row.dataset.worldRow));
  row.addEventListener('focus', () => activate(row.dataset.worldRow));
 });
 const list = $('.worlds-list', worlds);
 list?.addEventListener('pointerenter', e => {if (e.pointerType === 'mouse') pointerInside = true;});
 list?.addEventListener('pointerleave', () => {pointerInside = false;});
 centreWatch(rows, row => {if (!pointerInside) activate(row.dataset.worldRow);});
 // Warm the remaining project frames one at a time once the index is close; never the whole site.
 new IntersectionObserver((entries, io) => {
  if (!entries.some(e => e.isIntersecting)) return;
  io.disconnect();
  const queue = [...floods.values()].map(f => $('img', f));
  const next = () => {const img = queue.shift(); if (!img) return; ready(img).then(() => setTimeout(next, 120));};
  next();
 }, {rootMargin: '900px 0px'}).observe(worlds);
 // The flood frame continues into the case opening (cross-document view transition).
 document.addEventListener('click', e => {
  const row = e.target.closest('[data-world-row]');
  if (!row || e.button !== 0 || e.metaKey || e.ctrlKey) return;
  const img = $('img', floods.get(row.dataset.worldRow));
  if (img && floods.get(row.dataset.worldRow).classList.contains('is-active') && !quiet()) img.style.viewTransitionName = 'case-media';
 });
}

/* Crafts: the photograph is first seen through the word; the active craft dissolves the wall. */
const crafts = $$('[data-craft]');
if (crafts.length) {
 // Align the photograph inside the letters with the same photograph behind them (object-fit: cover).
 function align() {
  for (const craft of crafts) {
   const photo = $('.craft-photo', craft); if (!photo) continue;
   const box = craft.getBoundingClientRect(), word = photo.getBoundingClientRect();
   const iw = +craft.dataset.w, ih = +craft.dataset.h, scale = Math.max(box.width / iw, box.height / ih);
   const bw = iw * scale, bh = ih * scale;
   photo.style.setProperty('--bsize', `${bw.toFixed(1)}px ${bh.toFixed(1)}px`);
   photo.style.setProperty('--bpos', `${((box.width - bw) / 2 - (word.left - box.left)).toFixed(1)}px ${((box.height - bh) / 2 - (word.top - box.top)).toFixed(1)}px`);
  }
 }
 const resize = new ResizeObserver(() => requestAnimationFrame(align));
 crafts.forEach(c => resize.observe(c));
 document.fonts?.ready.then(align);
 let hover = null;
 const set = active => crafts.forEach(c => c.classList.toggle('is-active', c === active));
 crafts.forEach(c => {
  c.addEventListener('pointerenter', e => {if (e.pointerType === 'mouse') {hover = c; set(c);}});
  c.addEventListener('pointerleave', () => {hover = null;});
  c.addEventListener('focusin', () => set(c));
 });
 centreWatch(crafts, c => {if (!hover) set(c);});
 // Leaving the whole section closes every wall again, so the next visit opens fresh.
 const section = $('[data-crafts]');
 if (section) new IntersectionObserver(([e]) => {if (!e.isIntersecting) set(null);}, {threshold: 0}).observe(section);
}

/* Case edit frames take their aspect from the photograph itself; nothing is cropped to a template. */
$$('.edit-frame img').forEach(img => {
 const w = +img.getAttribute('width'), h = +img.getAttribute('height');
 if (w && h) img.parentElement.style.setProperty('--ratio', `${w} / ${h}`);
});

// Pointer-only refinement: the row title leans toward the pointer by a few pixels. Touch never sticks.
if (fine.matches) {
 $$('.world-row,.craft').forEach(el => {
  el.addEventListener('pointermove', e => {
   if (quiet()) return;
   const r = el.getBoundingClientRect();
   el.style.setProperty('--lean', `${(((e.clientX - r.left) / r.width) - .5).toFixed(3)}`);
  }, {passive: true});
  el.addEventListener('pointerleave', () => el.style.setProperty('--lean', '0'));
 });
}
