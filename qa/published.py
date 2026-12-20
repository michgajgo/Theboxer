from playwright.sync_api import sync_playwright
import argparse
ap=argparse.ArgumentParser(description='Check controller paths in the published web build with WebKit.')
ap.add_argument('--url',default='https://michgajgo.github.io/Theboxer/')
base=ap.parse_args().url.rstrip('/')+'/'
with sync_playwright() as pw:
 b=pw.webkit.launch()
 for path in ['','gray/']:
  p=b.new_page(viewport={'width':712,'height':370},is_mobile=True,has_touch=True)
  errors=[];responses=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('request',lambda r:responses.append(r.url))
  p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
  p.add_init_script("""Object.defineProperty(navigator,'platform',{value:'MacIntel'})
  Object.defineProperty(navigator,'maxTouchPoints',{value:5})
  window.nativeAttempts=0
  Element.prototype.requestFullscreen=Element.prototype.webkitRequestFullscreen=()=>{window.nativeAttempts++}
  """)
  p.goto(base+path)
  p.set_default_timeout(18000)
  p.evaluate("""window.attempts=0;Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:async()=>{window.attempts++;throw new DOMException('Denied','NotAllowedError')}}})""")
  p.tap('#help')
  assert p.is_visible('#manual')
  p.tap('#close')
  p.tap('#action')
  assert p.locator('#action').bounding_box()['height']>=58
  assert 'system-ui' in p.locator('#action').evaluate('el=>getComputedStyle(el).fontFamily')
  p.tap('#touchStart')
  p.locator('#pad').wait_for()
  assert p.evaluate('attempts===0')
  assert p.evaluate("typeof window.matchEngine==='undefined'&&typeof window.rehearse==='undefined'&&typeof window.metrics==='undefined'")
  if not path:
   p.locator('#lens').wait_for()
   for label in ('1인칭','3인칭 전신','어깨 너머'):
    p.tap('#lens')
    assert p.inner_text('#lens span')==label
   assert p.is_visible('#fullscreen')
   p.tap('#fullscreen')
   assert p.evaluate("document.documentElement.classList.contains('focus') && !nativeAttempts")
   assert not p.is_visible('#lens') and p.is_visible('#stick')
   p.tap('#fullscreen')
   assert p.is_visible('#lens') and not p.evaluate('nativeAttempts')
   print('Live WebKit, three perspectives and iPad focus toggle without native fullscreen OK')
  p.tap('#stick')
  for key in ['X','Y','Z','A']:p.tap('#buttons [data-key='+key+']')
  assert not any('/pose/' in r or 'infer.js' in r for r in responses)
  p.tap('#help')
  assert p.is_visible('#manual') and not p.is_visible('#stick')
  if not path:
   assert p.is_visible('#lenses')
   p.tap('[data-view=eyes]')
   p.locator('#zoom').fill('140')
   assert p.inner_text('#magnification')=='1.4×'
   print('Live WebKit, help and zoom slider OK')
  p.tap('#switch')
  p.locator('#touchStart').wait_for()
  assert not p.is_visible('#pad')
  assert p.evaluate('attempts===1')
  assert p.locator('#action').inner_text()=='다시 연결'
  p.tap('#touchStart')
  p.wait_for_function("document.querySelector('main').hidden")
  assert not errors,errors
  print('WebKit live',p.url,'direct touch, no model download, camera denial and explicit joystick selection OK',flush=True)
  p.close()
 b.close()
