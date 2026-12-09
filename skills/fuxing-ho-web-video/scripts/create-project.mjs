import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
// Explicit traversal avoids a reproducible fs.cpSync native crash on Windows Node 24.
function copyTree(source,destination){fs.mkdirSync(destination,{recursive:true});for(const e of fs.readdirSync(source,{withFileTypes:true})){const a=path.join(source,e.name),b=path.join(destination,e.name);if(e.isDirectory())copyTree(a,b);else if(e.isFile())fs.copyFileSync(a,b);else throw Error('Template must contain regular files: '+a)}}
const skill=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),target=process.argv[2];
if(!target||process.argv.length!==3)throw Error('用法：node create-project.mjs <全新目錄>');
const out=path.resolve(target);
if(fs.existsSync(out)&&(!fs.statSync(out).isDirectory()||fs.readdirSync(out).length))throw Error('目標非空，拒絕覆蓋：'+out);
fs.mkdirSync(out,{recursive:true});copyTree(path.join(skill,'templates'),out);
fs.copyFileSync(path.join(skill,'themes/fuxing-ho/tokens.css'),path.join(out,'src/styles/tokens.css'));
fs.writeFileSync(path.join(out,'package.json'),JSON.stringify({name:'fuxing-ho-lesson',version:'0.1.0',private:true,type:'module',scripts:{dev:'vite',build:'tsc --noEmit && vite build',preview:'vite preview','extract-narrations':'tsx scripts/extract-narrations.ts','synthesize-audio':'bash scripts/synthesize-audio.sh'},dependencies:{react:'19.3.1','react-dom':'19.3.1'},devDependencies:{vite:'8.4.2',typescript:'7.0.2','@vitejs/plugin-react':'6.3.1','@types/react':'19.3.3','@types/react-dom':'19.3.0',tsx:'4.23.15','@types/node':'^24.0.0'}},null,2)+'\n');
fs.writeFileSync(path.join(out,'tsconfig.json'),JSON.stringify({compilerOptions:{target:'ES2022',lib:['ES2022','DOM','DOM.Iterable'],module:'ESNext',moduleResolution:'bundler',jsx:'react-jsx',strict:true,types:['vite/client','node'],skipLibCheck:true,allowImportingTsExtensions:true,resolveJsonModule:true,noEmit:true},include:['src','scripts']},null,2)+'\n');
fs.writeFileSync(path.join(out,'.theme'),'fuxing-ho\n');console.log('已建立繁中教學演示：'+out+'\n進入目錄 npm install，再 npm run dev；Windows 使用 npm.cmd。');
