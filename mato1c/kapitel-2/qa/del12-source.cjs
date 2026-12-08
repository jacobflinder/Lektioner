'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
const stages=[require('../../../granskning/mathml-del-12-andringar.json'),require('../../../granskning/mathml-del-12-andringar-steg2.json'),require('../../../granskning/mathml-del-12-andringar-steg3.json'),require('../../../granskning/mathml-del-12-andringar-steg4.json'),require('../../../granskning/mathml-del-12-andringar-steg5.json'),require('../../../granskning/mathml-del-12-andringar-steg6.json'),require('../../../granskning/mathml-del-12-andringar-steg7.json')];
const baseline='23d1ddf7d42a798b7c30a1e145e9361d1c0bb10c';
assert.equal(stages[0].length,10);
for(const f of stages[0]){let src=execFileSync('git',['show',baseline+':'+f.path],{encoding:'utf8'});for(const stage of stages){const file=stage.find(x=>x.path===f.path);assert(file);for(const e of file.edits.slice().reverse()){assert.equal(src.slice(e.start,e.end),e.before);src=src.slice(0,e.start)+e.after+src.slice(e.end)}}assert.equal(fs.readFileSync(f.path,'utf8'),src);assert.equal((src.match(/<section class="slide">/g)||[]).length,f.slides);assert.equal((src.match(/<div class="eq" data-focus-block>/g)||[]).length,f.eq);assert.match(src,/gemensamt\/fokuslage\.js/);console.log('DEL12 source journal verified',f.path)}
