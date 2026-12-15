#!/usr/bin/env python3
"""Independent exact equality checks for restricted polynomial and structured symbolic languages.
Includes bounded univariate polynomial real-solution-set and calculus checks.
Not a proof of an entire solution or validation of the question.
No eval, sympify or arbitrary functions. Symbolic denominators require a proven nonzero value.
"""
import ast
import json
import re
import sys
import xml.etree.ElementTree as ET
import sympy as s
import symbolic_operations as symbolic
from figure_checks import check as check_figure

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
def expression_symbols(v, allowed):
    if not v.free_symbols.issubset(set(allowed)):
        raise ValueError()

def relation(left, right):
    return row(left, tag("mo", "="), right)

def parsed_eq(pair, variable):
    if not isinstance(pair, dict) or set(pair) != {"left", "right"}:
        raise ValueError()
    l, lv, _ = parse(pair["left"])
    r, rv, _ = parse(pair["right"])
    expression_symbols(l, [variable])
    expression_symbols(r, [variable])
    p = s.Poly(l-r, variable, domain=s.QQ)
    if not p.is_zero and p.degree() > 6:
        raise ValueError()
    return p, relation(lv, rv)

def real_count(p):
    # Exact Sturm count via SymPy, distinct real roots, including repeated-root cases.
    if p.is_zero:
        return None
    if p.degree() == 0:
        return 0
    return int(p.sqf_part().count_roots(-s.oo, s.oo))

def check_row(pair):
    if not isinstance(pair, dict):
        raise ValueError()
    if pair.get("kind")=="symbolic":
        return symbolic.check(pair)
    if set(pair) == {"left", "right"}:
        l, lv, _ = parse(pair["left"])
        r, rv, _ = parse(pair["right"])
        return s.Poly(l-r,*SYMBOLS.values()).is_zero, relation(lv,rv)
    kind = pair.get("kind")
    variable = SYMBOLS.get(pair.get("variable"))
    if variable not in (SYMBOLS["x"],SYMBOLS["t"]):
        raise ValueError()
    vi = tag("mi",str(variable))
    if kind == "equivalent" and set(pair) == {"kind","variable","before","after"}:
        p, pv = parsed_eq(pair["before"],variable)
        q, qv = parsed_eq(pair["after"],variable)
        np,nq=real_count(p),real_count(q)
        # Equality of solution sets over the reals, not just numerical samples.
        match = (np is None and nq is None) or (np is not None and nq is not None and np == nq == real_count(s.gcd(p,q)))
        return match, row(pv,tag("mo","⇔"),qv)
    if kind == "solutions" and set(pair) == {"kind","variable","equation","roots"}:
        p,pv=parsed_eq(pair["equation"],variable)
        if p.is_zero or not isinstance(pair["roots"],list) or len(pair["roots"])>6:
            raise ValueError()
        roots=[]
        visuals=[]
        for raw in pair["roots"]:
            v,m,_=parse(raw)
            if v.is_Rational is not True:
                raise ValueError()
            roots.append(v)
            visuals.append(m)
        match=len(set(roots))==len(roots)==real_count(p) and all(p.eval(v)==0 for v in roots)
        children=[]
        for i,m in enumerate(visuals):
            if i:
                children.append(tag("mo",","))
            children.append(m)
        return match,row(pv,tag("mo","⇔"),vi,tag("mo","∈"),tag("mo","{"),*children,tag("mo","}"))
    if kind in ("derivative","primitive") and set(pair)=={"kind","variable","expression","result"}:
        e,ev,_=parse(pair["expression"])
        r,rv,_=parse(pair["result"])
        expression_symbols(e,[variable])
        expression_symbols(r,[variable,SYMBOLS["C"]] if kind=="primitive" else [variable])
        if kind=="derivative":
            match=s.Poly(s.diff(e,variable)-r,*SYMBOLS.values()).is_zero
            return match,relation(row(tag("mfrac",children=(tag("mi","d"),row(tag("mi","d"),vi))),parens(ev)),rv)
        match=s.Poly(s.diff(r,variable)-e,*SYMBOLS.values()).is_zero
        # A primitive is checked by differentiation; do not imply that +C was proved
        # necessary or present in a specific teacher's chosen notation.
        return match,relation(row(tag("mfrac",children=(tag("mi","d"),row(tag("mi","d"),vi))),parens(rv)),ev)
    if kind=="definite-integral" and set(pair)=={"kind","variable","expression","lower","upper","result"}:
        e,ev,_=parse(pair["expression"])
        a,av,_=parse(pair["lower"])
        b,bv,_=parse(pair["upper"])
        r,rv,_=parse(pair["result"])
        expression_symbols(e,[variable])
        if any(v.is_Rational is not True for v in (a,b,r)):
            raise ValueError()
        match=s.integrate(e,(variable,a,b))==r
        return match,relation(row(tag("msubsup",children=(tag("mo","∫"),av,bv)),ev,tag("mi","d"),vi),rv)
    raise ValueError()

def computed(request):
    if not isinstance(request,dict):
        raise ValueError()
    kind=request.get("kind")
    if kind=="symbolic-compute":
        return symbolic.compute(request)
    if kind in ("evaluate","expand") and set(request)=={"kind","expression"}:
        value,_,_=parse(request["expression"])
        if kind=="evaluate" and value.is_Rational is not True:
            raise ValueError()
        result=s.expand(value) if kind=="expand" else value
        exact=s.sstr(result)
        if len(exact)>1000:
            raise ValueError()
        return {"kind":kind,"exact":exact}
    variable=SYMBOLS.get(request.get("variable"))
    if variable not in (SYMBOLS["x"],SYMBOLS["t"]):
        raise ValueError()
    if kind in ("differentiate","antiderivative") and set(request)=={"kind","variable","expression"}:
        value,_,_=parse(request["expression"])
        expression_symbols(value,[variable])
        result=s.diff(value,variable) if kind=="differentiate" else s.integrate(value,variable)
        exact=s.sstr(result)
        if len(exact)>1000:
            raise ValueError()
        return {"kind":kind,"exact":exact}
    if kind=="integrate" and set(request)=={"kind","variable","expression","lower","upper"}:
        value,_,_=parse(request["expression"])
        expression_symbols(value,[variable])
        a,_,_=parse(request["lower"])
        b,_,_=parse(request["upper"])
        if a.is_Rational is not True or b.is_Rational is not True:
            raise ValueError()
        result=s.integrate(value,(variable,a,b))
        if result.is_Rational is not True or len(s.sstr(result))>1000:
            raise ValueError()
        return {"kind":kind,"exact":s.sstr(result)}
    if kind=="solve-real" and set(request)=={"kind","variable","equation"}:
        p,_=parsed_eq(request["equation"],variable)
        if p.is_zero:
            return {"kind":kind,"allReals":True,"roots":[]}
        roots=[s.sstr(v) for v in dict.fromkeys(p.real_roots())] if p.degree()>0 else []
        if len(roots)>6 or any(len(v)>300 for v in roots):
            raise ValueError()
        return {"kind":kind,"allReals":False,"roots":roots}
    raise ValueError()

def main():
    try:
        raw = sys.stdin.buffer.read(8193)
        if len(raw)>8192:
            raise ValueError()
        req=json.loads(raw)
        if isinstance(req,dict):
            if set(req)=={"mode","spec","result"} and req["mode"]=="figure":
                print(json.dumps({"status":check_figure(req["spec"],req["result"]),"sympy":s.__version__}))
                return
            if set(req)!={"mode","requests"} or req["mode"]!="compute" or not isinstance(req["requests"],list) or not 1<=len(req["requests"])<=3:
                raise ValueError()
            print(json.dumps({"status":"computed","results":[computed(q) for q in req["requests"]],"sympy":s.__version__}))
            return
        if not isinstance(req,list) or not 1<=len(req)<=12:
            raise ValueError()
        results=[]
        for pair in req:
            match,visual=check_row(pair)
            if not match:
                print(json.dumps({"status":"mismatch"}))
                return
            math=tag("math",children=(visual,))
            math.set("xmlns","http://www.w3.org/1998/Math/MathML")
            math.set("display","block")
            results.append(ET.tostring(math,encoding="unicode"))
        print(json.dumps({"status":"match","rows":results,"sympy":s.__version__}))
    except Exception:
        print(json.dumps({"status":"unavailable"}))
if __name__=="__main__":
    main()
