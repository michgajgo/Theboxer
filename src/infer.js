import {FilesetResolver,PoseLandmarker} from '@mediapipe/tasks-vision'
export async function detector(worker=false){
  if(worker&&!new OffscreenCanvas(2,2).getContext('webgl2'))throw Error('Main thread WebGL required')
  const files=await FilesetResolver.forVisionTasks(new URL(typeof TRIAL!=='undefined'&&TRIAL?'../pose':'./pose',location.href).href)
  const make=numPoses=>PoseLandmarker.createFromOptions(files,{
    baseOptions:{modelAssetPath:new URL(typeof TRIAL!=='undefined'&&TRIAL?'../pose/lite.task':'./pose/lite.task',location.href).href,delegate:'CPU'},
    runningMode:'VIDEO',numPoses,minPoseDetectionConfidence:.56,
    minPosePresenceConfidence:.55,minTrackingConfidence:.55,outputSegmentationMasks:false
  })
  const scan=await make(2)
  // Multiple-pose mode requires a fresh full-frame search on every frame.
  // Single-person mode can reuse the last ROI between periodic crowd checks.
  const fast=await make(1).catch(()=>null)
  let lastScan=-Infinity
  return (image,t,locked=false)=>{
    const full=!locked||t-lastScan>=240||!fast
    if(full)lastScan=t
    const r=(full?scan:fast).detectForVideo(image,t)
    return r.landmarks.map((p,i)=>({p,w:r.worldLandmarks[i]}))
  }
}
if(typeof document==='undefined'){
  detector(true).then(detect=>{
    self.onmessage=({data:{image,t,locked}})=>{
      try{self.postMessage({poses:detect(image,t,locked),t})}
      catch{self.postMessage({error:true,t})}
      finally{image.close()}
    }
    self.postMessage({ready:true})
  }).catch(()=>self.postMessage({error:true}))
}
