"""Playwright regression checks. Supply --image PATH for a real MediaPipe smoke test.
Without it the camera is a local canvas and the development build uses synthetic landmarks.
"""
import argparse,base64
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser()
ap.add_argument('--url',default='http://localhost:3000/lab/')
ap.add_argument('--browser',default='chromium')
ap.add_argument('--chromium-path')
ap.add_argument('--image')
ap.add_argument('--close',action='store_true',help='Simulate a close upper-body video crop')
ap.add_argument('--stalled',action='store_true',help='Hide video counters and callbacks, leave play() pending')
args=ap.parse_args()
image='data:image/jpeg;base64,'+base64.b64encode(open(args.image,'rb').read()).decode() if args.image else None
with sync_playwright() as pw:
 opts={}
 if args.chromium_path:opts={'executable_path':args.chromium_path,'args':['--enable-unsafe-swiftshader','--use-angle=swiftshader']}
 b=getattr(pw,args.browser).launch(**opts)
 p=b.new_page(viewport={'width':440,'height':328})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
 p.goto(args.url)
 if args.stalled:
  p.evaluate("""()=>{
    const v=document.querySelector('video'),play=v.play.bind(v)
    v.play=()=>{play().catch(()=>{});return new Promise(()=>{})}
    v.requestVideoFrameCallback=()=>1
    v.cancelVideoFrameCallback=()=>{}
    v.getVideoPlaybackQuality=()=>({totalVideoFrames:0})
    Object.defineProperty(v,'webkitDecodedFrameCount',{value:0})
    Object.defineProperty(v,'currentTime',{get:()=>performance.now()/1000})
  }""")
 p.evaluate('''async ([src,close,stalled])=>{
   window.calls=[]
   const cv=document.createElement('canvas'),c=cv.getContext('2d')
   cv.width=640;cv.height=428
   const im=new Image()
   if(src){im.src=src;await im.decode()}
   let counter=0
   window.go=()=>setInterval(()=>{
     src&&close?c.drawImage(im,334,205,280,210,0,0,640,428):src?c.drawImage(im,0,0,640,428):c.fillRect(0,0,640,428)
     if(stalled){c.fillStyle='rgb('+(counter++*31%256)+',32,64)';c.fillRect(0,0,42,42)}
   },37);window.pump=go()
   Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:async opt=>{
    calls.push(opt)
    if(calls.length===1)throw new DOMException('Refused','NotAllowedError')
    window.stream=cv.captureStream(24);return stream
   }}})
   if(!src){
     window.tracked=false;window.raised=false
     window.testCamera.detect=()=>{
       const p=[],w=[];p[0]={x:.5,y:.19,z:0}
       for(let i of [0,1]){
         const j=11+i,s=i?-1:1
         p[j]={x:.5+.096*s,y:.37,z:0};/* hips outside crop */
         p[j+2]={x:.5+.15*s,y:.41,z:0};p[j+4]={x:.5+.10*s,y:!i||raised?.31:.39,z:0}
         w[j]={x:s*.2,y:0,z:0};w[j+2]={x:s*.29,y:.23,z:-.11};w[j+4]={x:s*.17,y:-.045,z:-.19}
       }
       return tracked?[{p,w}]:[]
     }
   }
 }''',[image,args.close,args.stalled])
 btn=p.locator('#action')
 assert btn.inner_text()=='시작하기'
 btn.click()
 assert p.evaluate('calls.length')==0
 assert btn.inner_text()=='카메라 연결'
 btn.click()
 p.wait_for_function("document.querySelector('p').textContent.includes('허용')")
 assert not p.locator('#pad').is_visible() and p.is_visible('#touchStart')
 btn.click()
 assert not p.locator('#pad').is_visible()
 assert p.evaluate("calls.length===2&&calls.every(o=>o.audio===false&&o.video.facingMode.ideal==='user')")
 if image:
  p.wait_for_function("document.querySelector('main').hidden && document.querySelector('#pad').hidden",timeout=30000)
  print('Actual MediaPipe inference started without a stance gesture')
 else:
  p.wait_for_function("window.matchEngine && testCamera.stream && matchEngine.paused")
  p.wait_for_timeout(1100)
  assert p.evaluate('matchEngine.elapsed===0 && matchEngine.paused')
  p.evaluate('window.tracked=true')
  p.wait_for_function("window.matchEngine && document.querySelector('main').hidden")
  p.evaluate('matchEngine.config.intro=.36;window.raised=true')
  p.wait_for_function("matchEngine.phase==='fight'&&matchEngine.f[0].guard>.5&&!matchEngine.paused&&document.querySelector('video').style.opacity==='0'")
  p.evaluate('window.tracked=false')
  p.wait_for_function('matchEngine.paused')
  sec=p.evaluate("matchEngine.remaining")
  p.wait_for_timeout(390)
  assert sec==p.evaluate("matchEngine.remaining")
  p.evaluate('window.tracked=true')
  p.wait_for_function('!matchEngine.paused')
  p.evaluate("""Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))""")
  assert p.evaluate("matchEngine.paused")
  p.evaluate("""Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))""")
  p.wait_for_function('!matchEngine.paused')
  p.evaluate('clearInterval(pump)')
  p.wait_for_function('matchEngine.paused')
  p.wait_for_timeout(2000)
  assert p.evaluate('matchEngine.paused && document.querySelector("#pad").hidden')
  p.evaluate('window.pump=go()')
  p.wait_for_timeout(140)
  assert p.evaluate('matchEngine.paused')
  p.wait_for_function('!matchEngine.paused')
  print('Stopped frames keep camera mode and require fresh calibration')
  print('Calibration, intro, guard, tracking pause and background recovery passed')
 p.evaluate("stream.getTracks()[0].dispatchEvent(new Event('ended'))")
 assert btn.inner_text()=='다시 연결'
 assert not p.locator('#pad').is_visible()
 if not image:p.evaluate('window.raised=false')
 btn.click()
 if image:
  p.wait_for_function("document.querySelector('main').hidden && document.querySelector('#pad').hidden",timeout=30000)
 else:
  p.wait_for_function('!matchEngine.paused')
  p.evaluate('matchEngine.remaining=.18;matchEngine.config.rounds=1')
  p.wait_for_function("matchEngine.phase==='end'&&stream.getTracks()[0].readyState==='ended'")
  print('End state and video shutdown passed')
 print('Denial, camera only and reconnection passed',args.browser)
 assert not errors,errors
 b.close()
