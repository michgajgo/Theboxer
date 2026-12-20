import test from 'node:test'
import assert from 'node:assert/strict'
import {actor,rig} from '../src/rig.js'

test('steady shuffles and runs transfer weight between fixed support boots',()=>{
  for(const speed of [.59,1,1.81,2.25])for(const dir of [-1,0,1]){
    const f=actor(1)
    f.yaw=0;f.run=speed>1?1:0;f.walk=Math.min(1,speed);f.forward=dir*f.walk
    f.velocity.set(dir?0:speed,0,speed*dir)
    let previous=rig(f,0),swings=0
    for(let frame=1;frame<=240;frame++){
      f.pos.addScaledVector(f.velocity,1/120)
      const pose=rig(f,frame/120,1/120)
      assert.ok(pose.boots.some((boot,i)=>Math.abs(boot.y-.078)<1e-5&&boot.distanceTo(previous.boots[i])<1e-5))
      for(const [i,boot] of pose.boots.entries()){
        if(boot.y>.088&&previous.boots[i].y<=.088)swings++
      }
      assert.ok(pose.hip.y-previous.hip.y<.011)
      previous=pose
    }
    assert.ok(swings>=5&&swings<=14)
  }
})
test('a fighter pressed against a solid boundary stops stepping despite held input',()=>{
  const f=actor(0)
  f.walk=f.run=f.forward=1;f.velocity.z=-2
  for(let frame=0;frame<160;frame++)rig(f,frame/120,1/120)
  assert.equal(f.stride,0)
  assert.ok(f.feet.every(s=>s.time===1))
})
test('the official steps with a moving target and swings the free arm',()=>{
  const ref=actor(2)
  let raised=false,hand=false
  const start=rig(ref,0)
  for(let frame=0;frame<120;frame++){
    ref.pos.x+=.007
    const p=rig(ref,frame/120,1/120)
    if(p.boots.some(b=>b.y>.1))raised=true
    if(Math.abs(p.gloves[0].x-ref.pos.x-start.gloves[0].x)>.025)hand=true
  }
  assert.ok(raised&&hand)
})
