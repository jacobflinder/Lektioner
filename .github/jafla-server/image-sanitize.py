#!/usr/bin/env python3
"""Offline image preparation. Does not upload, persist, identify people or perform OCR.
Input via stdin: original image bytes (JPEG/PNG only). Output: newly encoded PNG.
CLI is intended for synthetic teacher-pilot tests, not a public upload endpoint.
"""
import io
import sys
import warnings
from PIL import Image, ImageOps, ImageFile

MAX_INPUT = 12 * 1024 * 1024
MAX_PIXELS = 24_000_000
MAX_EDGE = 9000
MAX_OUTPUT = 4 * 1024 * 1024
Image.MAX_IMAGE_PIXELS = MAX_PIXELS
ImageFile.LOAD_TRUNCATED_IMAGES = False

class ImageRejected(ValueError):
    pass

def sanitize(data, crop=None, private_photo=False):
    if not isinstance(data, bytes) or not 1 <= len(data) <= MAX_INPUT:
        raise ImageRejected("invalid-input-size")
    # Never trust a browser-supplied filename or MIME type.
    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        expected = "PNG"
    elif data.startswith(b"\xff\xd8\xff"):
        expected = "JPEG"
    else:
        raise ImageRejected("unsupported-format")
    try:
        with warnings.catch_warnings():
            warnings.simplefilter("error", Image.DecompressionBombWarning)
            with Image.open(io.BytesIO(data), formats=[expected]) as probe:
                w, h = probe.size
                if probe.format != expected or w < 1 or h < 1 or max(w,h)>MAX_EDGE or w*h>MAX_PIXELS:
                    raise ImageRejected("invalid-dimensions")
                if getattr(probe,"n_frames",1)!=1:
                    raise ImageRejected("animated-image")
                probe.verify()
            with Image.open(io.BytesIO(data), formats=[expected]) as im:
                im.load()
                oriented = ImageOps.exif_transpose(im)
                if crop is not None:
                    if not isinstance(crop,(list,tuple)) or len(crop)!=4 or any(type(v) is not int for v in crop):
                        raise ImageRejected("invalid-crop")
                    x1,y1,x2,y2=crop
                    if not (0<=x1<x2<=oriented.width and 0<=y1<y2<=oriented.height):
                        raise ImageRejected("invalid-crop")
                    oriented=oriented.crop(crop)
                if private_photo:
                    oriented.thumbnail((1280, 1280), Image.Resampling.LANCZOS)
                elif max(oriented.size)>3000 or oriented.width*oriented.height>6_000_000:
                    raise ImageRejected("crop-required")
                # Reconstruct pixels on a new opaque RGB image. Never copy .info,
                # ICC profiles, EXIF, XMP, text chunks, or trailing original bytes.
                rgba=oriented.convert("RGBA")
                clean=Image.new("RGB",rgba.size,"white")
                clean.paste(rgba,(0,0),rgba.getchannel("A"))
                out=io.BytesIO()
                clean.save(out,format="PNG",compress_level=6)
                result=out.getvalue()
                if len(result)>MAX_OUTPUT:
                    raise ImageRejected("output-too-large")
                return result
    except ImageRejected:
        raise
    except (OSError,ValueError,SyntaxError,Image.DecompressionBombError,Image.DecompressionBombWarning) as exc:
        raise ImageRejected("invalid-image") from None

if __name__=="__main__":
    try:
        if sys.argv[1:] not in ([], ["--private-photo"]):
            raise ImageRejected("invalid-mode")
        result=sanitize(sys.stdin.buffer.read(MAX_INPUT+1), private_photo=bool(sys.argv[1:]))
        sys.stdout.buffer.write(result)
    except ImageRejected as exc:
        # Fixed category only; never echo file contents, names or metadata.
        sys.stderr.write(str(exc)+"\n")
        sys.exit(2)
