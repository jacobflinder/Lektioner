'use strict';
const assert=require('node:assert/strict');
const tag='<script defer src="../../../jafla/vecka4/launcher.js" data-jafla-vecka4></script>';
const versionedTag='<script defer src="../../../jafla/vecka4/launcher.js?v=20261227-gammakamera" data-jafla-vecka4></script>';
const paths=new Set(['fy1/kapitel-9/fusion-och-fission/index.html','fy1/kapitel-9/medicinska-metoder/index.html','fy2/kapitel-3/avslutning-elektromagnetism/index.html','fy2/kapitel-4/elektromagnetiska-vagor/index.html']);
function teachingHTML(html,path){
 if(!paths.has(path))return html;
 const allowed=path==='fy1/kapitel-9/medicinska-metoder/index.html'?[tag,versionedTag]:[tag];
 const count=allowed.reduce((n,t)=>n+html.split(t).length-1,0);
 assert.equal(count,1,path+' exactly one documented V4 launcher');
 return allowed.reduce((s,t)=>s.replace(t,''),html);
}
async function focusOnly(context){
 // Historical comparisons isolate the original lesson and focus layout. The
 // dynamic start recall and live Jafla are covered by the dedicated HT browser checks.
 for(const path of ['**/gemensamt/start-brygga-ht.js','**/jafla/vecka4/launcher.js*']){
  await context.route(path,route=>route.fulfill({contentType:'text/javascript',body:'/* Focus-only baseline comparison; integration is checked separately. */'}));
 }
}
module.exports={teachingHTML,focusOnly,tag,versionedTag};
