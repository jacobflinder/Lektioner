/* Independent, experimental CortexJS compatibility gate. No publication. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const {createCasCandidate}=await import(pathToFileURL(path.resolve(process.argv[2])).href);
const E=vm.runInNewContext(fs.readFileSync('jafla/pedagogik/jafla15-runtime.js','utf8')+'\ncreateJafla15()');
const C=createCasCandidate();
function compare(a,b){try{return C.compare(E.parseTree(a),E.parseTree(b),E.mathJSON)}catch{return 'unsupported'}}
for(const [a,b] of [
 ['1/√2','√2/2'],['2(3+4)','14'],['-0,8/-0,6','4/3'],['sqrt(8)','2sqrt(2)'],
 ['2e-3','0,002'],['-2^2','-4'],['(-2)^2','4'],['2×10^(-3)','0,002'],
 ['√(1/2)','√2/2'],['2³','8'],['2^−3','1/8'],['(2)(3)','6'],
 ['1/(2√2)','√2/4'],['sqrt(2)+sqrt(3)-sqrt(3)','sqrt(2)'],
 ['(sqrt(2)+sqrt(3))*(sqrt(2)-sqrt(3))','-1']
])assert.equal(compare(a,b),'equal',a+' = '+b);
for(const [a,b] of [['1/0','0'],['0*(1/0)','0'],['0^0','1'],['sqrt(-1)','1'],
 ['1/2√2','√2/2'],['0,707','sqrt(2)/2'],['sqrt(2)+0,00000001','sqrt(2)'],
 ['1/3','0,333333333333333333333333333333'],['x+1','2'],['alert(1)','0']])
 assert.notEqual(compare(a,b),'equal',a+' must not be approved');
const values=new Set();
// The CAS adapter accepts one arithmetic expression. A solution set is checked
// by the lesson's dedicated pair validator, not sent to the scalar CAS parser.
let pairs=0;
for(const [kind,mapping] of Object.entries(E.map))for(const i of Object.keys(mapping))for(let j=0;j<12;j++)for(const level of [0,1,2]){
 const q=E.make(kind,+i,j,level);
 if(q.pairAngles){
  const parts=q.expected.split(';');
  assert.equal(parts.length,2);
  assert.equal(E.assess(q,parts.slice().reverse().join(';')).status,'correct');
  assert.equal(E.assess(q,parts[0]).status,'wrong');
  assert.equal(compare(q.expected,q.expected),'unsupported');
  parts.forEach(x=>values.add(x.trim()));pairs++;
 }else values.add(q.expected);
}
for(const a of values){
 assert.equal(compare(a,'('+a+')+0'),'equal','generator compatibility: '+a);
 assert.notEqual(compare(a,'('+a+')+1'),'equal','false equality: '+a);
}
console.log(JSON.stringify({status:'PASS',distinctExpectedValues:values.size,solutionPairsCheckedSeparately:pairs,scope:'Compatibility of bounded arithmetic and exact equivalence; not independent verification of all pedagogical answers.'},null,2));
