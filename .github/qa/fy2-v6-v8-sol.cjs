'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const root='fy2/kapitel-4/',read=p=>fs.readFileSync(p,'utf8');
const parts=['cd-laboration','brytningslagen','raknestuga-v7-v8','andra-chansen-em-vagor'];
for(const [i,p] of parts.entries()){const s=read(root+p+'/index.html');assert.equal((s.match(/<section class="slide"/g)||[]).length,[7,12,5,5][i]);assert.equal((s.match(/data-jafla-source-help/g)||[]).length,1);assert.equal((s.match(/<details\b/g)||[]).length,(s.match(/<\/details>/g)||[]).length);}
const plan=JSON.parse(read('fy2/planering/planering-data.json'));assert.equal(plan.review_groups['em-vagor-v7'].topics.length,10);
const w8=plan.weeks.find(w=>w.year===2027&&w.week===8);
assert.equal(w8.items[0].links[0][1],'kapitel-4/andra-chansen-em-vagor/');
assert.equal(w8.items[1].links[0][1],'kapitel-4/andra-chansen-em-vagor/#fortsattning');
const cd=read(root+parts[0]+'/index.html');for(const id of ['harledning-matvinkel','harledning-spardjup','harledning-sparlangd'])assert.ok(cd.includes(id));
assert.ok(cd.includes('790')&&cd.includes('198')&&cd.includes('71'));
assert.ok(read(root+parts[1]+'/index.html').includes('SOC-38654534'));
assert.ok(read(root+parts[2]+'/index.html').includes('sin b'));
for(const p of parts.slice(2)){const s=read(root+p+'/index.html');for(const x of ['401–409','410–420','421–423','438–442','424–427'])assert.ok(s.includes(x));}
function pseudo(){return {value:'35',checked:false,disabled:false,innerHTML:'',dataset:{},callbacks:{},setAttribute(){},addEventListener(n,f){this.callbacks[n]=f},classList:{toggle(){},remove(){}}}}
const nodes=new Map(),model=pseudo();model.querySelector=s=>{if(!nodes.has(s))nodes.set(s,pseudo());return nodes.get(s)};
vm.runInNewContext(read(root+'brytningslagen/refraction.js'),{document:{querySelector:()=>model},Math});
const get=s=>nodes.get(s),input=get('input[type=range]'),rev=get('.reverse'),crit=get('.critical'),res=get('.model-result');
function angle(i){input.value=i;input.callbacks.input();return res.innerHTML}
assert.match(angle(0),/ändras inte riktningen/);assert.match(angle(30),/19,47/);assert.match(angle(50),/30,71/);
rev.checked=true;rev.callbacks.change();assert.match(angle(30),/48,59/);assert.match(angle(41),/från normalen/);assert.match(angle(42),/Totalreflektion/);assert.match(angle(45),/Totalreflektion/);assert.doesNotMatch(res.innerHTML,/NaN/);
crit.checked=true;crit.callbacks.change();assert.equal(model.dataset.state,'granslage');assert.match(res.innerHTML,/90/);
get('.model-reset').callbacks.click();assert.equal(model.dataset.state,'brytning');assert.equal(Number(input.value),35);
console.log('PASS: fyra sidor, tio repetitionskort, två V8-ingångar, bokintervall, CD-härledningar, Socrative samt modellens numeriska gränsfall.');
