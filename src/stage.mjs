import {content, projects, services} from './content.mjs';
import {imageHTML,media} from './media.mjs';
import {v24Scenes,blackout} from './scenes-v24.mjs';

const text=(l,ru,en)=>l==='ru'?ru:en;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const picture=(name,alt='',eager=false,sizes='100vw',deferred=false)=>imageHTML(name,alt,eager,'',sizes,deferred);
const heroPicture=(alt='')=>`<picture>${picture('pushkin-01',alt,false,'(max-width:700px) 160vw, 100vw',true)}</picture>`;
// Actions are carried by type and a moving rule, never a door-shaped pictogram.
export const arrow='';
export function caseEvidence(l,p){
 const notes={
  'pushkin-museum':{source:'https://t.me/byro_team/34',title:text(l,'Вечер внутри музея.','An evening inside the museum.'),copy:text(l,'Экскурсии и лекция продолжились приёмом и выступлением джазового музыканта. BYRO продумало световое решение с учётом музейного режима; свечи, бархат и детали оформления поддержали атмосферу вечера.','Tours and a lecture led into a reception and a jazz performance. BYRO developed the lighting around museum restrictions; candles, velvet and the staging details shaped the atmosphere of the evening.')},
  cathedral:{source:'https://t.me/byro_team/10',title:text(l,'Архитектура и музыка.','Architecture and music.'),copy:text(l,'В лютеранском соборе в Старосадском переулке BYRO подготовило вечер для презентации Symphony 34 от MR GROUP. Существующая архитектура стала пространством концерта и встречи гостей.','At the Lutheran cathedral in Starosadsky Lane, BYRO produced an evening for MR GROUP’s Symphony 34 presentation. The existing architecture became the setting for a concert and a gathering.')},
  'zarina-rogov':{source:'https://t.me/byro_team/200',title:text(l,'Личное становится общим.','Personal memories, shared.'),copy:text(l,'Мир ZARINA × ROGOV собрали из знакомых домашних вещей и личных воспоминаний. Двухдневная программа включала поп-ап, публичный разговор, кастомизацию и квартирный вечер.','The ZARINA × ROGOV world brought together familiar domestic objects and personal memories. Its two-day programme included a pop-up, a public talk, customisation and an apartment-style evening.')},
  'art-auction':{source:'https://t.me/byro_team/46',title:text(l,'Искусство и встреча.','Art and a gathering.'),copy:text(l,'Благотворительный аукцион для фонда «Сила слова» поддерживал детей с дислексией. BYRO организовало программу, приём и аукцион; анфиладные комнаты и естественный свет определили сценографию.','A charity auction for the Sila Slova foundation supported children with dyslexia. BYRO organised the programme, reception and auction; enfilade rooms and natural light informed the staging.')},
 };
 const n=notes[p.id];if(!n)return '';
 return `<section class="case-evidence" data-tone-dark><h2>${n.title}</h2><div><p>${n.copy}</p><a class="source-link" href="${n.source}">${text(l,'BYRO о проекте','BYRO on the project')}${arrow}</a></div></section>${p.id==='zarina-rogov'?`<figure class="case-video"><video controls playsinline muted preload="none" poster="/assets/media/zarina-motion-poster.webp" aria-label="${text(l,'Пространство ZARINA × ROGOV','The ZARINA × ROGOV space')}"><source src="/assets/media/zarina-motion.mp4" type="video/mp4"></video><figcaption>${text(l,'Подлинное видео пространства · источник: официальный канал BYRO','An authentic video of the space · source: BYRO’s official channel')}</figcaption></figure>`:''}`;
}
const action=(href,label,cls='')=>`<a href="${href}" class="action magnetic ${cls}" data-page-link><span class="action-label">${esc(label)}</span><span class="action-arrow">${arrow}</span></a>`;
const previewAttrs=id=>`data-preview-srcset="${media[id]?.srcSet||''}"`;
const projectLink=(l,id)=>`/${l}/projects/${id}/`;
const sceneLines=html=>html.split(/<br\s*\/?>/).map((line,i)=>`<span class="scene-line" style="--line-order:${i}"><i>${line.trim()}</i></span>`).join('');

export function navigation(l,page,id){
 const t=content[l],other=l==='ru'?'en':'ru',section=page==='home'?'':page==='case'?'projects':page;
 const path=(s,proj='')=>`/${l}/${s?`${s}/`:''}${proj?`${proj}/`:''}`;
 const items=[['projects',t.nav.work,'selected','pushkin-01'],['services',t.nav.expertise,'expertise','cathedral-01'],['studio',t.nav.studio,'studio','hamlet-02'],['contact',t.nav.contact,'contact','pushkin-02']];
 const logo=`<img class="brand-mark" src="/assets/byro-mark.svg" width="200" height="100" alt="BYRO">`;
 return `<header class="site-header ${page==='home'?'on-dark':''}" data-header>
  <a href="${path('')}" class="brand" aria-label="BYRO ${text(l,'Главная','Home')}">${logo}</a>
  <nav class="desktop-nav" aria-label="${text(l,'Основная навигация','Main navigation')}">${items.map(([s,label])=>`<a href="${path(s)}" data-page-link ${section===s?'aria-current="page"':''}><span>${label}</span></a>`).join('')}</nav>
  <div class="header-actions"><a class="locale" href="/${other}/${section?`${section}/`:''}${id?`${id}/`:''}" data-locale data-page-link aria-label="${text(l,'English','Русская версия')}">${other.toUpperCase()}</a><button class="menu-toggle" data-menu-button disabled aria-controls="site-menu" aria-expanded="false"><span>${t.nav.menu}</span><i aria-hidden="true"><b></b><b></b></i></button></div>
 </header>
 <dialog id="site-menu" class="menu" aria-label="${t.nav.menu}">
  <div class="menu-world" aria-hidden="true">${picture('pushkin-01','',false,'(max-width:700px) 160vh, 100vw',true)}<div class="menu-light"></div></div>
  <div class="menu-top"><a href="${path('')}" class="brand">${logo}</a><button data-menu-close class="menu-close">${t.nav.close}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 4 16 16M4 20 20 4"/></svg></button></div>
  <div class="menu-layout"><nav aria-label="${text(l,'Разделы сайта','Site sections')}">${items.map(([s,label,hash,m])=>`<a href="${page==='home'?`#${hash}`:path(s)}" data-page-link data-menu-link data-preview="${m}" ${previewAttrs(m)}><span>${label}</span>${arrow}</a>`).join('')}</nav><div class="menu-note"><p>${text(l,'Продумываем событие.<br> Создаём пространство.<br> Соединяем людей.','Direct the occasion.<br> Shape the space.<br> Bring people together.')}</p><span>${text(l,'В кадре — проекты BYRO','In view: BYRO projects')}</span></div></div>
  <div class="menu-bottom"><a href="mailto:info@byro.team">info@byro.team</a><a href="tel:+79800980735">+7 980 098 07 35</a><a href="https://t.me/byro_team">Telegram ${arrow}</a></div>
 </dialog>`;
}

export function homepage(l){
 const featured=projects.filter(p=>p.featured);
 const detail=[
  {image:'pushkin-01',title:text(l,'Увидеть место.','Read the place.'),copy:text(l,'Архитектура задаёт масштаб. В Пушкинском музее сценография работала с существующим пространством и его ограничениями.','Architecture sets the scale. At the Pushkin Museum, the scenography worked with the existing space and its restrictions.'),fact:text(l,'ГМИИ им. А. С. Пушкина · 2023','Pushkin Museum · 2023')},
  {image:'pushkin-02',title:text(l,'Найти свет.','Find the light.'),copy:text(l,'Музейный режим стал условием для светового решения. Свечи, бархат и детали приёма собрали атмосферу вечера.','Museum restrictions shaped the lighting. Candles, velvet and the reception details set the atmosphere for the evening.'),fact:text(l,'Свет и сценография','Lighting and scenography')},
  {image:'pushkin-03',title:text(l,'Собрать событие.','Bring it together.'),copy:text(l,'Экскурсия, лекция, приём и джаз — разные эпизоды одной программы. Режиссура пространства встречается с работой продюсера.','A tour, a lecture, a reception and jazz: distinct episodes in one programme. Spatial direction meets the work of production.'),fact:text(l,'Программа и продюсирование','Programme and production')}
 ];
 return `
 <section class="intro" hidden aria-label="${text(l,'Вступление','Opening')}"><div class="intro-shots">${['pushkin-03','pushkin-02','pushkin-01'].map((m,i)=>`<figure data-shot="${i}"><div class="intro-ambient" aria-hidden="true">${picture(m,'',false,'100vw',true)}</div>${picture(m,'',false,'(max-width:700px) 100vw, 100vw',true)}<figcaption>${text(l,'Пушкинский музей · BYRO','Pushkin Museum · BYRO')}</figcaption></figure>`).join('')}</div><button class="intro-skip" data-skip>${text(l,'Пропустить','Skip')}${arrow}</button><img class="intro-logo" src="/assets/byro-mark.svg" alt="BYRO" width="200" height="100"></section>
 <section class="hero" data-hero data-dark>
  <div class="hero-stage">
   <div class="hero-scene">${heroPicture(text(l,'Закрытый приём в Пушкинском музее','Private reception at the Pushkin Museum'))}</div>
   <div class="hero-veil" aria-hidden="true"></div><div class="hero-explore" aria-hidden="true">${heroPicture()}</div>
   <div class="hero-portal" aria-hidden="true"><div class="hero-word"><div class="hero-word-fill">${heroPicture()}</div></div></div>
   <div class="hero-depth" aria-hidden="true">${heroPicture()}</div>
   <div class="hero-base"><h1>${text(l,'Придаём форму<br> <em>смыслам.</em>','Giving ideas<br> <em>form.</em>')}</h1><div><p>${text(l,'События, придуманные<br> и воплощённые BYRO.','Occasions conceived<br> and produced by BYRO.')}</p>${action('#selected',text(l,'Смотреть проекты','Explore the work'),'action-light')}</div></div>
   <div class="event-room event-glimpse" aria-hidden="true">${picture('pushkin-02','',false,'100vw',true)}</div>
   <div class="hero-reveal"><p>${sceneLines(text(l,'Место становится<br> <em>событием.</em>','A place becomes<br> <em>an occasion.</em>'))}</p><aside class="event-evidence"><div>${[text(l,'Экскурсия.','A tour.'),text(l,'Лекция.','A lecture.'),text(l,'Приём.','A reception.'),text(l,'Джаз.','Jazz.')].map((w,i)=>`<span style="--beat:${i}"><i>${w}</i></span>`).join('')}</div>${action(projectLink(l,'pushkin-museum'),text(l,'Внутри проекта','Inside the project'),'action-light')}</aside><span>${text(l,'Пушкинский музей, Москва · 2023','Pushkin Museum, Moscow · 2023')}</span></div>
   <button class="hero-scroll" type="button" data-enter-occasion hidden><span>${text(l,'Внутрь события','Inside the occasion')}</span><i aria-hidden="true"></i></button>
 <section class="approach" id="approach" data-approach data-dark aria-label="${text(l,'Подход BYRO','BYRO approach')}">
  <div class="approach-stage"><div class="approach-images" aria-hidden="true">${detail.map((d,i)=>`<figure data-approach-image="${i}">${picture(d.image,'',false,'100vw',true)}</figure>`).join('')}</div><div class="approach-cue" aria-hidden="true"><i></i></div><div class="approach-content"><h2>${text(l,'До того,<br> как войдут<br> <em>гости.</em>','Before<br> the guests<br> <em>arrive.</em>')}</h2><div class="approach-notes">${detail.map((d,i)=>`<article data-approach-note="${i}"><h3>${d.title}</h3><p>${d.copy}</p><span class="scene-fact">${d.fact}</span></article>`).join('')}</div><a class="approach-source action action-light" href="https://t.me/byro_team/42"><span class="action-label">${text(l,'Как создавался вечер','How the evening was made')}</span><span class="action-arrow">${arrow}</span></a></div></div>
 </section></div></section>
 ${v24Scenes(l)}
 ${contactEnding(l)}`;
}

export function contactEnding(l){return blackout(l,briefFields);}

export function briefFields(l){return `<form class="brief-sheet" data-brief hidden novalidate>
 <div class="brief-heading"><h3>${text(l,'Сначала —<br><em>ваш замысел.</em>','First,<br><em>your idea.</em>')}</h3><p>${text(l,'Короткий бриф откроет готовое письмо в вашем почтовом приложении.','This brief opens a prepared message in your email application.')}</p></div>
 <fieldset class="brief-directions"><legend>${text(l,'Что создаём?','What are we creating?')}</legend>${[['event',text(l,'Событие','An occasion')],['space',text(l,'Сценография','Scenography')],['other',text(l,'Другое','Something else')]].map(([value,label])=>`<label><input type="radio" name="direction" value="${value}"><span>${label}</span></label>`).join('')}</fieldset>
 <label class="brief-project"><span>${text(l,'Расскажите о проекте','Tell us about the project')}</span><textarea name="project" rows="3" required placeholder="${text(l,'Идея, место, дата. Что уже известно?','The idea, place, date. What do you know so far?')}"></textarea><small>${text(l,'Можно начать с нескольких слов.','A few words are enough to begin.')}</small></label>
 <div class="brief-identity"><label><span>${text(l,'Как к вам обращаться','Your name')}</span><input name="name" autocomplete="name" required placeholder="${text(l,'Ваше имя','Your name')}"></label><label><span>Email</span><input name="email" type="email" autocomplete="email" inputmode="email" required placeholder="name@company.com"></label></div>
 <div class="brief-finish"><p data-brief-progress>${text(l,'Начните с идеи.','Begin with an idea.')}</p><button type="submit" class="action action-light"><span class="action-label">${text(l,'Открыть письмо','Open email draft')}</span></button></div><p role="status" aria-live="polite" data-form-status></p>
 </form>`;}
export function composedTitle(l,p){
 const names={
 'pushkin-museum':{ru:['Пушкинский','музей'],en:['Pushkin','Museum']},
 cathedral:{ru:['Кафедральный','собор'],en:['The','Cathedral']},
 'zarina-rogov':{ru:['ZARINA','× ROGOV'],en:['ZARINA','× ROGOV']},
 hamlet:{ru:['Гамлет'],en:['Hamlet']},sminex:{ru:['Sminex'],en:['Sminex']},
 'art-auction':{ru:['Аукцион','искусства'],en:['Art','auction']}
 };
 return (names[p.id]?.[l]||[p[l].short]).map(line=>`<span class="title-line">${esc(line)}</span>`).join('');
}
