const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const factory=vm.runInNewContext(fs.readFileSync('jafla/pedagogik/jafla18-memory.js','utf8')+'\ncreateJafla18Memory');
const map=new Map(),storage=()=>({getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)});
let individual=true,allowed=true,now=100*86400000;
const make=()=>factory({individual:()=>individual,persistentAllowed:()=>allowed,storage,now:()=>now});
const a=make();assert.equal(a.read().items.length,0);assert.equal(map.size,0);
assert(a.enable());assert(a.record('volume',2));assert(!a.record('unknown',1));assert(!a.record('volume',3));assert(!a.recall('volume'));
const b=make();assert(b.recall('volume'));assert(!b.recall('radical'));assert.deepEqual(JSON.parse(map.get(a.key)),{v:1,enabled:true,items:[{code:'volume',step:2,day:100}]});
b.dismiss('volume');assert(!b.recall('volume'));assert(make().recall('volume'));
individual=false;const before=map.get(a.key);assert.equal(b.read(),null);assert(!b.record('radical',2));assert.equal(map.get(a.key),before);individual=true;
b.remove('volume');assert(!make().recall('volume'));a.record('radical',3);now+=30*86400000;assert(!make().recall('radical'));assert.equal(JSON.parse(map.get(a.key)).items.length,0);
map.set(a.key,JSON.stringify({v:1,enabled:true,items:[null,{code:'bad',step:1,day:100},{code:'radical',step:2,day:130,raw:'never retain'}]}));assert(make().recall('radical'));assert(!map.get(a.key).includes('raw'));
b.erase();assert.equal(JSON.parse(map.get(a.key)).items.length,0);assert(a.record('volume',1));b.disable();assert(!a.record('volume',1));assert.equal(JSON.parse(map.get(a.key)).enabled,false);
allowed=false;assert(!a.enable());assert(!a.record('volume',1));allowed=true;
const blocked=factory({individual:()=>true,storage:()=>{throw Error('disabled')}});assert(!blocked.enable());assert.equal(blocked.read(),null);
const c=make();assert(!c.attempt('density',1,{correct:false,known:true,first:true}).suggest);assert(!c.attempt('density',1,{correct:false,known:true}).suggest);c.markHelp('density');assert(c.attempt('density',2,{correct:true,first:true}).praise);assert(c.attempt('density',3,{correct:true,first:true}).mastered);
c.reset();assert(!c.attempt('density',1,{correct:true,first:true}).praise);assert(!c.attempt('density',2,{correct:true,first:true}).praise);
assert.equal(JSON.parse(map.get(a.key)).enabled,false);console.log('PASS local explanation memory: consent, whitelist, expiry, isolation, removal, denial, progress and reset');

// Non-personal classroom scope: neither mode can read or mutate the other's data.
let classroom=true;
const courseTopics={si7:{label:'Volymenheter',max:0},d3:{label:'Densitet',max:0}};
const classMemory=()=>factory({individual:()=>classroom,course:'fy1',courseTopics,ttl:180,storage,now:()=>now});
const teacher=classMemory(),studentBefore=map.get(a.key);
assert(teacher.record('si7',0));assert(!teacher.record('radical',0));assert(!teacher.record('si7',1));
assert.equal(map.get(a.key),studentBefore);
assert.equal(Object.keys(teacher.attempt('si7',1,{correct:false,known:true})).length,0);
assert(classMemory().read().items.some(x=>x.code==='si7'));
assert(teacher.record('d3',0));assert.equal(teacher.read().items.length,2);
classroom=false;assert.equal(teacher.read(),null);assert(!teacher.record('d3',0));classroom=true;
teacher.erase();assert.equal(teacher.read().items.length,0);assert.equal(map.get(a.key),studentBefore);
console.log('PASS separate, course-scoped classroom history; no pupil attempts or answers stored');

// Student support is transient and never reads or writes browser storage.
let accesses=0,active=true;
const ephemeral=()=>factory({individual:()=>active,volatile:true,persistentAllowed:()=>false,storage:()=>{accesses++;throw Error('no storage')}});
const live=ephemeral();assert(live.record('volume',1));assert(!live.recall('volume'));
const next=ephemeral();assert(!next.recall('volume'));assert.equal(accesses,0);
live.reset();assert.equal(live.read().items.length,0);
assert(live.record('density',1));active=false;assert.equal(live.read(),null);assert(!live.record('density',1));live.purgeLegacy();assert.equal(accesses,0);
active=true;live.disable();assert.equal(live.read(),null);assert(live.enable());assert.equal(accesses,0);
console.log('PASS student session memory never accesses persistent storage; reset and mode isolation');

// Teacher confirmation survives later openings. Disabled student memory does not affect course history.
const scope={si7:{label:'Volym',max:1}};
const t=()=>factory({individual:()=>classroom,course:'fy1',courseTopics:scope,ttl:365,storage,now:()=>now});
const teacher2=t();assert(teacher2.record('si7',1));assert(teacher2.record('si7',0));assert.equal(t().read().items[0].step,1);
const persisted=make();assert(persisted.enable());assert(persisted.record('volume',2));assert(make().recall('volume'));
const saved=map.get(persisted.key);individual=false;persisted.disable();persisted.remove('volume');assert.equal(map.get(persisted.key),saved);individual=true;
persisted.disable();assert.equal(make().read(),null);assert.equal(t().read().items[0].step,1);
assert.deepEqual(JSON.parse(saved).items,[{code:'volume',step:2,day:130}]);
console.log('PASS persistent local pupil history, mode-safe disable, and explicit classroom teaching marker');
