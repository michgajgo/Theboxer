"""One 22.5 degree arena bay, repeated by linked mesh instances.
All colours are baked directly into the vertex stream. U contains a motion group.
"""
import math,random,bpy
from math import sin,cos,pi
from mathutils import Vector

def assemble(export,V,material,scene):
 R=random.Random(3962); rand=R.random; choice=R.choice
 verts=[];faces=[];colors=[];tags=[];motion=[]
 angle=pi/16
 tag=0
 def tint(hex):return tuple(int(hex[i:i+2],16)/255 for i in (0,2,4))
 def vertex(p,c):
  verts.append(V(p));colors.append((*c,1));tags.append(tag);motion.append(0.);return len(verts)-1
 def times(c,f):return tuple(min(1,max(0,a*f)) for a in c)
 def polar(a,h,r):return (r*sin(a),h,r*cos(a))
 def ribbon(r,y,r1,y1,c,n=6):
  a=[]
  for i in range(n+1):
   t=(2*i/n-1)*angle
   b=[vertex(polar(t,y,r),c),vertex(polar(t,y1,r1),c)]
   if a:faces.append((a[0],a[1],b[1],b[0]))
   a=b
 def box(x,y,z,w,h,d,c):
  k=len(verts)
  for j in [-1,1]:
   for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)]:
    vertex((x+a*w/2,y+j*h/2,z+b*d/2),times(c,1 if j>0 else .58))
  for face in [(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)]:
   faces.append(tuple(k+i for i in face))
 def bar(p,q,r,c,end=None,n=5):
  p=Vector(p);q=Vector(q);axis=(q-p).normalized()
  right=axis.orthogonal().normalized();up=axis.cross(right)
  k=len(verts)
  for ctr,radius in [(p,r),(q,end or r)]:
   for i in range(n):
    t=i*2*pi/n
    normal=cos(t)*right+sin(t)*up
    vertex(ctr+normal*radius,times(c,.64+.36*normal.y+.14*normal.x))
  for i in range(n):
   j=(i+1)%n;faces.append((k+i,k+j,k+j+n,k+i+n))
 def ring(r,y,w,c,n=5):
  for i in range(n):bar(polar(angle*(2*i/n-1),y,r),polar(angle*(2*(i+1)/n-1),y,r),w,c,n=6)
 steel=tint('505560');dark=tint('161822');black=tint('090d15')
 # Ringside floor, press table and security rail
 ribbon(4,-.86,7.6,-.86,black)
 ribbon(5.03,-.84,5.03,-.07,tint('272738'))
 ribbon(4.45,-.07,5.03,-.07,dark)
 ribbon(6.8,-.8,6.8,-.16,dark)
 ribbon(6.3,-.14,6.84,-.14,steel)
 for s in [-1,1]:
  box(s*.52,.003,6.62,.4,.27,.035,dark)
  box(s*.52,.01,6.59,.39,.17,.02,tint('223048'))
 ring(7.48,.14,.028,steel)
 ribbon(7.48,-.93,7.48,.12,tint('10131e'))
 # Aisles, lower deck, recessed balcony, upper tier and galleries
 for row in range(14):
  upper=row>=8;i=row%8
  r=(15.2 if upper else 7.94)+i*.83
  y=(3.64 if upper else -.69)+i*(.47 if upper else .375)
  ribbon(r-.4,y-.49,r-.4,y,dark);ribbon(r-.41,y,r+.45,y,black)
  for step in range(2):
   d=r-.39+.41*step
   box(0,y+.18*step,d,.61,.047,.37,tint('202734'))
   for s in [-1,1]:box(s*.25,y+.18*step,d-.19,.093,.021,.02,tint('bd9966'))
  for s in [-1,1]:
   x=s*.36
   bar((x,y+.61,r-.415),(x,y+(.47 if upper else .375)+.61,r+.415),.015,steel)
   if i%2==0:bar((x,y,r-.4),(x,y+.61,r-.4),.016,steel)
 for r,y in [(14.1,3.35),(20.65,7.38)]:
  ribbon(r,y-.52,r,y+.19,tint('11141b'));ring(r,y+.19,.036,steel)
  ribbon(r-.02,y-.48,r-.02,y-.455,tint('787f8c'))
  tag=3
  ribbon(r-.03,y-.33,r-.03,y-.205,tint('b2312c'),14)
  ribbon(r-.03,y-.19,r-.03,y-.175,tint('f88363'))
  tag=0
  for i in range(7):
   x=(i-3)*.26
   box(x,y-.02,r-.11,.16,.033,.09,tint('788890'))
 ribbon(21,-.8,21,12,black);ribbon(21,12,0,12,tint('080b0f'),10)
 for rad,h in [(5.4,6.05),(11.9,6.8),(19.9,8.82)]:
  for dy,dr in [(0,-.14),(0,.14),(.32,0)]:ring(rad+dr,h+dy,.032,steel)
  for i in range(12):
   a=angle*(i/6-1);b=a+angle/6
   bar(polar(a,h+.32*(i%2),rad-.14),polar(b,h+.32*((i+1)%2),rad-.14),.014,steel)
  for side in (-1,1):
   bar((side*.5,h,rad),(side*.5,11,rad),.012,dark)
   for j in range(3):
    x=side*(.31+j*.239)
    box(x,h-.16,rad,.225,.23,.35,steel)
    box(x,h-.18,rad-.18,.183,.175,.01,tint('e2edff'))
    box(x,h-.28,rad,.16,.01,.31,tint('ebf3ff'))
 for j in range(4):
  x=(j-1.5)*.18
  box(x,2.715,14,.158,.125,.29,steel)
  box(x,2.70,13.84,.115,.081,.02,tint('d7e6fc'))
 # A spectator is a contiguous colour mesh with a shared, seat-specific motion key.
 count=0
 def fan(a,y,r,row):
  nonlocal tag,count
  x,_,z=polar(a,y,r);count+=1
  tag=.015+rand()*.94
  gain=(.52+rand()*.52)*(1 if row<8 else .62)
  skin=times(tint(choice(['ad8269','885c40','b7896d','cca283','a17d71','d19778','6b4a36'])),gain)
  hair=times(tint(choice(['171417','362423','17181d','131621','57402b','0f1015'])),gain)
  shirt=times(tint(choice(['48618a','556271','26323b','926161','263141','aba9ab','36232e','485054','4d3d3f','181d26','192233','9398a4'])),gain)
  st=rand()<.085
  height=y+1.14+rand()*.17+(.32 if st else 0)
  w=.16+rand()*.06
  lean=(rand()-.5)*.128
  def profile(rows,c,n=7):
   k=len(verts)
   for j,(h,rx,rz,d,g) in enumerate(rows):
    for i in range(n):
     t=2*pi*i/n
     # Local side key, overhead fill, dark eyes and shadowed chin.
     b=(.71+.23*cos(t)+.22*sin(t)+.18*max(0,-cos(t))) * g
     vertex((x+rx*sin(t)+lean*min(1,max(0,(h+.76)*2)),height+h,z-rz*cos(t)+d),times(c,b))
     if j:
      l=k+(j-1)*n+i;m=k+(j-1)*n+(i+1)%n
      faces.append((l,l+n,m+n,m))
  if row<7:
   # Visible chair backs on the lower deck. Leave an aisle at the centre.
   tag0=tag;tag=0
   box(x,y+.555,z+.19,.437,.55,.066,times(steel,.36))
   tag=tag0
  profile([(-.88,.158,.14,.08,.43),(-.49,w,.139,0,.78),(-.304,w,.1,-.012,1.24),(-.24,.061,.049,-.05,1)],shirt)
  profile([(-.293,.061,.071,-.04,.54),(-.228,.056,.058,-.065,.64),(-.205,.066,.093,-.109,.86),(-.156,.092,.109,-.099,1.15),(-.122,.096,.108,-.093,.69),(-.06,.092,.102,-.09,1.25)],skin)
  style=rand()
  profile([(-.089,.1,.11,-.094,.86),(-.032,.098,.091,-.092,1.19),(.012+.042*style,.015,.012,-.092,1.63)],hair)
  if style<.2:box(x+lean,height-.074,z-.194,.18,.021,.128,hair)
  elif style>.69:bar((x+lean,height-.08,z-.042),(x+lean,height-.323,z+.023),.092,hair,.119)
  if row<8:
   for side in [-1,1]:
    box(x+lean+side*.039,height-.122,z-.192,.042,.015,.018,times(hair,.46))
   bar((x+lean,height-.113,z-.186),(x+lean,height-.151,z-.213),.011,skin,.021,4)
   box(x+lean,height-.176,z-.202,.047,.022 if st else .008,.013,times(skin,.32))
  cheer=st or rand()<.175
  clap=not cheer and rand()<.52
  for side in [-1,1]:
   sx=x+side*w+lean
   arm=(sx+side*.032,height-.56,z-.127)
   end=(x+side*.113,height-.619+.09*rand(),z-.292)
   raised=cheer and rand()<.82
   if raised:
    arm=(sx+side*.102,height-.088,z-.12)
    end=(sx+side*.088,height+.177+rand()*.09,z-.182)
   elif clap:end=(x+side*.057,height-.357,z-.35)
   sleeve=(sx-side*.053,height-.333,z-.036)
   mid=tuple((a+b)*.5 for a,b in zip(sleeve,arm))
   bar(sleeve,mid,.087,shirt,.074)
   bar(mid,arm,.068,skin,.048)
   k=len(verts)
   bar(arm,end,.052,skin,.032)
   # UV.y encodes wrist motion. The elbow ring stays fixed, the hands follow
   # the wrist. Sign selects left/right. Magnitude chooses clap or fist pump.
   palm=(end[0],end[1]+(.069 if raised else .092),end[2]-.025)
   bar(end,palm,.041,skin,.046)
   bar(palm,(palm[0],palm[1]+.029,palm[2]),.046,skin,.011)
   weight=side*(.75 if raised else .25 if clap else 0.)
   for v in range(k+5,len(verts)):motion[v]=weight
   if row<5 or st:
    knee=(x+side*.128,y+.38,z-(.045 if st else .277))
    bar((x+side*.098,height-.748,z+.045),knee,.1,dark,.074)
    bar(knee,(knee[0],y+.024,knee[2]-.051),.069,dark,.046)
  tag=0
 for row in range(14):
  upper=row>=8;i=row%8
  r=(15.2 if upper else 7.94)+i*.83
  y=(3.64 if upper else -.69)+i*(.47 if upper else .375)
  n=int((angle*r-.38)/.546)
  for s in (-1,1):
   for j in range(n):
    if rand()<.055:continue
    fan(s*(.4/r+(angle-.4/r)*(j+.47+rand()*.09)/n),y,r+rand()*.133,row)
 for a in [-.116,0,.116]:fan(a,-.85,7.11,0)
 m=bpy.data.meshes.new('Grandstand');m.from_pydata(verts,[],faces);m.update()
 for face in m.polygons:face.use_smooth=True
 c=m.color_attributes.new(name='Crowd',type='FLOAT_COLOR',domain='POINT')
 for a,col in zip(c.data,colors):a.color=col
 uv=m.uv_layers.new(name='Seat')
 for loop in m.loops:uv.data[loop.index].uv=(tags[loop.vertex_index],motion[loop.vertex_index])
 mat=material('Grandstand','ffffff')
 nodes=mat.node_tree.nodes;links=mat.node_tree.links
 vc=nodes.new('ShaderNodeVertexColor');vc.layer_name='Crowd'
 bs=nodes.get('Principled BSDF')
 links.new(vc.outputs['Color'],bs.inputs['Base Color'])
 links.new(vc.outputs['Color'],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=.16
 m.materials.append(mat)
 o=bpy.data.objects.new('Bay00',m);scene.collection.objects.link(o)
 export('Bay',o)
 for i in range(1,16):
  seat=o.copy();seat.name='Bay%02d'%i
  seat.rotation_euler[2]=2*pi*i/16
  scene.collection.objects.link(seat)
 print('Grandstand:',count*16,'spectators;',len(verts),'vertices per bay')
