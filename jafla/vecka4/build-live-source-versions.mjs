import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const lessons=[
 ['mato1c/kapitel-4/tillampningar-och-problemlosning','live-ma3c-tillampningar'],
 ['ma5/kapitel-1/binomialsatsen','live-ma5-binomialsatsen'],
 ['ma5/kapitel-1/mangder-grundbegrepp','live-ma5-mangder'],
 ['ma5/kapitel-1/mangdoperatorer','live-ma5-mangdoperatorer'],
 ['ma5/kapitel-1/venndiagram','live-ma5-venndiagram'],
 ['ma5/kapitel-2/delbarhet-och-primtal','live-ma5-delbarhet'],
 ['ma5/kapitel-2/gemensamma-och-icke-gemensamma-faktorer','live-ma5-faktorer'],
 ['ma5/kapitel-2/kongruens-och-modulorakning','live-ma5-kongruens'],
 ['ma5/kapitel-2/talsystem-med-olika-baser','live-ma5-talsystem'],
 ['fy2/kapitel-4/interferens-spalt-gitter','live-fy2-interferens'],
 ['fy2/kapitel-4/diffraktion','live-fy2-diffraktion'],
 ['fy2/kapitel-4/cd-laboration','live-fy2-cd'],
 ['fy2/kapitel-4/brytningslagen','live-fy2-brytning'],
 ['fy2/kapitel-4/raknestuga-v7-v8','live-fy2-raknestuga'],
 ['fy2/kapitel-4/andra-chansen-em-vagor','live-fy2-andra-chansen'],
 ['ma4/kapitel-1/trigonometri-och-trianglar','live-ma4-trianglar'],
 ['ma4/kapitel-1/enhetscirkeln','live-ma4-enhetscirkeln'],
 ['ma4/kapitel-1/trigonometriska-ekvationer','live-ma4-trigekvationer'],
 ['ma4/kapitel-1/enhetscirkeln-symmetrier','live-ma4-symmetrier'],
 ['ma4/kapitel-1/trigonometriska-ettan','live-ma4-ettan'],
 ['ma4/kapitel-1/additions-och-subtraktionsformler','live-ma4-additionsformler'],
 ['ma4/kapitel-1/formler-for-dubbla-vinkeln','live-ma4-dubbla-vinkeln'],
 ['ma4/kapitel-1/ekvationer-och-formler','live-ma4-formler'],
 ['ma5/kapitel-2/talfoljder/inledning','live-ma5-talfoljd-intro'],
 ['ma5/kapitel-2/talfoljder/rekursionsformler','live-ma5-rekursion'],
 ['ma5/kapitel-2/talfoljder/aritmetiska','live-ma5-aritmetisk'],
 ['ma5/kapitel-2/talfoljder/geometriska','live-ma5-geometrisk'],
 ['ma5/kapitel-2/talfoljder/tillampningar','live-ma5-tillampningar'],
 ['ma5/kapitel-2/bevis/direkta','live-ma5-direkta-bevis'],
 ['ma5/kapitel-2/bevis/indirekta','live-ma5-indirekta-bevis'],
 ['ma5/kapitel-2/bevis/induktion','live-ma5-induktion'],
 ['fy2/kapitel-4/temperaturstralning','live-fy2-temperaturstralning'],
 ['fy2/kapitel-4/fotoelektrisk-effekt','live-fy2-fotoelektrisk'],
 ['fy2/kapitel-4/compton-parbildning-annihilation','live-fy2-compton'],
 ['mato1c/kapitel-1/introduktion','live-augusti-ma3c-introduktion'],
 ['mato1c/kapitel-1/polynom-och-rakneregler','live-augusti-ma3c-polynom'],
 ['mato1c/kapitel-1/ekvationer','live-augusti-ma3c-ekvationer'],
 ['mato1c/kapitel-1/ekvationer-och-faktorisering','live-augusti-ma3c-faktorisering'],
 ['mato1c/kapitel-1/absolutbelopp','live-augusti-ma3c-absolutbelopp'],
 ['ma4/kapitel-2/produktregeln','live-augusti-ma4-produktregeln'],
 ['ma4/kapitel-2/kvotregeln','live-augusti-ma4-kvotregeln'],
 ['ma4/kapitel-2/derivatan-av-exponential-och-logaritmfunktioner','live-augusti-ma4-exp-log'],
 ['ma4/kapitel-2/derivator-och-grafer','live-augusti-ma4-grafer'],
 ['ma4/kapitel-2/derivator-och-tillampningar','live-augusti-ma4-tillampningar'],
 ['ma4/kapitel-2/tillampningar-med-kedjeregeln','live-augusti-ma4-kedjeregeln'],
 ['fy1/kapitel-5/repetition-arbete-och-energi','live-augusti-fy1-arbete-energi'],
 ['fy1/kapitel-5/repetition-effekt-och-verkningsgrad','live-augusti-fy1-effekt-verkningsgrad'],
 ['fy1/kapitel-5/rorelsemangd-och-impuls','live-augusti-fy1-rorelsemangd-impuls'],
 ['fy1/kapitel-5/elastiska-och-oelastiska-stotar','live-augusti-fy1-stotar'],
 ['fy2/kapitel-1/cirkular-centralrorelse','live-augusti-fy2-cirkular'],
 ['fy2/kapitel-1/fortsatt-cirkular-centralrorelse','live-augusti-fy2-cirkular-fortsatt']
];
const launcherTag=/<script\b(?=[^>]*\bdata-jafla-source-help\b)(?=[^>]*\bsrc=["'][^"']*\/jafla\/vecka4\/launcher\.js["'])[^>]*><\/script>/u;
const sha256=text=>createHash('sha256').update(text,'utf8').digest('hex');
const manifest={};
const launcher=fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)),'launcher.js'),'utf8');
const liveMap=launcher.match(/const liveIds=\{([^}]+)\}/u);
if(!liveMap)throw new Error('Cannot read live Jafla lesson map');
const expectedIds=[...liveMap[1].matchAll(/'[^']+':'([^']+)'/gu)].map(match=>match[1]).sort();
const configuredIds=lessons.map(([,id])=>id).sort();
if(JSON.stringify(expectedIds)!==JSON.stringify(configuredIds))throw new Error('Live source manifest lesson list does not match launcher liveIds');
for(const [directory,id] of lessons){
 const indexPath=path.posix.join(directory,'index.html');
 const index=fs.readFileSync(path.join(root,indexPath),'utf8');
 const attached=[...index.matchAll(new RegExp(launcherTag.source,'gu'))];
 if(attached.length!==1)throw new Error(`Jafla source-help script tag missing or duplicated: ${indexPath}`);
 const entries=new Map();
 entries.set(indexPath,sha256(index.replace(launcherTag,'')));
 for(const match of index.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/giu)){
  const ref=match[1];
  if(/^(?:[a-z]+:|\/\/|data:)/iu.test(ref)||/\/jafla\/vecka4\/launcher\.js(?:[?#]|$)/u.test(ref))continue;
  const sourcePath=path.posix.normalize(path.posix.join(path.posix.dirname(indexPath),ref.split(/[?#]/u)[0]));
  if(sourcePath.startsWith('../'))throw new Error(`Script escapes repository root: ${indexPath} -> ${ref}`);
  const absolute=path.join(root,sourcePath);
  if(!fs.existsSync(absolute))throw new Error(`Missing lesson script: ${sourcePath}`);
  entries.set(sourcePath,sha256(fs.readFileSync(absolute,'utf8')));
 }
 manifest[id]=[...entries].sort(([a],[b])=>a.localeCompare(b)).map(([sourcePath,sha])=>({path:sourcePath,sha256:sha}));
}
const actual=JSON.stringify(manifest,null,2)+'\n';
const output=path.join(path.dirname(fileURLToPath(import.meta.url)),'live-source-versions.json');
if(process.argv.includes('--check')){
 if(fs.readFileSync(output,'utf8')!==actual)throw new Error('Live Jafla source hashes are stale. Review the source change, then regenerate the manifest.');
 console.log(`PASS ${lessons.length} live Jafla source bindings across ${Object.values(manifest).reduce((n,rows)=>n+rows.length,0)} HTML/JS version entries`);
}else{
 fs.writeFileSync(output,actual);
 console.log(`Wrote ${lessons.length} live Jafla source bindings to ${path.relative(root,output)}`);
}
