'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const edits=require('../../granskning/mathml-del-22b-inline.json'),file='ma4/planering/index.html';
let source=execFileSync('git',['show','adcf33f2fc9dac4b551ce01b3267c808dc075ce6:'+file],{encoding:'utf8'});
for(const e of edits.slice().reverse()){assert.equal(source.slice(e.start,e.start+e.before.length),e.before);source=source.slice(0,e.start)+e.after+source.slice(e.start+e.before.length);}
assert.equal(fs.readFileSync(file,'utf8'),source,'Only explicitly journaled source text may change');
console.log('PASS',edits.length,'text nodes',edits.reduce((n,e)=>n+e.expressions.length,0),'MathML spans');
