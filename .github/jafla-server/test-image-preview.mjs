import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {chromium,webkit} from "playwright";

const engine=process.env.ENGINE||"chromium",width=Number(process.env.WIDTH||390);
const files={"image-preview.html":"text/html","image-preview.js":"text/javascript","image-preview.css":"text/css"};
const hits=[];
const server=createServer((req,res)=>{
 hits.push(req.method+" "+req.url);
 const name=req.url.slice(1);
 if(req.method!=="GET"||!Object.hasOwn(files,name)){res.writeHead(404);res.end();return}
 res.writeHead(200,{"Content-Type":files[name],"Cache-Control":"no-store"});
 res.end(readFileSync(fileURLToPath(new URL(name,import.meta.url))));
});
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
const origin="http://127.0.0.1:"+server.address().port;
const browser=await ({chromium,webkit})[engine].launch();
let count=0;
const test=(v,n)=>{assert.ok(v,n);count++};
function crc32(buf){let c=0xffffffff;for(const b of buf){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^0xffffffff)>>>0}
function chunk(type,data){const tag=Buffer.from(type),head=Buffer.alloc(4),tail=Buffer.alloc(4);head.writeUInt32BE(data.length);tail.writeUInt32BE(crc32(Buffer.concat([tag,data])));return Buffer.concat([head,tag,data,tail])}
function chunkTypes(bytes){let p=8,list=[];while(p+12<=bytes.length){let n=bytes.readUInt32BE(p);list.push(bytes.toString("ascii",p+4,p+8));p+=n+12}assert.equal(p,bytes.length);return list}
try{
 const context=await browser.newContext({viewport:{width,height:900}});
 const page=await context.newPage(),errors=[],network=[];
 page.on("pageerror",e=>errors.push(String(e)));
 page.on("request",r=>{if(/^https?:/.test(r.url()))network.push(r.url())});
 await context.route("**/*",route=>{const url=route.request().url();return (url.startsWith(origin+"/")||url.startsWith("blob:"+origin+"/"))?route.continue():route.abort()});
 await page.addInitScript(()=>{
  window.testBlobs=[];window.testRevoked=[];
  const create=URL.createObjectURL.bind(URL),revoke=URL.revokeObjectURL.bind(URL);
  URL.createObjectURL=b=>{const url=create(b);window.testBlobs.push({url,blob:b});return url};
  URL.revokeObjectURL=url=>{window.testRevoked.push(url);revoke(url)};
 });
 await page.goto(origin+"/image-preview.html");await page.waitForLoadState("load");
 test(await page.locator("#crop-section").isHidden(),"initial empty state");
 test(await page.locator("#clear").isDisabled(),"initial clear disabled");
 const png=Buffer.from(await page.evaluate(()=>{
  const c=document.createElement("canvas");c.width=160;c.height=120;const x=c.getContext("2d");x.fillStyle="white";x.fillRect(0,0,160,120);x.fillStyle="#000000";x.fillRect(20,10,40,30);x.font="16px sans-serif";x.fillText("x² = 4",70,70);return c.toDataURL("image/png").split(",")[1];
 }),"base64");
 const synthetic=Buffer.concat([png.subarray(0,33),chunk("tEXt",Buffer.from("Author\0SYNTHETIC_PRIVATE_METADATA")),png.subarray(33)]);
 const file=page.locator("#file");
 await file.setInputFiles({name:"synthetic.png",mimeType:"image/png",buffer:synthetic});
 try{await page.locator("#crop-section").waitFor({state:"visible",timeout:8000})}catch(e){throw Error("Crop did not open: "+await page.locator("#status").innerText()+"; source chunks: "+chunkTypes(synthetic).join(",")+"; page errors: "+errors.join("; "))}
 test(await page.locator("#right").inputValue()==="160"&&await page.locator("#bottom").inputValue()==="120","dimensions from actual decoded image");
 const box=await page.locator("#source").boundingBox();
 await page.mouse.move(box.x+box.width/4,box.y+box.height/4);await page.mouse.down();
 await page.mouse.move(box.x+box.width*3/4,box.y+box.height*3/4,{steps:5});await page.mouse.up();
 test(await page.locator("#left").inputValue()==="40"&&await page.locator("#right").inputValue()==="120","direct pointer crop selection");
 await page.locator("#left").fill("20");await page.locator("#top").fill("10");await page.locator("#right").fill("140");await page.locator("#bottom").fill("100");
 await page.locator("#prepare").click();await page.locator("#result-section").waitFor({state:"visible"});
 await page.waitForFunction(()=>document.querySelector("#result").complete&&document.querySelector("#result").naturalWidth>0);
 const result=await page.evaluate(async()=>{
  const entry=window.testBlobs.at(-1),image=document.querySelector("#result");
  const c=document.createElement("canvas");c.width=image.naturalWidth;c.height=image.naturalHeight;const ctx=c.getContext("2d");ctx.drawImage(image,0,0);
  return {bytes:Array.from(new Uint8Array(await entry.blob.arrayBuffer())),w:c.width,h:c.height,pixel:Array.from(ctx.getImageData(1,1,1,1).data)};
 });
 test(result.w===120&&result.h===90,"exact unscaled crop");
 test(result.pixel.join(",")==="0,0,0,255","crop preserves pixels");
 const clean=Buffer.from(result.bytes);
 test(!clean.includes(Buffer.from("SYNTHETIC_PRIVATE_METADATA"))&&chunkTypes(clean).every(x=>["IHDR","IDAT","IEND"].includes(x)),"pixel-only PNG without metadata");
 test(await page.locator("#done").isDisabled(),"confirmation initially blocked");
 await page.locator("#confirm").check();await page.locator("#done").click();
 test((await page.locator("#ready").innerText()).includes("Ingen bild har skickats"),"local confirmation only");
 test(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"no horizontal overflow");
 await page.locator("#left").fill("21");
 test(await page.locator("#result-section").isHidden()&&await page.locator("#done").isDisabled(),"crop edits invalidate confirmation");
 test(await page.evaluate(()=>window.testRevoked.length>=1),"old prepared blob revoked");
 await page.locator("#right").fill("20");test(await page.locator("#prepare").isDisabled(),"invalid crop blocked");
 await page.locator("#reset").click();test(await page.locator("#left").inputValue()==="0","reset crop");
 await page.locator("#clear").click();
 test(await page.locator("#crop-section").isHidden()&&await file.inputValue()==="","clear removes image and file selection");
 test(await page.evaluate(()=>window.testRevoked.length===window.testBlobs.length),"all object URLs released");
 await file.setInputFiles({name:"fake.png",mimeType:"image/png",buffer:Buffer.from("<svg/>")});
 await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("JPEG eller PNG"));
 test(await page.locator("#crop-section").isHidden(),"spoofed file format rejected");
 const header=Buffer.from(png.subarray(16,29));header.writeUInt32BE(50000,0);
 const oversized=Buffer.concat([png.subarray(0,8),chunk("IHDR",header),png.subarray(33)]);
 await file.setInputFiles({name:"huge.png",mimeType:"image/png",buffer:oversized});
 await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("dimensioner"));
 test(await page.locator("#crop-section").isHidden(),"oversize header blocked before decoding");
 const animated=Buffer.concat([png.subarray(0,33),chunk("acTL",Buffer.from([0,0,0,2,0,0,0,0])),png.subarray(33)]);
 await file.setInputFiles({name:"animated.png",mimeType:"image/png",buffer:animated});
 await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("Animerade"));
 test(await page.locator("#crop-section").isHidden(),"animated format blocked");
 test(errors.length===0,"no page errors");
 test(network.every(u=>Object.hasOwn(files,new URL(u).pathname.slice(1)))&&hits.every(h=>h.startsWith("GET /")&&Object.hasOwn(files,h.slice(5))),"no image upload or external HTTP");
 test(await page.evaluate(()=>localStorage.length===0&&sessionStorage.length===0),"no web storage");
 console.log("PASS",count,"local image preview assertions",engine,width);
 await context.close();
}finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
