/* Rebuild the same audited inline runtime and UI into all six lesson panels.
 * No external script, CDN, runtime network, or CSP relaxation.
 * --check reports stale copies without writing. 
 */
import fs from 'node:fs';
const runtime=fs.readFileSync('jafla/pedagogik/jafla15-runtime.js','utf8');
const ui=fs.readFileSync('jafla/pedagogik/jafla15-ui-template.js','utf8');
const panels=[["fy1/kapitel-9/karnreaktioner/jafla-panel.html","nuclear"],["mato1c/kapitel-4/ratvinkliga-trianglar/jafla-panel.html","triangle"],["mato1c/kapitel-4/exakta-trigonometriska-varden/jafla-v2-veckostart-utkast.html","exact"],["mato1c/kapitel-4/enhetscirkeln/jafla-v2-veckostart-utkast.html","circle"],["fy1/kapitel-9/aktivitet-och-halveringstid/jafla-v2-veckostart-utkast.html","decay"],["fy2/kapitel-3/induktion/jafla-v2-veckostart-utkast.html","flux"]];
for(const [path,kind] of panels){
 const html=fs.readFileSync(path,'utf8');
 const start=html.indexOf('/* Jafla 1.5:'),end=html.indexOf('function context(',start);
 if(start<0||end<=start)throw Error('Missing Jafla runtime anchors: '+path);
 const out=html.slice(0,start)+runtime+'\n'+ui.replace('__J15_LESSON_KIND__',JSON.stringify(kind))+html.slice(end);
 if(process.argv.includes('--check')){if(out!==html)throw Error('Outdated Jafla inline copy: '+path)}
 else if(out!==html)fs.writeFileSync(path,out);
}
const newtonPath='fy1/kapitel-4/newtons-andra-lag/jafla-panel.html';
const newtonModule=fs.readFileSync('jafla/pedagogik/jafla15-newton.js','utf8');
const newtonUI=fs.readFileSync('jafla/pedagogik/jafla15-newton-ui.js','utf8');
const newtonHTML=fs.readFileSync(newtonPath,'utf8');
const start=newtonHTML.indexOf('/* Jafla 1.5:'),end=newtonHTML.lastIndexOf('</script>');
if(start<0||end<=start)throw Error('Missing Newton integration');
const out=newtonHTML.slice(0,start)+runtime+'\n'+newtonModule+'\n'+newtonUI+'\n'+newtonHTML.slice(end);
if(process.argv.includes('--check')){if(out!==newtonHTML)throw Error('Outdated Newton inline copy')}
else if(out!==newtonHTML)fs.writeFileSync(newtonPath,out);
console.log('PASS seven inline runtime/UI copies');
