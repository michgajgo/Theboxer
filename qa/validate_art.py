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
