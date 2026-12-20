import {watchFrames} from './frames.js'
import {Tracker} from './pose.js'
// Exactly one inference or bitmap in flight. No capture queue.
export class Camera {
  constructor(video,onSample,onError){
    Object.assign(this,{video,onSample,onError,tracker:new Tracker(),serial:0})
  }
  model(){
    // A second connection while WASM is starting shares the same initialization.
    return this.loading??=this.loadModel().finally(()=>this.loading=null)
  }
  async loadModel(){
    if(this.detect||this.worker)return
    if(window.Worker&&window.createImageBitmap&&window.OffscreenCanvas&&!this.noWorker){
      let worker
      try{
        const workerURL=new URL('./infer.js',import.meta.url)
        workerURL.search=new URL(import.meta.url).search
        worker=new Worker(workerURL)
        await new Promise((ok,fail)=>{
          const timer=setTimeout(fail,15000)
          worker.onmessage=e=>{clearTimeout(timer);e.data.ready?ok():fail()}
          worker.onerror=fail
        })
        this.worker=worker
        worker.onmessage=e=>{
          if(!this.stream||e.data.t!==this.pending)return
          if(e.data.error){
            if(this.useFrame){
              this.useFrame=false;this.noFrame=true;this.pending=null;this.latest=null
              return
            }
            return this.fallback()
          }
          const {poses,t}=e.data
          if(t===this.pending)this.finish(poses,t)
        }
        worker.onerror=()=>this.fallback()
        return
      }catch{worker?.terminate()}
    }
    const {detector}=await import('./infer.js')
    this.detect=await detector()
  }
  async fallback(){
    this.worker?.terminate();this.worker=null;this.noWorker=true
    this.pending=null;this.pause()
    const id=this.serial
    try{await this.model()}catch{if(this.serial===id)this.error('인식 모델을 불러올 수 없습니다')}
  }
  close(){
    this.serial++;this.stopFrames();this.pending=null;this.latest=null
    this.stream?.getTracks().forEach(t=>t.stop());this.stream=null
    this.video.srcObject=null;this.tracker.reset();this.tracker.clearProfile()
  }
  error(message){this.close();this.onError(message)}
  stopFrames(){
    clearInterval(this.watch)
    this.stopWatch?.();this.stopWatch=null
  }
  pause(){const stalled=!document.hidden&&performance.now()-this.lastSample>340;this.tracker.reset();this.pending=null;this.latest=null;this.onSample({stalled,hint:'자세를 다시 확인합니다'})}
  waiting(hint){
    this.tracker.reset()
    this.onSample({pending:true,hint})
  }
  async connect(){
    this.close()
    if(!isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.error('카메라를 지원하는 Safari HTTPS 페이지에서 열어 주세요')
    const id=this.serial,v=this.video
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{
        facingMode:{ideal:'user'},width:{ideal:640},height:{ideal:480},frameRate:{ideal:60,max:60}}})
      if(id!==this.serial){stream.getTracks().forEach(t=>t.stop());return}
      this.stream=stream
      const track=stream.getVideoTracks()[0]
      if(track.getSettings?.().facingMode==='environment')return this.error('전면 카메라를 사용할 수 없습니다')
      track.onended=()=>{if(id===this.serial)this.error('카메라 연결이 끊겼습니다')}
      track.onmute=()=>{if(id===this.serial)this.pause()}
      v.muted=true;v.playsInline=true;v.autoplay=true
      v.srcObject=stream
      let initialized=false,notice=-Infinity,lastPlay=-Infinity,seen=false
      const play=()=>{
        if(id!==this.serial||document.hidden)return
        lastPlay=performance.now()
        // Some WebKit versions paint the camera before play() settles.
        // A pending promise must not block registration of the frame callbacks.
        v.play()?.catch(e=>{
          if(e.name==='NotAllowedError'&&id===this.serial&&!seen)this.waiting('카메라 재생을 허용하세요')
        })
      }
      track.onunmute=play
      this.lastFrame=this.lastSample=performance.now()
      this.onSample({hint:'카메라 준비 중'})
      this.stopWatch=watchFrames(v,track,now=>{
        if(id!==this.serial)return
        this.lastFrame=now
        if(!seen){seen=true;this.onSample({hint:'상반신 인식 준비 중'})}
        if(!initialized||(!this.worker&&!this.detect))return
        if(this.pending==null)this.capture(now)
        else this.latest=now
      })
      play()
      this.watch=setInterval(()=>{
        if(document.hidden||id!==this.serial)return
        const now=performance.now(),noVideo=now-this.lastFrame>1800
        if(v.paused&&now-lastPlay>1100)play()
        if(noVideo||now-this.lastSample>(initialized?4000:18000)){
          if(now-notice>1500){
            notice=now
            this.waiting(noVideo?'새 카메라 프레임을 확인 중':'자세 인식 모델 준비 중')
          }
          if(now-this.lastSample>8000&&this.worker&&now-this.lastFrame<500)this.fallback()
          return
        }
        if(now-this.lastSample>340&&this.tracker.base)this.pause()
      },100)
      await this.model()
      if(id!==this.serial)return
      initialized=true
      this.lastSample=performance.now()
    }catch(e){
      if(id===this.serial)this.error(e.name==='NotAllowedError'?'카메라 권한이 허용되지 않았습니다':this.stream?'카메라 또는 인식 모델을 시작할 수 없습니다':'전면 카메라를 확인하세요')
    }
  }
  async capture(t){
    const locked=!!this.tracker.base
    this.pending=t
    try{
      if(this.worker){
        // Transfer the browser's video frame without a bitmap conversion on
        // supported browsers. The worker closes it immediately after inference.
        this.useFrame=false
        if(!this.noFrame&&typeof VideoFrame==='function'){
          let frame
          try{
            frame=new VideoFrame(this.video,{timestamp:Math.round(t*1000)})
            this.worker.postMessage({image:frame,t,locked},[frame])
            this.useFrame=true
            return
          }catch{frame?.close();this.noFrame=true}
        }
        const image=await createImageBitmap(this.video)
        if(t!==this.pending){image.close();return}
        this.worker.postMessage({image,t,locked},[image])
      }else if(this.detect)this.finish(this.detect(this.video,t,locked),t)
      else this.pending=null
    }catch{if(t!==this.pending)return;if(this.worker)this.fallback();else this.error('영상 인식을 다시 시작하세요')}
  }
  finish(poses,t){
    const latest=this.latest
    this.pending=null;this.latest=null
    if(document.hidden||!this.stream||this.stream.getVideoTracks()[0]?.muted)return
    this.lastSample=performance.now()
    if(this.lastSample-t>340){this.pause();return}
    this.onSample(this.tracker.read(poses,t,this.video.videoWidth/this.video.videoHeight),t)
    // Acquire from the live video now. Never retain a queue of old bitmaps.
    if(latest>t&&this.lastSample-latest<90&&this.stream&&this.video.readyState>=2)this.capture(latest)
  }
  visible(){
    if(!this.stream)return
    this.lastFrame=this.lastSample=performance.now()
    this.pause()
    const id=this.serial
    if(!document.hidden)this.video.play().catch(()=>{if(id===this.serial)this.error('카메라를 다시 연결하세요')})
  }
}
