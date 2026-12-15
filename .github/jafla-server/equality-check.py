#!/usr/bin/env python3
"""Independent exact equality checks for a restricted polynomial language.
Not equation solving, a proof of an entire solution, or validation of the question.
No eval, sympify, arbitrary functions, or variable denominators.
"""
import ast
import json
import re
import sys
import xml.etree.ElementTree as ET
import sympy as s

SYMBOLS = {name: s.Symbol(name, real=True) for name in ("x", "t", "a", "b", "c", "m", "v", "F", "C")}
def tag(name, text=None, children=()):
    e = ET.Element(name)
    e.text = text
    e.extend(children)
    return e
def row(*children):
    return tag("mrow", children=children)
def parens(e):
    return row(tag("mo", "("), e, tag("mo", ")"))
def parse(raw):
    if not isinstance(raw, str) or not 1 <= len(raw) <= 120:
        raise ValueError()
    raw = raw.strip().replace("−", "-").replace("×", "*").replace("·", "*").replace("^", "**").replace(",", ".")
    if not re.fullmatch(r"[A-Za-z0-9+*/(). \-]+", raw):
        raise ValueError()
    tree = ast.parse(raw, mode="eval")
    if len(list(ast.walk(tree))) > 60:
        raise ValueError()
    def read(n, depth=0):
        if depth > 12:
            raise ValueError()
        if isinstance(n, ast.Constant) and type(n.value) in (int, float):
            text = ast.get_source_segment(raw, n)
            if not text or not re.fullmatch(r"\d{1,8}(?:\.\d{1,8})?", text):
                raise ValueError()
            return s.Rational(text), tag("mn", text.replace(".", ",")), 0
        if isinstance(n, ast.Name) and n.id in SYMBOLS:
            return SYMBOLS[n.id], tag("mi", n.id), 1
        if isinstance(n, ast.UnaryOp) and isinstance(n.op, (ast.UAdd, ast.USub)):
            v, visual, degree = read(n.operand, depth+1)
            return (-v if isinstance(n.op, ast.USub) else v), row(tag("mo", "−" if isinstance(n.op, ast.USub) else "+"), parens(visual) if isinstance(n.operand, ast.BinOp) else visual), degree
        if not isinstance(n, ast.BinOp):
            raise ValueError()
        l, lv, ld = read(n.left, depth+1)
        r, rv, rd = read(n.right, depth+1)
        if isinstance(n.op, ast.Add):
            value, visual, degree = l+r, row(lv, tag("mo","+"), rv), max(ld,rd)
        elif isinstance(n.op, ast.Sub):
            value, visual, degree = l-r, row(lv, tag("mo","−"), parens(rv) if isinstance(n.right,(ast.BinOp,ast.UnaryOp)) else rv), max(ld,rd)
        elif isinstance(n.op, ast.Mult):
            value, visual, degree = l*r, row(parens(lv) if isinstance(n.left,ast.BinOp) else lv, tag("mo","⋅"), parens(rv) if isinstance(n.right,(ast.BinOp,ast.UnaryOp)) else rv), ld+rd
        elif isinstance(n.op, ast.Div):
            if rd != 0 or r.is_zero is not False:
                raise ValueError()
            value, visual, degree = l/r, tag("mfrac",children=(lv,rv)), ld
        elif isinstance(n.op, ast.Pow):
            if not isinstance(n.right,ast.Constant) or type(n.right.value) is not int or not 1 <= n.right.value <= 6 or ld*n.right.value > 12:
                raise ValueError()
            # Bound exact numeric growth before exponentiation.
            if ld == 0 and (abs(l.p).bit_length()+l.q.bit_length())*n.right.value > 512:
                raise ValueError()
            value, visual, degree = l**n.right.value, tag("msup",children=(parens(lv) if isinstance(n.left,(ast.BinOp,ast.UnaryOp)) else lv,rv)), ld*n.right.value
        else:
            raise ValueError()
        if degree > 12 or s.count_ops(value)>100:
            raise ValueError()
        if any(abs(q.p).bit_length()+q.q.bit_length()>512 for q in value.atoms(s.Rational)):
            raise ValueError()
        return value, visual, degree
    return read(tree.body)
def main():
    try:
        raw = sys.stdin.buffer.read(8193)
        if len(raw)>8192:
            raise ValueError()
        req=json.loads(raw)
        if not isinstance(req,list) or not 1<=len(req)<=12:
            raise ValueError()
        results=[]
        for pair in req:
            if not isinstance(pair,dict) or set(pair)!={"left","right"}:
                raise ValueError()
            l,lv,_=parse(pair["left"]);r,rv,_=parse(pair["right"])
            delta=s.Poly(l-r,*SYMBOLS.values())
            if not delta.is_zero:
                print(json.dumps({"status":"mismatch"}))
                return
            math=tag("math",children=(row(lv,tag("mo","="),rv),))
            math.set("xmlns","http://www.w3.org/1998/Math/MathML")
            math.set("display","block")
            results.append(ET.tostring(math,encoding="unicode"))
        print(json.dumps({"status":"match","rows":results,"sympy":s.__version__}))
    except Exception:
        print(json.dumps({"status":"unavailable"}))
if __name__=="__main__":
    main()
