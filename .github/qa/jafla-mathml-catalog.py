"""Kontrollera MathML-strukturen i samtliga registrerade lektionssidor."""
from html.parser import HTMLParser
from pathlib import Path
import json
import sys


class MathMLCheck(HTMLParser):
    arity = {"mfrac": 2, "msup": 2, "msub": 2, "msubsup": 3,
             "mroot": 2, "mover": 2, "munder": 2, "munderover": 3}

    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.stack = []
        self.errors = []
        self.count = 0

    def handle_starttag(self, tag, attrs):
        if tag == "math":
            self.count += 1
        if tag == "math" or self.stack:
            if self.stack:
                self.stack[-1][1] += 1
            self.stack.append([tag, 0, self.getpos()[0]])

    def handle_startendtag(self, tag, attrs):
        if self.stack:
            self.stack[-1][1] += 1

    def handle_endtag(self, tag):
        if not self.stack:
            return
        if self.stack[-1][0] != tag:
            self.errors.append(f"rad {self.getpos()[0]}: </{tag}> efter <{self.stack[-1][0]}>")
            return
        name, children, line = self.stack.pop()
        if name in self.arity and children != self.arity[name]:
            self.errors.append(f"rad {line}: {name} har {children} delar")


lessons = json.loads(Path("jafla/kunskap/catalog.json").read_text())["lessons"]
total = 0
failures = []
for lesson in lessons:
    path = lesson["path"]
    check = MathMLCheck()
    check.feed(Path(path).read_text())
    check.close()
    total += check.count
    if check.stack:
        check.errors.append(f"oavslutat <{check.stack[-1][0]}>")
    failures.extend(f"{path}: {error}" for error in check.errors)
if failures:
    print("\n".join(failures), file=sys.stderr)
    sys.exit(1)
print(f"PASS {len(lessons)} lektioner, {total} MathML-uttryck")
