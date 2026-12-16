"""Independent bounded result checks; no renderer, eval or model authority."""
import math
import re
import sympy as s

class Mismatch(Exception):
    pass

def require(v):
    if not v:
        raise ValueError("invalid bounded data")

def agree(v):
    if not v:
        raise Mismatch()

def integer(v, lo=-10**15, hi=10**15):
    require(type(v) is int and lo <= v <= hi)
    return s.Integer(v)

def rational(v):
    require(type(v) is str and len(v)<=120 and re.fullmatch(r"-?\d+(?:/\d+|\.\d+)?",v))
    return s.Rational(v)

def pair(v, lo=-720, hi=720, den=360):
    require(type(v) is list and len(v)==2)
    return integer(v[0],lo,hi)/integer(v[1],1,den)

def radical(v):
    require(type(v) is dict and set(v)=={"coefficient","radicand"})
    return rational(v["coefficient"])*s.sqrt(integer(v["radicand"],1,10**12))

def exact(actual, expected):
    agree(s.simplify(actual-expected)==0)

def approximate(actual, expected, scale=1):
    require(type(actual) in (int,float) and math.isfinite(actual))
    target=float(expected.evalf(25))
    agree(math.isfinite(target) and abs(actual-target)<=1e-10*max(1,abs(target),float(scale)))

def integral(spec, result):
    x=s.Symbol("x",real=True)
    def poly(coeffs):
        require(type(coeffs) is list and len(coeffs)==3)
        return sum(integer(c,-10000,10000)*x**i for i,c in enumerate(coeffs))
    f=poly(spec["coefficients"])
    if spec["kind"]=="area-between":
        f-=poly(spec["lowerCoefficients"])
    lo,hi=[integer(t,-10000,10000) for t in spec["interval"]]
    require(lo<hi)
    r=result["integral"]
    exact(integer(r["numerator"])/integer(r["denominator"],1),s.integrate(f,(x,lo,hi)))

def circuit(spec, result):
    leaves=0
    def tree(v,depth=1):
        nonlocal leaves
        require(depth<=4 and type(v) is dict)
        t=v["type"]
        if t=="resistor":
            require(set(v)=={"type","ohms"})
            leaves+=1
            require(leaves<=4)
            return (t,integer(v["ohms"],1,10**9),[])
        require(t in ("series","parallel") and set(v)=={"type","children"})
        require(type(v["children"]) is list and 2<=len(v["children"])<=4)
        children=[tree(c,depth+1) for c in v["children"]]
        resistance=sum(c[1] for c in children) if t=="series" else 1/sum(1/c[1] for c in children)
        return (t,resistance,children)
    def check(node,actual,voltage):
        t,r,children=node
        agree(actual["type"]==t)
        current=voltage/r
        for key,value in (("resistance",r),("voltage",voltage),("current",current)):
            exact(rational(actual["exact"][key]),value)
            approximate(actual[key],value)
        a=actual.get("children",[])
        agree(type(a) is list and len(a)==len(children))
        for child,sub in zip(children,a):
            check(child,sub,current*child[1] if t=="series" else voltage)
    voltage=rational(spec["voltage"])
    require(0<voltage<=100)
    check(tree(spec["network"]),result,voltage)

def complex_plane(spec,result):
    op=spec["operation"]
    def point(v,x,y,r):
        approximate(v["x"],x,r)
        approximate(v["y"],y,r)
        approximate(v["radius"],r)
    if op=="rotate-i":
        a,b=[integer(v,-100,100) for v in spec["rect"]]
        z=a+s.I*b
        for key,w in (("original",z),("rotatedCCW",s.I*z),("rotatedCW",z/s.I)):
            point(result[key],s.re(w),s.im(w),s.Abs(w))
        return
    unit=spec["unit"]
    require(unit in ("pi","deg"))
    turn=s.Integer(2 if unit=="pi" else 360)
    rad=s.pi if unit=="pi" else s.pi/180
    def polar(v):
        r=v["radius"]
        return pair(r["coefficient"],1,100,100)*s.sqrt(integer(r["radicand"],1,100)),pair(v["angle"])
    def polar_point(v,r,a):
        exact(radical(v["radiusExact"]),r)
        exact(rational(v["angleExact"]),a)
        agree(v["unit"]==unit)
        point(v,r*s.cos(a*rad),r*s.sin(a*rad),r)
    r,a=polar(spec["base"])
    polar_point(result["original"],r,a)
    if op=="power":
        n=integer(spec["exponent"],-8,8)
        out_r,raw=r**n,a*n
    else:
        require(op in ("multiply","divide"))
        rr,aa=polar(spec["other"])
        polar_point(result["other"],rr,aa)
        out_r,raw=(r*rr,a+aa) if op=="multiply" else (r/rr,a-aa)
    polar_point(result["scaled"],out_r,a)
    exact(rational(result["rawAngle"]),raw)
    reduced=rational(result["result"]["angleExact"])
    agree(((raw-reduced)/turn).is_integer is True and -turn<reduced<turn)
    polar_point(result["result"],out_r,reduced)
    # Exact rectangular output for integer multiples of 30 or 45 degrees.
    special=(reduced*12/turn).is_integer is True or (reduced*8/turn).is_integer is True
    rect=result["exactRect"]
    if special:
        agree(type(rect) is list and len(rect)==2)
    if rect is not None:
        require(type(rect) is list and len(rect)==2)
        exact(radical(rect[0]),out_r*s.cos(reduced*rad))
        exact(radical(rect[1]),out_r*s.sin(reduced*rad))

CHECKS={"integral":integral,"area-between":integral,"resistor-network":circuit,"complex-plane":complex_plane}

def check(spec,result):
    try:
        require(type(spec) is dict and type(result) is dict and spec["version"]==1)
        CHECKS[spec["kind"]](spec,result)
        return "match"
    except Mismatch:
        return "mismatch"
    except Exception:
        return "unavailable"
