"""Bounded general expression AST, exact checks and computations.
No user-code evaluation, implicit cancellation of uncertain domains, or dsolve.
Real analytic expressions must be defined and smooth on the whole real line.
"""
import re
import sympy as s
import xml.etree.ElementTree as ET
SYMBOLS={n:s.Symbol(n,real=True) for n in ("x","t","a","b","c","m","v","F","C","D","r","p","y")}
def tag(name,text=None,children=()):
    e=ET.Element(name)
    e.text=text
    e.extend(children)
    return e
def row(*children): return tag("mrow",children=children)
def parens(e): return row(tag("mo","("),e,tag("mo",")"))
def eq(a,b): return row(a,tag("mo","="),b)
def parse(root,domain):
    if domain not in ("real","complex"): raise ValueError()
    nodes=0
    def read(n,depth=0):
        nonlocal nodes
        nodes+=1
        if not isinstance(n,dict) or nodes>80 or depth>12: raise ValueError()
        op=n.get("op")
        def shape(*keys):
            if set(n)!=set(keys)|{"op"}: raise ValueError()
        if op in ("x","p"):
            shape()
            value,visual=SYMBOLS[op],tag("mi",op)
        elif op=="symbol":
            shape("name")
            value,visual=SYMBOLS[n["name"]],tag("mi",n["name"])
        elif op=="number":
            shape("value")
            v=n["value"]
            if not isinstance(v,str) or not re.fullmatch(r"-?(?:0|[1-9]\d{0,7})(?:\.\d{1,8})?",v): raise ValueError()
            value=s.Rational(v)
            visual=tag("mn",v.replace(".",",")) if not v.startswith("-") else row(tag("mo","−"),tag("mn",v[1:].replace(".",",")))
        elif op=="constant":
            shape("name")
            if n["name"] not in ("pi","e","i") or n["name"]=="i" and domain!="complex": raise ValueError()
            value={"pi":s.pi,"e":s.E,"i":s.I}[n["name"]]
            visual=tag("mi",{"pi":"π","e":"e","i":"i"}[n["name"]])
        elif op in ("add","sub","mul","div"):
            shape("left","right")
            a,av=read(n["left"],depth+1)
            b,bv=read(n["right"],depth+1)
            if op=="div":
                if b.is_zero is not False: raise ValueError()
                value,visual=a/b,tag("mfrac",children=(av,bv))
            else:
                value={"add":lambda:a+b,"sub":lambda:a-b,"mul":lambda:a*b}[op]()
                visual=row(parens(av),tag("mo",{"add":"+","sub":"−","mul":"⋅"}[op]),parens(bv))
        elif op=="pow":
            shape("base","exponent")
            a,av=read(n["base"],depth+1)
            k=n["exponent"]
            if type(k) is not int or not -40<=k<=40 or a.free_symbols and abs(k)>8: raise ValueError()
            if k<=0 and a.is_zero is not False: raise ValueError()
            if a.is_Rational and (abs(a.p).bit_length()+a.q.bit_length())*abs(k)>512: raise ValueError()
            value,visual=a**k,tag("msup",children=(parens(av),tag("mn",str(k).replace("-","−"))))
        elif op in ("sqrt","ln","exp","sin","cos","tan","conjugate","abs"):
            shape("arg")
            a,av=read(n["arg"],depth+1)
            if op=="sqrt":
                if a.free_symbols and a.is_positive is not True or not a.free_symbols and a.is_nonnegative is not True: raise ValueError()
                value,visual=s.sqrt(a),tag("msqrt",children=(av,))
            elif op=="ln":
                if a.is_positive is not True: raise ValueError()
                value,visual=s.log(a),row(tag("mi","ln"),parens(av))
            elif op=="exp":
                value,visual=s.exp(a),tag("msup",children=(tag("mi","e"),av))
            elif op in ("sin","cos","tan"):
                if a.is_real is not True or op=="tan" and s.cos(a).is_zero is not False: raise ValueError()
                value,visual={"sin":s.sin,"cos":s.cos,"tan":s.tan}[op](a),row(tag("mi",op),parens(av))
            elif op=="conjugate":
                value,visual=s.conjugate(a),tag("mover",children=(av,tag("mo","¯")))
            else:
                if a.free_symbols and domain=="real": raise ValueError()
                value,visual=s.Abs(a),row(tag("mo","|"),av,tag("mo","|"))
        else: raise ValueError()
        if value.has(s.zoo,s.oo,-s.oo,s.nan) or domain=="real" and value.is_real is not True or s.count_ops(value)>160: raise ValueError()
        if any(abs(q.p).bit_length()+q.q.bit_length()>512 for q in value.atoms(s.Rational)): raise ValueError()
        return value,visual
    return read(root)
def zero(v):
    v=s.simplify(v)
    if v==0 or v.is_zero is True: return True
    if v.is_zero is False: return False
    # Exact counterexample may refute identity; samples never establish one.
    if v.free_symbols:
        for x in (0,1,-1,2):
            q=s.simplify(v.subs({sym:x for sym in v.free_symbols}))
            if q.is_finite is True and q.is_zero is False: return False
    raise ValueError()
def require_vars(v,allowed):
    if not v.free_symbols.issubset(set(allowed)): raise ValueError()
def variable(p):
    v=SYMBOLS.get(p.get("variable"))
    if v not in (SYMBOLS["x"],SYMBOLS["t"],SYMBOLS["r"]): raise ValueError()
    return v
def ode_terms(p,domain,v):
    if domain!="real" or not isinstance(p["coefficients"],list) or len(p["coefficients"]) not in (2,3): raise ValueError()
    coeff=[parse(c,domain) for c in p["coefficients"]]
    if any(c.free_symbols for c,_ in coeff) or coeff[-1][0].is_zero is not False: raise ValueError()
    rhs,rhsv=parse(p["rhs"],domain)
    y,yv=parse(p["candidate"],domain)
    require_vars(rhs,[v]); require_vars(y,[v,SYMBOLS["C"],SYMBOLS["D"]])
    residual=sum(c*s.diff(y,v,j) for j,(c,_) in enumerate(coeff))-rhs
    terms=[]
    for j in reversed(range(len(coeff))):
        c,cv=coeff[j]
        if c==0: continue
        if terms: terms.append(tag("mo","+"))
        terms.extend((parens(cv),tag("mi","y"+"′"*j)))
    return residual,y,yv,eq(row(*terms),rhsv)
def check(p):
    d,o=p.get("domain"),p.get("operation")
    if d not in ("real","complex"): raise ValueError()
    base={"kind","operation","domain"}
    if o=="identity" and set(p)==base|{"left","right"}:
        a,av=parse(p["left"],d); b,bv=parse(p["right"],d)
        return zero(a-b),eq(av,bv)
    v=variable(p)
    base=base|{"variable"}
    if o in ("derivative","primitive","integral") and d=="real" and set(p)==base|{"expression","result"}|({"lower","upper"} if o=="integral" else set()):
        e,ev=parse(p["expression"],d); r,rv=parse(p["result"],d)
        require_vars(e,[v]); require_vars(r,[v,SYMBOLS["C"]] if o=="primitive" else [v] if o=="derivative" else [])
        vi=tag("mi",str(v))
        deriv=lambda z:row(tag("mfrac",children=(tag("mi","d"),row(tag("mi","d"),vi))),parens(z))
        if o=="derivative": return zero(s.diff(e,v)-r),eq(deriv(ev),rv)
        if o=="primitive": return zero(s.diff(r,v)-e),eq(deriv(rv),ev)
        a,av=parse(p["lower"],d); b,bv=parse(p["upper"],d)
        if a.free_symbols or b.free_symbols: raise ValueError()
        z=s.integrate(e,(v,a,b))
        if z.has(s.Integral) or z.is_finite is not True: raise ValueError()
        return zero(z-r),eq(row(tag("msubsup",children=(tag("mo","∫"),av,bv)),ev,tag("mi","d"),vi),rv)
    if o=="roots" and set(p)==base|{"left","right","roots"}:
        l,lv=parse(p["left"],"real"); r,rv=parse(p["right"],"real")
        require_vars(l,[v]); require_vars(r,[v])
        poly=s.Poly(l-r,v,domain=s.QQ)
        if poly.is_zero or poly.degree()>6 or not isinstance(p["roots"],list) or len(p["roots"])>6: raise ValueError()
        count=int(poly.sqf_part().count_roots(-s.oo,s.oo)) if d=="real" else int(poly.sqf_part().degree())
        seen=[]; visuals=[]; match=len(p["roots"])==count
        for raw in p["roots"]:
            root,m=parse(raw,d)
            if root.free_symbols or root.is_finite is not True: raise ValueError()
            if any(zero(root-old) for old in seen) or not zero(poly.eval(root)): match=False
            seen.append(root)
            if visuals: visuals.append(tag("mo",","))
            visuals.append(m)
        return match,row(eq(lv,rv),tag("mo","⇔"),tag("mi",str(v)),tag("mo","∈"),tag("mo","{"),*visuals,tag("mo","}"))
    if o=="ode" and set(p)==base|{"coefficients","rhs","candidate","conditions"}:
        residual,y,yv,ev=ode_terms(p,d,v)
        conditions=p["conditions"]
        if not isinstance(conditions,list) or len(conditions)>2: raise ValueError()
        match=zero(residual)
        rows=[eq(tag("mi","y"),yv),ev]
        for c in conditions:
            if not isinstance(c,dict) or set(c)!={"order","at","value"} or type(c["order"]) is not int or not 0<=c["order"]<len(p["coefficients"])-1: raise ValueError()
            at,av=parse(c["at"],d); val,vv=parse(c["value"],d)
            if at.free_symbols or val.free_symbols: raise ValueError()
            match=zero(s.diff(y,v,c["order"]).subs(v,at)-val) and match
            rows.append(eq(row(tag("mi","y"+"′"*c["order"]),parens(av)),vv))
        return match,tag("mtable",children=tuple(tag("mtr",children=(tag("mtd",children=(r,)),)) for r in rows))
    raise ValueError()
def compute(p):
    d,o=p.get("domain"),p.get("operation")
    if d not in ("real","complex"): raise ValueError()
    base={"kind","operation","domain"}
    if o=="evaluate" and set(p)==base|{"expression"}:
        val,_=parse(p["expression"],d)
        if val.free_symbols: raise ValueError()
        result=s.simplify(val)
    else:
        v=variable(p); base=base|{"variable"}
        if o=="ode-residual" and set(p)==base|{"coefficients","rhs","candidate"}:
            result=s.simplify(ode_terms(p,d,v)[0])
        elif o in ("differentiate","antiderivative","integrate") and d=="real" and set(p)==base|{"expression"}|({"lower","upper"} if o=="integrate" else set()):
            val,_=parse(p["expression"],d); require_vars(val,[v])
            if o=="differentiate": result=s.diff(val,v)
            elif o=="antiderivative": result=s.integrate(val,v)
            else:
                a,_=parse(p["lower"],d); b,_=parse(p["upper"],d)
                if a.free_symbols or b.free_symbols: raise ValueError()
                result=s.integrate(val,(v,a,b))
        else: raise ValueError()
    if result.has(s.Integral,s.Derivative,s.zoo,s.oo,-s.oo,s.nan) or s.count_ops(result)>200 or len(s.sstr(result))>1000: raise ValueError()
    return {"kind":"symbolic-compute","exact":s.sstr(result)}
