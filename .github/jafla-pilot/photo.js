// Local preparation only. No photo upload, remote OCR, API call or automatic reading.
const el=id=>document.getElementById(id);
let generation=0,prepared=false;
function clearPhoto(message="Inget foto förberett."){
 generation++;prepared=false;el("photo-file").value="";el("photo-canvas").width=1;el("photo-canvas").height=1;el("photo-canvas").hidden=true;el("photo-transcript").value="";el("photo-confirm").checked=false;el("photo-use").disabled=true;el("photo-status").textContent=message;
}
function update(){
 const s=el("photo-transcript").value.trim();
 el("photo-use").disabled=!prepared||!el("photo-synthetic").checked||!el("photo-confirm").checked||!s||/\?|\[oläslig|\[oklar|\[osäker|□|�/iu.test(s)||new TextEncoder().encode(s).length>3000;
}
el("photo-synthetic").addEventListener("change",()=>{clearPhoto();el("photo-file").disabled=!el("photo-synthetic").checked;});
el("photo-file").addEventListener("change",async()=>{
 const file=el("photo-file").files[0],ticket=++generation;
 prepared=false;el("photo-canvas").hidden=true;el("photo-transcript").value="";el("photo-confirm").checked=false;update();
 if(!file||!el("photo-synthetic").checked)return;
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>6*1024*1024){clearPhoto("Välj en JPEG-, PNG- eller WebP-bild på högst 6 MB.");return;}
 el("photo-status").textContent="Förbereder bilden lokalt…";
 let bitmap;
 try{
  bitmap=await createImageBitmap(file);
  if(ticket!==generation)return;
  if(bitmap.width*bitmap.height>40000000||bitmap.width<20||bitmap.height<20)throw Error();
  const scale=Math.min(1,1800/Math.max(bitmap.width,bitmap.height)),canvas=el("photo-canvas");
  canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
  const ctx=canvas.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
  // A new canvas contains pixels, not the original file or EXIF metadata.
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",.92));
  if(ticket!==generation)return;
  if(!blob)throw Error();
  canvas.hidden=false;prepared=true;
  el("photo-status").textContent="Lokal förhandsvisning, "+canvas.width+" × "+canvas.height+" px. Originalfilen har inte skickats. Den omkodade bilden innehåller inga kopierade EXIF-fält. Kontrollera själv läsbarheten.";
  update();
 }catch{if(ticket===generation)clearPhoto("Bilden kunde inte läsas i webbläsaren. Prova en mindre JPEG- eller PNG-bild.");}finally{bitmap?.close();}
});
el("photo-transcript").addEventListener("input",()=>{el("photo-confirm").checked=false;update();});
el("photo-confirm").addEventListener("change",update);
el("photo-clear").addEventListener("click",()=>clearPhoto());
el("photo-use").addEventListener("click",()=>{
 if(el("photo-use").disabled)return;
 el("question").value="Manuellt avläst och kontrollerad syntetisk uträkning:\n"+el("photo-transcript").value.trim()+"\n\nHjälp mig hitta första felaktiga steget.";
 el("synthetic").checked=true;el("question").focus();el("photo-status").textContent="Den bekräftade texten är kopierad till frågefältet. Inget har skickats automatiskt och inget foto lämnar webbläsaren.";
});
