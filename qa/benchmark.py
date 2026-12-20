"""Fixed-size render-only test. Requires a local development build and Playwright."""
import argparse
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser()
parser.add_argument('--url',default='http://localhost:3000/lab/')
parser.add_argument('--chromium-path')
parser.add_argument('--frames',type=int,default=30)
args=parser.parse_args()
if args.frames<2:
    parser.error('--frames must be at least 2')

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=args.chromium_path,
        args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    page=browser.new_page(viewport={'width':640,'height':452})
    errors=[]
    page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(args.url)
    page.evaluate('rehearse().then(()=>matchEngine.resume())')
    output=page.evaluate("""async count=>{
      document.querySelector('main').hidden=true
      const m=window.matchEngine,ms=[]
      m.delta=1/60
      m.brain.decide=()=>({side:0,guard:true,forward:0})
      m.tick(4.6)
      let last=0
      for(let i=0;i<count+7;i++){
        await new Promise(res=>requestAnimationFrame(res))
        const now=performance.now()
        if(i>=7)ms.push(now-last)
        last=now
        m.tick(1/60)
        paint(m)
      }
      ms.sort((a,b)=>a-b)
      const {calls,triangles,pixel}=window.drawStats
      return {count,meanFps:1000*count/ms.reduce((x,y)=>x+y),
        frameP50ms:ms[Math.floor(count*.5)],frameP95ms:ms[Math.ceil(count*.95)-1],
        calls,triangles,pixel}
    }""",args.frames)
    assert not errors,errors
    print(output)
    browser.close()
