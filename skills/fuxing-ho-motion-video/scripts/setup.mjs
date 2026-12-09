import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const here=path.dirname(fileURLToPath(import.meta.url));
if(+process.versions.node.split('.')[0]<18)throw Error('需要 Node 18+，建議 24 LTS');
function run(bin,args,options={}){const r=spawnSync(bin,args,{cwd:here,stdio:'inherit',...options});if(r.error)throw r.error;if(r.status!==0)throw Error(bin+' 失敗：'+r.status)}
const win=process.platform==='win32';
run(win?'npm.cmd':'npm',['ci','--no-audit','--no-fund'],{shell:win});
run(process.execPath,[path.join(here,'node_modules/playwright/cli.js'),'install','chromium']);
run(process.execPath,[path.join(here,'check-env.mjs')]);
