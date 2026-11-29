'use strict';
const {test,after}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const cp=require('node:child_process');
const {setup,inventory,snapshot}=require('./setup-project');
const root=path.resolve(__dirname,'..');
const sandbox=fs.mkdtempSync(path.join(os.tmpdir(),'agent setup '));
after(()=>fs.rmSync(sandbox,{recursive:true,force:true}));
const source=path.join(sandbox,'source');fs.mkdirSync(source);
for(const relative of ['references','agents','skills','.agents/skills','.agents/native-skills.json','.claude/skills','evals/swift-benchmarks/suite.json','docs/native-skill-routing.md','AGENTS.md','CLAUDE.md','profiles/native']) {
 fs.mkdirSync(path.dirname(path.join(source,relative)),{recursive:true});fs.cpSync(path.join(root,relative),path.join(source,relative),{recursive:true,verbatimSymlinks:true});
}
function git(...args) {cp.execFileSync('git',['-C',source,...args],{stdio:'pipe'});}
git('init');git('config','user.name','Fixture');git('config','user.email','fixture@example.com');git('remote','add','origin','https://github.com/camdenwebster/agent-skills.git');git('add','.');git('commit','-m','fixture');
let n=0;
function project() {const p=path.join(sandbox,`project ${++n}`);fs.mkdirSync(p);return p;}
test('preview writes nothing; explicit apply discovers core/native/wrappers and is idempotent',()=>{
 const p=project();const preview=setup({project:p,source});assert.equal(preview.mode,'preview');assert.deepEqual(fs.readdirSync(p),[]);
 const installed=setup({project:p,source,apply:true});assert.ok(installed.changes.length>60);
 assert.ok(fs.existsSync(path.join(p,'.claude/skills/swift-concurrency/references/_index.md')));
 const body=fs.readFileSync(path.join(p,'.agents/skills/build/SKILL.md'),'utf8');assert.ok(body.includes(source));assert.ok(!body.includes('{{SOURCE_ROOT}}'));
 assert.ok(fs.existsSync(path.join(p,'.agents/references/tdd.md')) || fs.existsSync(path.join(p,'.agents/references')));
 const state=fs.readFileSync(path.join(p,'.agent-skills-install/state.json'));
 assert.deepEqual(setup({project:p,source,apply:true}).changes,[]);assert.deepEqual(fs.readFileSync(path.join(p,'.agent-skills-install/state.json')),state);
 setup({project:p,restore:true,apply:true});assert.equal(fs.existsSync(path.join(p,'.claude/skills/build')),false);
});
test('refuses unowned dangling links, regular files and discovery-directory redirects',()=>{
 for(const kind of ['link','file','parent']) {
  const p=project();fs.mkdirSync(path.join(p,'.agents/skills'),{recursive:true});
  if(kind==='parent'){fs.rmSync(path.join(p,'.agents/skills'),{recursive:true});fs.symlinkSync(source,path.join(p,'.agents/skills'),'dir');}
  else if(kind==='link') fs.symlinkSync('/missing',path.join(p,'.agents/skills/swift-concurrency'),'dir');
  else fs.writeFileSync(path.join(p,'.agents/skills/swift-concurrency'),'owned elsewhere');
  assert.throws(()=>setup({project:p,source,apply:true}),/Refusing|refusing/);
  assert.equal(fs.existsSync(path.join(p,'.agent-skills-install/state.json')),false);
 }
});
test('restore refuses edited owned wrapper without touching unrelated config/hooks',()=>{
 const p=project();fs.mkdirSync(path.join(p,'.codex'));const config=path.join(p,'.codex/config.toml');fs.writeFileSync(config,'disabled hook and external callback');
 setup({project:p,source,apply:true});const file=path.join(p,'.agents/skills/build/SKILL.md');fs.appendFileSync(file,'user edit');
 assert.throws(()=>setup({project:p,restore:true,apply:true}),/Edited owned path/);
 assert.equal(fs.readFileSync(config,'utf8'),'disabled hook and external callback');
 assert.throws(()=>setup({project:p,source,apply:true}),/edited destination/);
});
test('interrupted application can restore mixed old/new paths without reapplying',()=>{
 const p=project();setup({project:p,source,apply:true});const statefile=path.join(p,'.agent-skills-install/state.json');const state=JSON.parse(fs.readFileSync(statefile));state.status='applying';fs.writeFileSync(statefile,JSON.stringify(state));
 fs.unlinkSync(path.join(p,'.claude/skills/build'));
 assert.throws(()=>setup({project:p,source,apply:true}),/Interrupted/);
 setup({project:p,restore:true,apply:true});assert.equal(fs.existsSync(statefile),false);
});
test('source identity and resource validation fail before destination mutation',()=>{
 const p=project();assert.throws(()=>setup({project:p,source,expectedOrigin:'https://github.com/addyosmani/agent-skills.git',apply:true}),/origin mismatch/);
 assert.deepEqual(fs.readdirSync(p),[]);
 const resource=path.join(source,'.agents/skills/swift-concurrency/UPSTREAM-LICENSE.txt');const bytes=fs.readFileSync(resource);fs.writeFileSync(resource,'bad');git('add','.');git('commit','-m','bad notice');
 assert.throws(()=>setup({project:p,source,apply:true}),/Native resource validation failed/);
 fs.writeFileSync(resource,bytes);git('add','.');git('commit','-m','restore notice');
});
test('read-only inventory retains dangling legacy links and does not read config secrets',()=>{
 const p=project();fs.mkdirSync(path.join(p,'.agents'));fs.symlinkSync('/missing/mothersound-agents',path.join(p,'.agents/hooks'),'dir');fs.mkdirSync(path.join(p,'.codex'));const file=path.join(p,'.codex/config.toml');fs.writeFileSync(file,'secret-marker');
 const before=snapshot(file);const result=inventory(p);assert.equal(result.links.length,1);assert.ok(!JSON.stringify(result).includes('secret-marker'));assert.deepEqual(snapshot(file),before);
});

test('updating a dedicated pinned checkout restores the prior owned links and wrapper bytes',()=>{
 const p=project();setup({project:p,source,apply:true});const wrapper=path.join(p,'.agents/skills/build/SKILL.md');const prior=fs.readFileSync(wrapper);
 const next=path.join(sandbox,'next source');cp.execFileSync('git',['clone','--quiet',source,next]);
 cp.execFileSync('git',['-C',next,'remote','set-url','origin','https://github.com/camdenwebster/agent-skills.git']);
 setup({project:p,source:next,apply:true});assert.ok(fs.readlinkSync(path.join(p,'.agents/skills/swift-concurrency')).startsWith(fs.realpathSync(next)));
 setup({project:p,restore:true,apply:true});assert.deepEqual(fs.readFileSync(wrapper),prior);assert.ok(fs.readlinkSync(path.join(p,'.agents/skills/swift-concurrency')).startsWith(fs.realpathSync(source)));
});
test('identity-only source change refreshes revision metadata',()=>{
 const p=project();setup({project:p,source,apply:true});const statefile=path.join(p,'.agent-skills-install/state.json');const prior=JSON.parse(fs.readFileSync(statefile)).source.revision;
 fs.writeFileSync(path.join(source,'receipt-only.txt'),'new revision');git('add','.');git('commit','-m','metadata change');
 assert.deepEqual(setup({project:p,source,apply:true}).changes,[]);assert.notEqual(JSON.parse(fs.readFileSync(statefile)).source.revision,prior);
 setup({project:p,restore:true,apply:true});assert.equal(JSON.parse(fs.readFileSync(statefile)).source.revision,prior);
});
