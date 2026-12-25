import json,re,math,subprocess
from pathlib import Path
root='mato1c/kapitel-4/enhetscirkeln/'
base='4d7188dde2e465ffeaae7dcaeb10cbecbacf679b'
old=lambda p:subprocess.check_output(['git','show',base+':'+p],text=True)
a=Path(root+'index.html').read_text();b=old(root+'index.html')
assert re.findall(r'data-title="(.*?)"',a)==re.findall(r'data-title="(.*?)"',b)
# The final independent cosine and sine equalities were split into separate blocks.
source=re.findall(r'<math\b.*?</math>',b,re.S);current=re.findall(r'<math\b.*?</math>',a,re.S)
for expression in source:
 if '<mi>cos</mi>' in expression and '<mi>sin</mi>' in expression and '<mn>0,8</mn>' in expression and '<mo>,</mo>' in expression:
  assert '<mi>v</mi><mo>=</mo><mo>−</mo><mn>0,6</mn>' in a
  assert '<mi>v</mi><mo>=</mo><mn>0,8</mn>' in a
 else:assert expression in current
parse=lambda s:json.loads(re.search(r'const data=(.*);\nconst poses=',s)[1])
n=parse(Path(root+'jafla-v2-veckostart-utkast.html').read_text());o=parse(old(root+'jafla-v2-veckostart-utkast.html'))
import xml.etree.ElementTree as ET,copy
normalized=copy.deepcopy(n)
def tokens(body):
 out=[]
 for raw in re.findall(r'<math\b.*?</math>',body,re.S):
  for e in ET.fromstring(raw).iter():
   tag=e.tag.rsplit('}',1)[-1]
   if len(e)==0 and not(tag=='mo' and e.text==','):out.append((tag,e.text))
 return out
for i,j,k,l in [(3,1,0,0),(5,1,0,0),(9,1,0,2),(10,1,0,2),(13,1,0,2)]:
 before=o[i]['problems'][j][k]['steps'][l]['body'];after=n[i]['problems'][j][k]['steps'][l]['body']
 assert tokens(before)==tokens(after)
 normalized[i]['problems'][j][k]['steps'][l]['body']=before
assert all(x['problems']==y['problems'] for x,y in zip(normalized,o))
assert abs(math.hypot(328.5096679919-238,217-126.4903320081)-128)<1e-10
v=math.degrees(math.asin(.4));assert round(v,2)==23.58 and round(180-v,2)==156.42
v=math.degrees(math.acos(-.2));assert round(v,2)==101.54 and round(-v+360,2)==258.46
for a in [40,400,-320]:
 assert abs(math.cos(math.radians(a))-math.cos(math.radians(40)))<1e-12
 assert abs(math.sin(math.radians(a))-math.sin(math.radians(40)))<1e-12
from fractions import Fraction
assert Fraction(-3,5)**2+Fraction(4,5)**2==1
assert Fraction(4,5)/Fraction(-3,5)==Fraction(-4,3)
for a,b in [(0,0),(2,-3)]:
 for r in [1,2.4]:
  for v in [0,40,130,225,270,360]:
   x=a+r*math.cos(math.radians(v));y=b+r*math.sin(math.radians(v))
   assert abs((x-a)**2+(y-b)**2-r*r)<1e-12
print('PASS source mathematics, order, legacy exercise objects, exact radius, arcsin/arccos and periodicity')
