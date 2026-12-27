'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const {teachingHTML,tag,versionedTag}=require('./jafla-v4-compat.cjs');
for(const path of ['fy1/kapitel-9/fusion-och-fission/index.html','fy1/kapitel-9/medicinska-metoder/index.html','fy2/kapitel-3/avslutning-elektromagnetism/index.html','fy2/kapitel-4/elektromagnetiska-vagor/index.html']){
 const actual=fs.readFileSync(path,'utf8'),clean=teachingHTML(actual,path);
 const active=path==='fy1/kapitel-9/medicinska-metoder/index.html'?versionedTag:tag;
 assert.equal(actual.split(active).length,2);assert.equal(clean,actual.replace(active,''));
 assert.throws(()=>teachingHTML(clean,path));assert.throws(()=>teachingHTML(actual+active,path));
 assert.notEqual(teachingHTML(actual.replace('</body>','<p>CHANGED CONTENT</p></body>'),path),clean,'teaching mutation must remain visible');
 const extra=actual.replace('</head>','<script src="other.js"></script></head>');assert.notEqual(teachingHTML(extra,path),clean,'unrelated scripts are not ignored');
 assert.equal(teachingHTML(actual,'unrelated/index.html'),actual,'no generic stripping');
}
console.log('PASS exact V4 integration whitelist; missing/duplicate tag rejected; teaching mutations and unrelated scripts preserved for comparison');
