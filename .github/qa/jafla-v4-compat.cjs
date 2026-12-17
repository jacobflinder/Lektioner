'use strict';
const assert=require('node:assert/strict');
const tag='<script defer src="../../../jafla/vecka4/launcher.js" data-jafla-vecka4></script>';
const paths=new Set(['fy1/kapitel-9/fusion-och-fission/index.html','fy1/kapitel-9/medicinska-metoder/index.html','fy2/kapitel-3/avslutning-elektromagnetism/index.html','fy2/kapitel-4/elektromagnetiska-vagor/index.html']);
function teachingHTML(html,path){
 if(!paths.has(path))return html;
 assert.equal(html.split(tag).length,2,path+' exactly one documented V4 launcher');
 return html.replace(tag,'');
}
async function focusOnly(context){
 // These historical tests compare the original lesson's focus/geometry with its
 // original baseline. The new helper and its header are exercised WITH real
 // code by jafla/vecka4/check-{integrated,layout,state,view-modes}.mjs instead.
 await context.route('**/jafla/vecka4/launcher.js',route=>route.fulfill({contentType:'text/javascript',body:'/* Focus-only baseline comparison; full Jafla integration has separate tests. */'}));
}
module.exports={teachingHTML,focusOnly,tag};
