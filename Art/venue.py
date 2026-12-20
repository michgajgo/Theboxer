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
 # Seat distribution and the detail RNG are separate so detail changes
 # never reshuffle the audience. Lower rows receive the most geometry.
 count=0
 detail=random.Random(273)
 def fan(a,y,r,row):
  nonlocal tag,count
  x,_,z=polar(a,y,r);count+=1
  tag=.015+rand()*.94
  gain=(.56+rand()*.44)*(1 if row<8 else .73)
  skin=times(tint(choice(['ad7962','724632','ae775d','dda486','a5746b','d79678','63412c'])),gain)
  hair=times(tint(choice(['181419','342421','29282d','131621','79523b','100d13'])),gain)
  shirt=times(tint(choice(['355593','456376','223039','a64038','1a252e','a5a2a0','45292d','3a5150','773e41','161b22','1a2032','858e9b'])),gain)
  st=rand()<.085
  height=y+1.19+rand()*.163+(.39 if st else 0)
  w=.16+rand()*.057
  lean=(rand()-.5)*.135
  style=rand()
  cheer=st or rand()<.175
  clap=not cheer and rand()<.52
  close=row<7
  n=8 if close else 5
  pan=detail.uniform(-.28,.28)-a
  pitch=detail.uniform(-.10,.09)+min(.29,(height-1.65)/r)
  frame=detail.uniform(.91,1.06)
  beard=style<.54 and detail.random()<.39
  long=style>.72
  forward=detail.uniform(.007,.082)
  sleeves=detail.choice([0,0,1,2])
  def profile(rows,n):
   k=len(verts)
   for j,(h,rx,rz,d,c,g,key) in enumerate(rows):
    for i in range(n):
     t=2*pi*i/n
     depth=cos(t);lateral=sin(t)
     # Baked side key and occlusion under jaw, hair, brow and arms.
     b=(.58+.26*depth+.24*lateral+.13*max(0,-depth))*g
     xx=rx*lateral;zz=-rz*depth
     yy=h
     if key==.14:
      yy+=zz*pitch
      xx,zz=xx*cos(pan)+zz*sin(pan),zz*cos(pan)-xx*sin(pan)
      xx*=frame
     bend=min(1,max(0,(h+.78)*2))
     vertex((x+xx+lean*bend,height+yy,z+zz+d-forward*bend),times(c,b))
     motion[-1]=key
     if j:
      l=k+(j-1)*n+i;m=k+(j-1)*n+(i+1)%n
      faces.append((l,l+n,m+n,m))
  if close:
   tag0=tag;tag=0
   box(x,y+.605,z+.166,.434,.47,.075,times(steel,.33))
   box(x,y+.392,z-.033,.427,.059,.419,times(steel,.25))
   tag=tag0
  torso=[(y+(.89 if st else .415)-height,.15,.135,.023,shirt,.37,0),
         (-.52,w*.91,.13,0,shirt,.77,.05),
         (-.337,w,.118,-.009,shirt,1.09,.10),
         (-.286,w*.82,.089,-.02,shirt,1.37,.10),
         (-.245,.066,.061,-.036,shirt,.73,.10)]
  profile(torso if close else [torso[i] for i in [0,2,4]],n)
  # Avoid pointed crowns. Stagger jaw width, cap, hairline, beard and neck.
  head=[(-.272,.062,.06,-.041,skin,.56,.10),
        (-.215,.057,.068,-.075,skin,.61,.14),
        (-.199,.063,.095,-.101,hair if beard else skin,.68,.14),
        (-.15,.091,.104,-.097,skin,1.18,.14),
        (-.127,.097,.108,-.095,skin,.63,.14),
        (-.086,.094,.106,-.093,skin,1.28,.14)]
  profile(head if close else [head[i] for i in [0,2,3,5]],n)
  tone=shirt if style<.16 else skin if .4<style<.46 else hair
  size=1.12 if long else 1.025
  profile([(-.089,.096*size,.109,-.091,tone,.76,.14),
           (-.031,.09*size,.102,-.086,tone,1.27,.14),
           (.006+.021*style,.05*size,.065,-.084,tone,1.49,.14),
           (.018+.021*style,.002,.002,-.084,tone,1.56,.14)],n)
  if close:
   # Small accents follow the viewing angle instead of box-shaped eyes.
   def facepoint(dx,h,d,c):
    vertex((x+lean+frame*(dx*cos(pan)-d*sin(pan)),height+h-d*pitch,z-.096-forward-d*cos(pan)-dx*sin(pan)),c)
    motion[-1]=.14
   def accent(dx,h,width,thickness,depth,c):
    k=len(verts)
    for side,offset in [(-1,0),(0,1),(1,0),(0,-1)]:
     facepoint(dx+side*width,h+offset*thickness,depth,c)
    faces.append((k,k+1,k+2,k+3))
   for side in [-1,1]:accent(side*.039,-.124,.022,.008,.106,times(hair,.36))
   accent(0,-.173,.026,.014 if cheer else .006,.107,times(skin,.22))
   k=len(verts)
   for dx,h,d,g in [(-.016,-.151,.102,.73),(0,-.109,.104,1.08),(.016,-.151,.102,.47),(0,-.15,.127,1.31)]:
    facepoint(dx,h,d,times(skin,g))
   faces.extend([(k,k+1,k+3),(k+1,k+2,k+3)])
   if style<.16:
    k=len(verts)
    for dx,d in [(-.091,.04),(-.064,.158),(.064,.158),(.091,.04)]:facepoint(dx,-.077,d,shirt)
    faces.append((k,k+1,k+2,k+3))
  if long:
   profile([(-.305,.121,.069,-.006,hair,.61,.14),(-.125,.111,.083,-.041,hair,.98,.14),(-.045,.079,.08,-.069,hair,1.26,.14)],n)
  for side in [-1,1]:
   sx=x+side*w+lean
   elbow=(sx+side*.024,height-.557,z-.143-forward)
   end=(x+side*.11,height-.653+.09*rand(),z-.313-forward)
   raised=cheer and rand()<.82
   if raised:
    elbow=(sx+side*.091,height-.098,z-.105-forward)
    end=(sx+side*detail.uniform(-.081,.126),height+.135+rand()*.09,z-.17-forward)
   elif clap:end=(x+lean+side*.067,height-.36,z-.36-forward)
   shoulder=(sx-side*.042,height-.33,z-.024-forward)
   mid=tuple((a+b)*.5 for a,b in zip(shoulder,elbow))
   wrist=side*(.75 if raised else .25 if clap else .35)
   palm=(end[0],end[1]+(.075 if raised else .084 if clap else .004),end[2]-(.018 if raised or clap else .076))
   # A continuous tapered sleeve, elbow and hand, one ring per joint.
   chain=[(shoulder,.08,shirt,.10),(mid,.069,shirt,.10),
          (elbow,.052,shirt if sleeves else skin,.10),
          (end,.034,shirt if sleeves==2 else skin,wrist),
          (palm,.043,skin,wrist)]
   if not close:del chain[1]
   k=len(verts);sides=5 if close else 4
   for j,(p,radius,c,key) in enumerate(chain):
    axis=Vector(chain[min(j+1,len(chain)-1)][0])-Vector(chain[max(0,j-1)][0])
    right=axis.cross(Vector((1,0,0))).normalized();up=axis.cross(right).normalized()
    for i in range(sides):
     t=i*2*pi/sides
     norm=cos(t)*right+sin(t)*up
     vertex(Vector(p)+radius*norm,times(c,.58+.29*norm.y-.22*norm.z))
     motion[-1]=key
     if j:
      q=k+(j-1)*sides+i;l=k+(j-1)*sides+(i+1)%sides
      faces.append((q,q+sides,l+sides,l))
   faces.append(tuple(range(len(verts)-sides,len(verts))))
   if row<5 or st:
    knee=(x+side*.121,y+.419,z-(.045 if st else .287))
    bar((x+side*.095,y+(.89 if st else .46),z+.045),knee,.093,dark,.074,4)
    bar(knee,(knee[0],y+.048,knee[2]-.051),.072,dark,.049,4)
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
