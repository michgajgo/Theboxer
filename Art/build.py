"""Blender 4.3, headless authoring. Source coordinates = metres, Y-up, facing +Z."""
import bpy,math,json,numpy as np
from mathutils.bvhtree import BVHTree
from mathutils import Vector, Quaternion, Matrix
from pathlib import Path
from collections import defaultdict
from math import pi,sin,cos,sqrt
A=Path(__file__).resolve().parent;B=A/'base'
WEB=A.parent/'public/art';U=A.parent/'Unity/Assets/Resources/Art'
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene;scene.unit_settings.system='METRIC';scene.render.fps=24
scene.render.engine='CYCLES';scene.cycles.samples=12
scene.world=bpy.data.worlds.new('Black');scene.world.color=(0,0,0)
def V(p):return Vector((p[0],-p[2],p[1]))
def select(*objects):
 bpy.ops.object.select_all(action='DESELECT')
 for o in objects:o.select_set(True)
 bpy.context.view_layer.objects.active=objects[0]
def export(name,*obs):
 select(*obs)
 bpy.ops.export_scene.gltf(filepath=str(WEB/(name+'.glb')),use_selection=True,export_animations=False,export_yup=True,export_extras=False,export_materials='EXPORT',export_vertex_color='ACTIVE')
 bpy.ops.export_scene.fbx(filepath=str(U/(name+'.fbx')),use_selection=True,add_leaf_bones=False,axis_forward='-Z',axis_up='Y',apply_unit_scale=True,bake_anim=False,mesh_smooth_type='FACE')
def material(name,col,rough=.56,metal=0):
 m=bpy.data.materials.new(name);m.use_nodes=True
 rgb=tuple((int(col[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1,)
 m.diffuse_color=rgb
 bs=m.node_tree.nodes.get('Principled BSDF')
 for k,v in [('Base Color',rgb),('Roughness',rough),('Metallic',metal)]:bs.inputs[k].default_value=v
 return m
def ins(name,col,rough=.56,metal=0):
 if name not in bpy.data.materials:material(name,col,rough,metal)
for p in [('Sole','1d1e20'),('Socks','ddd8ca'),('Boot','18181b',.39),('Ink','141217'),('Piping','e4dac0',.36),('Eye','a99f91'),('Hair','191410',.68),('Brow','211710',.68),('Iris','412921'),('Pupil','0b0807'),('Pin','d3d5ce',.23),('Stitch','685344'),('Canvas','899197',.88),('Fence','474b4d',.44,.43),('Post','191c20',.44),('RedPad','792122',.34),('BluePad','16396e',.34),('Tube','22262b',.41,.31),('Seam','4d4e4e'),('Band','eee5d4'),('Trim','b59a65',.36,.26),('Lace','b8b7ae')]:ins(*p)
class Mesh:
 def __init__(self):self.v=[];self.f=[];self.w=[];self.m=[];self.uv=[]
 def point(self,p,bone):
  self.v.append(V(p));self.w.append({bone:1} if type(bone)==str else bone);return len(self.v)-1
 def face(self,pts,mat,uv=None):
  self.f.append(pts);self.m.append(mat);self.uv.append(uv or [(0,0)]*len(pts))
 def surface(self,fn,mat,bone,N=20,M=12):
  pts=[[self.point(fn(i/N,j/M),bone) for i in range(N+1)] for j in range(M+1)]
  for j in range(M):
   for i in range(N):
    self.face([pts[j][i],pts[j][i+1],pts[j+1][i+1],pts[j+1][i]],mat,[(i/N,j/M),((i+1)/N,j/M),((i+1)/N,(j+1)/M),(i/N,(j+1)/M)])
 def ell(self,c,r,mat,b,N=18,M=12,power=1,angle=0):
  def soft(a):return math.copysign(abs(a)**power,a)
  def fn(u,t):
   a=u*pi*2;z=(t-.5)*pi
   x=r[0]*soft(cos(a)*cos(z));y=r[1]*soft(sin(z))
   return (c[0]+x*cos(angle)-y*sin(angle),c[1]+y*cos(angle)+x*sin(angle),c[2]-r[2]*soft(sin(a)*cos(z)))
  # Reduce geometry dedicated to tiny details. Silhouette-critical padding stays rounded.
  if max(r)<.03:N=min(N,10);M=min(M,6)
  elif min(r)<.018:N=min(N,18);M=min(M,6)
  elif mat in ['Boot','Sole','Ink','Post']:N=min(N,16);M=min(M,9)
  self.surface(fn,mat,b,N,M)
 def tube(self,a,b,r,mat,bone=None,n=12):
  a=Vector(a);b=Vector(b);d=(b-a).normalized()
  x=d.orthogonal().normalized();y=d.cross(x)
  self.surface(lambda u,t:a.lerp(b,t)+r*(x*cos(2*pi*u)+y*sin(2*pi*u)),mat,bone,n,1)
 def build(self,name,arm=None):
  m=bpy.data.meshes.new(name);m.from_pydata(self.v,[],self.f);m.update()
  mats=list(dict.fromkeys(self.m));uv=m.uv_layers.new(name='UVMap')
  for k in mats:m.materials.append(bpy.data.materials[k])
  for i,p in enumerate(m.polygons):
   p.material_index=mats.index(self.m[i]);p.use_smooth=self.m[i] not in ['Fence','Canvas']
   for l,co in zip(p.loop_indices,self.uv[i]):uv.data[l].uv=co
  o=bpy.data.objects.new(name,m);scene.collection.objects.link(o)
  if arm:
   o.parent=arm;mod=o.modifiers.new('LBS','ARMATURE');mod.object=arm
   groups={k:o.vertex_groups.new(name=k) for k in arm.data.bones.keys()}
   for i,weight in enumerate(self.w):
    for k,w in weight.items():
     if w>.0001:groups[k].add([i],w,'REPLACE')
  return o
def skeleton(name):
 arm=bpy.data.armatures.new(name);ob=bpy.data.objects.new(name,arm);scene.collection.objects.link(ob)
 select(ob);bpy.ops.object.mode_set(mode='EDIT')
 def bone(k,a,b,parent=None):
  e=arm.edit_bones.new(k);e.head=V(a);e.tail=V(b)
  if parent:e.parent=arm.edit_bones[parent]
 bone('Hips',(0,.99,0),(0,1.08,0))
 bone('Spine',(0,1.08,0),(0,1.24,0),'Hips')
 bone('Chest',(0,1.24,0),(0,1.59,.015),'Spine')
 bone('Neck',(0,1.59,.015),(0,1.655,.035),'Chest')
 bone('Head',(0,1.655,.035),(0,1.85,.05),'Neck')
 for side,s in [('Left',1),('Right',-1)]:
  def seg(k,a,b,parent):bone(side+k,(s*a[0],a[1],a[2]),(s*b[0],b[1],b[2]),parent if parent in ['Chest','Hips'] else side+parent)
  seg('Shoulder',(.03,1.48,.015),(.2,1.475,.015),'Chest')
  seg('UpperArm',(.2,1.475,.015),(.52,1.475,.015),'Shoulder')
  seg('LowerArm',(.52,1.475,.015),(.80,1.475,.015),'UpperArm')
  seg('Hand',(.80,1.475,.015),(.907,1.475,.015),'LowerArm')
  seg('UpperLeg',(.116,.984,0),(.116,.549,0),'Hips')
  seg('LowerLeg',(.116,.549,0),(.116,.079,0),'UpperLeg')
  seg('Foot',(.116,.079,0),(.116,.025,.17),'LowerLeg')
 bpy.ops.object.mode_set(mode='OBJECT')
 return ob
verts=[];uv=[];faces=[];groups=defaultdict(set)
for line in open(B/'base.obj'):
 s=line.split()
 if not s:continue
 if s[0]=='v':verts.append(list(map(float,s[1:])))
 if s[0]=='vt':uv.append(tuple(map(float,s[1:3])))
 if s[0]=='g':g=s[1]
 if s[0]=='f':
  f=[int(a.split('/')[0])-1 for a in s[1:]];groups[g].update(f)
  if g=='body':faces.append((f,[uv[int(a.split('/')[1])-1] for a in s[1:]]))
weights=[defaultdict(float) for i in verts]
for name,arr in json.load(open(B/'weights'))['weights'].items():
 part=name.split('.')[0];side='Left' if name.endswith('.L') else 'Right'
 key='Head'
 for p,k in [('shoulder','Shoulder'),('clavicle','Shoulder'),('upperarm','UpperArm'),('lowerarm','LowerArm'),('wrist','Hand'),('finger','Hand'),('metacarpal','Hand'),('upperleg','UpperLeg'),('lowerleg','LowerLeg'),('foot','Foot'),('toe','Foot')]:
  if part.startswith(p):key=side+k
 if part.startswith(('breast','spine01','spine02','spine03')):key='Chest'
 if part.startswith(('pelvis','root')):key='Hips'
 if part.startswith(('spine04','spine05')):key='Spine'
 if part.startswith('neck'):key='Neck'
 for i,w in arr:weights[i][key]+=w
def bake_occlusion(obj):
 # Local, short range visibility. Small concentric hemispheres keep the bake stable under skinning.
 m=obj.data
 tree=BVHTree.FromPolygons([v.co for v in m.vertices],[p.vertices[:] for p in m.polygons])
 count=20
 samples=[]
 for i in range(count):
  az=i*2.399963;radius=sqrt((i+.5)/count)
  samples.append((radius*cos(az),radius*sin(az),sqrt(1-radius**2)))
 layer=m.color_attributes.new(name="Occlusion",type='BYTE_COLOR',domain='POINT')
 for vert in m.vertices:
  n=vert.normal.copy();x=n.orthogonal().normalized();y=n.cross(x)
  o=vert.co+n*.001;total=0
  for a,b,c in samples:
   dist=tree.ray_cast(o,a*x+b*y+c*n,.16)[3]
   if dist!=None:total+=(1-dist/.16)**1.4
  ao=max(.16,1.0-1.05*total/count)
  layer.data[vert.index].color=(ao,ao,ao,1)
 m.color_attributes.active_color=layer
def body(name,blend,col,kit,glove,band,ref=False):
 v=np.array(verts)
 for nm,k in zip(('african-male-young','asian-male-young','caucasian-male-young','universal-male-young-maxmuscle-averageweight'),blend):
  tar=np.loadtxt(B/(nm+'.target'));v[tar[:,0].astype(int)]+=tar[:,1:]*k
 idx=list(groups['body']);v[:,1]-=v[idx,1].min();v*=1.85/v[idx,1].max()
 def joint(k):return Vector(v[list(groups['joint-'+k])].mean(axis=0))
 mesh=Mesh();arma=skeleton(name+'Rig')
 skin=name+'Skin';top=name+'Top';pants=name+'Trunks';leather=name+'Glove';belt=name+'Belt';lip=name+'Lip'
 ins(skin,col,.49);ins(top,kit if ref else ('a21b21' if name=='North' else '12499a'),.53);ins(pants,'11141c' if ref else ('181b24' if name=='North' else '101d2e'),.49);ins(leather,glove,.31);ins(belt,band,.43);ins(lip,'804845' if name!='North' else '5c302b')
 ins('Crop','171418',.78);ins('Sweep','30201b',.72)
 ins('SportCollar','121a21',.67);ins('Silver','707681',.34)
 trans={}
 for prefix,k,s in [('l-','Left',1),('r-','Right',-1)]:
  for part,start,end,root,axis in [('UpperArm','shoulder','elbow',(s*.20,1.475,.015),(s,0,0)),('LowerArm','elbow','hand',(s*.52,1.475,.015),(s,0,0)),('UpperLeg','upper-leg','knee',(s*.116,.984,0),(0,-1,0)),('LowerLeg','knee','ankle',(s*.116,.549,0),(0,-1,0))]:
   o=joint(prefix+start);ray=joint(prefix+end)-o
   trans[k+part]=(o,ray.rotation_difference(Vector(axis)),Vector(root))
  trans[k+'Hand']=trans[k+'LowerArm']
  trans[k+'Foot']=(joint(prefix+'ankle'),Quaternion(),Vector((s*.116,.079,0)))
 jointEye=joint('l-eye')
 ids={};xyz={}
 for i in idx:
  raw=Vector(v[i]);p=Vector((0,0,0));ws=weights[i] or {'Hips':1}
  ws=dict(sorted(ws.items(),key=lambda i:-i[1])[:4]);ws={k:w/sum(ws.values()) for k,w in ws.items()}
  for part,w in ws.items():
   if part in trans:
    o,q,root=trans[part];p+=(root+q@(raw-o))*w
   else:p+=raw*w
  if abs(p.x)>.18 and 1.17<p.y<1.64:
   # Add upper arm volume and retain a rounded flexor surface.
   scale=1+(.31 if ref else .375)*math.exp(-((abs(p.x)-.356)/.105)**2)+(.09 if ref else .134)*math.exp(-((abs(p.x)-.593)/.084)**2)
   if not ref:
    radial=math.atan2(p.y-1.475,p.z-.015)
    # Round the shoulder cap and separate the triceps from the flexor.
    cap=math.exp(-((abs(p.x)-.257)/.058)**2)
    forearm=math.exp(-((abs(p.x)-.565)/.103)**2)
    scale+=(.157 if name=='South' else .089)*cap+(.14 if name=='South' else .083)*forearm+.034*sin(3*radial+.8)*math.exp(-((abs(p.x)-.38)/.11)**2)
   p.y=1.475+(p.y-1.475)*scale;p.z=.015+(p.z-.015)*scale
   t=min(1,max(0,(abs(p.x)-.449)/.137))
   if .411<abs(p.x)<.642:
    side='Left' if p.x>0 else 'Right'
    ws={side+'UpperArm':1-t,side+'LowerArm':t}
  if not ref and .65<p.y<1.59 and abs(p.x)<.32:
   # Continuous skin through the waistband. Preserve the original pelvis
   # and spine influences even when the athlete twists into a hook.
   h=p.y;x=abs(p.x)
   def bell(cx,cy,sx,sy):return math.exp(-((x-cx)/sx)**2-((h-cy)/sy)**2)
   lat=bell(.124,1.36,.095,.131)
   waist=bell(.1,1.14,.14,.142)
   # Separate the builds without changing the common joint positions.
   power=1 if name=='South' else -.7
   p.x*=1+.133*lat+.065*waist+.039*power*bell(.19,1.435,.078,.108)
   p.z*=1+.05*power*bell(.135,1.371,.15,.093)
   if p.z<0:
    p.z-=.009*bell(.145,1.354,.059,.081)+.006*bell(.087,1.49,.046,.071)
   else:
    p.z+=.006*bell(.122,1.271,.036,.097)-.004*bell(.009,1.38,.014,.081)
   p.z*=1+.083*waist+.072*lat
   if p.z>0:
    volume=.018*bell(.09,1.386,.078,.057)-.005*bell(.096,1.319,.074,.019)
    volume+=sum(.008*bell(.041,cy,.038,.028) for cy in (1.152,1.224,1.292))
    p.z+=volume*min(1,p.z/.089)
   else:
    p.z+=.009*bell(0,1.336,.024,.181)-.014*bell(.09,1.435,.074,.076)
   # Opaque stretch fight shorts. Ease across the hip, rolled hem and waistband.
   fit=max(0,min(1,(h-.695)*25,(1.102-h)*28))
   rim=.016*math.exp(-((h-1.045)/.031)**2)+.016*math.exp(-((h-.75)/.021)**2)
   p.x*=1+.042*fit+rim;p.z*=1+.053*fit+rim
   if p.z>0:
    cover=bell(0,.943,.093,.069)
    p.z+=max(0,.146-p.z)*cover
  if not ref and .16<p.y<.92:
   # Posterior calf and quads taper to the original ankle and knee landmarks.
   quad=math.exp(-((p.y-.77)/.138)**2);calf=math.exp(-((p.y-.36)/.098)**2)
   p.z*=1+.114*quad+.088*calf
   mid=math.copysign(.116,p.x)
   p.x=mid+(p.x-mid)*(1+.092*quad+.055*calf)
  if not ref and p.y>1.604:
   # Slightly different jaw, cheek plane and hair silhouette per athlete.
   lower=math.exp(-((p.y-1.655)/.035)**2)
   p.x*=1+(.088 if name=='North' else .055)*lower
   if p.z>.08:
    cheek=math.exp(-((abs(p.x)-.053)/.026)**2-((p.y-1.702)/.021)**2)
    # Orbital rim, nasolabial plane and the angle of the mandible.
    ridge=math.exp(-((abs(p.x)-.038)/.031)**2-((p.y-1.757)/.014)**2)
    cheekcut=math.exp(-((abs(p.x)-.057)/.021)**2-((p.y-1.678)/.019)**2)
    p.z+=.0043*cheek+.003*lower+.002*ridge-.0032*cheekcut
    p.x*=1+.032*cheek-.015*cheekcut
   if p.y>1.78:
    crown=min(1,(p.y-1.78)/.07)**2
    p.y+=crown*(.002 if name=='South' else .004)
  if p.y>1.61:
   # Character-specific skull, chin and nasal bridge. Keep eye sockets in place.
   jaw=math.exp(-((p.y-1.666)/.042)**2)
   nose=math.exp(-(p.x/.018)**2-((p.y-1.71)/.035)**2)*min(1,max(0,(p.z-.116)/.032))
   if name=='South':
    p.z+=.004*nose+.009*jaw*min(1,max(0,p.z/.112))
    p.x*=1+.115*jaw
    crown=max(0,(p.y-1.775)/.075)
    p.y+=crown*(-.011+.002*sin(111*p.x+23*p.z)+.003*sin(p.z*23))
    p.x+=.003*crown;p.z+=.003*crown
   elif ref:
    p.x*=1+.05*jaw+.03*math.exp(-((p.y-1.8)/.04)**2)
    p.z+=.003*nose
   else:
    p.x*=1-.084*jaw
    p.y-=.006*jaw
    p.z-=.004*nose
  if p.y>1.605 and p.z>.083:
   # Landmark-relative sculpting keeps the orbital opening of each base.
   x=abs(p.x);h=p.y
   def facial(a,b,c,d):return math.exp(-((x-a)/c)**2-((h-b)/d)**2)
   # Widen the lid aperture around its own centre, keeping the orbital rim.
   centre=jointEye.y-(.0021 if ref else .0028)
   p.y+=(h-centre)*.34*facial(jointEye.x,centre,.018,.008)
   if name=='South':
    p.z+=.004*facial(.023,1.748,.025,.01)+.006*facial(.014,1.632,.028,.014)
    p.z-=.003*facial(.045,1.672,.011,.024)
    p.y-=.002*facial(.012,1.645,.043,.012)
   elif name=='North':
    p.x*=1+.09*facial(.013,1.695,.012,.013)+.061*facial(.067,1.702,.017,.018)
    p.z+=.004*facial(.056,1.711,.019,.019)-.003*facial(.056,1.671,.027,.022)
    p.z+=.005*facial(.007,1.623,.03,.019)
   else:
    p.z+=.003*facial(.032,1.714,.023,.008)-.002*facial(.036,1.706,.023,.005)
    p.z+=.005*facial(.048,1.67,.03,.025)
    p.z-=.0025*facial(.021+.25*(1.687-h),1.673,.005,.017)
  if ref:
   h=p.y;x=abs(p.x)
   # A roomy cotton polo. Ease the abdomen out to an elliptical envelope,
   # then gather it into the belt. Leave the shoulders free to articulate.
   if 1.065<h<1.555 and x<.218:
    drape=min(1,(h-1.065)/.062,(1.555-h)/.126)
    r=math.hypot(x/.19,(p.z-.012)/.147)
    crease=.024*sin(90*x+4*h)+.013*sin(45*x-49*h)*math.exp(-((h-1.165)/.082)**2)
    scale=1+drape*max(0,(1.044+crease)/max(.53,r)-1)
    p.x*=scale;p.z=.012+(p.z-.012)*scale
   if .181<x<.391 and h>1.23:
    sleeve=min(1,(x-.181)/.051,(.391-x)/.04)
    d=math.hypot(h-1.475,p.z-.015)
    scale=1+sleeve*max(.08,.087/max(.038,d)-1)
    p.y=1.475+(h-1.475)*scale;p.z=.015+(p.z-.015)*scale
   if .15<h<1.086:
    # Slacks with room through the thigh, knee and cuff.
    middle=math.copysign(.116,p.x)
    wide=min(1,(1.086-h)/.25,(h-.15)/.09)
    scale=1+wide*(.26+.12*math.cos(h*11)+.026*sin(h*113+p.z*14))
    p.x=middle+(p.x-middle)*scale;p.z*=scale
  if p.y<.14:p.y=max(.025,p.y)
  if p.y<.38 and not ref:p.x*=1.02
  xyz[i]=p;ids[i]=mesh.point(p,ws)
 eyes=jointEye
 for f,uvs in faces:
  c=sum((xyz[i] for i in f),Vector())/len(f);x,y,z=abs(c.x),c.y,c.z
  mat=skin
  if x>.79 and y>1.12:continue
  if y<.155:continue
  if y<.225:mat='Socks'
  if y<.72 and ref:mat=pants
  if .69<y<1.09:mat=pants
  if 1.056<y<1.112:mat=belt
  if 1.11<=y<1.57 and x<(.39 if ref else .238) and (y<1.494 or x>.09 or z<-.033):mat=top
  if (y>1.81-.088*max(0,(.128-z)/.22) and z<.145) or (y>1.66 and z<.005):mat='Hair'
  if abs(y-1.658)<.007 and x<.027 and z>.148:mat=lip
  if ref and .15<=y<=1.06:mat=pants
  mesh.face([ids[i] for i in f],mat,uvs)
 # Project eyebrows onto the sculpted brow ridge. Absolute depth would
 # leave the outer third suspended above a receding temple.
 skinTree=BVHTree.FromPolygons(mesh.v,mesh.f)
 def surfaceDepth(x,y):
  q=skinTree.ray_cast((x,-.36,y),(0,1,0))[0]
  return -q.y
 for s,side in [(1,'Left'),(-1,'Right')]:
  # The socket opening is below the MakeHuman eye-joint pivot. One
  # continuous convex surface carries sclera, limbal ring, iris and pupil.
  x=s*eyes.x;h=eyes.y-(.0021 if ref else .0028)
  z=surfaceDepth(x,h-.006)-.0011
  def cornea(dx,dy):
   return z-.127*s*dx-(dx*dx*.63+dy*dy)*37
  center=mesh.point((x,h,z),'Head')
  last=[];n=24
  for radius,paint in [(.00285,'Pupil'),(.00522,'Iris'),(.00574,'Pupil'),(.008,'Eye'),(.012,'Eye'),(.016,'Eye'),(.019,'Eye')]:
   ring=[]
   for k in range(n):
    dx=radius*cos(2*pi*k/n);dy=-radius*sin(2*pi*k/n)
    ring.append(mesh.point((x+dx,h+dy,cornea(dx,dy)),'Head'))
   for k in range(n):
    l=(k+1)%n
    mesh.face([last[k],last[l],ring[l],ring[k]] if last else [center,ring[l],ring[k]],paint)
   last=ring
  mesh.ell((x-.0016,h+.0013,cornea(-.0016,.0013)+.00018),(.00058,.00053,.00024),'Pin','Head',8,6)
  def brow(u,t):
   u=u if s>0 else 1-u
   taper=(.24+.76*sin(pi*u)**.57)*(1.18-.63*u)
   a=s*(.011+u*.046)
   b=h+(.018 if ref else .0136)+(.003 if ref else .005)*u+.004*sin(pi*u)-.004*u**5
   b+=(t-.5)*(.0063 if ref else .0071)*taper+.00038*sin(51*u+4*t)
   return (a,b,surfaceDepth(a,b)+.00032+.0008*sin(pi*t)*taper)
  mesh.surface(brow,'Brow','Head',28,3)
  foot=side+'Foot';hand=side+'Hand';leg=side+'UpperLeg'
  mesh.ell((s*.116,.069,.061),(.055,.047,.129),'Boot',foot,24,12,.76)
  mesh.ell((s*.116,.023,.059),(.058,.018,.134),'Sole',foot,24,12,.61)
  mesh.ell((s*.116,.126,-.002),(.055,.079,.061),'Boot',foot,20,12,.67)
  if not ref:
   mesh.ell((s*.116,.192,-.005),(.057,.015,.066),'Ink',foot,18,6,.68)
   mesh.ell((s*.116,.042,.057),(.059,.005,.138),belt,foot,22,6,.59)
   mesh.ell((s*.116,.141,.051),(.037,.066,.026),'Ink',foot,14,7,.71)
   for h in range(5):
    mesh.tube((s*.088,.185-h*.017,.065+h*.009),(s*.144,.175-h*.017,.063+h*.009),.003,'Lace',foot,6)
   # Contrasting double stitched panels on the outside of each boot.
   for j in range(2):
    mesh.tube((s*.163,.118+j*.012,.012),(s*.162,.062+j*.013,.093),.003,belt,foot,6)
   # Palm and thumb pad. Rolled welts sit proud of the leather.
   def pad(u,t):
    # Thumb-side palm narrows into the wrist. The knuckle panel has more
    # volume than the grip; several shallow gathers run into the cuff.
    a=s*u*pi*2;b=(t-.5)*pi
    def sp(c):return math.copysign(abs(c)**.774,c)
    x=sp(cos(a)*cos(b));y=sp(sin(b));z=-sp(sin(a)*cos(b))
    dart=max(0,-x-.14)**2*(.008*sin(17*a+11*b)+.005*sin(25*a-8*b))
    taper=.97+.065*x+.031*y
    return (s*(.904+.107*x),1.475+(.103*taper+dart)*y+.006*x,.015+(.104*taper+dart)*z)
   mesh.surface(pad,leather,hand,32,18)
   def welt(u,t):
    a=u*pi*2;z=t*pi*2
    def sp(n):return math.copysign(abs(n)**.78,n)
    x=sp(cos(a));y=sp(sin(a))
    return (s*(.904+.107*x+.00185*cos(a)*cos(z)),1.475+.103*(.97+.065*x+.031*y)*y+.006*x+.00185*sin(a)*cos(z),.015+s*.00185*sin(z))
   mesh.surface(welt,leather,hand,32,5)
   mesh.ell((s*.853,1.415,.074),(.072,.048,.052),leather,hand,20,13,.75,-.32*s)
   # Sewn wrap with a rounded profile and contiguous stripes, sharing a common wrist axis.
   def wrap(u,dist,r):
    a=u*pi*2
    def signed(c):return math.copysign(abs(c)**.81,c)
    return (s*dist,1.475+r*signed(cos(a)),.015+s*r*signed(sin(a)))
   mesh.surface(lambda u,t:wrap(u,.728-.009*t,.006+.052*t),'Ink',hand,28,1)
   profile=[(.719,.058),(.724,.073),(.729,.077),(.746,.079),(.749,.08),(.765,.081),(.768,.081),
            (.772,.08),(.806,.081),(.811,.084),(.817,.085),(.822,.081),(.838,.073)]
   for j,((d1,r1),(d2,r2)) in enumerate(zip(profile,profile[1:])):
    mat=belt if j in (3,4) else 'Piping' if j==5 else 'Ink' if j in (8,9,10) else leather
    mesh.surface(lambda u,t:wrap(u,d1+t*(d2-d1),r1+t*(r2-r1)),mat,hand,28,1)

  else:
   mesh.ell((s*.864,1.475,.015),(.103,.035,.057),'Ink',hand,18,10,.69)
   mesh.ell((s*.831,1.451,.065),(.054,.025,.027),'Ink',hand)
 if ref:
  # Rolled collar, folded points, button placket and short sleeve welts.
  mesh.ell((0,1.54,.022),(.099,.039,.097),'SportCollar','Chest',24,9,.68)
  for s in [-1,1]:
   mesh.ell((s*.04,1.507,.115),(.025,.051,.012),'SportCollar','Chest',14,7,.69,.46*s)
   def cuff(u,t):
    a=2*pi*u
    return (s*(.334+t*.02),1.475+.089*cos(a),.015+s*.089*sin(a))
   mesh.surface(cuff,'SportCollar',('Left' if s>0 else 'Right')+'UpperArm',24,2)
  mesh.ell((0,1.441,.154),(.012,.061,.008),'SportCollar','Chest',12,7,.58)
  for i in range(3):mesh.ell((0,1.482-i*.036,.164),(.004,.004,.003),'Silver','Chest',8,6)
  mesh.ell((.09,1.403,.143),(.038,.004,.006),'SportCollar','Chest',14,6,.49,-.034)
  mesh.ell((0,1.082,.153),(.031,.017,.008),'Silver','Hips',14,6,.42)
 obj=mesh.build(name,arma)
 # Cut garment edges in place, leaving adjacent faces joined. Blender interpolates the skin groups.
 import bmesh
 bm=bmesh.new();bm.from_mesh(obj.data)
 cuts=[(2,1.542),(0,.354),(0,-.354),(2,1.101),(2,1.06)] if ref else [(2,h) for h in (.732,.74,.751,1.015,1.022,1.061,1.069)]
 for axis,factor in cuts+[(2,1.793)]:
  normal=Vector((0,0,0));normal[axis]=1
  bmesh.ops.bisect_plane(bm,geom=[*bm.verts,*bm.edges,*bm.faces],plane_co=normal*factor,plane_no=normal,dist=.00001)
 if not ref:
  # Two bias cuts per leg form a clean chevron in both FBX and GLB.
  for side in [-1,1]:
   for slope in [-.34,.34]:
    start=Vector((side*.126,0,.887))
    normal=Vector((side,0,-slope)).normalized()
    cloth=[f for f in bm.faces if .75<f.calc_center_median().z<1.016]
    geo=set(cloth)
    for f in cloth:geo.update(f.verts);geo.update(f.edges)
    bmesh.ops.bisect_plane(bm,geom=list(geo),plane_co=start,plane_no=normal,dist=.00001)
 if not ref:
  # Refine just the crown. Connected swept ridges and curls deform with
  # the skull and leave a smooth transition into the short sides.
  crown=[e for e in bm.edges if min(v.co.z for v in e.verts)>1.786]
  bmesh.ops.subdivide_edges(bm,edges=crown,cuts=3,use_grid_fill=True)
  south=name=='South'
  obj.data.materials.append(bpy.data.materials['Sweep' if south else 'Crop'])
  for vtx in bm.verts:
   co=vtx.co
   if co.z<=1.797:continue
   x,y,z=co.x,co.z,-co.y
   fade=min(1,(y-1.797)/.026)
   if south:
    ridge=cos(390*x+97*z+540*z*z)
    lift=.009+.0031*ridge+.003*sin(z*15)+.0017*cos(212*x-72*z)
    co.x+=fade*.004;co.y+=fade*.002
   else:
    ridge=sin(371*x+239*y)*cos(413*z-126*y)
    lift=.007+.0037*ridge+.0018*cos(409*x-177*z)
    co.x+=fade*x*.055;co.y+=fade*co.y*.04
   co.z+=fade*lift
 names=[m.name for m in obj.data.materials]
 for face in bm.faces:
  c=face.calc_center_median();x,y,z=abs(c.x),c.z,-c.y
  mat=names[face.material_index]
  if mat in (skin,top,belt,pants) and .42<y<1.60 and x<.475:
   if ref:
    if y>1.101:face.material_index=names.index(top if x<.354 and (y<1.542 or x>.09) else skin)
    elif y>1.06:face.material_index=names.index(belt)
    else:face.material_index=names.index(pants)
   else:
    fabric=skin
    if .732<y<1.069:
     fabric=pants
     if .74<y<.751 or 1.015<y<1.022 or 1.061<y:fabric=top
     if .751<y<1.015 and x>.126+.34*abs(y-.887):fabric=top
     if .732<y<.74:fabric=belt
    face.material_index=names.index(fabric)
  if mat in (skin,'Hair') and y>1.758 and z>.092:
   face.material_index=names.index('Hair' if y>1.793 else skin)
  if not ref and y>1.808 and mat in (skin,'Hair'):
   face.material_index=len(names)-1
 bm.to_mesh(obj.data);bm.free();obj.data.update()
 select(obj);bpy.ops.object.vertex_group_limit_total(limit=4);bpy.ops.object.vertex_group_normalize_all(lock_active=False)
 bake_occlusion(obj)
 export(name,arma,obj)
 return arma
def cage():
 m=Mesh()
 R=4.572/cos(pi/8)
 for i in range(8):
  a=(i+.5)*pi/4;b=a+pi/4
  x=R*sin(a);z=R*cos(a);X=R*sin(b);Z=R*cos(b)
  low=m.point((x,0,z),None);high=m.point((x,1.83,z),None)
  lo=m.point((X,0,Z),None);hi=m.point((X,1.83,Z),None)
  m.face([low,lo,hi,high],'Fence',[(0,0),(5.7,0),(5.7,2.74),(0,2.74)])
  m.face([m.point((0,0,0),None),low,lo],'Canvas',[(.5,.5),(.5+x/10,.5-z/10),(.5+X/10,.5-Z/10)])
  m.ell((x,.934,z),(.148,.955,.148),'BluePad' if i in (0,7) else 'RedPad' if i in (3,4) else 'Post',None,24,24,.46)
  for r,y in [(.06,.065),(.047,1.82)]:
   m.tube((x,y,z),(X,y,Z),r,'Tube',n=14)
  for k in [-1,1]:
   m.tube((x-.136*sin(a+k*.53),.09,z-.136*cos(a+k*.53)),(x-.146*sin(a+k*.53),1.8,z-.146*cos(a+k*.53)),.004,'Seam',n=6)
 obj=m.build('Octagon');export('Cage',obj)
def animate(arm,ref=False):
 blend=Matrix.Rotation(pi/2,3,'X').to_quaternion()
 data=arm.animation_data_create();actions={}
 for name,frames in json.load(open(A/'motion.json')).items():
  if (name in ['Signal','Count','Break','Verdict'])!=ref:continue
  action=bpy.data.actions.new(arm.name+'_'+name);action.use_fake_user=True
  data.action=action;actions[name]=action
  for fr,s in enumerate(frames):
   world={}
   for bone in arm.pose.bones:
    key=bone.name;x,y,z,w=s['bones'][key]
    d=blend@Quaternion((w,x,y,z))@blend.inverted()
    world[key]=d
    if bone.parent:d=world[bone.parent.name].inverted()@d
    rest=bone.bone.matrix_local.to_quaternion()
    q=rest.inverted()@d@rest
    if q.dot(bone.rotation_quaternion)<0:q.negate()
    bone.rotation_quaternion=q;bone.keyframe_insert('rotation_quaternion',frame=fr+1)
    if key=='Hips':
     bone.location=rest.inverted()@(V(s['hip'])-bone.bone.head_local)
     bone.keyframe_insert('location',frame=fr+1)
 data.action=actions['Signal' if ref else 'Guard']
cage()
import sys
sys.path.insert(0,str(A))
import venue
venue.assemble(export,V,material,scene)
p=body('South',[.035,.035,.93,1.13],'d29771','192534','103861','8a969f')
o=body('North',[.94,.025,.035,1.08],'8e5036','44161c','a71915','a68452')
r=body('Official',[.06,.8,.14,.07],'b17a5c','354655','16191d','16191d',True)
for arm in [p,o,r]:animate(arm,arm==r)
p.location=V((0,0,.72));p.rotation_euler[2]=pi
o.location=V((0,0,-.72));r.location=V((-1,0,0));r.rotation_euler[2]=-pi/2
scene.frame_start=1;scene.frame_end=81;scene.frame_set(19)
for x,y,z,power,size in [(-1,3.7,1,230,2.1),(1.4,3.1,-1,185,1.8)]:
 l=bpy.data.lights.new('Softbox','AREA');l.energy=power;l.shape='DISK';l.size=size
 lamp=bpy.data.objects.new('Overhead',l);scene.collection.objects.link(lamp);lamp.location=V((x,y,z))
cam=bpy.data.objects.new('Corner',bpy.data.cameras.new('Lens'));scene.collection.objects.link(cam)
cam.location=V((1.02,1.8,2.1));cam.rotation_euler=(V((0,1.31,-.25))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.lens=36;scene.camera=cam
# Pack the source maps in the .blend. Web and Unity use the same named surfaces.
for path in (A/'Textures').glob('*.png'):
 img=bpy.data.images.load(str(path));img.pack();img.use_fake_user=True
for name,img in [('Canvas','Canvas'),('Fence','Wire')]:
 m=bpy.data.materials[name];nodes=m.node_tree.nodes;links=m.node_tree.links
 tx=nodes.new('ShaderNodeTexImage');tx.image=bpy.data.images[img+'.png']
 links.new(tx.outputs['Color'],nodes.get('Principled BSDF').inputs['Base Color'])
 if name=='Fence':links.new(tx.outputs['Alpha'],nodes.get('Principled BSDF').inputs['Alpha'])
select(o);bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(A/'ShadowRing.blend'),compress=True)
