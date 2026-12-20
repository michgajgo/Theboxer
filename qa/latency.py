from playwright.sync_api import sync_playwright
import argparse,base64

# A static test image measures the pipeline, not recognition of a punch.
ap=argparse.ArgumentParser()
ap.add_argument('--url',default='http://localhost:3000/lab/')
ap.add_argument('--image',required=True)
ap.add_argument('--upper',action='store_true',help='Use the upper-body crop of the MediaPipe pose.jpg fixture')
args=ap.parse_args()
with sync_playwright() as pw:
 b=pw.webkit.launch()
 p=b.new_page(viewport={'width':440,'height':328})
 p.on('pageerror',lambda e:print(str(e),flush=True))
 p.goto(args.url)
 p.evaluate("""async ([src,upper])=>{
 const im=new Image()
 im.src=src
 await im.decode()
 const cv=document.createElement('canvas'),c=cv.getContext('2d')
 cv.width=640;cv.height=428
 setInterval(()=>upper?c.drawImage(im,180,4,640,428,0,0,640,428):c.drawImage(im,0,0,640,428),37)
 Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:async()=>cv.captureStream(24)}})
 }""",['data:image/jpeg;base64,'+base64.b64encode(open(args.image,'rb').read()).decode(),args.upper])
 p.click('#action');p.click('#action')
 p.wait_for_function("document.querySelector('p').textContent.includes('앞손')")
 # The photo has no lead-hand gesture. Simulate a previously selected lead.
 p.evaluate("testCamera.tracker.lastLead=1")
 p.wait_for_function("window.matchEngine && matchEngine.phase==='fight' && !matchEngine.paused",timeout=23000)
 p.evaluate("matchEngine.brain.decide=()=>({guard:true})")
 p.wait_for_function("metrics().cameraCallbackToSubmit.samples>=50",timeout=30000)
 if args.upper:assert p.evaluate('testCamera.tracker.base.cropped')
 print(p.evaluate("metrics()"),p.evaluate('!!testCamera.worker'),flush=True)
 b.close()
