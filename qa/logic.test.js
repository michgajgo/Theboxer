import test from 'node:test'
import assert from 'node:assert/strict'
import {v} from '../src/rig.js'
import {Match,sweep,contain} from '../src/match.js'
import {stats,cards,decision} from '../src/score.js'
import {Tracker,idle} from '../src/pose.js'
const close=(x,y)=>assert.ok(Math.abs(x-y)<.001)
function game(d=1.08,guard=false){
  const events=[]
  const m=new Match(e=>events.push(e),{intro:.01,seconds:10,rest:.2,rounds:1},()=>.56)
  m.tick(.02);m.brain.decide=()=>({guard});m.f[0].pos.z=d+m.f[1].pos.z;m.tick(.2)
  m.events=events;return m
}
const punch=(m,kind='jab',level='head')=>m.accept({...idle(),attack:{kind,hand:kind==='cross'?-1:1,level}})
test('moving sphere sweep catches tunnelling and rejects near misses',()=>{
  close(sweep(v(-2),v(2),v(1),v(-1),.3),.45)
  assert.equal(sweep(v(-2),v(2),v(0,.4),v(0,.4),.3),Infinity)
})
for(const kind of ['jab','cross','hook','uppercut'])for(const [distance,guard,event] of [[1.05,false,'hit'],[1.04,true,'block'],[1.6,false,'miss']]){
  test(kind+' '+event+' once',()=>{
    const m=game(distance,guard);punch(m,kind);m.tick(.59)
    assert.equal(m.events.filter(x=>x===event).length,1)
    assert.equal(m.stats[0].clean>0,event==='hit')
  })
}
test('no hits across stop, loss or end',()=>{
  const m=game();punch(m);m.tick(.035);m.pause();const sec=m.remaining
  m.tick(13);punch(m);close(m.remaining,sec);m.resume();m.tick(.36)
  assert.equal(m.stats[0].clean,0);m.remaining=.02;punch(m);m.tick(.5)
  assert.equal(m.phase,'end');assert.equal(m.result.method,'draw')
  const copy=JSON.stringify(m.stats);punch(m);m.foul(0);m.tick(3);assert.equal(JSON.stringify(m.stats),copy)
})
test('mandatory eight despite time expiring, third knockdown still counts',()=>{
  const m=game();m.stats[0].kd=2;m.f[1].stress=6;m.remaining=.35;punch(m,'cross');m.tick(7.9)
  assert.equal(m.phase,'count');assert.equal(m.stats[0].kd,3);assert.equal(m.remaining,0)
  m.tick(.6);assert.equal(m.result.winner,0)
})
test('KO and TKO via independent stoppages',()=>{
  const m=game();m.f[1].wear=31;m.f[1].stress=6;punch(m);m.tick(10.4);assert.equal(m.result.method,'KO')
  const h=game();h.f[1].wear=35.9;punch(h);h.tick(.35);assert.equal(h.result.method,'TKO')
})
test('round cards/defense, warning, deductions, two of three',()=>{
  const r=stats();r[0].kd++;r[0].deduct=2;assert.deepEqual(cards(r)[0],[8,8])
  r[0].kd=0;r[0].deduct=0;r[1].defense++;assert.equal(decision([cards(r)]),1)
  assert.equal(decision([[[10,9],[10,9],[8,10]]]),0)
  const m=game(.88);punch(m,'cross','low');m.tick(.42);assert.equal(m.phase,'warning')
  m.tick(3);m.foul(0);assert.equal(m.stats[0].deduct,1);m.tick(3);m.foul(1,'intentionalInjury')
  assert.equal(m.stats[1].deduct,2)
})
test('complete clock incl. 60s rest; fence apothem',()=>{
  const m=new Match(()=>{},{rounds:2});m.brain.decide=()=>({});m.tick(184)
  assert.equal(m.phase,'rest');m.tick(59.5);assert.equal(m.phase,'intro')
  m.tick(185);assert.equal(m.history.length,2);assert.equal(m.phase,'end')
  assert.ok(contain(v(9,0,9)).length()<=4.48)
})
function frame(lead=1,hand=1,mode='ready',n=0){
  const p=[],w=[]
  p[0]={x:.5,y:.19,z:0}
  for(let i of [0,1]){
    const j=11+i,s=i?-1:1,k=hand===s?n:0
    p[j]={x:.5+.096*s,y:.37,z:0};p[j+12]={x:.5+.07*s,y:.69,z:0}
    p[j+2]={x:.5+.15*s,y:.41,z:0}
    p[j+4]={x:.5+(.112-(mode==='hook'?.158*k:0))*s,y:mode==='guard'||s===lead?.31:.39,z:0}
    w[j]={x:s*.2,y:0,z:0};w[j+2]={x:s*.29,y:.23-.19*k,z:-.11-.19*k}
    w[j+4]={x:s*(mode==='hook'?.16-.20*k:.17),y:-.045,z:-.19-(mode==='hook'?.15:.48)*k}
  }
  return [{p,w}]
}
function prep(lead=1){
  const tr=new Tracker()
  for(let t=0;t<=1000;t+=50)tr.read(frame(lead),t)
  return tr
}
test('one calibrated person required; stable reacquisition',()=>{
  const tr=prep();assert.equal(tr.base.lead,1)
  assert.ok(tr.read([...frame(),...frame()],1050).hint);assert.ok(tr.read(frame(),1100).hint)
  assert.ok(tr.read([],1190).hint)
})
for(const [lead,hand,mode,want] of [[1,1,'straight','jab'],[-1,-1,'straight','jab'],[-1,1,'straight','cross'],[1,-1,'hook','hook'],[1,1,'hook','hook']]){
 test('camera '+want+' '+hand,()=>{
  const tr=prep(lead),events=[]
  for(let i=0;i<10;i++){
    const a=tr.read(frame(lead,hand,mode,Math.min(1,i/3)),1050+i*45).input.attack
    if(a)events.push(a.kind)
  }
  assert.deepEqual(events,[want])
 })
}
test('guard never triggers; occlusion is uncertain',()=>{
  const tr=prep()
  for(let t=1050;t<2300;t+=50){
    const i=tr.read(frame(1,1,'guard'),t).input;assert.ok(i.guard&&!i.attack)
  }
  const h=frame();h[0].p[15].visibility=.1;assert.equal(tr.read(h,2300).input.label,'미확정')
})
import {packet} from '../src/unity.js'
test('Unity receives 19 finite joint rotations per actor and no camera image',()=>{
 const m=game();punch(m,'hook');m.tick(.12)
 const data=JSON.parse(packet(m,1.4,8))
 assert.equal(data.actors.length,3)
 for(const a of data.actors){
   assert.equal(a.rotations.length,19)
   for(const q of a.rotations)close(Math.hypot(q.x,q.y,q.z,q.w),1)
 }
 assert.equal(data.sequence,8);assert.ok(!data.image)
})
test('full AI bout from checks through stoppage or cards',()=>{
 let seed=415
 const m=new Match(()=>{},{},()=>((seed=(seed*16807)%2147483647)/2147483647))
 for(let i=0;i<680&&m.phase!=='end';i++)m.tick(1)
 assert.equal(m.phase,'end');assert.equal(m.result.winner,1)
 assert.ok(['KO','TKO','decision'].includes(m.result.method))
})
test('weight shift and knee lift map to local movement without mirroring detection data',()=>{
 const tr=new Tracker()
 const pose=(dx=0,k=0)=>{
   const data=frame(),p=data[0].p
   p[25]={x:.6,y:.9-k,z:0};p[26]={x:.4,y:.9,z:0}
   for(const joint of p)if(joint)joint.x+=dx
   return data
 }
 for(let t=0;t<1100;t+=50)tr.read(pose(),t)
 assert.ok(tr.read(pose(.05,.085),1100).input.forward>.3)
 assert.ok(tr.read(pose(.05),1150).input.side>0)
 assert.ok(tr.read(pose(-.05,-.08),1200).input.forward<-.3)
 assert.ok(tr.read(pose(-.05),1250).input.side<0)
})
test('uncertain arms never add an event; losing both wrists preserves body tracking',()=>{
 const t=prep(),f=frame()
 f[0].p[15].visibility=.13
 assert.equal(t.read(f,1100).input.attack,null)
 f[0].p[16].visibility=.15
 assert.equal(t.read(f,1150).input.attack,null)
 assert.ok(t.base)
})
test('guard on 640 x 428 video keeps both elbows visible',()=>{
 const tr=prep()
 const g=tr.read(frame(1,1,'guard'),1100,640/428).input
 assert.ok(g.guard&&!g.attack)
})

import {stickAxes} from '../src/pad.js'
test('joystick direction, center dead zone and clamped diagonals',()=>{
  const a=stickAxes(-1,-1)
  close(Math.hypot(a.side,a.forward),1)
  close(stickAxes(.07,.08).forward,0)
  close(stickAxes(0,-1).forward,1)
  close(stickAxes(0,3).forward,-1)
  for(const dir of [-1,1]){
    const m=game()
    m.accept({...idle(),...stickAxes(dir,0)})
    m.tick(.1)
    assert.ok(dir*m.f[0].pos.x>0)
  }
})
import {viewpoint} from '../src/render.js'
import {Rival} from '../src/ai.js'
test('continuous orbit and touch-relative movement, including a full revolution',()=>{
  const m=game(),origin=viewpoint(m,1.52)
  for(let i=1;i<=48;i++){
    m.orbit(Math.PI/24,0)
    for(const aspect of [.5,1.52,2.33]){
      const {eye,at}=viewpoint(m,aspect)
      assert.ok(eye.distanceTo(at)>1.25)
    }
    if(i===24)assert.ok(viewpoint(m,1.52).eye.z<0)
  }
  close(viewpoint(m,1.52).eye.distanceTo(origin.eye),0)
  m.orbit(Math.PI,2);close(m.look.pitch,.72)
  const z=m.f[0].pos.z
  m.accept({...idle(),touch:true,forward:1});m.tick(.11)
  assert.ok(m.f[0].pos.z>z)
  m.orbit(0,0,true);close(m.look.yaw,0);close(m.look.pitch,0)
})
test('one buffered combination, cleared on interruption',()=>{
  for(const lost of [true,false]){
    const m=game()
    punch(m);m.tick(.235);punch(m,'cross');punch(m,'hook')
    if(lost){m.pause();m.resume()}
    m.tick(.65)
    assert.equal(m.events.filter(e=>e==='swing').length,lost?1:2)
  }
})
test('rapid straight can resolve over two strong samples, weak samples wait',()=>{
  for(const confidence of [.72,1]){
    const tr=prep()
    tr.flush()
    tr.read(frame(),1100)
    const a=frame(1,1,'straight',1)
    a[0].p[15].visibility=confidence
    const {input}=tr.read(a,1134)
    if(confidence<.8)assert.ok(!input.attack&&!tr.profile[0].straight)
    else{
      assert.equal(input.attack.kind,'jab');assert.equal(input.attack.duration,34)
      assert.ok(tr.profile[0].straight>=.205*.82&&tr.profile[0].straight<=.205*1.11)
    }
  }
})
test('rising bent arm with advancing elbow distinguishes uppercut from raising guard',()=>{
  for(const hand of [1,-1]){
    const tr=prep(),j=hand===1?11:12
    tr.flush()
    const low=frame(),up=frame()
    low[0].p[j+4].y=.53;low[0].p[j+2].y=.56
    up[0].p[j+4].y=.285;up[0].p[j+2].y=.422
    up[0].w[j+2]={x:.27*hand,y:.17,z:-.235}
    up[0].w[j+4]={x:.14*hand,y:-.107,z:-.318}
    tr.read(low,1100)
    const i=tr.read(up,1200).input
    assert.equal(i.attack?.kind,'uppercut')
    assert.equal(i.attack.hand,hand)
    assert.equal(tr.read(up,1280).input.attack,null)
  }
})
test('short shoulder twist leaves view steady, sustained hip turn pans and lowering ducks',()=>{
  const tr=prep(),pose=frame(),{p,w}=pose[0]
  w[12].z=.17
  const i=tr.read(pose,1080).input
  assert.ok(i.turn>.2&&!i.orbit)
  w[23]={x:.12,y:.4,z:0};w[24]={x:-.12,y:.4,z:.12}
  assert.equal(tr.read(pose,1150).input.orbit,0)
  p[0].y+=.09;p[0].x+=.07
  const j=tr.read(pose,1380).input
  assert.ok(j.orbit>.2&&j.duck>.15&&j.gaze>.4&&j.sway>.4)
  assert.equal(tr.read(frame(),1450).input.orbit,0)
})
test('referee avoids the segment during circling, including near the fence',()=>{
  const m=game();m.remaining=40
  for(let i=0;i<1450;i++){
    const [a,b,ref]=m.f,angle=i*.011,center=v(3.31*Math.cos(angle*.35),0,3.31*Math.sin(angle*.35))
    const line=v(Math.cos(angle),0,Math.sin(angle))
    a.pos.copy(center).addScaledVector(line,-.55);b.pos.copy(center).addScaledVector(line,.55)
    m.animate(.01)
    const near=center.clone().addScaledVector(line,Math.max(-.55,Math.min(.55,ref.pos.clone().sub(center).dot(line))))
    assert.ok(ref.pos.distanceTo(near)>.83)
  }
})
test('sustained close pressure triggers a timed break, no queued punch or points',()=>{
  const m=game(.84)
  m.accept({...idle(),forward:1});m.tick(1.1)
  assert.equal(m.phase,'break')
  punch(m);m.tick(1.4);assert.equal(m.phase,'fight')
  assert.equal(m.stats[0].clean,0);assert.equal(m.pending,null)
  assert.ok(m.f[0].pos.distanceTo(m.f[1].pos)>1.15)
})
test('rival only reacts to delayed visible actions and chooses combinations',()=>{
  const r=new Rival(()=>.45)
  const seen={distance:1.1,attacking:false,guard:true,hurt:false,edge:0,escape:0,recovering:false}
  const actions=[]
  for(let i=0;i<340;i++){
    const current=r.decide(.01,seen)
    if(i<16)assert.deepEqual(current,{})
    if(current.attack)actions.push(current.attack)
  }
  assert.ok(actions.length>=2&&actions.some(a=>a.level==='body'))
})
test('simultaneous legal contact starts one count, with draw or KO at ten',()=>{
  for(const both of [true,false]){
    const m=game(.98)
    for(const f of m.f.slice(0,2)){
      f.swing={kind:'jab',hand:1,level:'head',duration:.3,age:.16}
      f.stress=6;f.wear=both||f.index?31:2
    }
    m.tick(.01)
    assert.equal(m.phase,'count');assert.equal(m.downs.length,2)
    m.tick(9.1);assert.equal(m.phase,'count')
    m.tick(1)
    assert.equal(m.result.method,both?'technicalDraw':'KO')
    assert.equal(m.result.winner,both?-1:0)
  }
})
test('leaving neutral sector suspends count until return',()=>{
  const m=game()
  m.startCount([{index:1,rise:5.8}]);m.tick(4)
  assert.ok(m.inCorner)
  m.f[0].pos.set(0,0,1);m.tick(.64);close(m.elapsed,4)
  m.tick(7);assert.notEqual(m.phase,'count')
})
test('referee injury ruling uses four completed rounds and partial cards',()=>{
  for(const [cause,n,result] of [['intentional',0,'DQ'],['fair',0,'TKO'],['accidental',3,'noDecision'],
    ['accidental',4,'technicalDecision'],['delayedIntentional',4,'technicalDraw']]){
    const m=game();m.history=Array.from({length:n},()=>cards(stats()))
    m.stats[0].clean=3;m.stopForInjury(1,cause)
    assert.equal(m.result.method,result)
  }
})
test('simultaneous two-arm raise remains a guard',()=>{
  const tr=prep(),low=frame(),guard=frame(1,1,'guard')
  tr.flush()
  for(let j=11;j<=12;j++){
    const hand=j===11?1:-1
    low[0].p[j+4].y=.53;low[0].p[j+2].y=.56
    guard[0].w[j+2]={x:.27*hand,y:.17,z:-.235}
    guard[0].w[j+4]={x:.14*hand,y:-.107,z:-.318}
  }
  tr.read(low,1100)
  const i=tr.read(guard,1200).input
  assert.ok(i.guard&&!i.attack)
})
import {Resolution} from '../src/view.js'
import {evade} from '../src/tactics.js'
import sparring from '../src/sparring.json' with {type:'json'}

test('stationary manual player holds heading and position as rival circles and crowds them',()=>{
  const m=game(1.06),a=m.f[0],b=m.f[1]
  m.setControl(true)
  const start=a.pos.clone(),yaw=a.yaw,eye=viewpoint(m,1.5).eye
  m.brain.decide=()=>({side:.53,forward:.78})
  m.tick(3)
  close(a.pos.distanceTo(start),0);close(a.yaw,yaw)
  assert.equal(m.phase,'fight')
  assert.ok(Math.abs(b.pos.x)>.1)
  const after=viewpoint(m,1.5).eye
  close(after.x,eye.x);close(after.z,eye.z)
})
test('drag changes facing, not position. A turn-away attack misses and recenter is one-shot',()=>{
  const m=game(1.04),a=m.f[0]
  m.setControl(true)
  const start=a.pos.clone()
  m.orbit(Math.PI,0);m.tick(.41)
  close(Math.cos(a.yaw),1);close(a.pos.distanceTo(start),0)
  punch(m);m.tick(.4);assert.equal(m.stats[0].clean,0)
  m.orbit(0,0,true);m.tick(.4)
  close(Math.cos(a.yaw),-1)
  punch(m);m.tick(.4);assert.ok(m.stats[0].clean>0)
  m.f[1].pos.x=.48;m.tick(.4);close(Math.cos(a.yaw),-1)
})
test('manual strafe, reverse, forward and key turns do not chase the opponent',()=>{
  for(const axes of [{side:-1},{side:1},{forward:1},{forward:-1}]){
    const m=game(2.5),a=m.f[0],start=a.pos.clone()
    m.accept({...idle(),touch:true,...axes});m.tick(.28)
    const move=a.pos.clone().sub(start)
    assert.ok(move.dot(v(-(axes.side||0),0,-(axes.forward||0)))>.2)
    const stop=a.pos.clone()
    m.accept({...idle(),touch:true,steer:1});m.tick(.22)
    close(stop.distanceTo(a.pos),0);assert.ok(a.yaw<Math.PI-.5)
  }
})
test('three views, bounded magnification, stable first person and neutral count camera',()=>{
  const m=game();m.setControl(true)
  const d=[]
  for(const mode of ['eyes','shoulder','wide']){
    m.setView(mode);m.zoom(.001);close(m.look.zoom,.73)
    const start=viewpoint(m,1.43)
    d.push(start.eye.distanceTo(m.poses[0].head))
    m.zoom(100);close(m.look.zoom,1.8)
    const end=viewpoint(m,1.43)
    assert.equal(end.shot,mode);assert.ok(start.fov>end.fov&&end.fov>15)
    m.orbit(0,0,true);close(m.look.zoom,1.8)
  }
  assert.ok(d[0]<.15&&d[1]>1.1&&d[2]>3)
  m.startCount([{index:1,rise:6}]);assert.equal(viewpoint(m,1.4).shot,'ref')
})
test('retreat has a recovery beat, alternating planted feet and a gradual stop',()=>{
  for(const index of [0,1]){
    const m=game(),standing=m.f[1-index],start=standing.pos.clone()
    m.startCount([{index,rise:6}])
    m.tick(.1);close(standing.pos.distanceTo(start),0)
    const swings=[]
    let prev=-1,peak=0
    for(let j=0;j<480;j++){
      m.tick(1/120)
      const boots=m.poses[1-index].boots
      const raised=boots.findIndex(p=>p.y>.093)
      if(raised!==prev&&raised>=0)swings.push(raised)
      prev=raised
      if(standing.walk>.1){
        peak=Math.max(peak,standing.velocity.length())
        assert.ok(boots.some(p=>p.y<.086))
        assert.ok(m.poses[1-index].head.y>1.5)
      }
    }
    assert.ok(swings.length>8&&swings.slice(1).every((s,j)=>s!==swings[j]))
    assert.ok(peak>1&&peak<1.3);close(standing.walk,0)
    close(standing.pos.distanceTo(m.neutral),0)
  }
})
test('resolution can reach native tablet scale and responds to frame pressure',()=>{
  const r=new Resolution()
  for(let i=0;i<800;i++){r.size(1366,1024,2);r.frame(1/120)}
  assert.ok(r.highRefresh)
  const top=r.size(1366,1024,2);close(top,2)
  for(let i=0;i<220;i++){r.size(1366,1024,2);r.frame(1/22)}
  assert.ok(r.pixel<top&&r.pixel>=.55&&r.detail===0)
})
test('weave evades high hook but can meet an uppercut, pull beats a short straight',()=>{
  for(const [defense,kind,land] of [['weave','hook',false],['weave','uppercut',true],['pull','jab',false]]){
    const m=game(1.075);m.brain.decide=()=>evade(defense,1,.53)
    m.tick(.2);punch(m,kind);m.tick(.41)
    assert.equal(m.stats[0].clean>0,land)
  }
})
test('overhand and check hook require range and contact',()=>{
  for(const kind of ['overhand','check']){
    for(const [d,hit] of [[1.01,true],[1.62,false]]){
      const m=game(d);punch(m,kind);m.tick(.66)
      assert.equal(m.events.filter(e=>e==='hit').length,Number(hit))
      assert.equal(m.stats[0].clean>0,hit)
    }
  }
})
test('a loop from high to low with forward elbow drive is an overhand',()=>{
  const tr=prep(),up=frame(),down=frame(1,1,'straight',1)
  up[0].p[15].y=.208;up[0].p[13].y=.51
  down[0].p[15].y=.36;down[0].p[13].y=.356
  tr.flush()
  tr.read(up,1100)
  assert.equal(tr.read(down,1175).input.attack.kind,'overhand')
})
test('eye roll, head direction, upper body and hip direction are measured separately',()=>{
  const tr=new Tracker()
  const person=(n=0)=>{
    const poses=frame(),{p,w}=poses[0]
    p[2]={x:.526,y:.16+n*.011,z:0};p[5]={x:.474,y:.16-n*.011,z:0}
    p[0].x+=n*.022;p[0].y+=n*.016
    w[11].z=-n*.18
    w[23]={x:.09,y:.4,z:0};w[24]={x:-.09,y:.4,z:-n*.12}
    return poses
  }
  for(let t=0;t<=1000;t+=50)tr.read(person(),t)
  const i=tr.read(person(1),1050).input
  assert.ok(i.nod>.3&&i.tilt>.49&&i.gaze>.4&&i.sway>.4)
  assert.equal(i.orbit,0);assert.ok(!i.attack)
  const noEyes=tr.read(frame(),1120).input
  assert.equal(noEyes.tilt,0);assert.equal(noEyes.nod,0)
})
test('clear short burst uses two or more confident poses, no duplicate on hold',()=>{
  const tr=prep()
  const i=tr.read(frame(1,1,'straight',1),1017).input
  assert.equal(i.attack.kind,'jab')
  assert.equal(i.attack.duration,17)
  for(let t=1035;t<=1450;t+=17)assert.ok(!tr.read(frame(1,1,'straight',1),t).input.attack)
})
test('delayed feedback updates the matching tactic only, memory survives a round and resets in a new bout',()=>{
  assert.equal(sparring.exchanges,3024)
  assert.equal(Object.keys(sparring.weights).length,36)
  const ai=new Rival(()=>.5),choice={context:'attack/pocket/guard',move:'B'}
  ai.remember(choice,1);ai.learn(.05);assert.equal(ai.memory.size,0)
  ai.learn(.35)
  const old=ai.memory.get('attack/pocket/guard/B')
  ai.remember(choice,0);ai.learn(.5)
  assert.ok(ai.memory.get('attack/pocket/guard/B')<old)
  ai.reset();assert.equal(ai.memory.size,1);assert.equal(new Rival().memory.size,0)
})
function croppedFrame(...args){
 const a=frame(...args)
 delete a[0].p[23];delete a[0].p[24]
 return a
}
function chestOnly(lead=1){
 const t=new Tracker()
 for(let i=0;i<=700;i+=50)t.read(croppedFrame(lead),i)
 return t
}
test('chest crop calibrates either lead without hips and still rejects empty, second and unstable poses',()=>{
 for(const lead of [1,-1]){
  const tr=chestOnly(lead)
  assert.equal(tr.base.lead,lead)
  assert.equal(tr.read(croppedFrame(lead,lead,'straight',1),755).input.attack.kind,'jab')
  assert.ok(tr.read([],810).hint)
  assert.ok(tr.read([...croppedFrame(),...croppedFrame()],850).hint)
  for(let i=0;i<20;i++){
   const f=croppedFrame()
   if(i%2)f[0].p[0].y+=.14
   assert.ok(tr.read(f,900+i*80).hint)
  }
 }
})
test('leg-free duck and turn, no false forward step when hips reappear',()=>{
 const tr=chestOnly(),a=croppedFrame()
 for(const j of a[0].p)if(j)j.y+=.12
 const d=tr.read(a,800).input
 assert.ok(d.duck>.8&&!d.attack)
 const re=frame()
 re[0].p[23].y=re[0].p[24].y=.93
 close(tr.read(re,850).input.forward,0)
 const twist=croppedFrame();twist[0].w[12].z=.18
 assert.ok(!tr.read(twist,900).input.orbit)
 assert.ok(tr.read(twist,1190).input.orbit>.3)
})
test('three alternating short arm pumps trigger a run; guard cancels it',()=>{
 const tr=chestOnly()
 for(let i=0;i<3;i++){
  const a=croppedFrame()
  a[0].p[15].y=i%2?.51:.35;a[0].p[16].y=i%2?.35:.51
  const x=tr.read(a,810+i*210).input
  assert.equal(!!x.run,i===2);assert.equal(x.attack,null)
 }
 assert.ok(!tr.read(croppedFrame(1,1,'guard'),1340).input.run)
})
test('short sprint gains ground but brakes in striking range',()=>{
 const m=game(3.4);m.accept({...idle(),run:true,forward:1,touch:true})
 m.tick(.55);assert.ok(m.f[0].velocity.length()>1.9)
 m.tick(.8);assert.ok(m.f[0].velocity.length()<1.15)
 m.tick(.45);assert.ok(m.f[0].pos.distanceTo(m.f[1].pos)>=.829)
})
test('opponent leads lateral escapes and closes large gaps with a controlled sprint',()=>{
 const r=new Rival(()=>.61)
 const seen={distance:3,guard:false,hurt:false,edge:1,foeEdge:3.8,lateral:.76}
 let x
 for(let i=0;i<70;i++)x=r.decide(.01,seen)
 assert.ok(x.side>.55&&!x.run)
 for(let i=0;i<80;i++)x=r.decide(.01,{...seen,lateral:0})
 assert.ok(x.run)
})
test('a visible miss creates a delayed counter opportunity only once',()=>{
 const r=new Rival(()=>.1)
 const miss={distance:1.15,outcome:'miss',sequence:33,edge:0,attacking:true,guard:false}
 for(let i=0;i<14;i++)r.decide(.01,miss)
 assert.equal(r.lastMiss,null)
 const actions=Array.from({length:10},()=>r.decide(.01,miss)).filter(x=>x.attack)
 assert.equal(r.lastMiss,33)
 assert.deepEqual(actions.map(x=>x.attack.kind),['cross'])
 assert.ok(!r.maneuver&&r.counter<=0)
})
test('face and shoulders alone qualify without arm, hip or world coordinates',()=>{
 const tr=new Tracker(),p=[]
 for(const [j,x,y] of [[0,.5,.4],[11,.8,.81],[12,.2,.81]])p[j]={x,y,visibility:.49}
 for(const t of [0,90])assert.ok(!tr.read([{p}],t).input)
 const i=tr.read([{p}],180).input
 assert.equal(i.lead,1);assert.equal(i.attack,null)
 assert.ok(!tr.read([],220).input)
})
test('equal height hands calibrate normally',()=>{
 const tr=new Tracker()
 for(let t=0;t<=300;t+=60)tr.read(frame(1,1,'guard'),t)
 assert.equal(tr.base.lead,1)
})
test('per-hand calibration is bounded, ignores a spike and resets on tracking loss',()=>{
 const tr=new Tracker()
 let input
 for(let t=0;t<=900;t+=50){
   const f=frame()
   f[0].w[13].y=t===900?.09:.34
   f[0].w[14].y=.174
   input=tr.read(f,t).input
 }
 const [l,r]=input.arms
 assert.ok(l.reach>1&&r.reach<1&&l.reach<=1.14&&r.reach>=.86)
 tr.read([],950)
 assert.deepEqual(tr.lengths,[[],[]])
})
test('wrist response uses observation time and never promotes a small movement to a hit',()=>{
 const quick=prep().read(frame(1,1,'straight',.14),1020).input
 const slow=prep().read(frame(1,1,'straight',.14),1090).input
 assert.ok(quick.arms[0].speed>slow.arms[0].speed&&slow.arms[0].speed>0)
 assert.ok(!quick.attack&&!slow.attack)
 assert.equal(quick.arms[1].speed,0)
})
test('supported rotation steers sooner and reversal starts a fresh observation',()=>{
 const tr=prep(),f=frame(),w=f[0].w
 w[12].z=.19;w[23]={x:.12,y:.4,z:0};w[24]={x:-.12,y:.4,z:.12}
 assert.equal(tr.read(f,1050).input.orbit,0)
 tr.read(f,1100)
 assert.ok(tr.read(f,1160).input.orbit>0)
 w[12].z=-.19;w[24].z=-.12
 assert.equal(tr.read(f,1190).input.orbit,0)
})
import {resolveOverlap} from '../src/subjects.js'
test('overlapping detections of one tightly cropped face use its anatomically plausible shoulders',()=>{
  const candidate=(nose,left,right)=>{
    const p=[]
    for(const [j,[x,y]] of [[0,nose],[11,left],[12,right]])p[j]={x:x/480,y:y/360}
    return {p}
  }
  const face={boundingBox:{originX:209,originY:103,width:78,height:78}}
  const smaller=candidate([227,132],[282,187],[246,183])
  const full=candidate([223,140],[341,194],[207,208])
  const other=candidate([395,137],[455,203],[336,190])
  const select=(people,faces)=>resolveOverlap(people,faces,480,360)
  assert.deepEqual(select([smaller,full],[face]),[full])
  assert.deepEqual(select([full,smaller],[face]),[full])
  assert.equal(select([full,other],[face]).length,2)
  assert.equal(select([full,smaller],[face,face]).length,2)
  assert.equal(select([full,smaller],[]).length,2)
})
test('both eyes can replace a covered nose but a single eye cannot start the game',()=>{
  const tr=new Tracker(),a=croppedFrame(),p=a[0].p
  delete p[0]
  p[2]={x:.53,y:.16}
  for(let t=0;t<=300;t+=50)assert.ok(!tr.read(a,t).input)
  p[5]={x:.47,y:.16}
  for(const t of [350,430])assert.ok(!tr.read(a,t).input)
  const i=tr.read(a,510).input
  assert.ok(i&&!i.attack)
  assert.equal(p[0],undefined)
  assert.ok(!tr.read([],560).input)
})
test('full stick runs away, across and diagonally at close quarters without losing both feet',()=>{
  for(const [side,forward] of [[0,-1],[1,0],[-1,0],[.707,-.707]]){
    const m=game(.98),a=m.f[0]
    m.accept({...idle(),side,forward,run:true,touch:true})
    for(let i=0;i<62;i++){
      m.tick(1/120)
      assert.ok(m.poses[0].boots.some(p=>p.y<.085))
      assert.ok(m.poses[0].head.y>1.43)
    }
    assert.ok(a.run>.9&&a.velocity.length()>1.6)
    m.accept({...idle(),touch:true})
    m.tick(.2)
    assert.ok(a.run<.05&&a.velocity.length()===0)
  }
})
