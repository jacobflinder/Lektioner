'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const p='fy2/planering/planering-data.json',before=JSON.parse(execFileSync('git',['show','4f1aabd0fcd79bb75eabffaf8e830554b9440623:'+p],{encoding:'utf8'})),after=JSON.parse(fs.readFileSync(p,'utf8'));
const ledger=require('../../granskning/mathml-del-22e-fy2-ledger.json');
const decode=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&amp;/g,'&');
function normalize(s){return s.replace(/<math display="inline" data-del22e-inline="" aria-label="([^"]+)">[\s\S]*?<\/math>/g,(_,label)=>decode(label)).replace(/<mi mathvariant="normal">(sin|cos|tan|arcsin|arctan)<\/mi>/g,'<mi>$1</mi>');}
for(const e of ledger){const t=after.review_groups[e.group].topics[e.i],o=before.review_groups[e.group].topics[e.i];if(e.kind==='body'){assert.equal(t.body,e.after);assert.equal(o.body,e.before);assert.equal(normalize(t.body),normalize(o.body),e.group+':'+e.i);t.body=o.body;}else{assert.equal(t.description_math,e.after);assert.equal(o.description,e.before);assert.equal(normalize(t.description_math),o.description);delete t.description_math;}}
assert.deepEqual(after,before,'All other source data unchanged');
console.log('PASS',ledger.length,'source entries, all original weeks, review topics and original SVG');
