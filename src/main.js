import {cover} from './cover.js'
import {display} from './display.js'
import {Camera} from './camera.js'
import {play} from './play.js'
import {lab} from './dev.js'
import {gray} from './gray.js'
import {idle} from './pose.js'
import {controller,orbitControl} from './pad.js'
const $=q=>document.querySelector(q),video=$('video'),button=$('#action'),main=$('main'),hint=$('#hint'),canvas=$('canvas')
const manual=$('#manual'),swap=$('#switch'),touchStart=$('#touchStart')
// WebKit can dispatch a native double-tap even on a fixed viewport.
// Gameplay uses pointer events. Keep button clicks, dialog scrolling and
// the game's own two-pointer lens control independent of browser zoom.
document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false})
for(const target of [canvas,$('#pad')]){
  for(const type of ['touchend','gesturestart','gesturechange']){
    target.addEventListener(type,e=>{if(e.cancelable)e.preventDefault()},{passive:false})
  }
}
const lobby=cover($('#cover'))
const debug=DEV?lab():null
let untrackedSince=0
let live=false,view,input=idle(),audio,starting,last=0,frameTime=0,ready=false
let mode='title',waiting=false,ended=false
const settings=display(()=>view)
function screen(message='',text='',layout=''){
  hint.textContent=message;button.hidden=!text;button.textContent=text
  main.hidden=!message&&!text;main.className=mode==='choose'?'home choose':layout
  if(mode!=='choose'&&mode!=='title')lobby.stop()
  touchStart.hidden=mode!=='choose'&&mode!=='retry'
  video.style.opacity=layout==='guide'?'1':'0'
}
function unlock(){
  audio??=window.AudioContext?new AudioContext():null
  audio?.resume().catch(()=>{})
  lobby.enable(audio)
}
document.addEventListener('pointerdown',()=>{if(mode==='title')unlock()},{once:true})
function freeze(){
  resetPointers();settings.visible(false)
  if(live)view?.pause?.()
  if(mode==='touch')pad.clear()
  live=false;input=idle();frameTime=0
}
function resume(){
  live=true;last=performance.now();view.resume?.()
  view.setControl?.(mode==='touch');settings.visible(true)
}
function sample(data,t){
  if(mode!=='camera'||manual.open||document.hidden||view?.done)return
  if(!ready&&!data.pending){screen(data.input?'경기 준비 중':data.hint||'카메라 준비 중','','guide');return}
  if(data.pending){freeze();screen(data.hint,'다시 연결','guide');return}
  if(!data.input){
    if(live&&data.stalled)view.reduce?.()
    untrackedSince ||= performance.now()
    freeze()
    screen(data.hint,performance.now()-untrackedSince>5500?'다시 연결':'','guide')
    return
  }
  untrackedSince=0
  if(!live){screen();resume()}
  input=data.input;frameTime=t;view.input(input);debug?.attack(input.attack)
  // A synchronous detector may finish just after requestAnimationFrame.
  // Submit that pose now instead of waiting for an extra refresh.
  const now=performance.now()
  if(!cam.worker&&now-last>=8)render(now)
}
const pad=controller($('#pad'),next=>{
  if(mode!=='touch'||manual.open||document.hidden||view?.done||!ready)return
  if(waiting){
    waiting=false;screen();resume()
    // The first contact after an interruption only resumes the match.
    next.attack=null
  }
  if(live){input=next;view.input(next)}
})
const resetPointers=orbitControl(canvas,(x,y,reset)=>{
  if(!live||manual.open||view.done)return
  if(mode==='touch'||reset)view.orbit?.(x,y,reset)
},factor=>{
  if(live&&!manual.open&&!view.done)settings.magnify(factor)
})
const cam=new Camera(video,sample,msg=>{
  if(mode!=='camera')return
  freeze();mode='retry';pad.show(false)
  screen(msg,'다시 연결','retry')
})
function ensureGame(){
  if(!starting)starting=start().catch(e=>{
    if(DEV)console.error(e)
    mode='error';cam.close();freeze();pad.show(false)
    screen('3D 장면을 다시 불러오세요','다시 플레이')
  })
}
async function start(){
  view=GRAY?gray(canvas):await play(canvas,audio)
  view.pause?.()
  // Compile/settle the first draw behind the camera guide, without advancing time.
  if(mode==='camera')view.draw(idle(),0)
  ready=true
  if(mode==='touch')showTouch()
  requestAnimationFrame(loop)
}
function useCamera(){
  unlock();freeze();pad.show(false)
  mode='camera';waiting=false;untrackedSince=0
  screen('카메라 연결 중','','guide')
  cam.connect()
  ensureGame()
}
function useTouch(){
  freeze();mode='touch';cam.close();waiting=false
  screen('경기 준비 중')
  if(ready)showTouch()
  else ensureGame()
}
function showTouch(){
  if(manual.open||document.hidden)return
  pad.show(true)
  if(waiting){
    view.pause?.()
    view.draw(input,0)
  }else{
    screen();resume();view.input(input)
  }
}
function pauseTouch(){
  if(mode!=='touch'||!live||view.done)return
  freeze();waiting=true
  screen('조작하면 계속합니다','','notice')
}
document.addEventListener('visibilitychange',()=>{
  if(mode==='camera'){if(document.hidden)freeze();cam.visible()}
  if(document.hidden)pauseTouch()
  else{
    audio?.resume().catch(()=>{})
    if(mode==='touch'&&ready&&!live)showTouch()
  }
})
window.addEventListener('blur',pauseTouch)
window.addEventListener('pagehide',()=>{
  pauseTouch()
  if(cam.stream)cam.error('카메라를 다시 연결하세요')
})
window.addEventListener('pageshow',e=>{
  if(e.persisted&&mode==='touch'&&ready)showTouch()
})
window.addEventListener('resize',()=>{
  if(mode!=='touch'||!ready||manual.open)return
  resetPointers();pad.clear();input=idle();view.input(input)
  if(waiting)view.draw(input,0)
})
button.onclick=()=>{
  if(mode==='title'){
    unlock()
    mode='choose';screen('','카메라 연결');return
  }
  if(mode==='end'||mode==='error'){location.reload();return}
  useCamera()
}
touchStart.onclick=()=>{unlock();useTouch()}
$('#help').onclick=()=>{
  unlock()
  if(mode==='touch'||mode==='camera'){freeze();pad.show(false)}
  swap.hidden=!['camera','touch'].includes(mode)
  swap.textContent=mode==='touch'?'카메라 연결':'조이스틱으로 플레이'
  manual.showModal();manual.scrollTop=0
}
$('#close').onclick=()=>manual.close()
manual.addEventListener('close',()=>{
  if(mode==='touch'&&ready)showTouch()
  else if(mode==='camera'&&cam.stream)cam.visible()
  last=performance.now()
})
swap.onclick=()=>{
  manual.close()
  if(mode==='touch')useCamera()
  else{unlock();useTouch()}
}
function render(now){
  if(live&&!document.hidden&&!manual.open){
    if(mode==='camera'&&!view.done&&performance.now()-cam.lastSample>340)cam.pause()
    else{
      const before=view.phase
      view.draw(input,Math.max(0,Math.min(.12,(now-last)/1000)))
      if(before!=='fight'&&view.phase==='fight')cam.tracker.flush()
      debug?.submit(frameTime,view.phase);frameTime=0
      if(view.done&&!ended){
        ended=true;mode='end';settings.visible(false);pad.show(false);cam.close();screen()
        setTimeout(()=>screen('','다시 플레이','verdict'),8500)
      }
    }
  }
  last=now
}
function loop(now){
  if(mode!=='camera'||now-last>=6)render(now)
  if(!view?.finished)requestAnimationFrame(loop)
}
if(DEV){
  window.rehearse=async()=>{lobby.stop();await start();return !!view}
  window.feed=sample;window.testCamera=cam
}
