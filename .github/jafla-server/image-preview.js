"use strict";
(() => {
 const $=id=>document.getElementById(id);
 const ids=["left","top","right","bottom"], edges=ids.map($);
 const cap=12*1024*1024,outputCap=4*1024*1024;
 let source=null,sourceURL=null,resultURL=null,generation=0,prepared=false,busy=false,drag=null;
 const sig=[137,80,78,71,13,10,26,10];
 const fail=msg=>{throw Error(msg)};
 function dimensions(w,h){
  if(!Number.isSafeInteger(w)||!Number.isSafeInteger(h)||w<1||h<1||w>9000||h>9000||w*h>24000000)fail("Bilden har för stora eller ogiltiga dimensioner.");
 }
 function pngChunks(bytes){
  if(!sig.every((v,i)=>bytes[i]===v))fail("Ogiltig PNG.");
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  let p=8,list=[],ended=false;
  while(p+12<=bytes.length){
   const len=view.getUint32(p),end=p+12+len;
   if(end>bytes.length)fail("Skadad PNG.");
   const type=String.fromCharCode(...bytes.subarray(p+4,p+8));
   list.push({type,start:p,end,len});
   if(list.length>10000)fail("För många bildblock.");
   p=end;
   if(type==="IEND"){ended=true;break;}
  }
  if(!ended||p!==bytes.length||list[0]?.type!=="IHDR"||list[0].len!==13||!list.some(c=>c.type==="IDAT")||list.at(-1).len!==0)fail("Skadad eller ofullständig PNG.");
  return list;
 }
 function inspect(bytes){
  const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  if(sig.every((n,i)=>bytes[i]===n)){
   const list=pngChunks(bytes);
   if(list.some(c=>["acTL","fcTL","fdAT"].includes(c.type)))fail("Animerade bilder stöds inte.");
   dimensions(v.getUint32(16),v.getUint32(20));return "image/png";
  }
  if(bytes[0]===255&&bytes[1]===216&&bytes[2]===255){
   let p=2;
   while(p<bytes.length){
    if(bytes[p++]!==255)fail("Skadad JPEG.");
    while(bytes[p]===255)p++;
    const marker=bytes[p++];
    if(marker===217||marker===218||p+2>bytes.length)break;
    const length=v.getUint16(p);
    if(length<2||p+length>bytes.length)fail("Skadad JPEG.");
    if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker)){
     if(length<8)fail("Skadad JPEG.");
     dimensions(v.getUint16(p+5),v.getUint16(p+3));return "image/jpeg";
    }
    p+=length;
   }
   fail("JPEG saknar giltiga dimensioner.");
  }
  fail("Välj JPEG eller PNG. HEIC stöds inte i denna pilot.");
 }
 function clearResult(){
  prepared=false;
  if(resultURL)URL.revokeObjectURL(resultURL);
  resultURL=null;$("result").removeAttribute("src");
  $("result-section").hidden=true;$("confirm").checked=false;$("done").disabled=true;$("ready").textContent="";
 }
 function clearSource(){
  generation++;busy=false;drag=null;clearResult();
  if(sourceURL)URL.revokeObjectURL(sourceURL);sourceURL=null;
  if(source)source.removeAttribute("src");source=null;
  $("source").width=1;$("source").height=1;$("crop-section").hidden=true;
  $("clear").disabled=true;$("prepare").disabled=false;
 }
 function rect(){
  if(!source||edges.some(e=>e.value.trim()===""))return null;
  const [x,y,r,b]=edges.map(e=>Number(e.value));
  if(![x,y,r,b].every(Number.isSafeInteger)||x<0||y<0||r>source.naturalWidth||b>source.naturalHeight||r<=x||b<=y)return null;
  return {x,y,w:r-x,h:b-y};
 }
 function draw(){
  if(!source)return;
  const w=source.naturalWidth,h=source.naturalHeight,scale=Math.min(1,900/w,900/h);
  const c=$("source");c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));
  const ctx=c.getContext("2d");ctx.fillStyle="white";ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(source,0,0,c.width,c.height);
  const r=rect();$("prepare").disabled=!r||busy;
  if(!r){$("dimensions").textContent="Kontrollera beskärningens kanter.";return;}
  const sx=c.width/w,sy=c.height/h,x=r.x*sx,y=r.y*sy,rw=r.w*sx,rh=r.h*sy;
  ctx.fillStyle="rgba(18,34,48,0.42)";
  ctx.fillRect(0,0,c.width,y);ctx.fillRect(0,y+rh,c.width,c.height-y-rh);ctx.fillRect(0,y,x,rh);ctx.fillRect(x+rw,y,c.width-x-rw,rh);
  ctx.strokeStyle="#087ac4";ctx.lineWidth=2;ctx.strokeRect(x,y,rw,rh);
  $("dimensions").textContent=r.w+" × "+r.h+" pixlar behålls.";
 }
 function resetEdges(){
  if(!source)return;const w=source.naturalWidth,h=source.naturalHeight;
  [0,0,w,h].forEach((v,i)=>{edges[i].value=String(v);edges[i].max=String(i%2?h:w)});
  clearResult();draw();
 }
 $("file").addEventListener("change",async()=>{
  const file=$("file").files[0];clearSource();const ticket=generation;
  if(!file){$("status").textContent="Ingen bild vald.";return}
  $("clear").disabled=false;$("status").textContent="Kontrollerar bilden lokalt …";
  try{
   if(file.size<1||file.size>cap)fail("Bilden måste vara högst 12 MiB.");
   const bytes=new Uint8Array(await file.arrayBuffer());if(ticket!==generation)return;
   const mime=inspect(bytes);
   sourceURL=URL.createObjectURL(new Blob([bytes],{type:mime}));
   const im=new Image();im.src=sourceURL;await im.decode();
   if(ticket!==generation)return;
   dimensions(im.naturalWidth,im.naturalHeight);source=im;
   $("crop-section").hidden=false;resetEdges();
   $("status").textContent="Bilden är vald. Ingen bild har skickats.";
  }catch(e){if(ticket===generation){clearSource();$("file").value="";$("status").textContent=e instanceof Error?e.message:"Bilden kunde inte läsas.";}}
 });
 edges.forEach(e=>e.addEventListener("input",()=>{generation++;busy=false;clearResult();draw()}));
 // Pointer selection is an alternative to the exact numeric edge controls.
 const preview=$("source");
 function point(e){
  const b=preview.getBoundingClientRect();
  return {x:Math.max(0,Math.min(source.naturalWidth,Math.round((e.clientX-b.left)*source.naturalWidth/b.width))),
          y:Math.max(0,Math.min(source.naturalHeight,Math.round((e.clientY-b.top)*source.naturalHeight/b.height)))};
 }
 function applyDrag(e){
  if(!drag||drag.id!==e.pointerId||!source)return;
  const p=point(e),a=drag.start;
  const x=Math.min(p.x,a.x),y=Math.min(p.y,a.y),r=Math.max(p.x,a.x),b=Math.max(p.y,a.y);
  if(r<=x||b<=y)return;
  [x,y,r,b].forEach((v,i)=>{edges[i].value=String(v)});
  draw();
 }
 preview.addEventListener("pointerdown",e=>{
  if(!source||e.button!==0||drag)return;
  generation++;busy=false;clearResult();
  drag={id:e.pointerId,start:point(e)};preview.setPointerCapture(e.pointerId);e.preventDefault();
 });
 preview.addEventListener("pointermove",applyDrag);
 preview.addEventListener("pointerup",e=>{applyDrag(e);if(drag?.id===e.pointerId)drag=null});
 preview.addEventListener("pointercancel",()=>{drag=null});
 preview.addEventListener("lostpointercapture",()=>{drag=null});
 $("reset").addEventListener("click",()=>{generation++;busy=false;resetEdges()});
 $("clear").addEventListener("click",()=>{clearSource();$("file").value="";$("status").textContent="Ingen bild vald."});
 $("prepare").addEventListener("click",async()=>{
  const r=rect();if(!r||busy)return;
  clearResult();const ticket=++generation;busy=true;draw();
  try{
   if(r.w>3000||r.h>3000||r.w*r.h>6000000)fail("Beskär mer: högst 3000 pixlar per kant och 6 miljoner pixlar totalt.");
   const c=document.createElement("canvas");c.width=r.w;c.height=r.h;
   const ctx=c.getContext("2d");ctx.fillStyle="white";ctx.fillRect(0,0,r.w,r.h);ctx.drawImage(source,r.x,r.y,r.w,r.h,0,0,r.w,r.h);
   const blob=await new Promise(resolve=>c.toBlob(resolve,"image/png"));c.width=1;c.height=1;
   if(ticket!==generation)return;
   if(!blob)fail("Bilden kunde inte kodas.");
   const bytes=new Uint8Array(await blob.arrayBuffer());if(ticket!==generation)return;
   // Canvas creates fresh pixel data. Explicitly drop all ancillary chunks,
   // including encoder-generated physical resolution and profiles.
   const parts=[bytes.subarray(0,8)];
   for(const chunk of pngChunks(bytes))if(["IHDR","IDAT","IEND"].includes(chunk.type))parts.push(bytes.subarray(chunk.start,chunk.end));
   const clean=new Blob(parts,{type:"image/png"});
   if(clean.size>outputCap)fail("Den färdiga bilden är större än 4 MiB. Beskär mer.");
   resultURL=URL.createObjectURL(clean);$("result").src=resultURL;
   $("output-info").textContent=r.w+" × "+r.h+" pixlar · "+Math.ceil(clean.size/1024)+" KiB · ny PNG utan ursprunglig metadata";
   $("result-section").hidden=false;prepared=true;
   $("status").textContent="Kontrollera den nya bilden nedan.";
  }catch(e){if(ticket===generation)$("status").textContent=e instanceof Error?e.message:"Bilden kunde inte förberedas."}
  finally{if(ticket===generation){busy=false;draw()}}
 });
 $("confirm").addEventListener("change",()=>{$("done").disabled=!prepared||!$("confirm").checked;$("ready").textContent=""});
 $("done").addEventListener("click",()=>{if(prepared&&$("confirm").checked)$("ready").textContent="Lokalt förberedd. Ingen bild har skickats och ingen AI är ansluten."});
 window.addEventListener("pagehide",()=>{clearSource();$("file").value=""});
})();
