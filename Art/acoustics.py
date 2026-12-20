"""Two original stereo arena sound beds. No recordings or speech data."""
from pathlib import Path
import numpy as np, subprocess
from scipy.signal import butter,sosfilt,fftconvolve
rng=np.random.default_rng(901)
U=rng.uniform; S=32000
dst=Path(__file__).parents[1]/'public/audio';dst.mkdir(exist_ok=True)
def band(x,lo,hi):
 return sosfilt(butter(2,[lo,hi],fs=S,btype='bandpass',output='sos'),x)
def layer(name,N,excitement):
 buf=np.zeros((2,N*S))
 def put(x):
  start=rng.integers(0,buf.shape[1])
  k=U(.08,1.49)
  for c,v in enumerate([np.sin(k),np.cos(k)]):
   j=min(buf.shape[1]-start,len(x))
   buf[c,start:start+j]+=x[:j]*v
   if j<len(x):buf[c,:len(x)-j]+=x[j:]*v
   start=(start+int(U(0,12)))%buf.shape[1]
 for _ in range(N*76):
  # Neighbouring seats have independent pitch contours and vowel resonances.
  length=int(U(.23,1.23)*S)
  u=np.linspace(0,1,length)
  base=U(92,185)+excitement*U(40,160)
  pitch=base*(1+U(.06,.4)*np.sin(u*U(2.5,5.6))+U(-.13,.13)*u)
  pitch+=np.interp(u,np.linspace(0,1,14),rng.normal(size=14))*6
  phase=np.cumsum(pitch)*np.pi*2/S
  x=np.sin(phase)+.42*np.sin(2*phase)+.24*np.sin(3*phase)+.16*np.sin(4*phase)
  x+=.32*rng.standard_normal(length)
  voice=band(x,U(320,540),U(720,1000))+.62*band(x,1080,1710)+.23*band(x,2280,3400)
  env=np.sin(np.pi*u)**.8*(.84+.16*np.cos(phase[0]+u*U(12,29)))
  put(voice*env*U(.3,1.4))
 for _ in range(N*(135 if excitement else 31)):
  t=np.arange(2900)/S
  put(U(.4,2.5)*band(rng.normal(size=len(t)),500,4800)*np.exp(-t*U(82,220)))
 for ch in range(2):
  t=np.arange(S*2)/S
  ir=band(rng.normal(size=t.size),100,4000)*np.exp(-t*4.6)
  ir[:1400]=0
  tail=fftconvolve(buf[ch],ir/np.linalg.norm(ir))
  buf[ch]+=tail[:N*S]
  buf[ch,:len(ir)-1]+=tail[N*S:]
  buf[ch]+=band(rng.normal(size=N*S),100,820)*6
 if excitement:
  env=np.interp(np.arange(N*S)/S,[0,.12,.53,1.8,N-.52,N],[0,.29,1,.68,.13,0])
  buf*=env
 buf*=.83/np.abs(buf).max()
 subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(S),'-ac','2','-i','-','-b:a','96k',str(dst/(name+'.mp3'))],input=buf.T.astype('<f4').tobytes(),check=True)
layer('stands',16,0)
layer('roar',5,1)
