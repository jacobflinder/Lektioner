// Read-only first-pass inventory. Candidate signals, never course/method approval.
import fs from 'node:fs';
import {resolve,dirname,basename,relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {owner,forbiddenPath} from '../kunskap/publication-rules.mjs';
const definitions={
 'coordinates-graphs':/\b(?:graf(?:er|en|verktyg|skissning)?|koordinatsystem|x-axel|y-axel|graph-tool|polyline|plot)\b/iu,
 'polynomials-rational-powers':/\b(?:polynom|polynomfunktion\w*|potensfunktion\w*|rationella? funktion\w*|rotfunktion\w*|asymptot\w*)\b/iu,
 'exponential-logarithmic':/\b(?:exponentialfunktion\w*|logaritm\w*|halveringstid\w*|exponentiell\w*)\b/iu,
 'trigonometry-angle-units':/\b(?:sinus\w*|cosinus\w*|tangens\w*|radian\w*|enhetscirkel\w*|vinkelmått)\b/iu,
 'derivatives-tangents':/\b(?:derivat\w*|tangentlinj\w*|sekant\w*|extrempunkt\w*|terrasspunkt\w*)\b/iu,
 'integrals-areas':/\b(?:integral\w*|primitiva? funktion\w*|rotationsvolym\w*|area mellan)\b/iu,
 'geometry-vectors-complex':/\b(?:triangel\w*|vektor\w*|pythagoras|komplexa tal|komplexa planet|argumentvinkel|parallellogram\w*)\b/iu,
 'forces-motion-energy':/\b(?:kraftpil\w*|kraftresultant\w*|kraftfigur\w*|friktion\w*|hastighetsgraf\w*|rörelsegraf\w*|acceleration\w*|rörelseenergi\w*|lägesenergi\w*)\b/iu,
 'circuits-fields':/\b(?:kopplingsschema\w*|krets\w*|magnetfält\w*|elektriska fält\w*|fältlinj\w*|induktion\w*)\b/iu,
 'waves-optics':/\b(?:våglängd\w*|svängning\w*|interferens\w*|diffraktion\w*|brytning\w*|strålgång\w*|spektrum\w*)\b/iu,
 'nuclear-quantum':/\b(?:kärnreaktion\w*|nuklid\w*|massdefekt\w*|energinivå\w*|fotoelektrisk\w*|orbital\w*)\b/iu,
 'discrete-sequences-combinatorics':/\b(?:talföljd\w*|talföljder\w*|kombinatorik\w*|träddiagram\w*|mängddiagram\w*|rekursion\w*)\b/iu,
 'differential-equations':/\b(?:differentialekvation\w*|riktningsfält\w*)\b/iu,
 'measurement-data':/\b(?:mätdata\w*|mätvärd\w*|regression\w*|kurvanpassning\w*|spridningsdiagram\w*|mätosäkerhet\w*)\b/iu
};
const structural={
 svg:/<svg\b|createElementNS\s*\(\s*['"]http:\/\/www\.w3\.org\/2000\/svg/iu,
 canvas:/<canvas\b|\.getContext\(\s*['"]2d['"]/iu,
 mathml:/<math\b|<mfrac\b|<msqrt\b/iu,
 controls:/type\s*=\s*['"]range['"]|addEventListener\s*\(\s*['"]input['"]/iu,
 plot:/\b(?:graph-tool|plotly|geogebra|polyline)\b/iu,
 table:/<table\b/iu
};
export function signals(source){
 if(typeof source!=='string')throw TypeError('Expected source text');
 const text=source.replace(/data:[a-z0-9/+.-]+;base64,[A-Za-z0-9+/=]+/gi,' ');
 return {candidateFamilies:Object.entries(definitions).filter(([,re])=>re.test(text)).map(([id])=>id),structural:Object.entries(structural).filter(([,re])=>re.test(text)).map(([id])=>id)};
}
export function collect({catalog,knowledge,tracked,readSource}){
 const lessons=catalog.lessons.map(l=>l.path),paths=new Set(tracked);
 assert.equal(new Set(lessons).size,lessons.length,'Duplicate lesson');
 const map=new Map(lessons.map(l=>[l,new Set([l])]));
 const eligible=p=>typeof p==='string'&&paths.has(p)&&!forbiddenPath.test(p)&&/\.(?:html|mjs|js)$/i.test(p)&&!/(?:^|\/)(?:jafla(?:[-.]|$)|qa(?:\/|$)|test[-.]|[^/]*(?:facit|lararstod|lararversion|teacher|assessment)[^/]*$)/i.test(p);
 for(const c of knowledge.cards){
  const lesson=owner(c.path,lessons);
  if(!lesson)throw Error('Card without registered source: '+c.id);
  for(const p of [c.path,...(c.supplementarySources??[]).map(s=>s.path)]){
   if(owner(p,lessons)!==lesson||!eligible(p))throw Error('Unapproved source path for inventory: '+p);
   map.get(lesson).add(p);
  }
 }
 for(const p of tracked){
  if(!eligible(p)||!/\.(?:js|mjs)$/i.test(p))continue;
  const lesson=owner(p,lessons);
  if(lesson&&dirname(p)===dirname(lesson))map.get(lesson).add(p);
 }
 const rows=catalog.lessons.map(l=>{
  const sources=[...map.get(l.path)].sort().map(p=>{
   if(!eligible(p))throw Error('Missing or excluded registered source: '+p);
   const raw=readSource(p);
   if(!Buffer.isBuffer(raw))throw Error('Expected file bytes');
   return {path:p,blob:createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex'),...signals(raw.toString('utf8'))};
  });
  return {course:l.course,path:l.path,title:l.title,sources,candidateFamilies:[...new Set(sources.flatMap(s=>s.candidateFamilies))].sort(),structural:[...new Set(sources.flatMap(s=>s.structural))].sort(),status:'requires-source-review'};
 });
 return {schema:1,scope:'First-pass public lesson source signals only; missing signal does not mean not applicable; no review/approval inferred; no source text exported.',lessons:rows,courses:[...new Set(rows.map(r=>r.course))].map(course=>{
  const group=rows.filter(r=>r.course===course);
  return {course,lessons:group.length,sourceFiles:group.reduce((n,r)=>n+r.sources.length,0),withStructuralSignals:group.filter(r=>r.structural.length).length,withCandidateFamilies:group.filter(r=>r.candidateFamilies.length).length,families:Object.fromEntries(Object.keys(definitions).map(f=>[f,group.filter(r=>r.candidateFamilies.includes(f)).length]))};
 })};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const root=fs.realpathSync(fileURLToPath(new URL('../../',import.meta.url)));
 const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:32*1024*1024}).trim();
 const tracked=git('ls-files','-z').split('\0').filter(Boolean);
 const catalog=JSON.parse(fs.readFileSync(resolve(root,'jafla/kunskap/catalog.json'),'utf8'));
 const knowledge=JSON.parse(fs.readFileSync(resolve(root,'jafla/kunskap/knowledge.json'),'utf8'));
 const result=collect({catalog,knowledge,tracked,readSource:p=>{
  const f=resolve(root,p);
  if(relative(root,f)!==p||fs.realpathSync(f)!==f||!fs.statSync(f).isFile())throw Error('Invalid source: '+p);
  return fs.readFileSync(f);
 }});
 result.revision=git('rev-parse','HEAD');
 if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify({status:'PASS initial source inventory',revision:result.revision,lessons:result.lessons.length,courses:result.courses},null,2));
}
