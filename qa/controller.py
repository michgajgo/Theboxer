"""Controller and camera-free match checks on the development build."""
import argparse,time
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser()
ap.add_argument('--url',default='http://localhost:3000/lab/')
ap.add_argument('--chromium-path')
args=ap.parse_args()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chromium_path,args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':640,'height':360},has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(args.url)
 p.evaluate("""window.attempts=0;Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:async()=>{
   window.attempts++
   throw new DOMException('Denied','NotAllowedError')
 }}})""")
 assert p.locator('#action').inner_text()=='시작하기'
 assert p.locator('#help').inner_text()=='게임 방법'
 p.tap('#action')
 assert not p.locator('#help').is_visible()
 p.tap('#touchStart')
 p.locator('#stick').wait_for()
 assert p.evaluate('attempts===0')
 p.evaluate("""window.m=matchEngine;m.config.intro=.02;m.brain.decide=()=>({guard:true})
   window.attacks=[];const old=m.accept.bind(m)
   m.accept=i=>{if(i.attack)attacks.push([i.attack.kind,i.attack.hand]);old(i)};void 0""")
 p.wait_for_function('m.phase==="fight"')
 c=p.context.new_cdp_session(p)
 def point(sel,n):
  box=p.locator(sel).bounding_box()
  return {'id':n,'x':box['x']+box['width']/2,'y':box['y']+box['height']/2}
 def touch(name,*points):
  c.send('Input.dispatchTouchEvent',{'type':'touch'+name,'touchPoints':list(points)})
 stick=point('#stick',1)
 guard=point('#buttons [data-key=A]',2)
 touch('Start',stick)
 stick['y']-=35
 touch('Move',stick)
 touch('Start',stick,guard)
 p.wait_for_function('m.input.forward>.6 && m.input.guard && m.f[0].guard>.4')
 touch('Cancel')
 p.wait_for_function('!m.input.guard && !m.input.forward && !document.querySelector("#pad .active")')
 print('Multitouch and pointer cancellation passed')
 for n in range(2):
  touch('Start',{'id':5,'x':590,'y':119})
  touch('Move',{'id':5,'x':132,'y':81})
  touch('End')
 assert abs(p.evaluate('m.look.yaw')-1.7318)<.05 and p.evaluate('m.look.pitch')<0
 p.evaluate('window.scrollTo(0,0)')
 # Send explicit input times so slow software rendering cannot turn two taps into long presses.
 p.evaluate('m.zoom(1.4)')
 scale=p.evaluate('visualViewport.scale')
 now=time.time()
 for off in [0,.15]:
  for stage,dt in [('Start',0),('End',.063)]:
   c.send('Input.dispatchTouchEvent',{'type':'touch'+stage,'timestamp':now+off+dt,'touchPoints':[{'x':316,'y':94,'id':6}] if not dt else []})
 p.wait_for_function('Math.abs(m.look.yaw)<.00001 && !m.look.pitch')
 assert abs(p.evaluate('m.look.zoom')-1.4)<.001 and p.evaluate('visualViewport.scale')==scale
 p.evaluate('m.zoom(1/1.4)')
 print('Full rotation, double tap recenter and unchanged viewport/lens magnification passed')
 assert p.evaluate('m.look.manual')
 for mode in ['eyes','wide','shoulder']:
  p.tap('#lens')
  assert p.evaluate('m.look.mode')==mode
 a,secondFinger={'x':247,'y':100,'id':5},{'x':363,'y':100,'id':6}
 touch('Start',a)
 touch('Start',a,secondFinger)
 a['x']-=55;secondFinger['x']+=55
 touch('Move',a,secondFinger)
 touch('End')
 p.wait_for_function('m.look.zoom>1.35 && Math.abs(m.look.yaw)<.005')
 p.mouse.move(320,120);p.mouse.wheel(0,410)
 p.wait_for_function('m.look.zoom<1.3')
 p.tap('#fullscreen')
 p.wait_for_function('!!document.fullscreenElement')
 p.tap('#fullscreen')
 p.wait_for_function('!document.fullscreenElement')
 print('Perspective buttons, pinch without yaw, wheel and fullscreen passed')
 p.keyboard.down('q')
 p.wait_for_function('m.look.yaw>.1')
 p.keyboard.up('q')
 p.evaluate('m.orbit(0,0,true)')
 for x,y,motion in [(.98,0,'sway'),(0,-1,'duck'),(0,1,'pull')]:
  stick=point('#stick',1)
  touch('Start',guard)
  touch('Start',guard,stick)
  stick['x']+=32*x;stick['y']+=32*y
  touch('Move',guard,stick)
  assert p.evaluate(f'Math.abs(m.input.{motion})>.5')
  touch('Cancel')
 print('Manual turn and guard-stick defense passed')
 for dx,dy in [(0,53),(54,0),(-45,45)]:
  start=point('#stick',1)
  touch('Start',start)
  touch('Move',dict(start,x=start['x']+dx,y=start['y']+dy))
  p.wait_for_function('m.input.run && m.f[0].run>.5')
  touch('Cancel')
  p.wait_for_function('!m.input.run')
 print('Full deflection retreat, side run and diagonal run passed')
 for key in ['X','Y','Z','Z']:
  p.wait_for_function('!m.f[0].swing && !m.f[0].cool')
  touch('Start',point('#buttons [data-key='+key+']',3))
  p.wait_for_function('!!m.f[0].swing')
  p.wait_for_timeout(170)
  touch('End')
 assert p.evaluate('attacks')==[['jab',1],['cross',-1],['hook',1],['hook',-1]]
 for key in ['X','Y','Z']:
  p.wait_for_function('!m.f[0].swing && !m.f[0].cool')
  touch('Start',guard)
  touch('Start',guard,point('#buttons [data-key='+key+']',4))
  touch('Cancel')
 assert p.evaluate('attacks.slice(-3)')==[['jab',1],['cross',-1],['uppercut',1]]
 print('Single attack per press, alternating hooks and chorded strikes passed')
 p.tap('#help')
 assert p.evaluate('m.paused && document.querySelector("#manual").open')
 p.tap('[data-view=eyes]')
 assert p.evaluate('m.look.mode')=='eyes'
 p.locator('#zoom').evaluate('el=>{el.value=150;el.dispatchEvent(new Event("input"))}')
 assert abs(p.evaluate('m.look.zoom')-1.5)<.001
 t=p.evaluate('m.remaining')
 p.wait_for_timeout(350)
 assert t==p.evaluate('m.remaining')
 p.tap('#close')
 p.wait_for_function('!m.paused')
 p.evaluate("window.dispatchEvent(new Event('blur'))")
 assert p.evaluate('m.paused')
 p.tap('#stick')
 p.wait_for_function('!m.paused')
 p.tap('#help')
 p.tap('#switch')
 p.wait_for_function('attempts===1 && document.querySelector("#action").textContent==="다시 연결"')
 assert p.evaluate('m.paused && document.querySelector("#pad").hidden')
 p.tap('#touchStart')
 p.wait_for_function('!m.paused')
 p.evaluate('m.config.rounds=1;m.remaining=.09')
 p.wait_for_function('m.phase==="end" && document.querySelector("#pad").hidden')
 p.locator('#action').wait_for()
 assert p.locator('#action').inner_text()=='다시 플레이'
 print('Help, blur, retry, resume, result and replay prompt passed')
 assert not errors,errors
 b.close()
