#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const cp = require('node:child_process');
const {validate} = require('./validate-native-skills');
const digest = text => crypto.createHash('sha256').update(text).digest('hex');
const DEFAULT_ORIGIN = 'https://github.com/camdenwebster/agent-skills.git';
function git(root, ...args) {
  return cp.execFileSync('git', ['-C',root,...args], {encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
}
function snapshot(file) {
  const st = fs.lstatSync(file,{throwIfNoEntry:false});
  if (!st) return null;
  if (st.isSymbolicLink()) return {type:'link',target:fs.readlinkSync(file)};
  if (st.isFile()) return {type:'file',content:fs.readFileSync(file).toString('base64'),mode:st.mode & 0o777};
  throw new Error(`Refusing non-file destination: ${file}`);
}
function same(a,b) {return JSON.stringify(a)===JSON.stringify(b);}
function safeParents(root, relative) {
  if (path.isAbsolute(relative) || relative.split(/[\\/]/).some(p=>!p || p==='.' || p==='..')) throw new Error('Unsafe managed path');
  let current=root;
  for(const part of relative.split('/').slice(0,-1)) {
    current=path.join(current,part);
    const st=fs.lstatSync(current,{throwIfNoEntry:false});
    if(st && (!st.isDirectory() || st.isSymbolicLink())) throw new Error(`Refusing redirected discovery/state directory: ${current}`);
  }
}
function put(root, relative, value) {
  safeParents(root,relative);
  const file=path.join(root,relative);
  if(fs.lstatSync(file,{throwIfNoEntry:false})) fs.unlinkSync(file);
  if(value) {
    fs.mkdirSync(path.dirname(file),{recursive:true});
    if(value.type==='link') fs.symlinkSync(value.target,file,fs.statSync(path.resolve(path.dirname(file),value.target),{throwIfNoEntry:false})?.isDirectory()?'dir':'file');
    else {fs.writeFileSync(file,Buffer.from(value.content,'base64'),{mode:value.mode});fs.chmodSync(file,value.mode);}
  }
}
function fileValue(content) {return {type:'file',content:Buffer.from(content).toString('base64'),mode:0o644};}
function sourceEntries(source,expectedOrigin=DEFAULT_ORIGIN) {
  source=fs.realpathSync(source);
  const origin=git(source,'remote','get-url','origin');
  if(origin!==expectedOrigin) throw new Error(`Source origin mismatch: ${origin}; expected ${expectedOrigin}`);
  const revision=git(source,'rev-parse','HEAD');
  if(git(source,'status','--porcelain','--untracked-files=all')) throw new Error('Source checkout must be clean and committed; pin a dedicated checkout before installation');
  const errors=validate(source);
  if(errors.length) throw new Error(`Native resource validation failed: ${errors.join('; ')}`);
  const desired={};
  const add=(name,from)=> {
    if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) throw new Error(`Unsafe skill name: ${name}`);
    const canonical=`.agents/skills/${name}`;
    if(desired[canonical]) throw new Error(`Duplicate skill: ${name}`);
    desired[canonical]={type:'link',target:from};
    desired[`.claude/skills/${name}`]={type:'link',target:path.join('..','..',canonical)};
  };
  for(const name of fs.readdirSync(path.join(source,'skills')).sort()) {
    if(fs.existsSync(path.join(source,'skills',name,'SKILL.md'))) add(name,path.join(source,'skills',name));
  }
  const ledger=JSON.parse(fs.readFileSync(path.join(source,'.agents/native-skills.json'),'utf8'));
  for(const skill of ledger.skills) add(skill.name,path.join(source,'.agents/skills',skill.name));
  for(const name of fs.readdirSync(path.join(source,'profiles/native/skills')).sort()) {
    if(desired[`.agents/skills/${name}`]) throw new Error(`Duplicate profile skill: ${name}`);
    const content=fs.readFileSync(path.join(source,'profiles/native/skills',name,'SKILL.md'),'utf8').replaceAll('{{SOURCE_ROOT}}',()=>source);
    if(!content.startsWith('---\n') || !content.includes(`name: ${name}\n`) || !/^description:\s*\S/m.test(content) || content.includes('{{SOURCE_ROOT}}')) throw new Error(`Invalid workflow template: ${name}`);
    desired[`.agents/skills/${name}/SKILL.md`]=fileValue(content);
    desired[`.claude/skills/${name}`]={type:'link',target:path.join('..','..','.agents/skills',name)};
  }
  for(const host of ['.agents','.claude']) for(const resource of ['references','agents']) desired[`${host}/${resource}`]={type:'link',target:path.join(source,resource)};
  desired['.agents/agent-skills.md']={type:'link',target:path.join(source,'profiles/native/PROJECT.md')};
  return {desired,identity:{origin,revision,path:source,nativeLedgerSha256:digest(fs.readFileSync(path.join(source,'.agents/native-skills.json')))}};
}
function setup({project,source,expectedOrigin,apply=false,restore=false}) {
  const root=fs.realpathSync(project);
  const stateRelative='.agent-skills-install/state.json';
  safeParents(root,stateRelative);
  const statePath=path.join(root,stateRelative);
  if(fs.lstatSync(statePath,{throwIfNoEntry:false})?.isSymbolicLink()) throw new Error('Refusing symlink installation state');
  const state=fs.existsSync(statePath)?JSON.parse(fs.readFileSync(statePath,'utf8')):null;
  if(state && (state.version!==1 || state.project!==root)) throw new Error('Unsupported installation state');
  const save=s=>{fs.mkdirSync(path.dirname(statePath),{recursive:true}); const temporary=statePath+'.tmp';fs.writeFileSync(temporary,JSON.stringify(s,null,2)+'\n',{flag:'wx'});fs.renameSync(temporary,statePath);};
  if(restore) {
    if(!state?.transaction) throw new Error('No installation/update to restore');
    const {before,after}=state.transaction;
    for(const [relative,value] of Object.entries(after)) {
      safeParents(root,relative);
      const actual=snapshot(path.join(root,relative));
      if(!same(actual,value) && !same(actual,before[relative])) throw new Error(`Edited owned path; preserve it before restore: ${relative}`);
    }
    const changes=Object.keys(after).filter(k=>!same(snapshot(path.join(root,k)),before[k]));
    if(apply) {
      for(const relative of changes.reverse()) put(root,relative,before[relative]);
      if(state.previous) save(state.previous); else fs.unlinkSync(statePath);
    }
    return {mode:apply?'restored':'restore-preview',changes};
  }
  if(state?.status==='applying') throw new Error('Interrupted installation: restore before applying again');
  const {desired,identity}=sourceEntries(source,expectedOrigin);
  const paths=new Set([...Object.keys(state?.owned||{}),...Object.keys(desired)]);
  const before={},after={};
  for(const relative of paths) {
    safeParents(root,relative);
    const actual=snapshot(path.join(root,relative));
    if(state?.owned[relative] ? !same(actual,state.owned[relative]) : actual!==null) throw new Error(`Unowned or edited destination; refusing overwrite: ${relative}`);
    before[relative]=actual;after[relative]=desired[relative]||null;
  }
  const changes=[...paths].filter(k=>!same(before[k],after[k]));
  if(apply && (changes.length || !same(state?.source,identity))) {
    const next={version:1,project:root,status:'applying',source:identity,owned:desired,previous:state,transaction:{before,after}};
    save(next);
    for(const relative of changes) put(root,relative,after[relative]);
    next.status='complete';save(next);
  }
  return {mode:apply?'applied':'preview',source:identity,changes};
}
function inventory(home) {
  const links=[];
  for(const relative of ['.agents','.claude','.codex/agents']) {
    function walk(dir,depth=0) {
      if(depth>4 || !fs.existsSync(dir)) return;
      for(const entry of fs.readdirSync(dir,{withFileTypes:true})) {
        const file=path.join(dir,entry.name);
        if(entry.isSymbolicLink()) links.push({path:file,target:fs.readlinkSync(file)});
        else if(entry.isDirectory()) walk(file,depth+1);
      }
    }
    walk(path.join(home,relative));
  }
  return {mode:'read-only-inventory',links,configuration:['.codex/config.toml','.claude/settings.json'].map(p=>({path:path.join(home,p),exists:fs.existsSync(path.join(home,p))})),note:'No global configuration, hook trust, scripts, memory data or legacy links are modified. Review config fragments separately before retirement.'};
}
if(require.main===module) {
  try {
    const args=process.argv.slice(2), options={};
    for(let i=0;i<args.length;i++) {
      if(['--apply','--restore'].includes(args[i])) options[args[i].slice(2)]=true;
      else if(['--project','--source','--expected-origin','--inventory-home'].includes(args[i]) && args[i+1]) options[args[i].slice(2)]=args[++i];
      else throw new Error('Usage: node scripts/setup-project.js --project PATH --source PATH [--expected-origin URL] [--apply | --restore --apply]; or --inventory-home PATH');
    }
    if(options['inventory-home']) {if(Object.keys(options).length!==1) throw new Error('Inventory is read-only and accepts no installation flags');console.log(JSON.stringify(inventory(path.resolve(options['inventory-home'])),null,2));}
    else {if(!options.project || (!options.source&&!options.restore)) throw new Error('--project and --source are required (restore needs only --project)');console.log(JSON.stringify(setup({project:options.project,source:options.source,expectedOrigin:options['expected-origin'],apply:options.apply,restore:options.restore}),null,2));}
  } catch(error) {console.error(error.message);process.exitCode=1;}
}
module.exports={setup,inventory,sourceEntries,snapshot};
