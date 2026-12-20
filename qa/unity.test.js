import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Match} from '../src/match.js'
import {packet} from '../src/unity.js'

test('Unity editor review contains 240 consecutive frames of normalized Humanoid rotations',()=>{
  const lines=readFileSync('Unity/Assets/Editor/Review.txt','utf8').trim().split('\n')
  assert.equal(lines.length,240)
  for(const [index,line] of lines.entries()){
    const frame=JSON.parse(line)
    assert.equal(frame.sequence,index+1)
    assert.ok(Math.abs(frame.time-frame.sequence/24)<1e-5)
    assert.equal(frame.actors.length,3)
    for(const actor of frame.actors){
      assert.equal(actor.rotations.length,19)
      for(const {x,y,z,w} of actor.rotations)assert.ok(Math.abs(Math.hypot(x,y,z,w)-1)<.00001)
    }
  }
})
test('Unity presentation receives crowd intensity without raw tracking data',()=>{
  const m=new Match()
  m.input.arms=[{x:0,confidence:1}]
  const send=()=>JSON.parse(packet(m,16/9,1))
  assert.equal(send().cheer,0)
  m.f[1].hurt=.8
  assert.equal(send().cheer,.8)
  m.startCount([{index:1,rise:11}])
  assert.equal(send().cheer,1)
  assert.deepEqual(Object.keys(send()).sort(),['actors','cheer','eye','fov','sequence','target','time'])
})
