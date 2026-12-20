import {resolveOverlap} from './subjects.js'
import {FaceDetector,FilesetResolver,PoseLandmarker} from '@mediapipe/tasks-vision'
export async function detector(worker=false){
  if(worker&&!new OffscreenCanvas(2,2).getContext('webgl2'))throw Error('Main thread WebGL required')
  const files=await FilesetResolver.forVisionTasks(new URL(typeof TRIAL!=='undefined'&&TRIAL?'../pose':'./pose',location.href).href)
  const make=numPoses=>PoseLandmarker.createFromOptions(files,{
    baseOptions:{modelAssetPath:new URL(typeof TRIAL!=='undefined'&&TRIAL?'../pose/lite.task':'./pose/lite.task',location.href).href,delegate:'CPU'},
    runningMode:'VIDEO',numPoses,minPoseDetectionConfidence:.33,
    minPosePresenceConfidence:.36,minTrackingConfidence:.45,outputSegmentationMasks:false
  })
  const scan=await make(2)
  // Local short-range face boxes disambiguate duplicate poses, never
  // identify the person. Do not run this model on ordinary single frames.
  const faces=await FaceDetector.createFromOptions(files,{
    baseOptions:{modelAssetPath:new URL(typeof TRIAL!=='undefined'&&TRIAL?'../pose/face.tflite':'./pose/face.tflite',location.href).href,delegate:'CPU'},
    runningMode:'VIDEO',minDetectionConfidence:.40
  }).catch(()=>null)
  // Multiple-pose mode requires a fresh full-frame search on every frame.
  // Single-person mode can reuse the last ROI between periodic crowd checks.
  const fast=await make(1).catch(()=>null)
  let lastScan=-Infinity
  return (image,t,locked=false)=>{
    const full=!locked||t-lastScan>=240||!fast
    if(full)lastScan=t
    const r=(full?scan:fast).detectForVideo(image,t)
    const poses=r.landmarks.map((p,i)=>({p,w:r.worldLandmarks[i]}))
    if(poses.length!==2||!faces)return poses
    const width=image.videoWidth||image.displayWidth||image.width
    const height=image.videoHeight||image.displayHeight||image.height
    const boxes=faces.detectForVideo(image,t).detections
    return resolveOverlap(poses,boxes,width,height)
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
