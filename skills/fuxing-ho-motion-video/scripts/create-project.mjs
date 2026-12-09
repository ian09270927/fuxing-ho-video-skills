import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
// Explicit traversal avoids a reproducible fs.cpSync native crash on Windows Node 24.
function copyTree(source,destination){fs.mkdirSync(destination,{recursive:true});for(const e of fs.readdirSync(source,{withFileTypes:true})){const a=path.join(source,e.name),b=path.join(destination,e.name);if(e.isDirectory())copyTree(a,b);else if(e.isFile())fs.copyFileSync(a,b);else throw Error('Template must contain regular files: '+a)}}
const here=path.dirname(fileURLToPath(import.meta.url)),target=process.argv[2];
if(!target||process.argv.length!==3)throw Error('用法：node create-project.mjs <全新目錄>');
const out=path.resolve(target);
if(fs.existsSync(out)&&(!fs.statSync(out).isDirectory()||fs.readdirSync(out).length))throw Error('目標非空，拒絕覆蓋：'+out);
fs.mkdirSync(out,{recursive:true});copyTree(path.join(here,'../assets/brand-intro'),out);
fs.copyFileSync(path.join(here,'../assets/brand-tokens.json'),path.join(out,'brand-tokens.json'));
for(const dir of ['audio','qa','out','fonts'])fs.mkdirSync(path.join(out,dir),{recursive:true});
console.log('已建立 8 秒無聲品牌片頭：'+out);
console.log('預覽：node "'+path.join(here,'editor.mjs')+'" "'+out+'" --size 1920x1080 --fps 30');
