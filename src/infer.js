import {FilesetResolver,PoseLandmarker} from '@mediapipe/tasks-vision'
export async function detector(worker=false){
  if(worker&&!new OffscreenCanvas(2,2).getContext('webgl2'))throw Error('Main thread WebGL required')
  const files=await FilesetResolver.forVisionTasks(new URL(typeof TRIAL!=='undefined'&&TRIAL?'../pose':'./pose',location.href).href)
  const pose=await PoseLandmarker.createFromOptions(files,{
    baseOptions:{modelAssetPath:new URL(typeof TRIAL!=='undefined'&&TRIAL?'../pose/lite.task':'./pose/lite.task',location.href).href,delegate:'CPU'},
    runningMode:'VIDEO',numPoses:2,minPoseDetectionConfidence:.56,
    minPosePresenceConfidence:.55,minTrackingConfidence:.55,outputSegmentationMasks:false
  })
  return (image,t)=>{
    const r=pose.detectForVideo(image,t)
    return r.landmarks.map((p,i)=>({p,w:r.worldLandmarks[i]}))
  }
}
if(typeof document==='undefined'){
  detector(true).then(detect=>{
    self.onmessage=({data:{image,t}})=>{
      try{self.postMessage({poses:detect(image,t),t})}
      catch{self.postMessage({error:true})}
      finally{image.close()}
    }
    self.postMessage({ready:true})
  }).catch(()=>self.postMessage({error:true}))
}
