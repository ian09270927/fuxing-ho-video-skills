// Avoid native fs.rmSync crashes observed on Windows Node 24.12.0.
// lstat deliberately avoids traversing a directory junction or symbolic link.
import fs from 'node:fs';
import path from 'node:path';
export function removeSync(target, options = {}) {
  let stat;
  try { stat = fs.lstatSync(target); }
  catch (error) { if (options.force && error.code === 'ENOENT') return; throw error; }
  if (stat.isDirectory() && !stat.isSymbolicLink()) {
    if (options.recursive) for (const name of fs.readdirSync(target)) removeSync(path.join(target, name), options);
    fs.rmdirSync(target);
  } else fs.unlinkSync(target);
}
