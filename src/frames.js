// A live MediaStream can have a zero mediaTime or a play() promise that
// never settles. A rising currentTime alone is also possible on frozen video.
// Keep the last-resort pixel probe small and entirely local.
export function watchFrames(video,track,onFrame,makeCanvas=()=>document.createElement('canvas')){
  let stopped=false,cb,previousHash,lastProbe=-Infinity,ctx
  let lastGood=-Infinity,presented=-1,media=-1
  const decoded=()=>Math.max(video.getVideoPlaybackQuality?.().totalVideoFrames||0,video.webkitDecodedFrameCount||0)
  let count=decoded()
  const usable=()=>!stopped&&!document.hidden&&!track.muted&&track.readyState==='live'&&
    video.readyState>=2&&video.videoWidth>0&&video.videoHeight>0
  function accept(now){
    count=decoded()
    lastGood=now
    onFrame(now)
  }
  function presentedFrame(_,meta){
    if(stopped)return
    schedule()
    if(!usable())return
    const fresh=meta.presentedFrames>presented||meta.mediaTime>media
    presented=meta.presentedFrames??presented
    media=meta.mediaTime??media
    if(fresh)accept(performance.now())
  }
  function schedule(){
    try{cb=video.requestVideoFrameCallback?.(presentedFrame)}catch{cb=undefined}
  }
  function probe(){
    if(!usable())return
    const now=performance.now()
    if(cb!=null&&now-lastGood<105)return
    if(decoded()>count){accept(now);return}
    if(now-lastProbe<32)return
    lastProbe=now
    let hash=0
    try{
      if(!ctx){
        const canvas=makeCanvas()
        canvas.width=32;canvas.height=24
        ctx=canvas.getContext('2d',{willReadFrequently:true})
      }
      ctx.drawImage(video,0,0,32,24)
      const data=ctx.getImageData(0,0,32,24).data
      for(let i=0;i<data.length;i+=4)hash=Math.imul(hash,31)+data[i]+data[i+1]*3+data[i+2]|0
    }catch{return}
    const changed=previousHash!==undefined&&previousHash!==hash
    previousHash=hash
    if(changed)accept(now)
  }
  schedule()
  const timer=setInterval(probe,32)
  return ()=>{
    stopped=true
    clearInterval(timer)
    if(cb!=null)video.cancelVideoFrameCallback?.(cb)
    if(ctx)ctx.canvas.width=0
    ctx=null
  }
}
