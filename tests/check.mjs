import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import vm from 'node:vm';
for(const app of ['web','demo','identity']){
 const base='apps/'+app;
 const p=JSON.parse(readFileSync(base+'/package.json','utf8'));
 assert.equal(p.version,readFileSync(base+'/VERSION','utf8').trim());
 assert.equal(p.dependencies['@vlb/brand'],'workspace:*');
 assert(existsSync(base+'/CHANGELOG.md'));
}
for(const [name,expected] of [['engineering','6cad0f6013e8ce7c925041b9d7ad8913d404e184e2828d711bf03edbaadf6cc6'],['visual','f18ea62a1cb552a43b31e560d03519757523dab819784748eb597bb1b8c757e5']]){
 assert.equal(createHash('sha256').update(readFileSync('docs/standards/'+name+'-v1.0.zip')).digest('hex'),expected);
}
for(const route of ['privacy','terms']){
 const html=readFileSync('apps/web/'+route+'/index.html','utf8');
 assert(html.includes('lang="en"') && html.includes('support@vlb.cn') && html.includes('datetime="2026-12-24"'));
 assert(!html.includes('noindex') && !html.includes('审核草案'));
 assert(!/<script\b/i.test(html));
 assert(readFileSync('apps/web/src/page.tsx','utf8').includes('href="/'+route+'/"'));
}
const privacy=readFileSync('apps/web/privacy/index.html','utf8');
for(const statement of ['Google API Services User Data Policy','Gmail','Google Drive','Retention, deletion and revocation','https://myaccount.google.com/connections','mailto:support@vlb.cn']) assert(privacy.includes(statement),statement);
assert(readFileSync('apps/web/src/page.tsx','utf8').includes('Google 等第三方账号登录'));
assert(readFileSync('apps/web/package.json','utf8').includes('scripts/prerender.mjs'));
assert.equal(readFileSync('apps/web/public/robots.txt','utf8'),'User-agent: *\nDisallow:\n');
assert.equal(readdirSync('apps/identity/src/pages').length,10);
assert(readFileSync('apps/identity/src/pages/privacy.zh.html','utf8').includes('草案'));
assert(readFileSync('apps/demo/src/shell.html','utf8').includes('SIMULATION'));
const src=readFileSync('apps/demo/src/mock.js','utf8');
assert(!/\b(fetch|XMLHttpRequest|WebSocket|EventSource)\s*\(/.test(src));
const elements=new Map();function el(id){if(!elements.has(id))elements.set(id,{innerHTML:'',textContent:'',value:'',style:{},focus(){},showModal(){},close(){},querySelector(){return {disabled:false,remove(){}}}});return elements.get(id)}
const ctx=vm.createContext({document:{getElementById:el,addEventListener(){}},window:{addEventListener(){}},location:{hash:''},history:{replaceState(){}},navigator:{},setTimeout,clearTimeout,console});
const body=src.replace(/^export function mountDemo\(\)\{\n/,'').replace(/\}\s*$/,'');
vm.runInContext(body,ctx);
const run=s=>vm.runInContext(s,ctx);
assert.match(el('main').innerHTML,/CI 流水线/);
run("handleAction('run')");await new Promise(r=>setTimeout(r,750));assert.match(el('main').innerHTML,/No runner was contacted/);
run("setTab('release');handleAction('release')");await new Promise(r=>setTimeout(r,750));assert.equal(run("data.novastack.releases[0].status"),'已归档');
run("selectProduct('xfer');handleAction('enqueue')");await new Promise(r=>setTimeout(r,750));assert.equal(run("data.xfer.jobs[0].id"),'demo-job-003');
run("handleAction('retry-job')");await new Promise(r=>setTimeout(r,750));assert.equal(run("data.xfer.jobs.find(x=>x.id==='demo-job-002').status"),'成功');
run("selectProduct('aistd');form.name='Bad; rm';handleAction('preview')");assert.equal(run('last.code'),422);
run("form.name='demo-app';form.api='nestjs';handleAction('preview')");await new Promise(r=>setTimeout(r,750));assert.match(run("data.aistd.preview.command"),/--api-stack nestjs/);
run("form.target='admin';form.admin='soybean';handleAction('preview')");await new Promise(r=>setTimeout(r,750));assert.match(run("data.aistd.preview.command"),/--admin-stack soybean/);
run("setTab('doctor');handleAction('doctor')");await new Promise(r=>setTimeout(r,750));assert.equal(run('data.aistd.checks.length'),2);
run("scenarios.aistd='error';read();render()");assert.equal(run('last.code'),503);
run("scenarios.aistd='empty';read();render()");assert.equal(run('last.body.data.length'),0);
el('confirmReset').onclick();assert.equal(run('data.aistd.checks.length'),0);assert.equal(run('data.xfer.jobs.length'),3);
console.log('PASS: version, pinned AISTD, identity drafts, local demo operations and isolated reset');
