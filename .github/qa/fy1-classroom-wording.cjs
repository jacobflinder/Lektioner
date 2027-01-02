'use strict';
// Jacob leder modellen på klassens skärm; samma elevaktivitet finns i repetition.
const edits=[
 ['fy1/kapitel-9/stralning-moter-materia/stralning-moter-materia.js','Förutsäg innan du ändrar reglaget.','Förutsäg först på papper. Vi prövar med reglaget på lärarens skärm under genomgången, eller själva efteråt.'],
 ['fy1/kapitel-9/medicinska-metoder/lektion.js','Pröva sedan i par (4 min): gör ert val, läs återkopplingen och klicka fram de tre stegen.','Jämför era val i par (4 min). Läraren prövar klassens förslag på den gemensamma skärmen och visar de tre stegen. I repetition kan ni välja och pröva själva.'],
 ['fy1/kapitel-3/s-t-graf/s-t-graf.js','Pröva med reglaget.','Pröva förslagen med reglaget på lärarens skärm, eller själva efteråt.'],
 ['fy1/kapitel-3/acceleration/acceleration.js','Pröva med reglaget.','Vi prövar svaren med reglaget tillsammans under genomgången, eller själva efteråt.'],
 ['fy1/kapitel-3/v-t-och-a-t-grafer/v-t-och-a-t-grafer.js','Pröva med reglaget och välj sedan en ny tid.','Vi prövar med reglaget på lärarens skärm och väljer sedan en ny tid tillsammans. I repetition gör du samma sak själv.']
];
function applyWording(source,path){const edit=edits.find(e=>e[0]===path);let out=edit?source.replaceAll(edit[1],edit[2]):source;
// Only the GM demonstration's load timing changes. Its URL, model and content are preserved.
if(path==='fy1/kapitel-9/stralning-moter-materia/stralning-moter-materia.js')out=out.replaceAll(String.raw`class=\"sim-frame\" src=\"demo.html\"`,String.raw`class=\"sim-frame\" data-src=\"demo.html\"`);
return out}
module.exports={edits,applyWording};
