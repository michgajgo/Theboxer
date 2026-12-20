"""blender -b Art/ShadowRing.blend -t 2 --python-exit-code 1 -P qa/validate_art.py"""
import bpy,math
from pathlib import Path
root=Path(__file__).resolve().parents[1]
assert len(bpy.data.actions)==54
assert sum(o.name.startswith('Bay') for o in bpy.context.scene.objects)==16
assert len([i for i in bpy.data.images if i.packed_file])==7
for actor in ['South','North','Official']:
 rig=bpy.data.objects[actor+'Rig']
 assert len(rig.data.bones)==19
 if actor!='Official':
  # The top seam is a closed loop with a shared skin/shorts edge and
  # the same per-vertex deformation on both sides for every action.
  import bmesh
  obj=bpy.data.objects[actor];bm=bmesh.new();bm.from_mesh(obj.data)
  boundary=[e for e in bm.edges if all(abs(v.co.z-1.069)<.00002 for v in e.verts)]
  assert len(boundary)>12
  degree={}
  for edge in boundary:
   assert len(edge.link_faces)==2
   assert {obj.data.materials[f.material_index].name for f in edge.link_faces}=={actor+'Skin',actor+'Top'}
   for v in edge.verts:degree[v]=degree.get(v,0)+1
  assert set(degree.values())=={2}
  print(actor,'joined waist edges',len(boundary))
  bm.free()
 saved=rig.animation_data.action
 for action in [a for a in bpy.data.actions if a.name.startswith(rig.name+'_')]:
  rig.animation_data.action=action
  for frame in range(1,int(action.frame_range[1])+1,3):
   bpy.context.scene.frame_set(frame)
   for bone in rig.pose.bones:
    assert all(math.isfinite(x) for x in bone.head)
   obj=bpy.data.objects[actor].evaluated_get(bpy.context.evaluated_depsgraph_get())
   assert max(obj.dimensions)<3.2 and min(obj.dimensions)>.09
 rig.animation_data.action=saved
 print(actor,'sampled every third frame')
bpy.ops.wm.read_factory_settings(use_empty=True)
for name in ['South','North','Official','Cage']:
 bpy.ops.import_scene.fbx(filepath=str(root/'Unity/Assets/Resources/Art'/(name+'.fbx')))
 obs=list(bpy.context.selected_objects)
 if name!='Cage':
  arm=next(o for o in obs if o.type=='ARMATURE')
  assert len(arm.data.bones)==19 and arm.data.bones.get('LeftHand') and arm.data.bones.get('RightFoot')
  mesh=next(o for o in obs if o.type=='MESH')
  print(name,'FBX height',mesh.dimensions.z)
  assert 1.78<mesh.dimensions.z<1.91
 else:
  obj=next(o for o in obs if o.type=='MESH')
  print('Cage bounds including post pads:',obj.dimensions[:])
  assert 9.14<obj.dimensions.x<9.55
