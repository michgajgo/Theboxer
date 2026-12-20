"""Generate deterministic woven canvas, wear, leather grain and coated wire maps."""
import numpy as np
from PIL import Image,ImageDraw
from pathlib import Path
from scipy.ndimage import gaussian_filter
root=Path(__file__).resolve().parent/'Textures'
rng=np.random.default_rng(23)
def save(name,f):
 Image.fromarray(np.clip(f,0,255).astype(np.uint8)).save(root/(name+'.png'))
def noise(w,h,n):
 a=rng.standard_normal((h//n,w//n)).astype(np.float32)
 return np.array(Image.fromarray(a).resize((w,h),Image.Resampling.BICUBIC))
def norm(name,m,strength):
 dy,dx=np.gradient(m)
 n=np.stack([-dx*strength,dy*strength,np.ones_like(dy)],-1)
 save(name,127.5+127.5*n/np.linalg.norm(n,axis=2,keepdims=True))
n=1024
y,x=np.mgrid[0:n,0:n]
grain=noise(n,n,1)
weave=(np.sin(x*np.pi/2)*np.cos(y*np.pi/2)*.58+np.sin((x+.22*np.sin(y*.06))*np.pi/2)*.32+np.sin(y*np.pi/2)*.35+grain*.2)
save('Weave',186+weave*39+noise(n,n,6)*6)
norm('Thread',weave,.62)
n=2048
y,x=np.mgrid[-1:1:complex(n),-1:1:complex(n)]
r=np.hypot(x,y)
baked=.22+.78*np.maximum(0,1-r**2*.81)
scuff=Image.new('L',(n,n));d=ImageDraw.Draw(scuff)
for i in range(825):
 u,z=rng.normal(n/2,375,2);w=rng.uniform(16,96)
 a=rng.integers(-180,180)
 for j in range(4):
  d.arc((u+j*2,z,u+w+j*2,z+w*.63),int(a),int(a+63),fill=int(rng.integers(20,200)),width=1)
shoe=gaussian_filter(np.array(scuff).astype(float),.78)
patina=noise(n,n,96)*5+noise(n,n,24)*2+noise(n,n,5)*3+noise(n,n,1)*4
seam=np.abs((x*2.8+.5)%1-.5)
stitch=((seam<.013)&(seam>.007)&((y*95)%1<.64))*28-(seam<.004)*39
base=155+patina-shoe*.101+stitch
save('Canvas',base[:,:,None]*baked[:,:,None] * np.array([.93,.973,1.0]))
save('Rough',207+patina*1.4+stitch*.3-shoe*.66)
gr=noise(512,512,2)+noise(512,512,5)*.32
norm('Leather',gr,.22)
y,x=np.mgrid[0:512,0:512]
norm('Pad',gr*.8+np.sin(y*.18+x*.048+np.sin(x*.032)*2)*np.cos(y*.03)*5+10*((x%256)<4)*((y%12)<9),.31)
a=Image.new('RGBA',(512,512),(0,0,0,0));d=ImageDraw.Draw(a)
for i in range(-10,11):
 for t in (-1,1):
  d.line((0,64*i,512,64*i+t*512),fill=(23,26,27,255),width=8)
  d.line((0,64*i+2,512,64*i+t*512+2),fill=(100,104,108,255),width=2)
a.save(root/'Wire.png')
# Mobile samplers. Each RGB texture stores three independent signals.
mobile=Path(__file__).resolve().parents[1]/'public/art'
def packed(name,*channels):
 data=np.clip(np.stack(channels,-1),0,255).astype(np.uint8)
 Image.fromarray(data).save(mobile/(name+'.webp'),quality=92,method=5)
packed('Cloth',base*baked,207+patina*1.4+stitch*.3-shoe*.66,128+stitch*.64+patina*.1)
z1=noise(512,512,1);z2=noise(512,512,4);z3=noise(512,512,16)
woven=128+51*np.sin(x*.5*np.pi)*np.cos(y*.5*np.pi)+14*grain[:512,:512]
creases=14*np.sin(y*.18+x*.048+np.sin(x*.032)*2)*np.cos(y*.03)+9*np.sin(y*.19+x*.04)
packed('Grain',128+z1*22+z2*12+z3*7,128+gr*21+creases,woven)
