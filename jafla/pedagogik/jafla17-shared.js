/* Shared pilot UI helpers. Loaded after the locally built, bounded J15 runtime. */
function createJafla17Progress(){
 let level=1,streak=0;
 return {
  get level(){return level},
  result(correct,assisted,attempts){
   if(correct&&!assisted&&attempts===1){if(++streak===2){level=Math.min(2,level+1);streak=0}}
   else streak=0;
  },
  lower(){level=Math.max(0,level-1);streak=0},
  challenge(){level=2;streak=0}
 };
}
function Jafla17Keyboard(input,host,refresh,pair=false,physics=false){
 function insert(text,offset=text.length){
  if(input.readOnly)return;
  const start=input.selectionStart??input.value.length,end=input.selectionEnd??start;
  if(input.value.length-(end-start)+text.length>input.maxLength)return;
  input.setRangeText(text,start,end,'end');input.focus();input.setSelectionRange(start+offset,start+offset);refresh();
 }
 function key(label,desc,action){const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('aria-label',desc);b.addEventListener('pointerdown',e=>e.preventDefault());b.addEventListener('click',action);host.append(b)}
 const selected=()=>input.value.slice(input.selectionStart,input.selectionEnd);
 key('a/b','Infoga bråk',()=>{let s=selected();if(s)insert('('+s+')/()',s.length+4);else if((input.selectionStart??0)>0)insert('/()',2);else insert('()/()',1)});
 key('√','Infoga kvadratrot',()=>{let s=selected();if(s)insert('√('+s+')');else insert('√()',2)});
 key('x²','Kvadrera',()=>{let s=selected();insert(s?'('+s+')^2':'^2')});
 if(physics)key('x³','Kubera',()=>{let s=selected();insert(s?'('+s+')^3':'^3')});
 key('10ˣ','Tiopotens',()=>{let at=input.selectionStart??0;insert(at>0?'×10^()':'10^()',at>0?5:4)});
 key('( )','Infoga parenteser',()=>{let s=selected();if(s)insert('('+s+')');else insert('()',1)});
 key('−','Minustecken',()=>insert('−'));key('·','Multiplikation',()=>insert('·'));key(',','Decimaltecken',()=>insert(','));
 if(pair)key(';','Skilj vinklarna åt',()=>insert('; '));
}
// Restricted equation check for nonzero positive density, mass and volume.
// A monomial is represented by its exponents of (rho,m,V); no code evaluation.
// Only products, quotients, parentheses and 1 belong to this particular model.
function Jafla17DensityEquation(raw,goal='m'){
 const expected=[1,-1,1],zero=[0,0,0],symbols={'ρ':[1,0,0],m:[0,1,0],V:[0,0,1],'1':zero};
 const s=String(raw).trim().replace(/rho/gi,'ρ').replace(/[·×*]/g,'*').replace(/÷/g,'/').replace(/\s/g,'');
 if(!s||s.length>120||!/^[-ρmV1()*/=]+$/.test(s)||s.split('=').length!==2)return {status:'unsupported'};
 const parts=s.split('=');
 function parse(p){
  let i=0;
  function atom(){const t=p[i++];if(t==='('){const v=expr();if(p[i++]!==')')throw Error('syntax');return v}if(!(t in symbols))throw Error('syntax');return symbols[t].slice()}
  function expr(){let a=atom(),divided=false;
   while(i<p.length&&p[i]!==')'){
    let op=p[i];if(op==='*'||op==='/'){i++;if(op==='/')divided=true}else if('ρmV1('.includes(op)){if(divided)throw Error('ambiguous');op='*'}else throw Error('syntax');
    const b=atom();a=a.map((v,k)=>v+(op==='/'?-b[k]:b[k]));
   }return a;
  }
  const v=expr();if(i!==p.length)throw Error('syntax');return v;
 }
 try{
  const left=parse(parts[0]),right=parse(parts[1]),d=left.map((n,i)=>n-right[i]);
  if(![1,-1].some(sign=>expected.every((n,i)=>d[i]===sign*n)))return {status:'wrong'};
  const isolated=parts[0]===goal||parts[1]===goal;
  return {status:'correct',isolated};
 }catch{return {status:'unsupported'}}
}
function Jafla17DensitySteps(text,goal='m'){
 const rows=String(text).split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 if(!rows.length||rows.length>12)return {status:'unsupported',line:1};
 for(let i=0;i<rows.length;i++){const r=Jafla17DensityEquation(rows[i],goal);if(r.status!=='correct')return {...r,line:i+1};if(i===rows.length-1)return {...r,line:i+1};}
}
function Jafla17SplitUnit(raw){
 const s=String(raw).trim();
 const units=['kg/dm³','kg/m³','g/cm³','km/h','m/s','cm³','dm³','m³','kg','mg','cm','dm','km','m','g','s'];
 for(const u of units){
  for(const suffix of [u,u.replace(/³/g,'^3')]){
   if(s.endsWith(suffix)){
    const value=s.slice(0,-suffix.length).trim();
    if(value&&/[0-9)²³]$/.test(value))return {value,unit:u};
   }
  }
 }
 return {value:s,unit:''};
}
