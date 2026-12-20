import test from 'node:test'
import assert from 'node:assert/strict'
import {Match} from '../src/match.js'
import {idle} from '../src/pose.js'
import {flight,imprint} from '../src/contactFX.js'
import {v} from '../src/rig.js'

function setup(distance,guard=false){
  const m=new Match(()=>{},{intro:.01},()=>.56)
  m.tick(.02)
  m.brain.decide=()=>({guard})
  m.f[0].pos.z=m.f[1].pos.z+distance
  m.tick(.2)
  return m
}
function jab(m,level='head'){
  m.accept({...idle(),attack:{kind:'jab',hand:1,level}})
  m.tick(.59)
}
test('only confirmed head contacts leave marks, once per strike and on the correct glove',()=>{
  for(const [distance,guard,level] of [[1.04,true,'head'],[1.65,false,'head'],[1.04,false,'body']]){
    const m=setup(distance,guard)
    jab(m,level)
    assert.equal(m.contacts?.length??0,0)
  }
  const m=setup(1.04)
  jab(m)
  assert.equal(m.contacts.length,1)
  assert.equal(m.contacts[0].cut,false)
  assert.equal(m.f[0].stains,undefined)
  jab(m);jab(m)
  assert.equal(m.contacts.length,3)
  assert.equal(m.contacts.at(-1).cut,true)
  assert.ok(m.f[0].stains[0]>0&&m.f[0].stains[1]===0)
  assert.equal(m.f[1].stains,undefined)
  const t=m.time
  m.pause();jab(m)
  assert.equal(m.time,t)
  assert.equal(m.contacts.length,3)
})
test('particles settle at mat level without sliding, event pool is bounded',()=>{
  const m=setup(1.04),point=v()
  for(let i=0;i<23;i++)imprint(m,0,1,1)
  assert.equal(m.contacts.length,18)
  assert.equal(m.stats[0].clean,0)
  for(let k=0;k<9;k++){
    const e=m.contacts.at(-1)
    assert.equal(flight(e,k,e.t,point),false)
    assert.equal(point.distanceTo(e.position),0)
    assert.equal(flight(e,k,e.t+2,point),true)
    assert.ok(point.y>=0&&point.y<.01)
    const mark=point.clone()
    flight(e,k,e.t+130,point)
    assert.equal(mark.distanceTo(point),0)
  }
})
