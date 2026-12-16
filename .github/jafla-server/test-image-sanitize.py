import importlib.util
import io
import struct
import zlib
import subprocess
import sys
from pathlib import Path
from PIL import Image, PngImagePlugin

script=Path(__file__).with_name("image-sanitize.py")
spec=importlib.util.spec_from_file_location("image_sanitize",script)
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
count=0

def test(value,name):
    global count
    assert value,name
    count+=1

def reject(data,reason=None,crop=None):
    global count
    try: m.sanitize(data,crop)
    except m.ImageRejected as exc:
        assert reason is None or str(exc)==reason,(reason,str(exc))
        count+=1
        return
    raise AssertionError("Unexpected image acceptance")

def encode(im,fmt="PNG",**kwargs):
    f=io.BytesIO();im.save(f,format=fmt,**kwargs);return f.getvalue()

def decode(data):
    with Image.open(io.BytesIO(data)) as im:
        im.load()
        assert im.format=="PNG" and im.mode=="RGB"
        assert not im.info
        assert not im.getexif()
        return im.copy()

def chunks(data):
    pos=8; names=[]
    while pos<len(data):
        size=struct.unpack(">I",data[pos:pos+4])[0]
        names.append(data[pos+4:pos+8])
        pos+=12+size
    assert pos==len(data)
    return names

marker=b"FAKE_NAME_AND_GPS_METADATA"
im=Image.new("RGB",(32,24),(12,34,56))
pnginfo=PngImagePlugin.PngInfo()
pnginfo.add_text("Author",marker.decode())
pnginfo.add_itxt("XML:com.adobe.xmp",marker.decode())
exif=Image.Exif();exif[315]=marker.decode();exif[270]="SYNTHETIC_TEST"
source=encode(im,pnginfo=pnginfo,exif=exif,icc_profile=marker)+marker
out=m.sanitize(source)
test(marker not in out,"PNG metadata and trailing bytes removed")
test(set(chunks(out))<={b"IHDR",b"IDAT",b"IEND"},"only pixel PNG chunks")
test(decode(out).tobytes()==im.tobytes(),"PNG pixels preserved")
jpeg=encode(im,"JPEG",exif=exif,comment=marker,icc_profile=marker)
out=m.sanitize(jpeg)
test(marker not in out and decode(out).size==im.size,"JPEG metadata removed")
orientation=Image.Exif();orientation[274]=6
rot=Image.new("RGB",(16,24),"white");rot.paste("black",(0,0,8,12))
out=m.sanitize(encode(rot,"JPEG",exif=orientation,quality=100))
test(decode(out).size==(24,16),"EXIF rotation preserved visually")
big_photo=encode(Image.new("RGB",(3024,4032),"white"),"JPEG",exif=exif)
out=m.sanitize(big_photo,private_photo=True)
test(decode(out).size==(960,1280) and marker not in out,"private camera photo is downsized and metadata stripped")
rgba=Image.new("RGBA",(2,2),(255,0,0,0))
out=m.sanitize(encode(rgba))
test(decode(out).getpixel((0,0))==(255,255,255),"transparent pixels flattened")
test(decode(m.sanitize(source,(4,3,14,13))).size==(10,10),"explicit crop")
reject(source,"invalid-crop",(0,0,99,99))
reject(source,"invalid-crop",(0,0,0,3))
reject(source,"invalid-crop",(True,0,3,3))
reject(b"","invalid-input-size")
reject(b"x"*(m.MAX_INPUT+1),"invalid-input-size")
reject(b"<svg xmlns='http://www.w3.org/2000/svg'/>","unsupported-format")
reject(encode(im,"GIF"),"unsupported-format")
reject(encode(im,"WEBP"),"unsupported-format")
reject(b"\x89PNG\r\n\x1a\nhello","invalid-image")
reject(jpeg[:len(jpeg)//2],"invalid-image")
animated=encode(im,save_all=True,append_images=[Image.new("RGB",im.size,"red")],duration=100,loop=0)
reject(animated,"animated-image")
wide=encode(Image.new("RGB",(3001,2)))
reject(wide,"crop-required")
test(decode(m.sanitize(wide,(0,0,3000,2))).size==(3000,2),"crop without downsampling")
# Valid PNG header with huge dimensions; no huge pixel buffer needed.
def chunk(tag,payload):
    return struct.pack(">I",len(payload))+tag+payload+struct.pack(">I",zlib.crc32(tag+payload)&0xffffffff)
oversize=b"\x89PNG\r\n\x1a\n"+chunk(b"IHDR",struct.pack(">IIBBBBB",100000,100000,8,2,0,0,0))+chunk(b"IDAT",b"")+chunk(b"IEND",b"")
reject(oversize)
old=m.MAX_OUTPUT;m.MAX_OUTPUT=10
try:reject(source,"output-too-large")
finally:m.MAX_OUTPUT=old
p=subprocess.run([sys.executable,str(script)],input=source,capture_output=True,timeout=10)
test(p.returncode==0 and not p.stderr and decode(p.stdout).size==im.size,"CLI valid image")
p=subprocess.run([sys.executable,str(script)],input=marker,capture_output=True,timeout=10)
test(p.returncode==2 and not p.stdout and p.stderr==b"unsupported-format\n","CLI rejects without echoing user data")
print("PASS",count,"offline image sanitation assertions; no uploads or AI calls")
