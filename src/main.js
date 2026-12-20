import {Camera} from './camera.js'
import {play} from './play.js'
import {lab} from './dev.js'
import {gray} from './gray.js'
import {idle} from './pose.js'
const $=q=>document.querySelector(q),video=$('video'),button=$('button'),main=$('main'),hint=$('p'),canvas=$('canvas')
const debug=DEV?lab():null
let live=false,view,input=idle(),audio,starting,last=0,frameTime=0,ready=false
function screen(message='',text='',preview=false){
  hint.textContent=message;button.hidden=!text;button.textContent=text
  main.hidden=!message&&!text;main.classList.toggle('guide',preview)
  video.style.opacity=preview?'1':'0'
}
function freeze(){if(live)view?.pause?.();live=false;input=idle();frameTime=0}
function sample(data,t){
  if(view?.done)return
  if(!ready){screen(data.hint||'경기 준비 중','',true);return}
  if(!data.input){if(live&&data.stalled)view.reduce?.();freeze();screen(data.hint,'',true);return}
  if(!live){screen();live=true;last=performance.now();view.resume?.()}
  input=data.input;frameTime=t;view.input(input);debug?.attack(input.attack)
}
const cam=new Camera(video,sample,msg=>{freeze();screen(msg,'다시 연결')})
document.addEventListener('visibilitychange',()=>{cam.visible();if(!document.hidden)audio?.resume().catch(()=>{})})
window.addEventListener('pagehide',()=>{if(cam.stream)cam.error('카메라를 다시 연결하세요')})
window.addEventListener('pageshow',e=>{if(e.persisted)freeze()})
button.onclick=()=>{
  if(button.textContent==='플레이'){
    screen('','카메라 연결')
    return
  }
  if(button.textContent==='다시 플레이'){location.reload();return}
  audio??=window.AudioContext?new AudioContext():null
  audio?.resume().catch(()=>{})
  screen('카메라 연결 중')
  cam.connect()
  if(!view&&!starting)starting=start().catch(e=>{if(DEV)console.error(e);cam.close();screen('3D 장면을 다시 불러오세요','다시 플레이')})
}
async function start(){
  view=GRAY?gray(canvas):await play(canvas,audio)
  ready=true
  requestAnimationFrame(loop)
}
function loop(now){
  if(live&&!document.hidden){
    if(!view.done&&performance.now()-cam.lastSample>340){cam.pause()}
    else{
      const before=view.phase
      view.draw(input,Math.max(0,Math.min(.12,(now-last)/1000)))
      if(before!=='fight'&&view.phase==='fight')cam.tracker.flush()
      debug?.submit(frameTime,view.phase);frameTime=0
      if(view.done&&cam.stream){cam.close();video.style.opacity='0';setTimeout(()=>{button.textContent='다시 플레이';button.hidden=false;main.hidden=false;main.className='guide'},8500)}
    }
  }
  last=now;if(!view?.finished)requestAnimationFrame(loop)
}

if(DEV){
  window.rehearse=async()=>{
    await start();return !!view
  }
  window.feed=sample;window.testCamera=cam
}