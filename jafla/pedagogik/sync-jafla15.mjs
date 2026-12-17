/* Rebuild the same audited inline runtime and UI into all six lesson panels.
 * No external script, CDN, runtime network, or CSP relaxation.
 * --check reports stale copies without writing. 
 */
import fs from 'node:fs';
const runtime=fs.readFileSync('jafla/pedagogik/jafla15-runtime.js','utf8');
const ui=fs.readFileSync('jafla/pedagogik/jafla15-ui-template.js','utf8');
const focusJS=fs.readFileSync('gemensamt/fokuslage.js','utf8');
const focusCSS=fs.readFileSync('gemensamt/fokuslage.css','utf8');
const supportOrder=fs.readFileSync('jafla/pedagogik/jafla-support-order.js','utf8');
const supportBegin='/* Jafla support order begin */',supportEnd='/* Jafla support order end */';
function syncSupport(html){
 const block=supportBegin+'\n'+supportOrder+'\n'+supportEnd;
 if(html.includes(supportBegin)){const i=html.indexOf(supportBegin),j=html.indexOf(supportEnd,i)+supportEnd.length;return html.slice(0,i)+block+html.slice(j)}
 const i=html.lastIndexOf('</script>');if(i<0)throw Error('Missing Jafla script');return html.slice(0,i)+'\n'+block+'\n'+html.slice(i);
}
const focusMarker='/* Jafla shared focus begin */',focusEnd='/* Jafla shared focus end */',cssMarker='/* Jafla shared focus CSS begin */',cssEnd='/* Jafla shared focus CSS end */';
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
const panels=[["fy1/kapitel-9/karnreaktioner/jafla-panel.html","nuclear"],["mato1c/kapitel-4/ratvinkliga-trianglar/jafla-panel.html","triangle"],["mato1c/kapitel-4/exakta-trigonometriska-varden/jafla-v2-veckostart-utkast.html","exact"],["mato1c/kapitel-4/enhetscirkeln/jafla-v2-veckostart-utkast.html","circle"],["fy1/kapitel-9/aktivitet-och-halveringstid/jafla-v2-veckostart-utkast.html","decay"],["fy2/kapitel-3/induktion/jafla-v2-veckostart-utkast.html","flux"]];
for(const [path,kind] of panels){
 const html=fs.readFileSync(path,'utf8');
 const start=html.indexOf('/* Jafla 1.5:'),end=html.indexOf('function context(',start);
 if(start<0||end<=start)throw Error('Missing Jafla runtime anchors: '+path);
 const out=syncFocus(html.slice(0,start)+runtime+'\n'+ui.replace('__J15_LESSON_KIND__',JSON.stringify(kind))+html.slice(end));
 if(process.argv.includes('--check')){if(out!==html)throw Error('Outdated Jafla inline copy: '+path)}
 else if(out!==html)fs.writeFileSync(path,out);
}
const newtonPath='fy1/kapitel-4/newtons-andra-lag/jafla-panel.html';
const newtonModule=fs.readFileSync('jafla/pedagogik/jafla15-newton.js','utf8');
const newtonUI=fs.readFileSync('jafla/pedagogik/jafla15-newton-ui.js','utf8');
const newtonHTML=fs.readFileSync(newtonPath,'utf8');
const start=newtonHTML.indexOf('/* Jafla 1.5:'),focusStart=newtonHTML.indexOf(focusMarker,start),end=focusStart>=0?focusStart:newtonHTML.lastIndexOf('</script>');
if(start<0||end<=start)throw Error('Missing Newton integration');
const out=syncFocus(newtonHTML.slice(0,start)+runtime+'\n'+newtonModule+'\n'+newtonUI+'\n'+(focusStart>=0?'\n':'')+newtonHTML.slice(end));
if(process.argv.includes('--check')){if(out!==newtonHTML)throw Error('Outdated Newton inline copy')}
else if(out!==newtonHTML)fs.writeFileSync(newtonPath,out);
console.log('PASS seven inline runtime/UI and shared focus copies');
