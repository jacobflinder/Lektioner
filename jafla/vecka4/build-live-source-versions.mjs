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
 ['fy2/kapitel-1/fortsatt-cirkular-centralrorelse','live-augusti-fy2-cirkular-fortsatt'],
 ['fy1/kapitel-5/laboration-impuls-och-rorelsemangd','live-ht-fy1-laboration-impuls-och-rorelsemangd'],
 ['fy1/kapitel-5/repetition-infor-veckokoll-rorelsemangd','live-ht-fy1-repetition-infor-veckokoll-rorelsemangd'],
 ['fy1/kapitel-6/arkimedes-princip','live-ht-fy1-arkimedes-princip'],
 ['fy1/kapitel-6/ideala-gaslagen','live-ht-fy1-ideala-gaslagen'],
 ['fy1/kapitel-6/extra-tryck-och-gaser','live-ht-fy1-extra-tryck-och-gaser'],
 ['fy1/kapitel-6/repetition-infor-veckokoll-tryck','live-ht-fy1-repetition-infor-veckokoll-tryck'],
 ['fy1/kapitel-6/tryck','live-ht-fy1-tryck'],
 ['fy1/kapitel-7/laboration-specifik-varmekapacitet','live-ht-fy1-laboration-specifik-varmekapacitet'],
 ['fy1/kapitel-7/smalta-och-stelna','live-ht-fy1-smalta-och-stelna'],
 ['fy1/kapitel-7/uppgifter-och-labbrapport','live-ht-fy1-uppgifter-och-labbrapport'],
 ['fy1/kapitel-7/repetition-tryck-och-varme','live-ht-fy1-repetition-tryck-och-varme'],
 ['fy2/kapitel-1/gravitation-och-keplers-lagar','live-ht-fy2-gravitation-och-keplers-lagar'],
 ['fy2/kapitel-1/gravitation-och-keplers-lagar-fortsatter','live-ht-fy2-gravitation-och-keplers-lagar-fortsatter'],
 ['fy2/kapitel-1/snett-kast','live-ht-fy2-snett-kast'],
 ['fy2/kapitel-1/vertikalt-och-horisontellt-kast','live-ht-fy2-vertikalt-och-horisontellt-kast'],
 ['fy2/kapitel-1/traffa-hinken','live-ht-fy2-traffa-hinken'],
 ['ma4/kapitel-2/olika-typer-av-grafer-och-dominerande-term','live-ht-ma4-olika-typer-av-grafer-och-dominerande-term'],
 ['ma4/kapitel-2/asymptoter','live-ht-ma4-asymptoter'],
 ['ma4/kapitel-2/skissa-grafer-med-derivata-och-asymptoter','live-ht-ma4-skissa-grafer-med-derivata-och-asymptoter'],
 ['ma4/kapitel-3/primitiva-funktioner','live-ht-ma4-primitiva-funktioner'],
 ['ma4/kapitel-3/area-under-x-axeln','live-ht-ma4-area-under-x-axeln'],
 ['ma4/kapitel-3/integralberakningar','live-ht-ma4-integralberakningar'],
 ['ma4/kapitel-3/arean-mellan-tva-kurvor','live-ht-ma4-arean-mellan-tva-kurvor'],
 ['ma4/kapitel-3/integraler-och-storheter','live-ht-ma4-integraler-och-storheter'],
 ['ma4/kapitel-3/sannolikhetsfordelning','live-ht-ma4-sannolikhetsfordelning'],
 ['ma4/kapitel-3/rotationsvolymer','live-ht-ma4-rotationsvolymer'],
 ['ma4/kapitel-4/komplexa-tal-och-i','live-ht-ma4-komplexa-tal-och-i'],
 ['ma4/kapitel-4/konjugat-och-absolutbelopp','live-ht-ma4-konjugat-och-absolutbelopp'],
 ['ma4/kapitel-4/komplexa-tal-som-vektorer','live-ht-ma4-komplexa-tal-som-vektorer'],
 ['ma4/kapitel-4/multiplikation-division-komplexa','live-ht-ma4-multiplikation-division-komplexa'],
 ['ma4/kapitel-4/polar-form','live-ht-ma4-polar-form'],
 ['mato1c/kapitel-1/forkorta-rationella-uttryck','live-ht-mato1c-forkorta-rationella-uttryck'],
 ['mato1c/kapitel-1/funktioner','live-ht-mato1c-funktioner'],
 ['mato1c/kapitel-1/polynomfunktioner','live-ht-mato1c-polynomfunktioner'],
 ['mato1c/kapitel-1/rationella-uttryck','live-ht-mato1c-rationella-uttryck'],
 ['mato1c/kapitel-1/ekvationer-och-rationella-uttryck','live-ht-mato1c-ekvationer-och-rationella-uttryck'],
 ['mato1c/kapitel-1/gransvarde','live-ht-mato1c-gransvarde'],
 ['mato1c/kapitel-1/multiplicera-och-dividera-rationella-uttryck','live-ht-mato1c-multiplicera-och-dividera-rationella-uttryck'],
 ['mato1c/kapitel-1/tangent-och-sekant','live-ht-mato1c-tangent-och-sekant'],
 ['mato1c/kapitel-1/kontinuerliga-funktioner','live-ht-mato1c-kontinuerliga-funktioner'],
 ['mato1c/kapitel-1/repetition-infor-provet','live-ht-mato1c-repetition-infor-provet'],
 ['mato1c/kapitel-2/andringskvoter','live-ht-mato1c-andringskvoter'],
 ['mato1c/kapitel-2/begreppet-derivata','live-ht-mato1c-begreppet-derivata'],
 ['mato1c/kapitel-2/derivatans-definition','live-ht-mato1c-derivatans-definition'],
 ['mato1c/kapitel-2/deriveringsregler','live-ht-mato1c-deriveringsregler'],
 ['mato1c/kapitel-2/numerisk-derivering','live-ht-mato1c-numerisk-derivering'],
 ['mato1c/kapitel-2/mer-om-polynom','live-ht-mato1c-mer-om-polynom'],
 ['mato1c/kapitel-2/potensfunktioner','live-ht-mato1c-potensfunktioner'],
 ['mato1c/kapitel-2/tangenter-och-derivata','live-ht-mato1c-tangenter-och-derivata'],
 ['mato1c/kapitel-2/exponentialfunktioner-och-logaritmer','live-ht-mato1c-exponentialfunktioner-och-logaritmer'],
 ['mato1c/kapitel-2/tillampningar','live-ht-mato1c-tillampningar']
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
