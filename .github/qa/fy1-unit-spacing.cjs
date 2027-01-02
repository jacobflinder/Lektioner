'use strict';
// Reviewed spacing repair in five chapter 9 lessons. Preserve the mtext contents;
// add an explicit MathML gap where browsers otherwise trim the leading ASCII space.
const units='m/s|J|MeV|u|kg|eV|miljoner eV|MeV/u|per kg|i genomsnitt|C|A|mSv/år|Sv|Gy|mSv|mGy';
const pattern=new RegExp('(?<!/>)<mtext> (?:'+units+')</mtext>','g');
const spacingOnly=(source,escaped=false)=>source.replace(pattern,m=>(escaped?String.raw`<mspace width=\"0.22em\"/>`:'<mspace width="0.22em"/>')+m);
const riskSourceBefore="[\"0,005 procentenheter\",\"<math xmlns=\\\"http://www.w3.org/1998/Math/MathML\\\" display=\\\"inline\\\"><mrow><mn>0,005</mn><mspace width=\\\"0.18em\\\"/><mtext>procentenheter</mtext></mrow></math>\"]",riskSourceAfter="[\"0,005 procentenheters\",\"<math xmlns=\\\"http://www.w3.org/1998/Math/MathML\\\" display=\\\"inline\\\"><mrow><mn>0,005</mn></mrow></math> procentenheters\"]";
const riskGeneratedBefore="<mn>0,005</mn><mspace width=\"0.18em\"/><mtext>procentenheter</mtext></mrow></math>s extra risk.",riskGeneratedAfter="<mn>0,005</mn></mrow></math> procentenheters extra risk.";
const expectedSpacing=(source,escaped=false)=>spacingOnly(source,escaped).replace(riskSourceBefore,riskSourceAfter).replace(JSON.stringify(riskGeneratedBefore).slice(1,-1),JSON.stringify(riskGeneratedAfter).slice(1,-1));
const sources=new Set(['fy1/kapitel-9/karnreaktioner/karnreaktioner.js','fy1/kapitel-9/karnreaktioner/lektionsstandard.js','fy1/kapitel-9/aktivitet-och-halveringstid/aktivitet-och-halveringstid.js','fy1/kapitel-9/stralning-moter-materia/stralning-moter-materia.js','fy1/kapitel-9/straldoser/straldoser.js','fy1/kapitel-9/fusion-och-fission/lektion.js']);
module.exports={expectedSpacing,sources};
