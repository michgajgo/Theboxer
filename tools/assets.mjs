import {execFileSync} from 'node:child_process'
import {cpSync} from 'node:fs'
const blender=process.env.BLENDER||'blender',py=process.env.PYTHON||'python3'
function run(program,...args){execFileSync(program,args,{stdio:'inherit'})}
run(process.execPath,'Art/motion.mjs')
run(py,'Art/textiles.py')
cpSync('Art/Textures','Unity/Assets/Resources/Art',{recursive:true})
cpSync('Art/Textures/Wire.png','public/art/Wire.png')
run(blender,'--background','--threads','3','--python-exit-code','1','--python','Art/build.py')
run(blender,'--background','Art/ShadowRing.blend','--threads','2','--python-exit-code','1','--python','qa/validate_art.py')
