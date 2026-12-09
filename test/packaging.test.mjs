import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
for(const name of ['fuxing-ho-motion-video','fuxing-ho-web-video'])test(name+' creates independent project and refuses user-file overwrite',t=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'fuxing-public-'));t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));const out=path.join(dir,'project with spaces'),script=path.join(root,'skills',name,'scripts/create-project.mjs');const r=spawnSync(process.execPath,[script,out],{encoding:'utf8'});assert.equal(r.status,0,r.stderr);assert.ok(fs.existsSync(path.join(out,'index.html')));fs.writeFileSync(path.join(out,'user-note.txt'),'keep this');const refused=spawnSync(process.execPath,[script,out],{encoding:'utf8'});assert.notEqual(refused.status,0);assert.equal(fs.readFileSync(path.join(out,'user-note.txt'),'utf8'),'keep this');if(name.includes('motion')){const tokens=JSON.parse(fs.readFileSync(path.join(out,'brand-tokens.json')));assert.equal(tokens.brand,'福星何大師');assert.ok(fs.existsSync(path.join(out,'motion.js')))}else{const pkg=JSON.parse(fs.readFileSync(path.join(out,'package.json')));assert.ok(pkg.dependencies.react);assert.ok(fs.existsSync(path.join(out,'src/styles/tokens.css')))}});
