/* Read-only browser audit: execute this expression after fonts/animations settle. */
(() => {
 const width=document.documentElement.clientWidth,issues=[],clips=[];
 const visible=el=>{for(let x=el;x&&x!==document;x=x.parentElement){const c=getComputedStyle(x);if(c.display==='none'||c.visibility==='hidden'||Number(c.opacity)<.03||x.hidden||x.getAttribute('aria-hidden')==='true')return false;}return el.getClientRects().length>0;};
 const tree=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;
 while(node=tree.nextNode()){
  if(!node.textContent.trim()||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(node.parentElement?.tagName)||!visible(node.parentElement))continue;
  const range=document.createRange();range.selectNodeContents(node);
  for(const r of range.getClientRects()){
   if(r.width<1||r.height<1)continue;
   const label=node.textContent.trim().slice(0,85),parent=node.parentElement;
   if(r.left<-2||r.right>width+2)issues.push({text:label,tag:parent.tagName,cls:parent.className,left:r.left,right:r.right,width});
   for(let a=parent;a&&a!==document.body;a=a.parentElement){const s=getComputedStyle(a),b=a.getBoundingClientRect();if(!/hidden|clip|auto|scroll/.test(s.overflowX+' '+s.overflowY))continue;
    if((/hidden|clip/.test(s.overflowX)&&(r.left<b.left-2||r.right>b.right+2))||(/hidden|clip/.test(s.overflowY)&&(r.top<b.top-2||r.bottom>b.bottom+2)))clips.push({text:label,ancestor:a.className,textRect:{left:r.left,right:r.right,top:r.top,bottom:r.bottom},clipRect:{left:b.left,right:b.right,top:b.top,bottom:b.bottom}});
   }
  }
 }
 const collision=[];
 for(const media of document.querySelectorAll('.floating-preview,.manifesto-detail img,.service-scene img,.studio-teaser>figure,.chapter-frame,.chapter-image>.scene-fact')){
  if(!visible(media))continue;const m=media.getBoundingClientRect();
  for(const title of document.querySelectorAll('h1,h2,h3')){if(!visible(title)||media.contains(title)||title.contains(media))continue;const r=title.getBoundingClientRect();const overlapX=Math.min(m.right,r.right)-Math.max(m.left,r.left),overlapY=Math.min(m.bottom,r.bottom)-Math.max(m.top,r.top);if(overlapX>3&&overlapY>3)collision.push({media:media.className||media.parentElement.className,title:title.innerText,overlapX,overlapY});}
 }
 const targets=[...document.querySelectorAll('.header-actions a,.header-actions button,.action,.menu nav a')].filter(visible).map(x=>({text:x.innerText.trim(),width:x.getBoundingClientRect().width,height:x.getBoundingClientRect().height})).filter(x=>x.width<43||x.height<43);
 return {url:location.pathname+location.search+location.hash,lang:document.documentElement.lang,viewport:{width:innerWidth,height:innerHeight,contentWidth:width},overflow:document.documentElement.scrollWidth-width,textOutside:issues,clippedText:clips,imageTitleCollisions:collision,smallKeyTargets:targets,displayFont:getComputedStyle(document.querySelector('h1')||document.body).fontFamily,bodyFont:getComputedStyle(document.body).fontFamily};
})()
