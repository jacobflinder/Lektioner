const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const {applyWording,edits}=require('./fy1-classroom-wording.cjs');
const {expectedSpacing}=require('./fy1-unit-spacing.cjs');
const base=process.argv[2]||'ef98b87ead02685603eca492978635a01bb3d87c';
const c=vm.createContext({});vm.runInContext(fs.readFileSync('jafla/pedagogik/jafla18-memory.js','utf8'),c);const slugs=['si-systemet','densitet',...Object.keys(vm.runInContext('jaflaFy1MemoryLessons()',c))];
const cat=JSON.parse(fs.readFileSync('jafla/kunskap/catalog.json'));
const read=(p,root)=>root==='.'?fs.readFileSync(p,'utf8'):execFileSync('git',['show',root+':'+p],{encoding:'utf8'});
function load(p,root,slug){
 let el={},ctx={document:{querySelector:()=>el,getElementById:()=>el,addEventListener:()=>{}},console,location:{search:'',href:'https://example.test/'+p,pathname:'/'+p},URL,URLSearchParams};ctx.window=ctx;vm.createContext(ctx);
 const html=read(p,root),scripts=[...html.matchAll(/<script[^>]+src="([^"]+)"[^>]*>/g)].map(x=>x[1].split('?')[0]);
 for(const x of scripts){if(x.endsWith('/app.js'))break;if(!['lektion.js','rorelse.js','kraftdiagram.js','lektionsstandard.js',slug+'.js'].includes(path.basename(x)))continue;const rel=path.join(path.dirname(p),x);vm.runInContext(read(rel,root),ctx,{filename:rel});}
 return JSON.parse(el.textContent)
}
function normalize(x){
 x=x.replaceAll('<mo><</mo>','<mo>&lt;</mo>');
 const pairs=[['m','s'],['km','h'],['m','s²'],['g','cm³'],['C','s']];
 const escape=v=>JSON.stringify(v).slice(1,-1);
 const unit=t=>'<mi mathvariant="normal">'+t+'</mi>';
 const xml=t=>/[²³]$/.test(t)?'<msup><mrow>'+unit(t.slice(0,-1))+'</mrow><mrow><mn>'+({'²':2,'³':3}[t.slice(-1)])+'</mn></mrow></msup>':unit(t);
 for(const [a,b] of pairs){const before='<mfrac><mrow>'+xml(a)+'</mrow><mrow>'+xml(b)+'</mrow></mfrac>',after=xml(a)+'<mo>/</mo>'+xml(b);x=x.replaceAll(escape(before),escape(after));}
 return expectedSpacing(x,true)
}
const lunaConversion=require('./fy1-luna-conversion.json');
assert.ok(Math.abs((3.56e-13/1.60218e-19)/1e6-2.22)<0.005,'J → eV → MeV');
assert.ok(lunaConversion.new.includes('J/eV')&&lunaConversion.new.includes(' eV')&&lunaConversion.new.includes(' MeV'),'Conversion units');
const order=['karnreaktioner','aktivitet-och-halveringstid','stralning-moter-materia','straldoser','fusion-och-fission','medicinska-metoder','si-systemet','densitet','matnoggrannhet','storheter-och-enheter','hastighet','s-t-graf','acceleration','v-t-och-a-t-grafer','konstant-acceleration','newtons-forsta-lag','newtons-andra-lag','newtons-tredje-lag'];
let report='# Sol: bildvis källjämförelse, Fy1 v2–8\n\nBas: Astras arbetsorder (ef98b87). Lunas uttryckliga rättelse av energienheter på 9.4 bild 9 kontrolleras mot en separat exakt fixtur, tidigare granskad webblektion enligt Jacobs beslut. Ny originalfilm/PDF har inte öppnats. Denna testning jämför hela genererade lektionsdatat, inte bara bildrubriker. Huvudbildernas mål, stoff, ordning, texter, figurer, lösningssteg, aktiviteter och bokarbete är bevarade om inte annat anges. Separata Jafla-paneler är ändrade enligt Sols protokoll; detta är en statisk källjämförelse, inte en visuell attest.\n\n';let total=0,changed=0,wording=0,loading=0,corrections=0,markup=0;const mathData=[];
for(const slug of order){const p=cat.lessons.find(x=>x.path.startsWith('fy1/')&&x.path.endsWith('/'+slug+'/index.html')).path;
 const a=load(p,base,slug),b=load(p,'.',slug);mathData.push({slug,pages:b.pages});
 if(slug==='karnreaktioner'){
  assert.ok(a.pages[8].steps[5].includes(lunaConversion.old),'Expected original conversion');
  assert.ok(b.pages[8].steps[5].includes(lunaConversion.new),'Expected reviewed conversion');
  a.pages[8].steps[5]=a.pages[8].steps[5].replace(lunaConversion.old,lunaConversion.new);
 }
 const sourcePath=edits.find(e=>e[0].startsWith(p.replace('index.html','')))?.[0];const norm=x=>applyWording(normalize(x),sourcePath);assert.equal(a.pages.length,b.pages.length);
 report+='## '+b.title+'\n\nKälla: '+b.source+'; [webb](../'+p+').\n\n| Bild | Innehåll | Bas → ny revision |\n|---|---|---|\n';
 for(let i=0;i<b.pages.length;i++){const before=JSON.stringify(a.pages[i]),after=JSON.stringify(b.pages[i]);let status=before===after?'Bevarad exakt':normalize(before)===normalize(after)?'Endast enhetstypografi':norm(before)===norm(after)?(slug==='stralning-moter-materia'&&i===5?'Endast modellens laddningstidpunkt':'Förtydligad gemensam demonstration (ev. även enhetstypografi)'):'AVVIKELSE';assert.notEqual(status,'AVVIKELSE',slug+' bild '+(i+1));if(before.includes('<mo><</mo>')&&norm(before)===norm(after)){status='Korrigerad MathML-kodning av mindre än';markup++;}if(slug==='karnreaktioner'&&i===8){status='Luna: fullständig joule–eV–MeV-omvandling';}if(slug==='karnreaktioner'&&i===8)corrections++;else if(status==='Korrigerad MathML-kodning av mindre än'){}else if(status==='Endast enhetstypografi')changed++;else if(status==='Endast modellens laddningstidpunkt')loading++;else if(status!=='Bevarad exakt')wording++;total++;report+='| '+(i+1)+' | '+b.pages[i].title.replaceAll('|','/')+' | '+status+' |\n'}
 report+='\n';assert.equal(norm(JSON.stringify(a)),norm(JSON.stringify(b)),slug+' whole data');
}
report+='**Resultat:** '+total+' huvudbilder. '+markup+' har korrigerad MathML-kodning; '+changed+' har endast ändrad enhetstypografi; '+wording+' har förtydligad gemensam demonstration eller dokumenterad Luna-rättelse; '+loading+' har endast ändrad laddningstidpunkt; '+corrections+' har dokumenterad Luna-rättelse; '+(total-changed-wording-loading-corrections-markup)+' är identiska i hela lektionsdatat.\n';
if(process.argv.includes('--write'))fs.writeFileSync('granskning/fy1-v2-v8-sol-bildkarta.md',report);console.log('PASS '+total+' slides; '+changed+' only unit typography; '+wording+' classroom wording; '+loading+' loading timing; '+corrections+' Luna correction; '+(total-changed-wording-loading-corrections-markup)+' identical')

require('node:child_process').execFileSync('python3',['.github/qa/fy1-v2-v8-mathml.py'],{input:JSON.stringify(mathData),stdio:['pipe','inherit','inherit'],maxBuffer:32*1024*1024});
