import test from 'node:test'
import assert from 'node:assert/strict'
import {watchFrames} from '../src/frames.js'

test('WebKit presentation count supplies frames with zero media time, never while muted or hidden',()=>{
  let next,frames=0,cancelled=0
  const video={
    readyState:2,videoWidth:640,videoHeight:480,
    requestVideoFrameCallback(fn){next=fn;return 7},
    cancelVideoFrameCallback(id){cancelled=id}
  }
  const track={readyState:'live',muted:false}
  const feed=presentedFrames=>next(0,{mediaTime:0,presentedFrames})
  globalThis.document={hidden:false}
  const stop=watchFrames(video,track,()=>frames++)
  try{
    feed(1);feed(2);feed(2);feed(3)
    assert.equal(frames,3)
    track.muted=true;feed(4)
    track.muted=false;document.hidden=true;feed(5)
    document.hidden=false;video.readyState=0;feed(6)
    assert.equal(frames,3)
    video.readyState=2;feed(7)
    assert.equal(frames,4)
  }finally{
    stop()
    delete globalThis.document
  }
  feed(8)
  assert.equal(frames,4)
  assert.equal(cancelled,7)
})
