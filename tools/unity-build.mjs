import {execFileSync} from 'node:child_process'
import {resolve} from 'node:path'
import {existsSync} from 'node:fs'
const editor=process.argv[2]||process.env.UNITY_EDITOR
if(!editor||!existsSync(editor))throw Error('Provide a Unity 6000.0 editor executable path as the first argument.')
execFileSync(editor,['-batchmode','-quit','-projectPath',resolve('Unity'),'-buildTarget','WebGL',
 '-executeMethod','RingBuild.Web','-logFile','-'],{stdio:'inherit'})
execFileSync(process.execPath,['tools/build.mjs','unity'],{stdio:'inherit'})
