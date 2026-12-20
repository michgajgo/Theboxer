"""Bake the Blender stand into a light mobile fallback using the game shader.
Run from project root after npm ci. Requires Chromium through Playwright.
"""
from pathlib import Path
import subprocess,tempfile,threading,base64,argparse
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser()
ap.add_argument('--chromium-path')
args=ap.parse_args()
with tempfile.TemporaryDirectory(dir='.') as d, sync_playwright() as pw:
 root=Path(d)
 (root/'bake.js').write_text("""
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {grandstand} from '../src/bowl.js'
window.bake=async()=>{
 const scene=new T.Scene(),camera=new T.PerspectiveCamera()
 const web=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
 web.setSize(4096,832)
 const bay=await new GLTFLoader().loadAsync('/public/art/Bay.glb')
 const update=grandstand(scene,bay.scene)
 camera.position.set(0,1.55,0)
 const side=Math.tan(Math.PI/16)
 camera.projectionMatrix.makePerspective(-side,side,.95,-.4,1,40)
 for(let i=0;i<16;i++){
   camera.rotation.y=Math.PI+i*Math.PI/8
   update({time:0,phase:'fight',delta:0,f:[{hurt:0},{hurt:0}]},camera,832,1)
   web.setViewport(i*256,0,256,832);web.setScissorTest(true);web.setScissor(i*256,0,256,832)
   web.render(scene,camera)
 }
 return web.domElement.toDataURL('image/webp',.95)
}
""")
 (root/'index.html').write_text('<script src="app.js"></script>')
 subprocess.run(['node_modules/.bin/esbuild',str(root/'bake.js'),'--bundle','--outfile='+str(root/'app.js')],check=True)
 server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
 threading.Thread(target=server.serve_forever,daemon=True).start()
 browser=pw.chromium.launch(executable_path=args.chromium_path,args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
 page=browser.new_page()
 page.goto('http://127.0.0.1:%d/%s/'%(server.server_port,root.name))
 data=page.evaluate('bake()')
 assert data.startswith('data:image/webp;')
 Path('public/art/Terrace.webp').write_bytes(base64.b64decode(data.split(',')[-1]))
 browser.close()
 server.shutdown()
