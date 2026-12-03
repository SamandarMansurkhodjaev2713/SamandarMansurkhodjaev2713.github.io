import {forwardStop,GestureGate,backwardKey,reversedTouch} from './scene-navigation.mjs';
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const coarse=matchMedia('(pointer: coarse)');
const lang=document.documentElement.lang;
const hydratedRoots=new WeakSet(),attributeValues=new WeakMap();
function attr(el,name,value){if(!el)return;let values=attributeValues.get(el);if(!values){values=new Map();attributeValues.set(el,values);}value=String(value);if(values.get(name)===value)return;values.set(name,value);el.setAttribute(name,value);}
function inert(el,value){if(el&&el.inert!==value)el.inert=value;}
const wording=(ru,en)=>lang==='ru'?ru:en;
let lightCueUntil=0;
const light=(height=innerHeight)=>reduce.matches||height<480||navigator.connection?.saveData||navigator.deviceMemory&&navigator.deviceMemory<4;
document.documentElement.classList.add('js-ready');
document.documentElement.classList.toggle('motion-light',!!light());
const easing='cubic-bezier(.16,1,.3,1)';
const menu=$('.menu'),menuButton=$('[data-menu-button]'),closeButton=$('[data-menu-close]');
let lastFocus=null,closeTimer=0,menuReadyTimer=0,menuGeneration=0,departing=false,menuPreviewGeneration=0,departureTimer=0;
function captureMenuScene(){
 const candidates=$$('.hero-scene img,.event-room img,.approach-images figure img,.chapter-frame img,.row-mobile img,.montage-shot.is-active img,.service-scene img,.case-cover img,.case-gallery img,.discipline-world img,.founder-photo img,[data-studio] figure img,.studio-document img,.worlds-flood figure.is-active img,.film-chapter-stills img,.craft.is-active .craft-media img,.origin-photo img,.film-edit img,.film-next-frame img');
 let source=null,visibleHeight=0;
 for(const image of candidates){
  if(!image.naturalWidth)continue;
  const rect=image.getBoundingClientRect();
  const overlap=Math.min(rect.bottom,innerHeight)-Math.max(rect.top,0);
  if(overlap<=visibleHeight||rect.width===0||getComputedStyle(image).visibility==='hidden')continue;
  source=image;
  visibleHeight=overlap;
 }
 if(hero&&near(hero)){const p=progress(hero);source=p<.20?heroSceneImage:p<.86||!approachFinalImage?.naturalWidth?eventRoomImage:approachFinalImage;}
 const im=$('.menu-world img');if(!im||!source?.naturalWidth){hydrate($('.menu-world'));return;}
 const css=getComputedStyle(source);
 im.removeAttribute('srcset');im.removeAttribute('data-src');im.removeAttribute('data-srcset');im.src=source.currentSrc;im.style.objectPosition=css.objectPosition;im.style.objectFit=css.objectFit;
}
function openMenu(){
 const wasOpen=menu.open;if(wasOpen&&!menu.classList.contains('is-closing')&&!menu.classList.contains('is-selecting'))return;
 clearTimeout(closeTimer);menuGeneration++;menuPreviewGeneration++;cancelOpening();if(!wasOpen)lastFocus=document.activeElement;
 captureMenuScene();
 if(lensFrame)cancelAnimationFrame(lensFrame);lensFrame=0;
 if(!menu.open)menu.showModal();menu.scrollTop=0;
 const menuCursor=$('.cursor-layer');$('.scene-cursor')?.classList.remove('active');if(menuCursor)menu.append(menuCursor);
 const optical=$('.optical-pointer');if(optical)menu.append(optical);
 clearTimeout(menuReadyTimer);const generation=menuGeneration;
 menuReadyTimer=setTimeout(()=>{if(menu.open&&generation===menuGeneration){menu.classList.remove('is-opening');refreshPointerContext();}},light()?0:600);
 menu.classList.remove('is-closing','is-selecting');menu.classList.add('is-opening');
 $$('[data-menu-link]',menu).forEach(a=>a.classList.remove('is-chosen'));
 document.body.classList.add('is-menu-open');menuButton.setAttribute('aria-expanded','true');closeButton.focus({preventScroll:true});
}
function closeMenu({immediate=false,selection=false,restore=true}={}){
 clearTimeout(closeTimer);clearTimeout(menuReadyTimer);menuGeneration++;menuPreviewGeneration++;
 const finish=()=>{restorePointer();const menuCursor=$('.cursor-layer');$('.scene-cursor')?.classList.remove('active');if(menuCursor)document.body.append(menuCursor);menu.close();menu.classList.remove('is-opening','is-closing','is-selecting');document.body.classList.remove('is-menu-open');menuButton.setAttribute('aria-expanded','false');if(restore)lastFocus?.focus({preventScroll:true});requestAnimationFrame(startLens);};
 if(immediate||light()){finish();return;}
 menu.classList.remove('is-opening');menu.classList.add(selection?'is-selecting':'is-closing');closeTimer=setTimeout(finish,450);
}
menuButton?.addEventListener('click',openMenu);if(menuButton)menuButton.disabled=false;closeButton?.addEventListener('click',()=>closeMenu());
menu?.addEventListener('cancel',e=>{e.preventDefault();closeMenu();});
menu?.addEventListener('keydown',e=>{
 if(e.key!=='Tab')return;const all=$$('a,button',menu);
 if(e.shiftKey&&document.activeElement===all[0]){e.preventDefault();all.at(-1).focus();}
 else if(!e.shiftKey&&document.activeElement===all.at(-1)){e.preventDefault();all[0].focus();}
});
$$('[data-menu-link]').forEach(a=>{
 const show=async()=>{
  const im=$('.menu-world img');if(!im)return;const src=`/assets/media/${a.dataset.preview}.webp`;
  const token=++menuPreviewGeneration;if(im.getAttribute('src')===src)return;
  const sizes='(max-width:700px) 160vh, 100vw';
  try{await decodedImage(src,a.dataset.previewSrcset,sizes);}catch{return;}
  if(token!==menuPreviewGeneration||!menu.open)return;
  im.getAnimations().forEach(x=>x.cancel());im.sizes=sizes;if(a.dataset.previewSrcset)im.srcset=a.dataset.previewSrcset;else im.removeAttribute('srcset');im.src=src;im.style.objectFit='cover';im.style.objectPosition='center';
  if(!light())im.animate([{transform:'translateY(18%) scale(1.03)',opacity:.25},{transform:'scale(1.03)',opacity:.48}],{duration:1000,easing});
 };
 for(const event of ['pointerenter','pointerdown','focus'])a.addEventListener(event,show);
});
function wipe(label,isLocale=false){$('.transit span').textContent=label;document.documentElement.classList.toggle('is-locale',isLocale);document.documentElement.classList.add('is-departing');}
function clearTransitionNames(){$$('[style*="view-transition-name"]').forEach(x=>x.style.viewTransitionName='');}
function nameCase(anchor){
 clearTransitionNames();let image=$('img',anchor),title=$('h2,h3',anchor);
 if(!image?.getClientRects().length){const candidate=$('.floating-preview.active img:not(.preview-outgoing),.archive-hover-preview.active img');image=anchor.dataset.preview&&candidate?.getAttribute('src')?.includes(anchor.dataset.preview)?candidate:null;}
 if(image)image.style.viewTransitionName='case-media';if(title)title.style.viewTransitionName='case-title';
}
function rememberLocale(dest){
 const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-3;
 const section=atEnd?$('.footer'):hero&&scrollY<(geometry.get(hero)?.bottom||0)?hero:[...$$('main section'),$('.footer')].filter(Boolean).filter(el=>el.getBoundingClientRect().top<=innerHeight*.32).at(-1);
 if(!section)return;
 const top=section.getBoundingClientRect().top+scrollY;
 const key=section===hero?'opening':section.matches('.footer')?'footer':section.id||`section-${$$('main section').indexOf(section)}`;
 const inline=$('#inline-brief'),brief=$('.brief'),form=$('[data-brief]');
 const briefState={inline:!!inline&&!inline.hidden,open:!!brief?.open,fields:form?Object.fromEntries(new FormData(form)):null};
 try{sessionStorage.setItem('byro-locale-position',JSON.stringify({path:dest.pathname,key,offset:(scrollY-top)/Math.max(1,section.offsetHeight),atEnd,briefState,time:Date.now()}));}catch{}
}
function anchorPosition(target){
 if(target===approach&&!light()){if(layoutPending)measure();const r=geometry.get(hero);if(r)return r.top+(r.height-(r.viewport||innerHeight))*.51;}
 return target.getBoundingClientRect().top+scrollY;
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-page-link]');
 if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const dest=new URL(a.href,location.href);if(dest.origin!==location.origin)return;
 if(a.hasAttribute('data-locale')){if(location.hash)dest.hash=location.hash;rememberLocale(dest);}
 if(a.hasAttribute('data-locale')&&$('[data-archive]'))dest.search=location.search;
 if(a.hasAttribute('data-locale'))a.href=dest.href;
 if(dest.pathname===location.pathname&&dest.hash){
  const target=document.getElementById(decodeURIComponent(dest.hash.slice(1)));if(!target)return;e.preventDefault();
  if(a.hasAttribute('data-menu-link'))a.classList.add('is-chosen');
  if(menu.open)closeMenu({selection:true,restore:false});
  history.pushState(null,'',dest.hash);
  animateScroll(anchorPosition(target),{duration:950,onDone:()=>{target.tabIndex=-1;target.focus({preventScroll:true});}});return;
 }
 if(dest.pathname===location.pathname)return;
 if(departing){e.preventDefault();return;}
 if(a.dataset.case){nameCase(a);if(document.startViewTransition&&!light())return;}
 if(light())return;
 e.preventDefault();departing=true;if(menu.open)closeMenu({restore:false});
 wipe(a.hasAttribute('data-locale')?(lang==='ru'?'English':'Русский'):a.innerText.replace(/\s+/g,' ').trim().slice(0,60),a.hasAttribute('data-locale'));
 departureTimer=setTimeout(()=>location.assign(dest.href),570);
});
if(document.body.dataset.page==='case'){
 $('.case-cover img')?.style.setProperty('view-transition-name','case-media');
 $('[data-case-title]')?.style.setProperty('view-transition-name','case-title');
}
addEventListener('pageshow',()=>{clearTimeout(departureTimer);departureTimer=0;departing=false;document.documentElement.classList.remove('is-departing','is-locale');if(menu?.open)closeMenu({immediate:true});if(document.body.dataset.page!=='case')clearTransitionNames();requestPaint();});

// The introduction uses photographs; the ZARINA scene below is the real video.
const intro=$('.intro'),hero=$('[data-hero]');let introDone=false;const introTimers=[];
function heroEntry(){
 if(!hero)return;
 // Start the room transfer during the intro exit, even while the exterior is decoding.
 queueMicrotask(()=>{if(!light())hydrate(eventRoom);});
 const enter=()=>{hero.classList.add('hero-entry','is-interactive');lightCueUntil=performance.now()+1600;requestAnimationFrame(startLens);};
 const image=$('.hero-scene img');
 if(image?.complete&&image.naturalWidth)enter();else Promise.resolve(image?.decode()).catch(()=>{}).then(enter);
}

function endIntro({focus=false}={}){
 if(introDone)return;introDone=true;introTimers.forEach(clearTimeout);
 if(intro&&!intro.hidden){
  if(light())intro.hidden=true;
  else{
   const hide=()=>{
    clearTimeout(fallback);
    intro.removeEventListener('animationend',finish);
    intro.hidden=true;
   };
   const finish=event=>{if(event.target===intro&&event.animationName==='menu-out')hide();};
   const fallback=setTimeout(hide,1100);
   intro.addEventListener('animationend',finish);
   intro.classList.add('is-done');
  }
 }
 for(const x of [$('.site-header'),$('.footer'),...$$('main>section')])if(x)x.inert=false;
 document.body.style.overflow='';heroEntry();if(focus)$('.hero-base a')?.focus({preventScroll:true});
}
let seen=true;try{seen=sessionStorage.getItem('byro-intro')==='seen';}catch{}
if(intro&&!seen&&!light()&&!location.hash){
 try{sessionStorage.setItem('byro-intro','seen');}catch{}
 intro.hidden=false;document.body.style.overflow='hidden';
 for(const x of [$('.site-header'),$('.footer'),...$$('main>section').filter(x=>x!==intro)])if(x)x.inert=true;
 const shots=$$('[data-shot]',intro);
 // Decode each cut before presenting it. Only the intro's three responsive frames are requested.
 hydrate(shots[0]);
 const ready=im=>Promise.race([im.decode().catch(()=>{}),new Promise(r=>introTimers.push(setTimeout(r,1200)))]);
 (async()=>{
  await ready($('img',shots[0]));if(introDone)return;shots[0].classList.add('active');if(shots[1])hydrate(shots[1]);
  for(let i=1;i<shots.length;i++){
   await new Promise(r=>introTimers.push(setTimeout(r,1150)));if(introDone)return;
   await ready($('img',shots[i]));if(introDone)return;
   if(shots[i+1])hydrate(shots[i+1]);
   if($('img',shots[i]).naturalWidth){shots.forEach(x=>x.classList.remove('active'));shots[i].classList.add('active');}
   // Prepare the same room image while its intro cut is on screen.
   if(i===1)hydrate(eventRoom);
  }
  introTimers.push(setTimeout(()=>endIntro(),1300));
 })();
 // Even a failed transfer cannot trap the page or its focus.
 introTimers.push(setTimeout(()=>endIntro(),6500));
 $('[data-skip]').addEventListener('click',()=>endIntro({focus:true}));
 intro.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();endIntro({focus:true});}});
 $('[data-skip]').focus({preventScroll:true});
}else{introDone=true;heroEntry();}

// Scene geometry is cached on resize/load. A frame never measures all offscreen content.
const approach=$('[data-approach]'),montage=$('[data-montage]'),header=$('[data-header]');
const openingBase=$('.hero-base'),portal=$('.hero-portal'),explore=$('.hero-explore'),explorePicture=$('picture',explore||document),exploreImage=$('img',explore||document);
const heroSceneImage=$('.hero-scene img'),heroVeil=$('.hero-veil');
const heroDepth=$('.hero-depth');
const wordPicture=$('.hero-word-fill picture'),eventRoom=$('.event-room'),programme=$('.event-evidence'),eventReveal=$('.hero-reveal');
const eventRoomImage=eventRoom?.querySelector('img'),heroScroll=$('.hero-scroll'),approachContent=$('.approach-content'),eventTypeLines=$$('.hero-reveal .scene-line>i');
const programmeLines=$$('.event-evidence>div i');
let approachTypeLines=[],approachExposed=false;
let opticalFrame={width:innerWidth,height:innerHeight},opticalMetrics=[];
const approachNotes=$$('[data-approach-note]'),approachFinal=$('[data-approach-image="2"]'),approachFinalImage=approachFinal?.querySelector('img');
const montageShots=$$('[data-montage-shot]'),montageWords=$$('.montage-title>span');
const montageCaptions=montageShots.map(el=>$('figcaption',el)),montageImages=montageShots.map(el=>$('img',el)),approachHeads=approachNotes.map(el=>$('h3',el));
const montageControls=$('.montage-controls'),montageButtons=$$('[data-montage-step]');
const soft=x=>{x=clamp(x);return x*x*(3-2*x);};
const thoughtMix=p=>{const a=clamp((p-.58)/.10),b=clamp((p-.78)/.10);return [1-soft(a/.7),soft((a-.3)/.7)*(1-soft(b/.7)),soft((b-.3)/.7)];};
const geometry=new Map(),styleValues=new WeakMap();let scheduled=0,layoutPending=true,openingFrame=0,openingRunning=false,layoutRevision=0,firstShotY=null;
const tracked=[...new Set([hero,montage,...$$('main>section,[data-feature],[data-work],.service-row,[data-studio],[data-recede],.case-cover,.case-gallery figure,.discipline-world,[data-dark]')].filter(Boolean))];
const darkRegions=tracked.filter(el=>el!==approach&&(el.hasAttribute('data-dark')||el.hasAttribute('data-dark-mobile')));
function hydrate(root){if(!root||hydratedRoots.has(root))return;hydratedRoots.add(root);$$('img[data-src]',root).forEach(im=>{const critical=$('.hero-scene img')?.getAttribute('src');if(im.dataset.src==='/assets/media/pushkin-01.webp'&&critical?.startsWith('data:image/webp')){im.removeAttribute('data-srcset');im.loading='eager';im.src=critical;}else{if(im.dataset.srcset){im.srcset=im.dataset.srcset;delete im.dataset.srcset;}im.loading='eager';im.src=im.dataset.src;}delete im.dataset.src;im.decode?.().then(requestPaint).catch(()=>{});});}
function set(el,name,value){if(!el)return;let values=styleValues.get(el);if(!values){values=new Map();styleValues.set(el,values);}const v=String(value);if(values.get(name)===v)return;values.set(name,v);el.style.setProperty(name,v);}
function measure(){
 const y=scrollY;for(const el of tracked){const r=el.getBoundingClientRect();geometry.set(el,{top:r.top+y,height:r.height,bottom:r.bottom+y});}
 for(const el of [hero,montage]){const r=geometry.get(el),stage=el?.querySelector('.hero-stage,.montage-stage');if(r&&stage)r.viewport=stage.offsetHeight;}
 if(explore&&hero){
  const viewport=innerWidth,height=geometry.get(hero).viewport,stageWidth=heroStage.clientWidth,left=portal.offsetLeft,top=portal.offsetTop;
  const dimensions=[viewport,height,stageWidth,left,top];
  if(dimensions.some((value,i)=>value!==opticalMetrics[i])){
   opticalMetrics=dimensions;opticalFrame={width:viewport,height};
   const size=viewport<=700?330:480;
   explorePicture.style.width=`${viewport}px`;explorePicture.style.height=`${height}px`;explore.style.width=explore.style.height=`${size}px`;
   // The same photograph has exactly the same optical coordinates through all letters.
   if(wordPicture){wordPicture.style.width=`${viewport}px`;wordPicture.style.height=`${height}px`;wordPicture.style.transform=`translate3d(${-left}px,${-top}px,0)`;}
   if(heroDepth){
   // The foreground is an actual column from this same photograph, not invented scenery.
   const width=stageWidth,fit=viewport<=700?'contain':'cover',scale=Math[fit==='contain'?'min':'max'](width/1680,height/1117),ox=(width-1680*scale)*.5,oy=(height-1117*scale)*(viewport<=700?.30:.56);
   const points=[[748,318],[794,318],[808,326],[804,341],[796,348],[790,732],[801,759],[739,759],[748,732],[755,348],[745,341]];
   heroDepth.style.clipPath=`polygon(${points.map(([x,y])=>`${(width/2+(ox+x*scale-width/2)*(fit==='cover'?1.025:1)).toFixed(2)}px ${(height/2+(oy+y*scale-height/2)*(fit==='cover'?1.025:1)).toFixed(2)}px`).join(',')})`;
   }
  }
 }
 layoutPending=false;
}
function progress(el,y=scrollY){const r=geometry.get(el);return r?clamp((y-r.top)/Math.max(1,r.height-(r.viewport||innerHeight))):0;}
function near(el,y=scrollY,height=innerHeight){const r=geometry.get(el);return !!r&&r.bottom>y-80&&r.top<y+height+100;}
function paint(shot){
 scheduled=0;if(document.hidden)return;if(layoutPending)measure();const y=shot?.y??scrollY,h=shot?.height??innerHeight;
 const lightMode=light(h),nearHero=near(hero,y,h),nearMontage=!shot&&near(montage,y,h);
 hero?.classList.toggle('has-event-layers',!lightMode&&nearHero);montage?.classList.toggle('has-edit-layers',!lightMode&&nearMontage);
 const dark=darkRegions.some(el=>{const r=geometry.get(el);return r.top<y+65&&r.bottom>y+65&&(el.hasAttribute('data-dark')||layoutWidth<=700);});
 header?.classList.toggle('on-dark',dark);header?.classList.toggle('is-scrolled',y>30);
 const montageBounds=geometry.get(montage);
 header?.classList.toggle('in-cinema',!lightMode&&!!montageBounds&&y>=montageBounds.top-1&&progress(montage,y)<1);
 if(approach&&!lightMode&&!nearHero)inert(approach,true);
 if(light()){set(portal,'visibility','visible');hero?.classList.remove('portal-ready');for(const el of [portal,heroSceneImage,heroVeil,openingBase,heroScroll,eventReveal,eventRoom,eventRoomImage,approach,approachContent,...eventTypeLines,...programmeLines,...approachTypeLines]){if(el){el.style.removeProperty('transform');el.style.removeProperty('opacity');styleValues.delete(el);}}if(openingBase)inert(openingBase,false);if(programme)inert(programme,false);if(approach)inert(approach,false);if(near(montage,y))hydrate(montage);approachNotes.forEach(x=>{x.removeAttribute('aria-hidden');attributeValues.delete(x);for(const key of ['opacity','visibility','transform'])x.style.removeProperty(key);styleValues.delete(x);});[...montageShots,...montageCaptions,...montageWords].forEach(x=>{for(const key of ['opacity','visibility','transform'])x.style.removeProperty(key);styleValues.delete(x);});return;}
 if(hero&&!nearHero)hero.classList.remove('portal-ready');
 if(hero&&nearHero){
  const whole=progress(hero,y),camera=clamp(whole/.29),opening=clamp(whole/.10),reveal=clamp((whole-.16)/.16)*(1-clamp((whole-.385)/.045));
  if(whole>.10)hydrate(eventRoom);if(whole>.43)hydrate(approachFinal);
  set(portal,'transform',`scale(${(1+Math.pow(camera,2.2)*3.2).toFixed(4)})`);set(portal,'opacity',(1-clamp((whole-.20)/.09)).toFixed(4));
  set(heroSceneImage,'transform',`scale(${(1.025+camera*.035).toFixed(4)})`);set(heroVeil,'opacity',(.86*(1-camera)).toFixed(4));hero.classList.toggle('portal-ready',whole<.29);
  set(openingBase,'opacity',(1-opening).toFixed(3));set(openingBase,'transform',`translateY(${-opening*35}px)`);set(heroScroll,'opacity',(1-opening).toFixed(3));
  inert(heroScroll,whole>.016);
  set(heroDepth,'opacity',((1-opening)*.34).toFixed(3));
  set(eventReveal,'opacity',reveal.toFixed(3));set(eventReveal,'transform',`translateY(${(1-clamp((whole-.12)/.20))*20}px)`);
  const roomReady=eventRoomImage?.complete&&eventRoomImage?.naturalWidth;
  set(eventRoom,'transform',`translateY(${(1-clamp((whole-.08)/.22))*8}%)`);set(eventRoom,'opacity',roomReady?clamp((whole-.08)/.22).toFixed(4):0);
  set(eventRoomImage,'transform',`scale(${(1.035-clamp((whole-.27)/.35)*.035).toFixed(4)})`);
  eventTypeLines.forEach((line,i)=>{set(line,'transform',`translateY(${(1-clamp((whole-(i?.19:.17))/.13))*32}px)`);set(line,'opacity',clamp((whole-.17)/.13).toFixed(3));});
  programmeLines.forEach((line,i)=>{const a=soft((whole-(.19+i*.018))/.085);set(line,'opacity',a.toFixed(4));set(line,'transform',`translateY(${((1-a)*22).toFixed(2)}px)`);});
  programme?.classList.toggle('is-settled',whole>.24&&whole<.43);eventReveal?.classList.toggle('is-settled',reveal>.78);inert(programme,reveal<.9);
  inert(openingBase,opening>.8);set(portal,'visibility',whole>.29?'hidden':'visible');hero.classList.toggle('is-passing',whole>.005&&whole<.28);
  if(whole>.36||approachExposed){
  const entry=clamp((whole-.36)/.15),index=whole<.63?0:whole<.83?1:2;
  approachExposed=entry>0;
  inert(approach,entry<.8);set(approach,'opacity',entry.toFixed(3));set(approachContent,'transform',`translateY(${(1-entry)*40}px)`);
  approachTypeLines.forEach(line=>{set(line,'transform',`translateY(${(1-entry)*28}px)`);set(line,'opacity',entry.toFixed(3));});
  const rise=approachFinalImage?.complete&&approachFinalImage.naturalWidth?clamp((whole-.72)/.19):0;
  set(approachFinal,'transform',`translateY(${(1-rise)*8}%)`);set(approachFinal,'opacity',rise.toFixed(4));set(approachFinal,'visibility',rise>0?'visible':'hidden');
  const thoughts=thoughtMix(whole);approachNotes.forEach((el,i)=>{const alpha=thoughts[i],active=i===index;el.classList.toggle('is-active',active);attr(el,'aria-hidden',!active);set(el,'opacity',alpha.toFixed(4));set(el,'visibility',alpha>.001?'visible':'hidden');const entering=i===0?1:soft((whole-(i===1?.58:.78))/.10),leaving=i===2?0:soft((whole-(i===0?.58:.78))/.10);set(el,'transform',`translateY(${((1-entering)*42-leaving*30).toFixed(2)}px)`);set(approachHeads[i],'--thought-light',Math.max(0,Math.min(1,alpha*1.6-.15)).toFixed(3));});
  }else inert(approach,true);
  header?.classList.toggle('in-event',whole>.27);
  if(whole>.002&&whole<.19&&explore){
   // A single owner takes the settled pointer light to O before the camera passes.
   const focus=clamp(whole/.075),size=innerWidth<=700?330:480,x=((1-focus)*lx+focus*.83)*opticalFrame.width-size/2,y=((1-focus)*ly+focus*.40)*opticalFrame.height-size/2;
   set(explore,'transform',`translate3d(${x}px,${y}px,0)`);set(explorePicture,'transform',`translate3d(${-x}px,${-y}px,0)`);
   set(explore,'opacity',(.9*(1-clamp((whole-.10)/.09))).toFixed(3));
  }else if(whole>=.19&&explore)set(explore,'opacity',0);
  else if(whole<=.002)startLens();
 }
 if(shot)return;
 for(const [el,r] of geometry){
  if(r.bottom<y-100||r.top>y+h+120)continue;
  if(el.hasAttribute('data-feature')){
   const progress=soft((h-(r.top-y))/(h*.9));
   set(el,'--feature-y',`${((1-progress)*56).toFixed(2)}px`);
   set(el,'--chapter-type-y',`${((1-progress)*27).toFixed(2)}px`);
  }
  if(el.hasAttribute('data-work')){const p=clamp((h-(r.top-y))/(h*.75));set(el,'--index-glow',p.toFixed(3));set(el,'--index-title-y',`${(1-p)*110}px`);}
  if(el.classList.contains('service-row'))set(el,'--service-y',`${(1-clamp((h-(r.top-y))/(h*.8)))*70}px`);
  if(el.hasAttribute('data-studio'))set(el,'--studio-y',`${(1-clamp((h-(r.top-y))/h))*90}px`);
  if(el.hasAttribute('data-recede'))set(el,'--curtain-open',clamp((h-(r.top-y))/(h*.9)).toFixed(4));
  if(el.classList.contains('case-cover'))set(el,'--case-scale',(1+clamp((y-r.top)/h)*.06).toFixed(3));
  if(el.matches('.case-gallery figure,.discipline-world'))set(el,'--gallery-y',`${(1-clamp((h-(r.top-y))/(h*.85)))*65}px`);
 }
 if(montage&&nearMontage){
  const p=progress(montage,y);hydrate(montage);
  const exposed=[1,...montageShots.slice(1).map((el,i)=>{const image=montageImages[i+1];return image?.complete&&image.naturalWidth?soft((p-(i===0?.16:.54))/.20):0;})];
  const alphas=[1-soft(exposed[1]/.7),soft((exposed[1]-.3)/.7)*(1-soft(exposed[2]/.7)),soft((exposed[2]-.3)/.7)],index=alphas.indexOf(Math.max(...alphas));
  montageShots.forEach((el,i)=>{const n=exposed[i];set(el,'transform',`translateY(${((1-n)*24).toFixed(2)}px)`);set(el,'opacity',n.toFixed(4));set(el,'visibility',n>.001?'visible':'hidden');set(montageImages[i],'transform','none');el.classList.toggle('is-active',i===index);
   const caption=montageCaptions[i];set(caption,'opacity',alphas[i].toFixed(4));set(caption,'transform',`translateY(${((1-n)*20-(i<2?exposed[i+1]:0)*14).toFixed(2)}px)`);
  });
  montageWords.forEach((el,i)=>{set(el,'opacity',alphas[i].toFixed(4));set(el,'transform',`translateY(${((1-exposed[i])*28-(i<2?exposed[i+1]:0)*20).toFixed(2)}px)`);el.classList.toggle('is-active',index===i);});
  montageButtons.forEach((button,i)=>attr(button,'aria-pressed',i===index));
  // Each cut first shows the shot through its word, then the whole frame settles into exposure.
  [clamp(p/.08),clamp((p-.30)/.08),clamp((p-.68)/.08)].forEach((settle,i)=>{set(montageShots[i],'--settle',settle.toFixed(3));set(montageWords[i],'--settle',settle.toFixed(3));});
 }
}
function requestPaint(){if(openingRunning)return;if(!scheduled)scheduled=requestAnimationFrame(()=>paint());}
function invalidate(){layoutPending=true;layoutRevision++;$('.archive-hover-preview')?.classList.remove('active');requestPaint();}
// Mobile browser chrome changes height during a swipe. It must not cut a passage short.
let layoutWidth=innerWidth;
addEventListener('scroll',requestPaint,{passive:true});addEventListener('resize',()=>{if(innerWidth!==layoutWidth||!coarse.matches||light())cancelOpening();document.documentElement.classList.toggle('motion-light',!!light());layoutWidth=innerWidth;invalidate();},{passive:true});addEventListener('load',invalidate,{once:true});document.fonts.ready.then(invalidate);
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelOpening();else invalidate();});requestPaint();

// One owner for gesture steps, menu handoffs and anchors. There is NO scroll-event snap.
const gestureGate=new GestureGate();let scrollGeneration=0;
function cancelOpening(){
 const wasRunning=openingRunning;
 if(openingFrame)cancelAnimationFrame(openingFrame);
 openingFrame=0;openingRunning=false;firstShotY=null;scrollGeneration++;
 if(wasRunning)refreshPointerContext();
}
function animateScroll(top,{duration=1100,onDone=()=>{}}={}){
 cancelOpening();const generation=scrollGeneration;
 if(light()){scrollTo({top,behavior:'instant'});onDone();requestPaint();return;}
 const from=scrollY,start=performance.now();openingRunning=true;gestureGate.start();
 const pixelRatio=devicePixelRatio||1;
 let previousPixel=Math.round(from*pixelRatio);
 const openingBounds=geometry.get(hero);
 const isFirstShot=openingBounds&&from>=openingBounds.top&&top>from&&progress(hero,top)<=.34;
 if(openingBounds&&Math.min(from,top)<openingBounds.bottom){
  hydrate(eventRoom);
  if(top>openingBounds.top+(openingBounds.height-openingBounds.viewport)*.43)hydrate(approachFinal);
 }
 function tick(time){
  if(generation!==scrollGeneration)return;
  const p=clamp((time-start)/duration),v=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
  const y=from+(top-from)*v,pixel=Math.round(y*pixelRatio);
  // The easing barely moves at either end. Reuse the frame until the next physical pixel.
  if(pixel!==previousPixel||p===1||layoutPending){
   previousPixel=pixel;
   // The first shot stays inside one sticky stage. The scroll target is also the camera sample.
   const shot=isFirstShot&&p<1&&!layoutPending?{y:pixel/pixelRatio,height:openingBounds.viewport}:undefined;
   firstShotY=shot?.y??null;
   scrollTo({top:y,behavior:'instant'});
   if(scheduled){cancelAnimationFrame(scheduled);scheduled=0;}
   paint(shot);
  }
  if(p<1)openingFrame=requestAnimationFrame(tick);else{openingFrame=0;openingRunning=false;gestureGate.finish(time);onDone();refreshPointerContext();}
 }openingFrame=requestAnimationFrame(tick);
}
function nextStop(){
 if(!hero||!introDone||light()||menu?.open||departing||innerHeight<480)return null;
 if(layoutPending)measure();
 return forwardStop({y:scrollY,viewport:innerHeight,hero:geometry.get(hero),montage:geometry.get(montage)});
}
function startStep(stop){animateScroll(stop.top,{duration:stop.kind==='opening'&&scrollY<innerHeight*.15?1450:stop.kind==='montage'?1000:900});}
heroScroll?.removeAttribute('hidden');
heroScroll?.addEventListener('click',()=>{
 const stop=nextStop();
 if(stop?.kind!=='opening')return;
 animateScroll(stop.top,{duration:1450,onDone:()=>{
  const title=$('.hero-reveal>p');
  title.tabIndex=-1;
  title.focus({preventScroll:true});
 }});
});
montageControls?.removeAttribute('hidden');
for(const [index,button] of montageButtons.entries()){
 button.addEventListener('click',()=>{
  if(light())return;
  if(layoutPending)measure();
  const bounds=geometry.get(montage);
  if(!bounds)return;
  const top=bounds.top+Math.max(0,bounds.height-bounds.viewport)*[0,.39,.76][index];
  if(Math.abs(scrollY-top)>2)animateScroll(top,{duration:900});
 });
}
addEventListener('wheel',e=>{
 if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.target instanceof Element&&e.target.closest('dialog,input,textarea,select,[contenteditable=true]'))return;
 const stop=nextStop();if(!stop&&!openingRunning){gestureGate.reset();return;}
 const decision=gestureGate.push(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1),performance.now(),openingRunning);
 if(decision==='cancel'){cancelOpening();return;}
 if(decision==='consume'||decision==='hold'){e.preventDefault();return;}
 if(decision==='advance'&&stop){e.preventDefault();startStep(stop);}
},{passive:false,capture:true});
let touchStart=null,touchStep=null;
addEventListener('touchstart',e=>{cancelOpening();if(e.touches.length!==1||e.target.closest('dialog,a,button,input,textarea,summary')){touchStart=null;return;}touchStart={x:e.touches[0].clientX,y:e.touches[0].clientY,turnY:e.touches[0].clientY};touchStep=nextStop();},{passive:true});
addEventListener('touchmove',e=>{
 if(e.touches.length!==1){touchStart=null;touchStep=null;cancelOpening();return;}if(!touchStart)return;const x=e.touches[0].clientX,y=e.touches[0].clientY,dx=x-touchStart.x,dy=touchStart.y-y;
 if(openingRunning&&reversedTouch(touchStart.turnY,y,dx)){cancelOpening();touchStep=null;touchStart=null;return;}
 touchStart.turnY=Math.min(touchStart.turnY,y);
 if(openingRunning){if(e.cancelable)e.preventDefault();return;}
 if(touchStep&&dy>5&&Math.abs(dx)<dy*.8&&e.cancelable)e.preventDefault();
 if(dy>24&&Math.abs(dx)<dy*.8&&touchStep){e.preventDefault();startStep(touchStep);touchStep=null;}
},{passive:false});
addEventListener('touchend',()=>{touchStart=null;touchStep=null;},{passive:true});
addEventListener('touchcancel',()=>{touchStart=null;touchStep=null;cancelOpening();},{passive:true});
addEventListener('keydown',e=>{if(backwardKey(e)){cancelOpening();gestureGate.reset();return;}if(['ArrowDown','PageDown',' '].includes(e.key)&&!e.target.closest('a,button,input,textarea,summary,select,dialog')){const stop=nextStop();if(stop){e.preventDefault();if(!openingRunning)startStep(stop);}}});
addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&openingRunning)cancelOpening();},{passive:true});

// A bounded feathered light window. Its mask is static; translation is composited.
let lensFrame=0,lensActive=false,heroVisible=false,lx=.65,ly=.4,tx=.65,ty=.4,lastLensTime=0;
function startLens(){if(heroVisible&&!lensFrame&&!menu?.open&&progress(hero,firstShotY??scrollY)<=.002)lensFrame=requestAnimationFrame(lensTick);}
function lensTick(time){
 lensFrame=0;if(!hero||!introDone||menu?.open||document.hidden||!heroVisible||progress(hero,firstShotY??scrollY)>.002||light())return;
 const autonomous=coarse.matches||innerWidth<=700||time<lightCueUntil;
 if(autonomous){tx=.52+Math.sin(time/1600)*.23;ty=.36+Math.cos(time/2100)*.14;lensActive=true;}
 const dt=Math.min(40,time-lastLensTime||16);lastLensTime=time;const mix=1-Math.exp(-dt/105);lx+=(tx-lx)*mix;ly+=(ty-ly)*mix;
 const size=innerWidth<=700?330:480,x=lx*opticalFrame.width-size/2,y=ly*opticalFrame.height-size/2;
 set(explore,'transform',`translate3d(${x}px,${y}px,0)`);set(explorePicture,'transform',`translate3d(${-x}px,${-y}px,0)`);
 set(explore,'opacity',lensActive?.9:0);
 if(autonomous||lensActive&&(Math.abs(tx-lx)+Math.abs(ty-ly)>.001))lensFrame=requestAnimationFrame(lensTick);
}
if(montage){new IntersectionObserver(entries=>{const nearby=entries.some(x=>x.isIntersecting);montage.classList.toggle('is-prepared',nearby&&!light());if(nearby)hydrate(montage);},{rootMargin:'900px 0px'}).observe(montage);montageImages.forEach(im=>im?.addEventListener('load',requestPaint));}
// Retain the adjacent scene's compositor planes through a fast reverse gesture.
const adjacentScenes=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('is-prepared',entry.isIntersecting&&!light())),{rootMargin:'900px 0px'});
for(const scene of [hero,$('[data-feature]')])if(scene)adjacentScenes.observe(scene);
const heroStage=$('.hero-stage');
if(heroStage)new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;if(heroVisible&&!lensFrame)lensFrame=requestAnimationFrame(lensTick);else if(!heroVisible){cancelAnimationFrame(lensFrame);lensFrame=0;}},{threshold:.1}).observe(heroStage);
heroStage?.addEventListener('pointermove',e=>{if(light()||coarse.matches||progress(hero)>.002)return;lightCueUntil=0;tx=clamp(e.clientX/opticalFrame.width,.02,.98);ty=clamp(e.clientY/opticalFrame.height,.04,.96);lensActive=true;if(!lensFrame)lensFrame=requestAnimationFrame(lensTick);},{passive:true});
heroStage?.addEventListener('pointerleave',()=>{lensActive=false;set(explore,'opacity',0);});

const sceneObserver=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('is-visible',e.isIntersecting)),{threshold:.1});
$$('[data-recede],[data-contact],.footer,.quiet-space,[data-services],[data-studio]').forEach(x=>sceneObserver.observe(x));
// Line masks preserve the actual glyphs and semantic headings. No letter scrambling.
for(const heading of $$('.approach h2,.chapter-title h2,.material-copy h2,.expertise-intro h2,.studio-teaser h2,.page-intro h1,.case-evidence h2')){
 if(heading.querySelector('.scene-line'))continue;
 const fragment=document.createDocumentFragment();let line=document.createElement('span'),inner=document.createElement('i'),order=0;
 const flush=()=>{if(!inner.childNodes.length)return;line.className='scene-line';line.style.setProperty('--line-order',order++);line.append(inner);fragment.append(line);line=document.createElement('span');inner=document.createElement('i');};
 for(const node of [...heading.childNodes]){if(node.nodeName==='BR')flush();else inner.append(node);}flush();heading.replaceChildren(fragment);heading.classList.add('type-composed');
}
approachTypeLines=$$('.approach h2 .scene-line>i');
const craftObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(!entry.isIntersecting)return;entry.target.classList.add('motion-arrived');craftObserver.unobserve(entry.target);
}),{threshold:.16,rootMargin:'0px 0px -5% 0px'});
$$('.material-copy,.material-video,.expertise-intro,.service-row,.studio-teaser,.page-intro,.case-evidence,.next-case,.contact-scene,[data-story]').forEach(x=>craftObserver.observe(x));
const eventKeyword=$('.hero-reveal em');
if(eventKeyword){const texture=document.createElement('span');texture.className='word-scene';texture.setAttribute('aria-hidden','true');texture.textContent=eventKeyword.textContent;eventKeyword.append(texture);}
function eventFrameReady(){const image=eventRoom?.querySelector('img');if(image?.naturalWidth&&eventKeyword)eventKeyword.style.setProperty('--word-scene',`url("${image.currentSrc}")`);requestPaint();}
eventRoom?.querySelector('img')?.addEventListener('load',eventFrameReady);eventFrameReady();
invalidate();

// Image lane is protected from titles; keyboard focus has the same preview as pointer hover.
const preview=$('.floating-preview');let previewGeneration=0,previewIntent=0;
function schedulePreview(a,event){clearTimeout(previewIntent);previewGeneration++;previewIntent=setTimeout(()=>showPreview(a,event),95);}
async function showPreview(a,event){
 if(!preview||coarse.matches||innerWidth<=1100)return;
 const token=++previewGeneration,src=`/assets/media/${a.dataset.preview}.webp`,current=$('img:not(.preview-outgoing)',preview);
 if(current&&current.getAttribute('src')!==src){
  let decoded;try{decoded=await decodedImage(src,a.dataset.previewSrcset,'42vw');}catch{return;}if(token!==previewGeneration)return;
  set(a,'--project-scene',`url("${decoded.currentSrc}")`);const next=decoded.cloneNode();next.style.willChange='transform';current.getAnimations().forEach(a=>a.cancel());current.style.transform='none';
  $$('.preview-outgoing',preview).forEach(x=>x.remove());current.classList.add('preview-outgoing');preview.insertBefore(next,$('.preview-caption',preview));
  if(!light()){const anim=next.animate([{transform:'translateY(100%)'},{transform:'translateY(0)'}],{duration:950,easing});anim.finished.then(()=>{next.style.willChange='auto';current.remove();}).catch(()=>current.remove());}else current.remove();
 }
 const shown=$('img:not(.preview-outgoing)',preview);if(shown?.currentSrc)set(a,'--project-scene',`url("${shown.currentSrc}")`);
 const caption=$('.preview-caption',preview),name=$('h3',a).textContent;
 if($('[data-preview-name]',caption).textContent!==name){
  $('[data-preview-name]',caption).textContent=name;
  $('[data-preview-number]',caption).textContent=`${$('.work-number',a).textContent} / ${String(workRows.length).padStart(2,'0')}`;
  if(!light()){
   caption.getAnimations().forEach(animation=>animation.cancel());
   caption.animate([{opacity:.45,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:320,easing});
  }
 }
 preview.classList.add('active');
 if(event&&!light()){set(preview,'--preview-x',`${clamp((event.clientX/innerWidth-.5)*12,-6,6)}px`);set(preview,'--preview-y',`${clamp((event.clientY/innerHeight-.5)*16,-8,8)}px`);}
}
const workRows=$$('[data-work-row]');
workRows.forEach(a=>{a.addEventListener('pointerenter',e=>schedulePreview(a,e));a.addEventListener('pointerleave',()=>{clearTimeout(previewIntent);previewGeneration++;});a.addEventListener('pointermove',e=>{if(!preview||light()||coarse.matches)return;set(preview,'--preview-x',`${clamp((e.clientX/innerWidth-.5)*12,-6,6)}px`);},{passive:true});a.addEventListener('focus',()=>{clearTimeout(previewIntent);showPreview(a);});});
$('.work-list')?.addEventListener('pointerleave',()=>{set(preview,'--preview-x','0px');set(preview,'--preview-y','0px');});
const workWarm=$('[data-work]');
if(workWarm)new IntersectionObserver((entries,observer)=>{if(!entries.some(x=>x.isIntersecting))return;observer.disconnect();
 const rows=$$('[data-work-row]');let next=0;const warm=async()=>{while(next<rows.length){const row=rows[next++];try{if(coarse.matches||innerWidth<=1100){const im=$('.row-mobile img',row);if(im){im.loading='eager';await im.decode();}}else await decodedImage(`/assets/media/${row.dataset.preview}.webp`,row.dataset.previewSrcset,'42vw');}catch{}await new Promise(r=>setTimeout(r,80));}};warm();warm();
},{rootMargin:'900px 0px'}).observe(workWarm);
const rowObserver=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('is-active',e.isIntersecting)),{rootMargin:'-20% 0px -20% 0px',threshold:.25});
$$('[data-work-row],.service-row').forEach(el=>rowObserver.observe(el));

$$('.work-row,.service-row,.archive-item').forEach(row=>{
 const photo=$('.row-mobile img,.service-scene img,figure img',row);const expose=()=>{if(photo?.naturalWidth)row.style.setProperty('--project-scene',`url("${photo.currentSrc}")`);};photo?.addEventListener('load',expose);expose();
 const origin=e=>{expose();const r=row.getBoundingClientRect();set(row,'--intent-x',`${clamp((e.clientX-r.left)/r.width)*100}%`);set(row,'--intent-y',`${clamp((e.clientY-r.top)/r.height)*100}%`);};
 row.addEventListener('pointerenter',origin,{passive:true});
 row.addEventListener('pointerdown',origin,{passive:true});
});
// Only a verified local video receives playback behavior. No audio starts automatically.
const videoStates=new WeakMap();
function prepareVideo(video){
 if(video.dataset.poster){
  video.poster=video.dataset.poster;
  delete video.dataset.poster;
 }
}
function loadVideo(video){
 if(!video.dataset.src)return;
 video.preload='metadata';
 video.src=video.dataset.src;
 delete video.dataset.src;
}
const videoWarmup=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(!entry.isIntersecting)return;const video=entry.target;
 prepareVideo(video);
 if(!light())loadVideo(video);
 videoWarmup.unobserve(video);
}),{rootMargin:'650px 0px',threshold:0});
const videoObserver=new IntersectionObserver(entries=>entries.forEach(async entry=>{
 const video=entry.target,state=videoStates.get(video);
 if(!entry.isIntersecting||entry.intersectionRatio<.45||document.hidden){video.pause();return;}
 prepareVideo(video);
 if(light()||state.manualPause)return;
 await playVideo(video);
}),{threshold:.45});
async function playVideo(video){
 prepareVideo(video);
 const hadError=!!video.error;
 loadVideo(video);
 if(hadError)video.load();
 try{await video.play();}catch{updateVideo(video);}
}
function updateVideo(video){const button=video.parentElement.querySelector('[data-video-toggle]');if(button){button.setAttribute('aria-pressed',String(!video.paused));button.disabled=false;button.textContent=video.error?wording('Повторить видео','Retry video'):video.paused?wording('Воспроизвести','Play video'):wording('Пауза','Pause video');}refreshPointerContext();}
$$('[data-real-video]').forEach(video=>{
 video.muted=true;videoStates.set(video,{manualPause:false});videoWarmup.observe(video);videoObserver.observe(video);
 for(const event of ['play','pause','error'])video.addEventListener(event,()=>updateVideo(video));
 video.parentElement.querySelector('[data-video-toggle]')?.addEventListener('click',()=>{const state=videoStates.get(video);if(video.paused){state.manualPause=false;playVideo(video);}else{state.manualPause=true;video.pause();}});
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){$$('video').forEach(video=>video.pause());lensActive=false;if(lensFrame)cancelAnimationFrame(lensFrame);lensFrame=0;}});
reduce.addEventListener('change',()=>{
 document.documentElement.classList.toggle('motion-light',!!light());if(reduce.matches){endIntro();$$('video').forEach(v=>v.pause());lensActive=false;if(lensFrame)cancelAnimationFrame(lensFrame);lensFrame=0;}
 if(light())approachNotes.forEach(x=>x.removeAttribute('aria-hidden'));cancelOpening();invalidate();
});

// Archive modes/filter use native URL state and reflow the same links.
const archive=$('[data-archive]');
function archiveState(){
 if(!archive)return;const params=new URLSearchParams(location.search),filter=params.get('filter')||'all',view=params.get('view')||'index';let count=0;
 $$('[data-type]',archive).forEach(x=>{x.hidden=filter!=='all'&&x.dataset.type!==filter;if(!x.hidden)count++;});
 $$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filter===filter)));$$('[data-view]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.view===view)));
 archive.classList.toggle('is-grid',view==='grid');$('[data-count]').textContent=wording(`Проектов: ${count}`,`Projects: ${count}`);$('[data-empty]').hidden=count>0;
 $$('[data-locale]').forEach(locale=>{const alt=new URL(locale.href);alt.search=location.search;locale.href=alt.href;});
}
$$('[data-filter],[data-view]').forEach(b=>b.addEventListener('click',()=>{
 const items=$$('.archive-item',archive),before=new Map(items.filter(x=>!x.hidden).map(x=>[x,x.getBoundingClientRect()]));items.forEach(x=>x.getAnimations().forEach(a=>a.cancel()));
 const u=new URL(location.href);u.searchParams.set(b.dataset.filter?'filter':'view',b.dataset.filter||b.dataset.view);history.pushState(null,'',u);archiveState();
 if(!light())items.filter(x=>!x.hidden).forEach(x=>{const a=before.get(x),r=x.getBoundingClientRect();if(a)x.animate([{transform:`translate(${a.left-r.left}px,${a.top-r.top}px)`,opacity:.6},{transform:'none',opacity:1}],{duration:650,easing});});
}));addEventListener('popstate',archiveState);archiveState();
$$('.magnetic').forEach(a=>{a.addEventListener('pointermove',e=>{if(light()||coarse.matches)return;const r=a.getBoundingClientRect();a.style.translate=`${clamp((e.clientX-r.left-r.width/2)*.025,-5,5)}px ${clamp((e.clientY-r.top-r.height/2)*.08,-4,4)}px`;},{passive:true});a.addEventListener('pointerleave',()=>a.style.translate='');a.addEventListener('blur',()=>a.style.translate='');});
$$('details').forEach(detail=>detail.addEventListener('toggle',()=>{if(light()||!detail.open)return;const inner=$('form,p',detail);inner?.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:650,easing});}));
const briefForms=$$('[data-brief]');
briefForms.forEach(f=>{
 const status=$('[data-form-status]',f),progress=$('[data-brief-progress]',f);let state='';
 const update=()=>{for(const input of $$('input,textarea',f)){input.closest('label')?.classList.toggle('has-value',!!input.value);if(input.getAttribute('aria-invalid')==='true'&&input.validity.valid)input.removeAttribute('aria-invalid');}
 const idea=f.elements.project.value.trim(),valid=f.checkValidity();if(valid)status.textContent='';const next=valid?'ready':idea?'contact':'idea';
 if(next!==state){state=next;if(progress)progress.textContent=next==='ready'?wording('Бриф готов к письму.','Your brief is ready.'):next==='contact'?wording('Оставьте контакт — и можно отправляться.','Add your contact details to continue.'):wording('Начните с идеи.','Begin with an idea.');}f.dataset.readiness=next;};
 f.addEventListener('input',update);f.addEventListener('change',update);update();
 f.addEventListener('submit',e=>{e.preventDefault();if(!f.checkValidity()){const invalid=$(':invalid',f);$$(':invalid',f).forEach(x=>x.setAttribute('aria-invalid','true'));status.textContent=invalid?.name==='email'?wording('Проверьте email — например, name@company.com.','Check your email, for example name@company.com.'):wording('Добавьте идею, имя и email, чтобы подготовить письмо.','Add your idea, name and email to prepare a message.');invalid?.focus({preventScroll:true});if(invalid){const rect=invalid.getBoundingClientRect();if(rect.top<120||rect.bottom>innerHeight-40)animateScroll(Math.max(0,rect.top+scrollY-innerHeight*.35),{duration:500});}return;}
 const d=new FormData(f),body=`${d.get('name')}\n${d.get('email')}\n${$('[name=direction]:checked',f)?.closest('label').textContent.trim()||''}\n\n${d.get('project')}`;
 location.href=`mailto:info@byro.team?subject=${encodeURIComponent(wording('Новый проект BYRO','New BYRO project'))}&body=${encodeURIComponent(body)}`;status.textContent=wording('Если письмо не открылось, напишите на info@byro.team.','If your email application did not open, write to info@byro.team.');});
});
briefForms.forEach(f=>f.hidden=false);
$$('[data-brief-trigger]').forEach(a=>a.addEventListener('click',e=>{const box=document.getElementById(a.dataset.briefTrigger);if(!box)return;e.preventDefault();const opening=box.hidden;box.hidden=!opening;a.setAttribute('aria-expanded',String(opening));const label=$('.action-label',a);if(label){a.dataset.closedLabel||=label.textContent;label.textContent=opening?wording('Свернуть бриф','Close brief'):a.dataset.closedLabel;}if(opening&&!light())box.animate([{opacity:0,transform:'translateY(32px)'},{opacity:1,transform:'none'}],{duration:650,easing});if(!opening)a.focus({preventScroll:true});invalidate();}));

// Local diagnostics only; no tracking or third-party reporting.
const metrics={lcp:null,cls:0,longTasks:0};window.byroMetrics=metrics;
try{new PerformanceObserver(l=>l.getEntries().forEach(e=>metrics.lcp=e.startTime)).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)metrics.cls+=e.value;})).observe({type:'layout-shift',buffered:true});new PerformanceObserver(l=>metrics.longTasks+=l.getEntries().length).observe({type:'longtask',buffered:true});}catch{}

if(location.hash==='#brief'){const brief=$('.brief');if(brief){brief.open=true;requestAnimationFrame(()=>{brief.scrollIntoView({behavior:'instant'});invalidate();});}}

// A locale change restores the same scene, not a hash at the top of a sticky ancestor.
try{
 const saved=JSON.parse(sessionStorage.getItem('byro-locale-position')||'null');
 if(saved&&saved.path===location.pathname&&Date.now()-saved.time<30000){
  sessionStorage.removeItem('byro-locale-position');history.scrollRestoration='manual';
  const restore=()=>{
   if(saved.briefState){
    const state=saved.briefState,inline=$('#inline-brief'),trigger=$('[data-brief-trigger]');
    if(state.inline&&inline){inline.hidden=false;trigger?.setAttribute('aria-expanded','true');if(trigger){const label=$('.action-label',trigger);trigger.dataset.closedLabel=label.textContent;label.textContent=wording('Свернуть бриф','Close brief');}}
    if(state.open&&$('.brief'))$('.brief').open=true;
    if(state.fields)for(const [name,value]of Object.entries(state.fields)){const field=$(`[name="${name}"]`,$('[data-brief]'));if(field?.type==='radio')$$(`[name="${name}"]`,$('[data-brief]')).forEach(x=>x.checked=x.value===value);else if(field)field.value=value;}
   }
   $('[data-brief]')?.dispatchEvent(new Event('input',{bubbles:true}));
   let target=saved.key==='opening'?hero:saved.key==='footer'?$('.footer'):document.getElementById(saved.key);
   if(!target&&saved.key.startsWith('section-'))target=$$('main section')[Number(saved.key.slice(8))];
   if(target){measure();const top=target.getBoundingClientRect().top+scrollY;scrollTo({top:saved.atEnd?document.documentElement.scrollHeight-innerHeight:top+saved.offset*target.offsetHeight,behavior:'instant'});requestPaint();}
   history.scrollRestoration='auto';
  };
  document.fonts.ready.then(()=>requestAnimationFrame(()=>requestAnimationFrame(restore)));
 }
}catch{}

// The archive preview follows the pointer only inside a reserved media lane.
const archivePreview=$('.archive-hover-preview');let archivePreviewToken=0;const archiveLanes=new WeakMap();
const decodedPreviews=new Map();
function decodedImage(src,srcset='',sizes='30vw'){
 const key=src+'|'+sizes;if(!decodedPreviews.has(key)){
  const image=new Image();image.decoding='async';image.alt='';image.sizes=sizes;if(srcset)image.srcset=srcset;image.src=src;
  decodedPreviews.set(key,image.decode().then(()=>image).catch(error=>{decodedPreviews.delete(key);throw error;}));
 }return decodedPreviews.get(key);
}
function moveArchivePreview(e,row){
 if(!archivePreview||coarse.matches||innerWidth<=1100||archive.classList.contains('is-grid'))return;
 let savedLane=archiveLanes.get(row);if(!savedLane||savedLane.revision!==layoutRevision){savedLane={rect:$('[data-preview-lane]',row).getBoundingClientRect(),revision:layoutRevision};archiveLanes.set(row,savedLane);}
 const lane=savedLane.rect;
 const width=Math.min(360,lane.width*.88),height=width*2/3;
 const left=clamp(e.clientX-width*.5,lane.left,lane.right-width);
 const top=clamp(e.clientY-height*.55,120,Math.max(120,innerHeight-height-24));
 archivePreview.style.width=`${width}px`;archivePreview.style.height=`${height}px`;archivePreview.style.transform=`translate3d(${left}px,${top}px,0)`;
}
async function archiveEnter(row,e){
 if(!archivePreview||coarse.matches||innerWidth<=1100||archive.classList.contains('is-grid'))return;
 const token=++archivePreviewToken,revision=layoutRevision;archiveLanes.delete(row);moveArchivePreview(e,row);
 if(!row.dataset.preview){archivePreview.classList.remove('active');return;}
 try{
  const decoded=await decodedImage(row.dataset.preview,row.dataset.previewSrcset);
  set(row,'--project-scene',`url("${decoded.currentSrc}")`);
  if(token!==archivePreviewToken||revision!==layoutRevision)return;
  const next=decoded.cloneNode();archivePreview.replaceChildren(next);archivePreview.classList.add('active');
  if(!light())next.animate([{transform:'translateY(100%)'},{transform:'none'}],{duration:650,easing});
 }catch{archivePreview.classList.remove('active');}
}
let archiveIntent=0;
$$('.archive-item').forEach(row=>{
 row.addEventListener('pointerenter',e=>{clearTimeout(archiveIntent);archivePreviewToken++;archiveIntent=setTimeout(()=>archiveEnter(row,e),95);});row.addEventListener('pointermove',e=>moveArchivePreview(e,row),{passive:true});
 row.addEventListener('pointerleave',()=>{clearTimeout(archiveIntent);archivePreviewToken++;archivePreview?.classList.remove('active');});
});
$$('[data-filter],[data-view]').forEach(button=>button.addEventListener('click',()=>{archivePreviewToken++;archivePreview?.classList.remove('active');invalidate();}));
addEventListener('popstate',()=>{cancelOpening();clearTimeout(departureTimer);departureTimer=0;departing=false;document.documentElement.classList.remove('is-departing','is-locale');try{sessionStorage.removeItem('byro-locale-position');}catch{}archivePreviewToken++;archivePreview?.classList.remove('active');invalidate();});

// A press is a bounded exposure, not a sticky touch hover.
let pressedAction=null,pressTimer=0;
function releaseAction(){clearTimeout(pressTimer);pressedAction?.classList.remove('is-pressed');pressedAction=null;}
document.addEventListener('pointerdown',e=>{const a=e.target.closest('a,button,summary');if(!a)return;releaseAction();pressedAction=a;a.classList.add('is-pressed');pressTimer=setTimeout(releaseAction,650);},{passive:true});
addEventListener('pointerup',()=>{if(pressedAction){clearTimeout(pressTimer);pressTimer=setTimeout(releaseAction,240);}},{passive:true});
addEventListener('pointercancel',releaseAction,{passive:true});addEventListener('blur',releaseAction);

// Public images/fonts are versioned by their actual bytes. HTML, video ranges and navigation stay native.
if('serviceWorker' in navigator&&document.body.dataset.mediaCache){
 const install=()=>navigator.serviceWorker.register(document.body.dataset.mediaCache,{scope:'/',updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(reg=>{
  const urls=[...$$('img').filter(im=>im.complete&&im.naturalWidth).map(im=>im.currentSrc),...$$('link[as="font"]').map(link=>link.href)];
  reg.active?.postMessage({type:'byro-warm-media',urls});
 }).catch(()=>{});
 if(document.readyState==='complete')install();else addEventListener('load',install,{once:true});
}
window.byroReady=true;clearTimeout(window.byroBootTimer);
// Scenic focus: exact hit centre, calligraphic light contours, independent scene/action states.
const opticalForcedColors=matchMedia('(forced-colors:active)');
const opticalPointer=document.createElement('div');opticalPointer.className='optical-pointer';opticalPointer.setAttribute('aria-hidden','true');
opticalPointer.innerHTML='<svg viewBox="0 0 40 40" fill="none"><g class="cursor-optics"><g class="focus-near"><path d="M25 4C14 0 5 12 7 23C8 28 11 32 15 35"/></g><g class="focus-far"><path d="M15 36C26 40 35 28 33 17C32 12 29 8 25 5"/></g><g class="focus-light"><path d="M20 3v8M20 29v8"/></g><g class="focus-cut"><path d="M3 20h7M30 20h7"/></g></g><circle class="focus-point" cx="20" cy="20" r="1.45"/></svg><span></span>';
document.body.append(opticalPointer);
let pointerFrame=0,pointerX=0,pointerY=0,pointerTarget=null,pointerCueTimer=0,pointerContextFrame=0,pointerState='',pointerRestTimer=0;
function restorePointer(){if(pointerContextFrame)cancelAnimationFrame(pointerContextFrame);pointerContextFrame=0;document.documentElement.classList.remove('has-optical-pointer');opticalPointer.classList.remove('is-down','has-cue');pointerTarget=null;pointerState='';clearTimeout(pointerCueTimer);clearTimeout(pointerRestTimer);if(pointerFrame)cancelAnimationFrame(pointerFrame);pointerFrame=0;}
function pointerWorld(target){
 if(target.closest('.menu'))return 'navigation';
 if(target.closest('.hero-stage')){const p=progress(hero);return p<.27?'hero':p<.43?'event':p<.63?'place':p<.83?'light':'gather';}
 if(target.closest('.montage-stage'))return ['light','space','people'][Math.max(0,montageWords.findIndex(x=>x.classList.contains('is-active')))];
 if(target.closest('.feature-chapter,[data-work],.archive,.case'))return 'work';
 if(target.closest('[data-material]'))return 'material';
 if(target.closest('[data-services],.discipline'))return 'practice';
 if(target.closest('[data-studio],.founders,.studio-document,.studio-page'))return 'people';
 if(target.closest('[data-contact],.contact-page,.footer,.brief'))return 'invite';
 if(document.body.dataset.page==='studio')return 'people';
 if(document.body.dataset.page==='services')return 'practice';
 if(document.body.dataset.page==='contact')return 'invite';
 return 'read';
}
function pointerMode(target){
 const a=target.closest('a,button,summary,label');
 if(a?.matches('[data-menu-button]'))return ['menu',wording('Открыть','Open')];
 if(a?.matches('[data-menu-close]'))return ['close',wording('Закрыть','Close')];
 if(a?.matches('[data-menu-link]'))return ['navigate',''];
 if(a?.matches('[data-locale]'))return ['locale',a.textContent.trim()];
 if(a?.matches('[data-video-toggle]'))return [a.getAttribute('aria-pressed')==='true'?'pause':'play',''];
 if(a?.matches('[data-filter],[data-view]'))return ['select',''];
 if(a?.matches('[data-case]'))return ['project',target.closest('h1,h2,h3,p,.work-meta,.work-number,.archive-name')?'':wording('Смотреть','Explore')];
 if(a?.matches('summary'))return ['expand',''];
 if(a?.matches('label'))return ['select',''];
 if(a)return ['action',''];
 return ['read',''];
}
function movePointer(e){
 if(!(e.target instanceof Element)||e.pointerType!=='mouse'||coarse.matches||light()||opticalForcedColors.matches||e.target.closest('input:not([type=radio]),textarea,select,[contenteditable=true]')||getSelection()?.type==='Range'){restorePointer();return;}
 const dialog=e.target.closest('dialog'),parent=dialog||document.body;if(opticalPointer.parentElement!==parent)parent.append(opticalPointer);
 const dx=e.clientX-pointerX,dy=e.clientY-pointerY,alreadyActive=document.documentElement.classList.contains('has-optical-pointer');
 pointerX=e.clientX;pointerY=e.clientY;opticalPointer.classList.toggle('cue-left',pointerX>innerWidth-110);opticalPointer.classList.toggle('cue-up',pointerY>innerHeight-40);
 const target=e.target.closest('a,button,summary,label')||e.target.closest('section,.footer,.case')||document.body;
 const world=pointerWorld(e.target),[mode,label]=pointerMode(e.target),state=`${world}:${mode}:${label}`;
 if(target!==pointerTarget||state!==pointerState){pointerTarget=target;pointerState=state;opticalPointer.dataset.world=world;opticalPointer.dataset.mode=mode;opticalPointer.classList.toggle('is-link',mode!=='read');opticalPointer.classList.remove('has-cue');$('span',opticalPointer).textContent=label;clearTimeout(pointerCueTimer);if(label)pointerCueTimer=setTimeout(()=>opticalPointer.classList.add('has-cue'),210);}
 if(alreadyActive&&(dx||dy)){opticalPointer.style.setProperty('--pointer-tilt',`${clamp(dx*.28+dy*.12,-12,12).toFixed(1)}deg`);clearTimeout(pointerRestTimer);pointerRestTimer=setTimeout(()=>opticalPointer.style.setProperty('--pointer-tilt','0deg'),120);}
 if(!pointerFrame)pointerFrame=requestAnimationFrame(()=>{pointerFrame=0;opticalPointer.style.transform=`translate3d(${pointerX}px,${pointerY}px,0)`;document.documentElement.classList.add('has-optical-pointer');});
}
document.addEventListener('pointermove',movePointer,{passive:true});
function refreshPointerContext(){
 if(openingRunning||!document.documentElement.classList.contains('has-optical-pointer')||pointerContextFrame)return;
 pointerContextFrame=requestAnimationFrame(()=>{
  pointerContextFrame=0;if(openingRunning)return;
  const target=document.elementFromPoint(pointerX,pointerY);
  if(target)movePointer({pointerType:'mouse',target,clientX:pointerX,clientY:pointerY});
 });
}
document.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')opticalPointer.classList.add('is-down');else restorePointer();},{passive:true});
addEventListener('pointerup',e=>{opticalPointer.classList.remove('is-down');if(e.pointerType!=='mouse')restorePointer();},{passive:true});
for(const event of ['keydown','pointerleave'])document.addEventListener(event,restorePointer);
addEventListener('scroll',()=>{opticalPointer.classList.remove('has-cue');clearTimeout(pointerCueTimer);refreshPointerContext();},{passive:true});
document.addEventListener('click',refreshPointerContext,{passive:true});

addEventListener('blur',restorePointer);document.addEventListener('visibilitychange',()=>{if(document.hidden)restorePointer();});
for(const query of [reduce,coarse,opticalForcedColors])query.addEventListener('change',restorePointer);
document.addEventListener('selectionchange',()=>{if(getSelection()?.type==='Range')restorePointer();});
