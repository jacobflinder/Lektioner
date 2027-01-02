'use strict';
// Reviewed spacing repair in five chapter 9 lessons. Preserve the mtext contents;
// add an explicit MathML gap where browsers otherwise trim the leading ASCII space.
const units='m/s|J|MeV|u|kg|eV|miljoner eV|MeV/u|per kg|i genomsnitt|C|A|mSv/år|Sv|Gy|mSv|mGy';
const pattern=new RegExp('(?<!/>)<mtext> (?:'+units+')</mtext>','g');
const expectedSpacing=(source,escaped=false)=>source.replace(pattern,m=>(escaped?String.raw`<mspace width=\"0.22em\"/>`:'<mspace width="0.22em"/>')+m);
const sources=new Set(['fy1/kapitel-9/karnreaktioner/karnreaktioner.js','fy1/kapitel-9/karnreaktioner/lektionsstandard.js','fy1/kapitel-9/aktivitet-och-halveringstid/aktivitet-och-halveringstid.js','fy1/kapitel-9/stralning-moter-materia/stralning-moter-materia.js','fy1/kapitel-9/straldoser/straldoser.js','fy1/kapitel-9/fusion-och-fission/lektion.js']);
module.exports={expectedSpacing,sources};
