import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const failures=[];let count=0;
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{if(['.git','node_modules','work','tmp','out','qa'].includes(e.name))return [];const p=path.join(dir,e.name);return e.isDirectory()?walk(p):[p]})}
for(const f of walk(root)){const rel=path.relative(root,f);if(!/\.(md|json|mjs|cjs|js|ts|tsx|css|html|yaml|yml|ps1|sh)$/.test(f))continue;count++;const s=fs.readFileSync(f,'utf8');if(f.endsWith('.json'))try{JSON.parse(s)}catch{failures.push(rel+': invalid JSON')}if(/C:[/\\]Users[/\\]ian09/i.test(s))failures.push(rel+': private absolute path');if(/sk-(?:proj-)?[A-Za-z0-9_-]{35,}/.test(s))failures.push(rel+': possible secret');if(/(?:^|[/\\])\.env(?:\.|$)/.test(rel)&&!rel.endsWith('.env.example'))failures.push(rel+': environment file')}
for(const name of ['fuxing-ho-motion-video','fuxing-ho-web-video']){const skill=path.join(root,'skills',name),s=fs.readFileSync(path.join(skill,'SKILL.md'),'utf8');if(!s.startsWith('---\n')||!s.includes('name: '+name+'\n'))failures.push(name+': invalid skill entry');for(const f of ['LICENSE.upstream','NOTICE.md','references/brand.md','assets/brand-tokens.json','scripts/create-project.mjs'])if(!fs.existsSync(path.join(skill,f)))failures.push(name+': missing '+f)}
const ownDocs=['README.md','docs/quickstart.md','docs/what-is-a-skill.md','docs/customize.md','docs/validation.md','skills/fuxing-ho-motion-video/SKILL.md','skills/fuxing-ho-web-video/SKILL.md'];
for(const rel of ownDocs){const f=path.join(root,rel),s=fs.readFileSync(f,'utf8');for(const m of s.matchAll(/\]\(([^)]+)\)/g)){const target=m[1].split('#')[0];if(!target||/^(https?:|mailto:)/.test(target))continue;if(!fs.existsSync(path.resolve(path.dirname(f),target)))failures.push(rel+': broken link '+target)}}
if(failures.length){console.error(failures.join('\n'));process.exit(1)}console.log('PASS public package: '+count+' text files; skill resources, JSON and entry links checked.');
