/* Rebuild the same audited inline runtime and UI into all six lesson panels.
 * No external script, CDN, runtime network, or CSP relaxation.
 * --check reports stale copies without writing. 
 */
import fs from 'node:fs';
import {pilotRuntime,pilotUI,pilotPoint,generateFy,generateExactMemory} from './jafla17-build.mjs';
const runtime=fs.readFileSync('jafla/pedagogik/jafla15-runtime.js','utf8');
const ui=fs.readFileSync('jafla/pedagogik/jafla15-ui-template.js','utf8');
const fyUi=ui.replace('previous=q.prompt;', 'previous=q.prompt;const fyTask=Fy1QuestionSupport.taskId();').replace('attempts++;', "attempts++;Fy1QuestionSupport.notify('j18-fy-attempt',slide,{task:fyTask,correct:a.status==='correct',known:a.known===true,assisted:usedHelp,first:attempts===1});").replace('revealed++;', "Fy1QuestionSupport.point(article);Fy1QuestionSupport.notify('j18-fy-shown',slide,{step:Math.min(7,revealed)});revealed++;");

const focusSource=fs.readFileSync('gemensamt/fokuslage.js','utf8');
const exportBegin='/* Offline export cleanup begin */',exportEnd='/* Offline export cleanup end */';
const exportStart=focusSource.indexOf(exportBegin),exportStop=focusSource.indexOf(exportEnd,exportStart);
if((exportStart>=0)!==(exportStop>=0)||exportStop>=0&&exportStop<exportStart)throw Error('Invalid offline export cleanup markers in shared focus source');
const exportLineStart=exportStart>=0?focusSource.lastIndexOf('\n',exportStart)+1:-1;
const exportBlockEnd=exportStop>=0?focusSource.indexOf('\n',exportStop+exportEnd.length):-1;
const panelFocusSource=exportStart>=0?focusSource.slice(0,exportLineStart)+focusSource.slice(exportBlockEnd>=0?exportBlockEnd+1:exportStop+exportEnd.length):focusSource;
const htLoaderBegin='/* HT dynamic loader begin */',htLoaderEnd='/* HT dynamic loader end */';
const htLoaderStart=panelFocusSource.indexOf(htLoaderBegin),htLoaderStop=panelFocusSource.indexOf(htLoaderEnd,htLoaderStart);
if((htLoaderStart>=0)!==(htLoaderStop>=0)||htLoaderStop>=0&&htLoaderStop<htLoaderStart)throw Error('Invalid HT loader markers in shared focus source');
const focusJS=htLoaderStart>=0?panelFocusSource.slice(0,htLoaderStart).replace(/\n$/u,'')+panelFocusSource.slice(htLoaderStop+htLoaderEnd.length).replace(/^\n/u,''):panelFocusSource;
const focusCSS=fs.readFileSync('gemensamt/fokuslage.css','utf8');
const supportOrder=fs.readFileSync('jafla/pedagogik/jafla-support-order.js','utf8');
const supportBegin='/* Jafla support order begin */',supportEnd='/* Jafla support order end */';
function syncSupport(html){
 const block=supportBegin+'\n'+supportOrder+'\n'+supportEnd;
 if(html.includes(supportBegin)){const i=html.indexOf(supportBegin),j=html.indexOf(supportEnd,i)+supportEnd.length;return html.slice(0,i)+block+html.slice(j)}
 const i=html.lastIndexOf('</script>');if(i<0)throw Error('Missing Jafla script');return html.slice(0,i)+'\n'+block+'\n'+html.slice(i);
}
const focusMarker='/* Jafla shared focus begin */',focusEnd='/* Jafla shared focus end */',cssMarker='/* Jafla shared focus CSS begin */',cssEnd='/* Jafla shared focus CSS end */';
// Blank lines at the generated shared-focus boundaries carry no panel content.
const comparableFocusWhitespace=html=>html.replace(/(?:\r?\n)+(?=\/\* Jafla shared focus (?:begin|end) \*\/)/g,'\n');
function syncFocus(html){
 if(!/<html\b[^>]*data-focus-pedagogical="jafla-panel"/.test(html))html=html.replace(/<html\b([^>]*)>/,'<html$1 data-focus-pedagogical="jafla-panel">');
 const css=cssMarker+'\n'+focusCSS+'\n'+cssEnd;
 if(html.includes(cssMarker)){const i=html.indexOf(cssMarker),j=html.indexOf(cssEnd,i)+cssEnd.length;html=html.slice(0,i)+css+html.slice(j)}
 else{const i=html.lastIndexOf('</style>',html.indexOf('<body'));if(i<0)throw Error('Missing Jafla style');html=html.slice(0,i)+'\n'+css+'\n'+html.slice(i)}
 const script=focusMarker+'\n'+focusJS+'\n'+focusEnd;
 if(html.includes(focusMarker)){const i=html.indexOf(focusMarker),j=html.indexOf(focusEnd,i)+focusEnd.length;html=html.slice(0,i)+script+html.slice(j)}
 else{const i=html.lastIndexOf('</script>');html=html.slice(0,i)+'\n'+script+'\n'+html.slice(i)}
 return syncSupport(html);
}

const week2Figures=fs.readFileSync('gemensamt/lektionsfigurer-vecka2.js','utf8');
const fy1Questions=fs.readFileSync('jafla/pedagogik/fy1-question-support.js','utf8');
const localGuide=fs.readFileSync('jafla/pedagogik/jafla-local-guide.js','utf8');
const localBridge=fs.readFileSync('jafla/pedagogik/jafla-lesson-bridge.js','utf8');
const localCSS=fs.readFileSync('jafla/pedagogik/jafla-local-guide.css','utf8');
const localAdapter=fs.readFileSync('jafla/pedagogik/jafla-local-panel-adapter.js','utf8');
// The panels only allow data images. Keep the four extra poses in sync with week 3.
const reactions=[3,4,5,6].map(n=>'data:image/jpeg;base64,'+fs.readFileSync('jafla/avatar/pose-'+n+'.jpg','base64'));
function syncLocal(html,kind){
 html=html.replace(/const poses=(\[.*?\]);/,(_,json)=>{
  const initial=JSON.parse(json).slice(0,3);
  return 'const poses='+JSON.stringify([...initial,...reactions])+';';
 });
 const newton=kind==='newton';
 const rows=newton?"[...topics.map(t=>({title:t.title,body:[t.basic,t.why,t.intro].join(' '),protected:false})),{title:'Avslut',body:'',protected:true}]":"data.map((t,i)=>({title:t.title,body:[t.basic,t.alt,t.why,t.summary,t.prereq].join(' '),protected:i===data.length-1}))";
 let adapter=localAdapter.replace('__NEWTON__',String(newton)).replace('__KIND__',JSON.stringify(kind)).replace('__ROWS__',rows).replace('__INDEX__',newton?'embeddedIndex':'index').replace('__PRACTICE__',newton?'practice.supported.includes(i)':'J15.map[J15Kind]?.[i]');
 // The triangle reference lesson owns its expanded concepts and figures outside generated code.
 // Other lesson adapters retain their exact previously generated bytes.
 if(kind==='exact')adapter=adapter.replace('concepts:window.Week2Figures?.concepts(kind),','concepts:(()=>{const base=window.Week2Figures?.concepts(kind)||[];for(const c of data.flatMap(t=>t.concepts||[])){const same=base.find(x=>x.term===c.term);if(same)same.aliases=[...new Set([...(same.aliases||[]),...(c.aliases||[])])];else base.push(c)}return base})(),').replace('figureFor:window.Week2Figures?c=>window.Week2Figures.figure(kind,c.term):undefined,','figureFor:window.ExactSupport?.figureFor,');
 if(kind==='circle')adapter=adapter.replace('concepts:window.Week2Figures?.concepts(kind),','concepts:[...(window.Week2Figures?.concepts(kind)||[]),...data.flatMap(t=>t.concepts||[])],').replace('figureFor:window.Week2Figures?c=>window.Week2Figures.figure(kind,c.term):undefined,','figureFor:window.UnitCircleSupport?.figureFor,');
 if(kind==='triangle')adapter=adapter.replace('concepts:window.Week2Figures?.concepts(kind),','concepts:data.flatMap(t=>t.concepts||[]),').replace('figureFor:window.Week2Figures?c=>window.Week2Figures.figure(kind,c.term):undefined,','figureFor:window.Ma3cTriangleSupport?.figureFor,');
 if(['nuclear','decay','newton'].includes(kind))adapter=adapter.replace(" let generation=0,sourceHolder=null,sourceIndex=-1;", " let generation=0,sourceHolder=null,sourceIndex=-1;\n let lastLegacyStep=null;new MutationObserver(()=>{const steps=document.querySelectorAll('#result .solution-step'),latest=steps[steps.length-1]||null;if(latest===lastLegacyStep)return;lastLegacyStep=latest;if(latest&&!latest.querySelector('.fy1-point')&&!latest.closest('[hidden]')){Fy1QuestionSupport.point(latest);Fy1QuestionSupport.notify('j18-fy-shown',getIndex(),{step:Math.min(7,steps.length-1)})}}).observe(document.getElementById('result'),{childList:true,subtree:true});").replace("const holder=document.createElement('div');", "Fy1QuestionSupport.notify('j18-fy-shown',i,{step:0});const holder=document.createElement('div');").replace("  if(d?.type==='jafla:guide-nav-failed')", "  if(d?.type==='j18-fy-mode'&&Number.isSafeInteger(d.token)){guide.reset();clear();sourceHolder=null;generation++;document.getElementById('result').hidden=true;parent.postMessage({type:'j18-fy-mode-ready',token:d.token},new URL(location.href).origin);return}\n  if(d?.type==='jafla:guide-nav-failed')");
 const figures=['nuclear','decay','triangle','exact','circle'].includes(kind)?week2Figures+'\n':'';
 const scopedGuide=['nuclear','decay','newton'].includes(kind)?localGuide:localGuide.replace(/  \/\/ A specific authored Fy1 question[\s\S]*?(?=  \/\/ En uttrycklig fråga)/,'').replace('reset(){pending=null;shownIndex=null;question="";queryMode=null;input.value="";menu?.close();feedback.replaceChildren()},','');
 const js='/* Jafla local guide begin */\n'+figures+(['nuclear','decay','newton'].includes(kind)?fy1Questions+'\n'+fs.readFileSync('jafla/pedagogik/jafla17-shared.js','utf8')+'\n':'')+scopedGuide+'\n'+localBridge+'\n'+adapter+'\n/* Jafla local guide end */';
 const css='/* Jafla local CSS begin */\n'+localCSS+(['nuclear','decay','newton'].includes(kind)?'\n'+fs.readFileSync('jafla/pedagogik/fy1-point.css','utf8'):'')+'\n/* Jafla local CSS end */';
 function replaceBlock(h,start,end,value,closing){const a=h.indexOf(start);if(a>=0){const b=h.indexOf(end,a)+end.length;return h.slice(0,a)+value+h.slice(b)}const i=h.lastIndexOf(closing);return h.slice(0,i)+'\n'+value+'\n'+h.slice(i)}
 html=replaceBlock(html,'/* Jafla local CSS begin */','/* Jafla local CSS end */',css,'</style>');
 return replaceBlock(html,'/* Jafla local guide begin */','/* Jafla local guide end */',js,'</script>');
}

const panels=[["fy1/kapitel-9/karnreaktioner/jafla-panel.html","nuclear"],["mato1c/kapitel-4/ratvinkliga-trianglar/jafla-panel.html","triangle"],["mato1c/kapitel-4/exakta-trigonometriska-varden/jafla-v2-veckostart-utkast.html","exact"],["mato1c/kapitel-4/enhetscirkeln/jafla-v2-veckostart-utkast.html","circle"],["fy1/kapitel-9/aktivitet-och-halveringstid/jafla-v2-veckostart-utkast.html","decay"],["fy2/kapitel-3/induktion/jafla-v2-veckostart-utkast.html","flux"]];
for(const [path,kind] of panels){
 const html=fs.readFileSync(path,'utf8');
 const start=html.indexOf('/* Jafla 1.5:'),end=html.indexOf('function context(',start);
 if(start<0||end<=start)throw Error('Missing Jafla runtime anchors: '+path);
 let out=syncLocal(syncFocus(html.slice(0,start)+(kind==='exact'?pilotRuntime(runtime):runtime)+'\n'+(kind==='exact'?pilotUI(ui):['nuclear','decay'].includes(kind)?fyUi:ui).replace('__J15_LESSON_KIND__',JSON.stringify(kind))+html.slice(end)),kind);
 if(kind==='exact')out=pilotPoint(out);
 if(process.argv.includes('--check')){if(comparableFocusWhitespace(out)!==comparableFocusWhitespace(html))throw Error('Outdated Jafla inline copy: '+path)}
 else if(out!==html)fs.writeFileSync(path,out);
}
const newtonPath='fy1/kapitel-4/newtons-andra-lag/jafla-panel.html';
const newtonModule=fs.readFileSync('jafla/pedagogik/jafla15-newton.js','utf8');
const newtonUI=fs.readFileSync('jafla/pedagogik/jafla15-newton-ui.js','utf8').replace('previous=q.prompt;', 'previous=q.prompt;const fyTask=Fy1QuestionSupport.taskId();').replace('attempts++;', "attempts++;Fy1QuestionSupport.notify('j18-fy-attempt',i,{task:fyTask,correct:a.status==='correct',known:a.known===true,assisted:usedHelp,first:attempts===1});").replace('let s=q.steps[stepIndex++];', "let s=q.steps[stepIndex++];Fy1QuestionSupport.notify('j18-fy-shown',i,{step:Math.min(7,stepIndex-1)});");
const newtonHTML=fs.readFileSync(newtonPath,'utf8');
const start=newtonHTML.indexOf('/* Jafla 1.5:'),focusStart=newtonHTML.indexOf(focusMarker,start),end=focusStart>=0?focusStart:newtonHTML.lastIndexOf('</script>');
if(start<0||end<=start)throw Error('Missing Newton integration');
const out=syncLocal(syncFocus(newtonHTML.slice(0,start)+runtime+'\n'+newtonModule+'\n'+newtonUI+'\n'+(focusStart>=0?'\n':'')+newtonHTML.slice(end)),'newton');
if(process.argv.includes('--check')){if(comparableFocusWhitespace(out)!==comparableFocusWhitespace(newtonHTML))throw Error('Outdated Newton inline copy')}
else if(out!==newtonHTML)fs.writeFileSync(newtonPath,out);
generateFy(runtime,process.argv.includes('--check'));
console.log('PASS seven inline runtime/UI and shared focus copies');

generateExactMemory(process.argv.includes("--check"));
