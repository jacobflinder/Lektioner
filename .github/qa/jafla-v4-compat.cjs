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
 // Historical comparisons isolate the original lesson and focus layout. The
 // dynamic start recall and live Jafla are covered by the dedicated HT browser checks.
 for(const path of ['**/gemensamt/start-brygga-ht.js','**/jafla/vecka4/launcher.js']){
  await context.route(path,route=>route.fulfill({contentType:'text/javascript',body:'/* Focus-only baseline comparison; integration is checked separately. */'}));
 }
}
module.exports={teachingHTML,focusOnly,tag};
