// Pure navigation decisions. Input events never start a second scroll owner.
export const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
export const backwardKey=e=>['Escape','ArrowUp','PageUp','Home','End'].includes(e.key)||(e.key===' '&&e.shiftKey);
export const reversedTouch=(lastY,nextY,dx)=>nextY-lastY>8&&Math.abs(dx)<Math.abs(nextY-lastY)*2;
export function forwardStop({y,viewport,hero,montage}){
 const tolerance=Math.max(18,viewport*.025);
 for(const [scene,beats,kind] of [[hero,[.33,.51,.71,.91],'opening'],[montage,[.39,.76],'montage']]){
  if(!scene||y<scene.top-2||y>=scene.bottom-tolerance)continue;
  const range=Math.max(0,scene.height-(scene.viewport||viewport));
  const top=[...beats.map(p=>scene.top+range*p),scene.bottom].find(top=>top>y+tolerance);
  if(top!==undefined)return {top,kind};
 }
 return null;
}
export class GestureGate{
 constructor(){this.last=-Infinity;this.total=0;this.locked=false;this.reverseUntil=0;this.finished=-Infinity;this.reversing=false;}
 push(delta,time,running=false){
  if(!Number.isFinite(delta)||!delta)return 'native';
  const gap=time-this.last;this.last=time;
  if(delta<0){this.total=0;this.locked=false;this.reversing=true;this.reverseUntil=time+240;return running?'cancel':'native';}
  if(running)return 'consume';
  if(time<this.reverseUntil)return 'native';
  if(this.reversing){if(gap<260)return 'native';this.reversing=false;}
  // A deliberate new notch after a finished edit is not a tiny decaying tail.
  if(this.locked&&time-this.finished>=180&&gap>=80&&delta>=40)this.locked=false;
  // A decaying momentum tail belongs to its original gesture, not another scene.
  if(gap>=260&&time-this.finished>=120){this.total=0;this.locked=false;}
  if(this.locked)return 'consume';
  this.total+=delta;
  if(this.total<18)return 'hold';
  this.total=0;return 'advance';
 }
 start(){this.locked=true;this.total=0;}
 finish(time=0){this.locked=true;this.total=0;this.finished=time;}
 reset(){this.last=-Infinity;this.finished=-Infinity;this.reverseUntil=0;this.locked=false;this.total=0;this.reversing=false;}
}
