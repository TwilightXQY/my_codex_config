#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const args=process.argv.slice(2);const allowed=new Set(['--apply','--home','--include-system','--include-backups']);
for(let i=0;i<args.length;i++){if(!allowed.has(args[i]))throw Error('Unknown argument: '+args[i]);if(args[i]==='--home'){if(!args[i+1]||args[i+1].startsWith('--'))throw Error('--home requires a path');i++;}}
const h=args.indexOf('--home'),target=path.resolve(h<0?os.homedir():args[h+1]);
const apply=args.includes('--apply'),stamp=new Date().toISOString().replace(/[:.]/g,'-');
const backup=path.join(target,'.codex','config-import-backups',stamp);
const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.json'),'utf8'));
for(const f of manifest.files){const b=fs.readFileSync(path.join(root,f.path));if(crypto.createHash('sha256').update(b).digest('hex')!==f.sha256)throw Error('Snapshot checksum mismatch: '+f.path);}
function convert(b){if(b.includes(0))return b;const s=b.toString('utf8');if(!Buffer.from(s).equals(b))return b;return Buffer.from(s.replaceAll(manifest.sourceHome,target));}
let count=0;const changed=[];
function put(dest,b,mode=0o644){if(!dest.startsWith(target+path.sep))throw Error('Target escapes home');let check=dest;while(check!==target){if(fs.existsSync(check)&&fs.lstatSync(check).isSymbolicLink())throw Error('Refusing symlink target: '+check);check=path.dirname(check);}if(fs.existsSync(target)&&fs.lstatSync(target).isSymbolicLink())throw Error('Home must not be a symlink');if(fs.existsSync(dest)&&fs.readFileSync(dest).equals(b))return;count++;changed.push(path.relative(target,dest));if(!apply)return;if(fs.existsSync(dest)){const bak=path.join(backup,path.relative(target,dest));fs.mkdirSync(path.dirname(bak),{recursive:true});fs.copyFileSync(dest,bak);}fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,b,{mode});}
for(const f of manifest.files){let rel;
 if(f.path.startsWith('snapshot/codex/')){rel='.codex/'+f.path.slice('snapshot/codex/'.length);if(rel.includes('/skills/.system/')&&!args.includes('--include-system'))continue;if(rel.includes('/skills/.update-backups/')&&!args.includes('--include-backups'))continue;}
 else if(f.path.startsWith('snapshot/agents/'))rel='.agents/'+f.path.slice('snapshot/agents/'.length);
 else if(f.path.startsWith('snapshot/plugins/personal/cowart/'))rel='.codex/config-snapshot-marketplace/plugins/cowart/'+f.path.split('/').slice(5).join('/');
 else continue;
 const src=path.join(root,f.path);put(path.join(target,rel),convert(fs.readFileSync(src)),fs.statSync(src).mode);
}
const marketplace={name:'personal',interface:{displayName:'Personal'},plugins:[{name:'cowart',source:{source:'local',path:'./plugins/cowart'},policy:{installation:'AVAILABLE',authentication:'ON_INSTALL'},category:'Productivity'}]};
put(path.join(target,'.codex/config-snapshot-marketplace/.agents/plugins/marketplace.json'),Buffer.from(JSON.stringify(marketplace,null,2)+'\n'));
// Merge only exported skill overrides. Do not copy account, MCP or model configuration.
const fragment=convert(fs.readFileSync(path.join(root,'snapshot/skills-config.toml'))).toString();
const configPath=path.join(target,'.codex/config.toml');let config=fs.existsSync(configPath)?fs.readFileSync(configPath,'utf8'):'';
for(const block of fragment.split(/(?=\[\[skills\.config\]\])/).filter(x=>x.trim())){const key=block.match(/^path\s*=\s*("[^"]+")/m)?.[1];if(!key)throw Error('Invalid skill override');let found=false;config=config.replace(/\[\[skills\.config\]\][\s\S]*?(?=\n\[|$)/g,old=>{if(old.match(/^path\s*=\s*("[^"]+")/m)?.[1]===key){found=true;return block.trim()+'\n';}return old;});if(!found)config=config.trimEnd()+'\n\n'+block.trim()+'\n';}
put(configPath,Buffer.from(config));
if(apply){const report=path.join(target,'.codex/config-import-reports',stamp+'.json');fs.mkdirSync(path.dirname(report),{recursive:true});fs.writeFileSync(report,JSON.stringify({target,backup,changed},null,2)+'\n');}
console.log(JSON.stringify({mode:apply?'applied':'dry-run',target,changedFiles:count,backup:apply?backup:null,plugins:'See PLUGINS.md; managed plugins require installation and account connections.'},null,2));
