import ast, json, re, html
import sympy as s
from sympy.printing.mathml import mathml
x,t,C=s.symbols('x t C', real=True)
NAMES={'x':x,'t':t,'C':C,'pi':s.pi,'E':s.E,'i':s.I}
FUN={'sin':s.sin,'cos':s.cos,'tan':s.tan,'exp':s.exp,'ln':s.log,'log':s.log,'sqrt':s.sqrt,'abs':s.Abs}
def parse(value, allowed=()):
    if not isinstance(value,str) or not 1<=len(value)<=120:
        raise ValueError('Skriv ett uttryck på högst 120 tecken.')
    value=value.strip().replace('−','-').replace('×','*').replace('·','*').replace('^','**').replace(',','.')
    if not re.fullmatch(r'[A-Za-z0-9+*/(). \-]+',value):
        raise ValueError('Använd tal, tillåtna variabler och uttryck. Skriv exempelvis 2*x.')
    if any(len(n)>8 for n in re.findall(r'\d+',value)):
        raise ValueError('För många siffror i ett tal.')
    try: tree=ast.parse(value,mode='eval')
    except SyntaxError: raise ValueError('Kontrollera uttrycket. Skriv multiplikation med *.')
    if len(list(ast.walk(tree)))>70: raise ValueError('Uttrycket är för stort för testmotorn.')
    def read(node):
        if isinstance(node,ast.Constant) and type(node.value) in (int,float):
            return s.Rational(str(node.value))
        if isinstance(node,ast.Name) and node.id in NAMES and (node.id in allowed or node.id in ('pi','E')):
            return NAMES[node.id]
        if isinstance(node,ast.UnaryOp) and isinstance(node.op,(ast.UAdd,ast.USub)):
            v=read(node.operand); return -v if isinstance(node.op,ast.USub) else v
        if isinstance(node,ast.BinOp):
            a,b=read(node.left),read(node.right)
            if isinstance(node.op,ast.Add): return a+b
            if isinstance(node.op,ast.Sub): return a-b
            if isinstance(node.op,ast.Mult): return a*b
            if isinstance(node.op,ast.Div):
                if b==0: raise ValueError('Division med noll.')
                return a/b
            if isinstance(node.op,ast.Pow):
                if b.is_Rational is not True or abs(b)>12: raise ValueError('Potensen måste vara ett rationellt tal mellan −12 och 12.')
                return a**b
        if isinstance(node,ast.Call) and isinstance(node.func,ast.Name) and node.func.id in FUN and len(node.args)==1 and not node.keywords:
            return FUN[node.func.id](read(node.args[0]))
        raise ValueError('Uttrycket innehåller något som testmotorn inte stöder.')
    result=read(tree.body)
    if result.has(s.zoo,s.nan,s.oo,-s.oo): raise ValueError('Uttrycket är inte ändligt.')
    return result
def result(label,e):
    return {'label':label,'text':str(e),'mathml':html.unescape(mathml(e,printer='presentation'))}
def compute(job):
    kind=job['kind']; d=job['values']
    rows=[]; verdict='Beräknat med SymPy.'
    if kind=='primitive':
        f=parse(d['f'],('x',)); F=parse(d['F'],('x','C'))
        derivative=s.diff(F,x); residual=s.simplify(derivative-f)
        rows=[result('F′(x)',derivative),result('F′(x) − f(x)',residual)]
        verdict='Derivatan stämmer symboliskt. Kontrollera också definitionsmängden.' if residual==0 else 'Derivatan ger inte f(x) som symboliskt uttryck. Kontrollera din primitiva funktion.'
        primary=derivative
    elif kind=='integral':
        f=parse(d['f'],('t',)); a=parse(d['a']); b=parse(d['b'])
        if a.is_real is not True or b.is_real is not True or a.is_finite is not True or b.is_finite is not True: raise ValueError('Gränserna måste vara ändliga reella tal.')
        F=s.integrate(f,t); primary=s.integrate(f,(t,a,b))
        if F.has(s.Integral) or primary.has(s.Integral) or primary.is_finite is not True or primary.is_real is not True: raise ValueError('Motorn kan inte bekräfta ett ändligt reellt integralvärde.')
        from sympy.calculus.util import continuous_domain
        interval=s.Interval(s.Min(a,b),s.Max(a,b))
        if interval.is_subset(continuous_domain(f,t,s.S.Reals)) is not True: raise ValueError('Testmotorn kräver en kontinuerlig funktion på hela intervallet.')
        upper=F.subs(t,b); lower=F.subs(t,a)
        if s.simplify(upper-lower-primary)!=0: raise ValueError('Kontrollen av fundamentalsatsen kunde inte bekräftas.')
        rows=[result('F(t)',F),result('F(b)',upper),result('F(a)',lower),result('F(b) − F(a)',primary)]
    elif kind=='complex':
        a=parse(d['a']); b=parse(d['b'])
        if a.is_real is not True or b.is_real is not True: raise ValueError('Realdel och imaginärdel måste vara reella tal.')
        z=a+s.I*b; primary=s.Abs(z)
        rows=[result('z',z),result('Konjugat',s.conjugate(z)),result('Absolutbelopp',primary)]
    elif kind=='ode':
        a=parse(d['a']); y=parse(d['y'],('x',)); initial=parse(d['initial'])
        derivative=s.diff(y,x); primary=s.simplify(derivative+a*y); initial_res=s.simplify(y.subs(x,0)-initial)
        rows=[result('y′(x)',derivative),result('y′ + ay',primary),result('y(0)',y.subs(x,0)),result('Avvikelse från begynnelsevillkoret',initial_res)]
        verdict='Båda symboliska kontrollerna stämmer. Kontrollera också giltighetsintervallet.' if primary==0 and initial_res==0 else 'Minst ett villkor är inte bekräftat.'
    elif kind=='force':
        push=parse(d['push']); fr=parse(d['friction']); m=parse(d['mass'])
        if push.is_nonnegative is not True or fr.is_nonnegative is not True or m.is_positive is not True: raise ValueError('Kraftbelopp ska vara icke-negativa och massan positiv.')
        net=push-fr; primary=net/m
        rows=[result('F_res (N)',net),result('a (m/s²)',primary)]
    elif kind=='circle':
        v=parse(d['v']); r=parse(d['r'])
        if v.is_nonnegative is not True or r.is_positive is not True: raise ValueError('Farten ska vara icke-negativ och radien positiv.')
        primary=v**2/r; rows=[result('a_c (m/s²)',primary)]
    elif kind=='choose':
        n=parse(d['n']); k=parse(d['k'])
        if n.is_Integer is not True or k.is_Integer is not True or not 0<=k<=n<=200: raise ValueError('Använd heltal 0 ≤ k ≤ n ≤ 200.')
        primary=s.binomial(n,k); rows=[result('Antal kombinationer',primary)]
    else: raise ValueError('Okänd operation.')
    return {'rows':rows,'primary':str(primary),'verdict':verdict,'sympy':s.__version__}
def run_json(data):
    try: return json.dumps({'ok':True,**compute(json.loads(data))},ensure_ascii=False)
    except ValueError as e: return json.dumps({'ok':False,'error':str(e)},ensure_ascii=False)
    except Exception: return json.dumps({'ok':False,'error':'Motorn kunde inte bekräfta beräkningen. Prova ett enklare uttryck.'},ensure_ascii=False)
