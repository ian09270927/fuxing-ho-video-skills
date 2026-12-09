import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {removeSync} from '../skills/fuxing-ho-motion-video/scripts/lib/fs-compat.mjs';
test('compatible removal deletes generated trees and preserves missing-path errors',()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'fuxing-remove-'));
  fs.mkdirSync(path.join(dir,'nested'));fs.writeFileSync(path.join(dir,'nested','file.txt'),'generated');
  removeSync(dir,{recursive:true,force:true});assert.equal(fs.existsSync(dir),false);
  removeSync(dir,{recursive:true,force:true});assert.throws(()=>removeSync(dir),{code:'ENOENT'});
});
test('removal of a junction does not traverse an outside directory',()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'fuxing-link-'));
  const outside=fs.mkdtempSync(path.join(os.tmpdir(),'fuxing-outside-'));
  try{fs.writeFileSync(path.join(outside,'keep.txt'),'keep');fs.symlinkSync(outside,path.join(dir,'link'),process.platform==='win32'?'junction':'dir');removeSync(dir,{recursive:true,force:true});assert.equal(fs.readFileSync(path.join(outside,'keep.txt'),'utf8'),'keep')}
  finally{removeSync(dir,{recursive:true,force:true});removeSync(outside,{recursive:true,force:true})}
});
