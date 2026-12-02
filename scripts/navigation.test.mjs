import test from 'node:test';
import assert from 'node:assert/strict';
import {forwardStop,GestureGate,backwardKey,reversedTouch} from '../public/scene-navigation.mjs';
const layout={viewport:800,hero:{top:0,height:3680,bottom:3680},montage:{top:8000,height:2400,bottom:10400},sections:[{top:3680},{top:5000},{top:7000},{top:8000},{top:10400}]};
test('one down gesture reaches the complete event, then all three notes and the next project chapter',()=>{
 let y=0;const visited=[];
 for(let i=0;i<5;i++){const stop=forwardStop({...layout,y});assert.ok(stop.top>y);visited.push(stop.top);y=stop.top;}
 assert.deepEqual(visited,[950.4000000000001,1468.8,2044.8,2620.8,3680]);
});
test('ordinary content stays native even immediately before another chapter',()=>{
 assert.equal(forwardStop({...layout,y:5100}),null);
 assert.equal(forwardStop({...layout,y:6500}),null);
 assert.equal(forwardStop({...layout,y:7900}),null);
});
test('montage settles each distinct shot and then leaves the pinned scene',()=>{
 let y=8000;const positions=[];for(let i=0;i<3;i++){y=forwardStop({...layout,y}).top;positions.push(y);}
 assert.deepEqual(positions,[8624,9216,10400]);
});
test('wheel momentum cannot queue another transition; a fresh gesture can',()=>{
 const gate=new GestureGate();assert.equal(gate.push(30,0),'advance');gate.start();
 assert.equal(gate.push(80,40,true),'consume');gate.finish(1100);assert.equal(gate.push(2,1120),'consume');
 assert.equal(gate.push(30,1420),'advance');
});
test('reverse cancels without selecting the top, and blocks immediate rebound',()=>{
 const gate=new GestureGate();gate.start();assert.equal(gate.push(-4,100,true),'cancel');
 assert.equal(gate.push(7,130),'native');assert.equal(gate.push(30,440),'advance');
});
test('small trackpad deltas accumulate once, independently of pixel burst size',()=>{
 const gate=new GestureGate();assert.equal(gate.push(4,0),'hold');assert.equal(gate.push(4,15),'hold');
 assert.equal(gate.push(11,30),'advance');gate.start();assert.equal(gate.push(300,40,true),'consume');
});
test('Shift+Space keeps its native backwards meaning',()=>{assert.equal(backwardKey({key:' ',shiftKey:true}),true);assert.equal(backwardKey({key:' ',shiftKey:false}),false);});
test('a finger reversing in the same gesture cancels before forward input is consumed',()=>{assert.equal(reversedTouch(400,450,4),true);assert.equal(reversedTouch(450,400,4),false);assert.equal(reversedTouch(400,410,80),false);});
test('slow reverse packets accumulate from the gesture turn point',()=>{let turn=400;assert.equal(reversedTouch(turn,404,0),false);turn=Math.min(turn,404);assert.equal(reversedTouch(turn,409,0),true);});
test('mobile toolbar height does not move the optical episode destination',()=>{
 const hero={...layout.hero,viewport:800};
 assert.equal(forwardStop({...layout,y:0,hero,viewport:740}).top,forwardStop({...layout,y:0,hero,viewport:800}).top);
});
test('momentum tails spaced below260ms cannot launch another episode',()=>{
 const gate=new GestureGate();gate.start();gate.push(50,1000,true);gate.finish(1100);
 for(const t of [1110,1310,1530,1770])assert.equal(gate.push(2,t),'consume');
 assert.equal(gate.push(30,2100),'advance');
});
test('zero, invalid and horizontal-only wheel packets do not latch the gate',()=>{
 const gate=new GestureGate();assert.equal(gate.push(0,0),'native');assert.equal(gate.push(NaN,5),'native');assert.equal(gate.push(30,10),'advance');
});
test('reverse cancellation has no hidden target or queued forward step',()=>{
 const gate=new GestureGate();gate.start();assert.equal(gate.push(-30,10,true),'cancel');
 assert.equal(gate.push(80,60,false),'native');assert.equal(gate.push(-3,200,false),'native');assert.equal(gate.push(30,520,false),'advance');
});

test('a reverse gesture rebound cannot trigger another step after a fixed timeout',()=>{
 const gate=new GestureGate();gate.start();assert.equal(gate.push(-70,100,true),'cancel');
 for(const t of [280,460,640,820])assert.equal(gate.push(24,t,false),'native');
 assert.equal(gate.push(30,1130,false),'advance');
});

test('repeated deliberate wheel notches unlock after the previous edit settles',()=>{
 const g=new GestureGate();g.start();g.push(100,900,true);g.finish(1000);
 assert.equal(g.push(100,1070),'consume');
 assert.equal(g.push(100,1200),'advance');
});
