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
function Jafla17Keyboard(input,host,refresh,pair=false){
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
 key('x³','Kubera',()=>{let s=selected();insert(s?'('+s+')^3':'^3')});
 key('10ˣ','Tiopotens',()=>{let at=input.selectionStart??0;insert(at>0?'×10^()':'10^()',at>0?5:4)});
 key('( )','Infoga parenteser',()=>{let s=selected();if(s)insert('('+s+')');else insert('()',1)});
 key('−','Minustecken',()=>insert('−'));key('·','Multiplikation',()=>insert('·'));key(',','Decimaltecken',()=>insert(','));
 if(pair)key(';','Skilj vinklarna åt',()=>insert('; '));
}
