'use strict';
// Inspect generated lesson data, including hidden steps and summaries.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
for(const [name,path] of [['SI','si-systemet/si-systemet.js'],['Densitet','densitet/densitet.js']]){
 let lesson,element={};
 const document={querySelector:()=>element,addEventListener:()=>{}};
 const context=vm.createContext({window:{},document});
 vm.runInContext(read('fy1/kapitel-2/lektion.js'),context);
 const api=context.window.Fy1Chapter2;
 context.window.Fy1Chapter2={...api,publish:data=>{lesson=data}};
 vm.runInContext(read('fy1/kapitel-2/'+path),context);
 if(!lesson&&element.textContent)lesson=JSON.parse(element.textContent);
 assert(lesson,name+' saknar lektionsdata');
 const text=JSON.stringify(lesson);
 const fractions=[...text.matchAll(/<mfrac>(?:(?!<mfrac>).*?)<\/mfrac>/g)].map(m=>m[0]);
 const unitFractions=fractions.filter(f=>{
  const tags=[...f.matchAll(/<\/?([a-z]+)(?:\s[^>]*)?>/g)].map(m=>m[1]);
  return tags.includes('mi')&&tags.every(t=>['mfrac','mrow','mi','msup','mn'].includes(t))
   &&[...f.matchAll(/<mi\b([^>]*)>/g)].every(m=>m[1].includes('mathvariant=')&&m[1].includes('normal'));
 });
 assert.equal(unitFractions.length,0,name+' visar enheter som matematiska bråk: '+unitFractions.slice(0,2).join(' '));
 assert(fractions.length>0,name+' ska behålla matematiska bråk');
 console.log('PASS '+name+': enheter på samma rad, '+fractions.length+' matematiska bråk bevarade');
}
