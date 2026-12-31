"""Compare direct static lesson resources against a Git revision."""
import gzip
import posixpath
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


class Resources(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("script", "img") and a.get("src"):
            self.urls.append(a["src"])
        if tag == "link" and a.get("rel") == "stylesheet" and a.get("href"):
            self.urls.append(a["href"])


def previous(base, path):
    result = subprocess.run(["git", "show", base + ":" + path], capture_output=True)
    return result.stdout if result.returncode == 0 else b""


def sizes(files):
    return sum(map(len, files)), sum(len(gzip.compress(f, mtime=0)) for f in files if f)


if len(sys.argv) != 2:
    sys.exit("Ange en basrevision.")

for index in (
    "fy1/kapitel-2/si-systemet/index.html",
    "fy1/kapitel-2/densitet/index.html",
    "mato1c/kapitel-4/exakta-trigonometriska-varden/index.html",
):
    parser = Resources()
    parser.feed(Path(index).read_text())
    paths = [index]
    for url in parser.urls:
        part = urlsplit(url)
        if part.scheme or part.netloc or not part.path:
            continue
        path = posixpath.normpath(posixpath.join(posixpath.dirname(index), unquote(part.path)))
        if Path(path).is_file() and path not in paths:
            paths.append(path)
    before = sizes([previous(sys.argv[1], p) for p in paths])
    after = sizes([Path(p).read_bytes() for p in paths])
    print(index, "resurser", len(paths), "rå/gzip före", before, "efter", after)
