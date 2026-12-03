// v24 scenes below the opening. One continuous principle: light reveals a real space.
// Every photograph and fact here is already verified in docs/asset-manifest.json and docs/content-fact-check.md.
import {content, projects, services, founders} from './content.mjs';
import {imageHTML, media} from './media.mjs';

const t = (l, ru, en) => (l === 'ru' ? ru : en);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const pic = (name, alt = '', sizes = '100vw', eager = false) => imageHTML(name, alt, eager, '', sizes, false);
const projectLink = (l, id) => `/${l}/projects/${id}/`;
const src = (name, w) => {const m = media[name]; if (!m) return `/assets/media/${name}.webp`; if (!w) return m.src; const c = m.srcSet?.split(',').map(x => x.trim().split(' ')).find(([, d]) => parseInt(d) === w); return c ? c[0] : m.src;};
// Whole-line arrivals: a line moves as one, glyphs are never split or cropped.
export const lines = html => html.split(/<br\s*\/?>/).map((line, i) => `<span class="v-line" style="--i:${i}">${line.trim()}</span>`).join('');
export const primary = (href, label, cls = '') => `<a href="${href}" class="action ${cls}" data-page-link><span class="action-label">${esc(label)}</span></a>`;
export const secondary = (href, label, cls = '') => `<a href="${href}" class="text-link v-text-link ${cls}"${href.startsWith('/') ? ' data-page-link' : ''}><span>${esc(label)}</span></a>`;

export const caseLines = {
 'pushkin-museum': {ru: ['Пушкинский', 'музей'], en: ['Pushkin', 'Museum']},
 cathedral: {ru: ['Кафедральный', 'собор'], en: ['The', 'Cathedral']},
 'zarina-rogov': {ru: ['ZARINA', '× ROGOV'], en: ['ZARINA', '× ROGOV']},
 hamlet: {ru: ['Гамлет'], en: ['Hamlet']},
 sminex: {ru: ['Sminex'], en: ['Sminex']},
 'art-auction': {ru: ['Аукцион', 'искусства'], en: ['Art', 'auction']},
};
// Title lines and the size that fits them come from the same data: a curated break, or words packed to a 10-character measure.
const len = x => [...x].length;
export const titleSet = (l, p) => {
 const preset = caseLines[p.id]?.[l]; if (preset) return preset;
 const words = p[l].short.split(' '), cap = Math.max(10, ...words.map(len)), out = [];
 for (const w of words) {const last = out[out.length - 1]; if (last && len(`${last} ${w}`) <= cap) out[out.length - 1] = `${last} ${w}`; else out.push(w);}
 return out;
};
export const titleChars = (l, p) => Math.max(...titleSet(l, p).map(len));
export const titleLines = (l, p) => titleSet(l, p).map(x => `<span class="title-line">${esc(x)}</span>`).join('');

/* 1 — Worlds index. The opening's last photograph continues as the first row's light: a true match cut. */
function worlds(l) {
 const featured = projects.filter(p => p.featured);
 const frame = p => (p.id === 'pushkin-museum' ? 'pushkin-03' : p.media[0]);
 return `<section class="worlds" id="selected" data-dark data-worlds aria-labelledby="worlds-title">
  <div class="worlds-flood" aria-hidden="true"><div class="worlds-flood-stage">${featured.map((p, i) => `<figure data-flood="${p.id}"${i === 0 ? ' class="is-active"' : ''}>${pic(frame(p), '', '100vw')}</figure>`).join('')}<div class="worlds-veil"></div></div></div>
  <header class="worlds-head"><p class="v-label">${t(l, 'Избранные проекты', 'Selected projects')}</p><h2 id="worlds-title" class="v-arrive">${lines(t(l, 'Созданные<br><em>миры.</em>', 'Worlds<br><em>we built.</em>'))}</h2></header>
  <ol class="worlds-list">${featured.map((p, i) => `<li><a class="world-row${i === 0 ? ' is-active' : ''}" href="${projectLink(l, p.id)}" data-page-link data-case="${p.id}" data-world-row="${p.id}"><span class="world-no">${String(i + 1).padStart(2, '0')}</span><h3 class="world-name" style="--chars:${titleChars(l, p)}">${titleLines(l, p)}</h3><span class="world-meta"><span>${esc(p[l].venue || t(l, 'Площадка не публикуется', 'Venue not published'))}</span>${p.year ? `<span>${p.year}</span>` : ''}</span><span class="world-open">${content[l].work.view}</span></a></li>`).join('')}</ol>
  <div class="worlds-foot">${primary(`/${l}/projects/`, content[l].nav.all, 'action-light')}</div>
 </section>`;
}

/* 2 — ZARINA × ROGOV: the second full chapter, carried by the genuine portrait film. */
function zarina(l) {
 return `<section class="film-chapter" id="chapter" data-dark data-chapter aria-labelledby="chapter-title">
  <div class="film-chapter-frame">
   <div class="film-chapter-copy">
    <p class="v-label">BLAR · 2025</p>
    <h2 id="chapter-title" class="film-chapter-title v-arrive">${lines('ZARINA<br><em>× ROGOV</em>')}</h2>
    <p class="film-chapter-lead">${t(l, 'Личные воспоминания обретают форму пространства.', 'Personal memories take spatial form.')}</p>
    <p class="film-chapter-text">${t(l, 'Для ZARINA × ROGOV — знакомые вещи и личные воспоминания. Поп-ап, публичный разговор и квартирный вечер стали частями одного мира.', 'For ZARINA × ROGOV: familiar objects and personal memories. A pop-up, a public talk and an apartment-style evening became parts of one world.')}</p>
    <ul class="film-credits" aria-label="${t(l, 'Программа двух дней', 'The two-day programme')}">${[t(l, 'Поп-ап', 'Pop-up'), t(l, 'Публичный разговор', 'Public talk'), t(l, 'Кастомизация', 'Customisation'), t(l, 'Квартирный вечер', 'Apartment evening')].map(x => `<li>${x}</li>`).join('')}</ul>
    <div class="film-chapter-actions">${primary(projectLink(l, 'zarina-rogov'), t(l, 'Открыть историю', 'Explore the story'), 'action-light')}${secondary('https://t.me/byro_team/200', t(l, 'История проекта от BYRO', 'The project story by BYRO'))}</div>
   </div>
   <figure class="film-chapter-video">
    <noscript>${pic('zarina-motion-poster', t(l, 'Кадр пространства ZARINA × ROGOV', 'A frame of the ZARINA × ROGOV space'), '(max-width:700px) 100vw, 44vw')}</noscript>
    <video data-real-video data-src="/assets/media/zarina-motion.mp4" muted loop playsinline preload="none" data-poster="/assets/media/zarina-motion-poster.webp" aria-label="${t(l, 'Пространство ZARINA × ROGOV, видео BYRO', 'ZARINA × ROGOV space, a BYRO video')}"></video>
    <button data-video-toggle class="video-toggle" aria-pressed="false">${t(l, 'Воспроизвести', 'Play video')}</button>
    <figcaption>${t(l, 'Подлинное видео BYRO · без звука', 'Authentic BYRO video · no sound')}</figcaption>
   </figure>
  </div>
  <div class="film-chapter-stills">
   <figure class="still-wide">${pic('zarina-02', t(l, 'Пространство ZARINA × ROGOV в BLAR', 'The ZARINA × ROGOV space at BLAR'), '(max-width:700px) 100vw, 58vw')}<figcaption>ZARINA × ROGOV · BLAR</figcaption></figure>
   <figure class="still-tall">${pic('zarina-01', t(l, 'Вечер в пространстве ZARINA × ROGOV', 'An evening in the ZARINA × ROGOV space'), '(max-width:700px) 100vw, 30vw')}<figcaption>${t(l, 'Из официального портфолио BYRO', 'From BYRO’s official portfolio')}</figcaption></figure>
  </div>
 </section>`;
}

/* 3 — Light / Space / People keeps the existing scroll owner; words become apertures at each cut. */
function montage(l) {
 const shots = [
  {media: 'cathedral-01', word: t(l, 'Свет.', 'Light.'), name: t(l, 'Свет', 'Light'), project: t(l, 'Кафедральный собор', 'The Cathedral'), copy: t(l, 'Архитектура становится частью концерта.', 'Architecture becomes part of the concert.')},
  {media: 'sminex-01', word: t(l, 'Пространство.', 'Space.'), name: t(l, 'Пространство', 'Space'), project: 'Sminex', copy: t(l, 'Идея обретает материальную форму.', 'An idea takes material form.')},
  {media: 'hamlet-01', word: t(l, 'Человек.', 'People.'), name: t(l, 'Человек', 'People'), project: t(l, '«Гамлет», театр «Около»', 'Hamlet, Okolo Theatre'), copy: t(l, 'Событие происходит между людьми.', 'An occasion happens between people.')},
 ];
 return `<section class="montage" id="montage" data-montage data-dark aria-label="${t(l, 'Как работает пространство', 'How a space works')}"><div class="montage-stage">${shots.map((s, i) => `<figure class="montage-shot" data-montage-shot="${i}">${imageHTML(s.media, '', false, '', '(max-width:700px) 160vh, 100vw', true)}<figcaption><span>${s.project}</span><p>${s.copy}</p></figcaption></figure>`).join('')}<div class="montage-controls" role="group" aria-label="${t(l, 'Кадры монтажа', 'Montage frames')}" hidden>${shots.map((s, i) => `<button type="button" data-montage-step="${i}" aria-pressed="${i === 0}"><small>0${i + 1}</small><span>${s.name}</span></button>`).join('')}</div><p class="montage-title">${shots.map(s => `<span data-photo="${src(s.media, 1440)}" data-photo-sm="${src(s.media, 960)}" data-photo-var="shot">${s.word}<b aria-hidden="true">${s.word}</b></span>`).join('')}</p><span class="montage-format">${t(l, 'Пространства и события BYRO · фотографическая последовательность', 'BYRO spaces and occasions · a photographic sequence')}</span></div></section>`;
}

/* 4 — Crafts: the real scene is first seen inside the word, then the wall dissolves into the room. */
export function crafts(l, {page = false} = {}) {
 const mapping = {events: 'cathedral', 'set-design': 'sminex', integrations: 'zarina-rogov'};
 return `<section class="crafts${page ? ' crafts-page' : ''}" id="${page ? 'disciplines' : 'expertise'}" data-dark data-crafts aria-labelledby="crafts-title-${page ? 'page' : 'home'}">
  ${page ? '' : `<header class="crafts-head"><p class="v-label">${t(l, 'Направления', 'Expertise')}</p><h2 id="crafts-title-home" class="v-arrive">${lines(t(l, 'Замысел.<br><em>И его воплощение.</em>', 'The idea.<br><em>And its making.</em>'))}</h2><p class="crafts-lead">${t(l, 'Режиссура, сценография и продюсирование работают вместе — в пространстве, программе и каждой детали.', 'Direction, scenography and production work together, through the space, the programme and every detail.')}</p></header>`}
  ${page ? `<h2 id="crafts-title-page" class="visually-hidden">${t(l, 'Три направления', 'Three disciplines')}</h2>` : ''}
  ${services.map((s, i) => {const p = projects.find(x => x.id === mapping[s.id]); const m = media[s.media]; return `<article class="craft" id="${page ? s.id : `craft-${s.id}`}" data-craft data-w="${m?.width || 1680}" data-h="${m?.height || 1120}" data-photo="${src(s.media, 1440)}" data-photo-sm="${src(s.media, 960)}" data-photo-var="craft-photo">
   <div class="craft-media" aria-hidden="true">${pic(s.media, '', '100vw')}</div>
   <div class="craft-body">
    <span class="craft-no">0${i + 1}</span>
    <h3 class="craft-word" style="--chars:${Math.max(...s[l].title.split(' ').map(w => w.length))}"><span class="craft-ink">${esc(s[l].title)}</span><span class="craft-photo" aria-hidden="true">${esc(s[l].title)}</span></h3>
    <div class="craft-copy"><p>${esc(s[l].text)}</p><p class="craft-scene">${t(l, 'В кадре', 'In view')}: <a href="${projectLink(l, p.id)}" data-page-link>${esc(p[l].short)}</a>${p.year ? `, ${p.year}` : ''}</p>${page ? primary(`/${l}/projects/?filter=${s.category}`, content[l].services.work, 'action-light') : secondary(`/${l}/services/#${s.id}`, t(l, 'О направлении', 'About this discipline'))}</div>
   </div>
  </article>`;}).join('')}
 </section>`;
}

/* 5 — Origin: documentary, not decoration. Company work and founders' prior experience stay distinct. */
function origin(l) {
 const roles = {oxana: t(l, 'Продюсер', 'Producer'), ravshana: t(l, 'Креативный директор', 'Creative director')};
 const order = founders.slice().sort(a => (a.id === 'ravshana' ? -1 : 1));
 return `<section class="origin" id="studio" data-dark data-origin aria-labelledby="origin-title">
  <header class="origin-head"><p class="v-label">${t(l, 'О BYRO', 'About BYRO')}</p><h2 id="origin-title" class="v-arrive">${lines(t(l, 'Театр — точка<br><em>отправления.</em>', 'Theatre is where<br><em>we begin.</em>'))}</h2></header>
  <figure class="origin-photo" data-reveal>${pic('hamlet-02', t(l, 'Фасад театра «Около дома Станиславского»', 'The facade of Okolo Theatre'), '100vw')}<figcaption>${t(l, 'Театр «Около дома Станиславского» · «Гамлет», 2024', 'Okolo Theatre · Hamlet, 2024')}</figcaption></figure>
  <div class="origin-story"><p class="origin-lead">${esc(content[l].studio.lead)}</p>
   <div class="origin-people">${order.map(f => `<figure class="origin-person">${pic(f.id === 'oxana' ? 'founder-oxana' : 'founder-ravshana', f[l].name, '(max-width:700px) 46vw, 18vw')}<figcaption><strong>${esc(f[l].name)}</strong><span>${roles[f.id]}</span></figcaption></figure>`).join('')}</div>
   <p class="origin-note">${t(l, 'Биографии основательниц включают опыт до BYRO — он описан отдельно от проектов компании.', 'The founders’ biographies include experience before BYRO, presented separately from the company’s projects.')}</p>
   ${primary(`/${l}/studio/`, content[l].studio.more, 'action-light')}
  </div>
 </section>`;
}

export function v24Scenes(l) {
 return worlds(l) + zarina(l) + montage(l) + crafts(l) + origin(l);
}

/* Blackout — the exposure returns to darkness; type and verified contacts remain. */
export function blackout(l, briefFields) {
 return `<section class="contact-scene blackout" id="contact" data-contact data-dark aria-labelledby="contact-title">
  <div class="blackout-light" aria-hidden="true"></div>
  <div class="contact-content">
   <p class="v-label">${t(l, 'Следующий проект', 'Your next project')}</p>
   <h2 id="contact-title" class="blackout-title v-arrive">${lines(t(l, 'Обсудим<br><em>ваш проект.</em>', 'Let’s discuss<br><em>your project.</em>'))}</h2>
   <div class="contact-summary"><p>${t(l, 'Расскажите, что вы задумали: идею, место и дату события.', 'Tell us what you have in mind: the idea, place and date of your occasion.')}</p><div class="contact-actions"><a href="/${l}/contact/#brief" class="action action-light" data-brief-trigger="inline-brief" aria-controls="inline-brief" aria-expanded="false"><span class="action-label">${content[l].contact.cta}</span></a>${secondary('https://t.me/byro_team', t(l, 'Написать в Telegram', 'Write on Telegram'))}</div></div>
   <div class="inline-brief" id="inline-brief" hidden>${briefFields(l)}</div>
   <div class="contact-direct"><a class="contact-email" href="mailto:info@byro.team">info@byro.team</a><a href="tel:+79800980735">+7 980 098 07 35</a></div>
  </div>
 </section>`;
}
