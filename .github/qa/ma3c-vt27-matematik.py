"""Independent checks of all 108 existing triangle tasks from their given values.
Run from the repository root with Python 3; no third-party packages required.
"""
import json,re,math
from pathlib import Path
raw=Path('mato1c/kapitel-4/ratvinkliga-trianglar/jafla-panel.html').read_text();data=json.loads(re.search(r'const data=(.*);\nconst poses=',raw)[1]);count=0
numbers=lambda s:[float(n.replace(',','.').replace('°','')) for n in re.findall(r'<mn>([-0-9,]+)(?:°)?</mn>',s)]
def answer(q):return next(o['text'] for o in q['options'] if o['correct'])
for i,t in enumerate(data[:9]):
 for li,level in enumerate(t['problems']):
  for vi,q in enumerate(level):
   values=numbers(q['figure']);a=answer(q);out=numbers(a);prompt=q['prompt'];check=False
   if i in [3,4,5]:
    length,degree=values;r=degree*math.pi/180
    expected=length*math.tan(r) if i==3 else length*math.cos(r) if i==4 else length/math.sin(r)
    last=numbers(q['steps'][-1]['body'])
    if li>0:assert abs(last[0]-expected)<=.0051,(i,li,vi,last,expected)
    else:assert ['tan','cos','sin'][i-3] in q['steps'][0]['body']
    if li==1:assert abs(out[0]-expected)<=.0051
    elif li==0:assert ['tan','cos','sin'][i-3] in a
    else:
     assert ['tan','cos','sin'][i-3] in a and out==[length,degree]
     assert ('<mfrac>' in a)==(i==5)
    check=True
   elif i==7:
    adjacent,hyp=values;expected=math.degrees(math.acos(adjacent/hyp));assert abs(numbers(q['steps'][-1]['body'])[0]-expected)<=.0051
    if li==1:assert abs(out[0]-expected)<=.0051
    else:assert 'cos' in a if li==0 else 'Arccos' in a
    check=True
   elif i==8:
    ac,ad,ab=values;large=math.degrees(math.atan2(ab,ac));small=math.degrees(math.atan2(ad,ac));expected=large-small
    if li==1:assert abs(out[0]-expected)<=.0051
    elif li==0:assert re.sub('<[^>]*>','',a)=='∠ACB−∠ACD'
    else:assert a.count('arccos')==2 and out==[ac,ac] and 'CB' in a and 'CD' in a
    # Independently validate every approximated angle in the full chain, not only the selected C answer.
    degreevals=[float(n.replace(',','.')) for n in re.findall(r'<mn>([0-9,]+)°</mn>',''.join(s['body'] for s in q['steps']))]
    for value,target in zip(degreevals[:3],[large,90-large,small]):assert abs(value-target)<=.0051
    assert abs(degreevals[-1]-(90+small))<=.0051
    check=True
   elif i==1:
    b,aa,c=values;assert abs(b*b+aa*aa-c*c)<1e-8
    # Lower angle at C in ordinary cases; challenge swaps it to the upper angle.
    expected=c if li==0 else (b if li==2 else aa) if 'motstående' in prompt else (aa if li==2 else b)
    assert out[0]==expected,(i,li,vi,expected,out);check=True
   elif i==0:
    b,aa,c,B,A,C=values;assert abs(aa*aa+b*b-c*c)<1e-8;assert abs(A/aa-B/b)<1e-8;assert abs(C/c-B/b)<1e-8
    if li==1:assert out==[A,C]
    else:assert ('oförändrad' in a if li==0 else 'förkortas bort' in a)
    check=True
   elif i==2:
    if li<2:
     expected='tan' if 'motstående och närliggande' in prompt else 'cos' if 'närliggande katet och hypotenusan' in prompt else 'sin';assert expected in a
    else:assert re.sub('<[^>]*>','',a)=='ab'
    check=True
   elif i==6:
    b,aa,c=values
    f='cos' if 'närliggande katet och hypotenusan' in prompt else 'tan' if 'motstående och närliggande' in prompt else 'sin'
    if li==0:
     f='sin' if 'valt sin' in prompt else 'cos' if 'valt cos' in prompt else 'tan';assert 'arc'+f in a
    elif li==1:
     expected=math.degrees(math.atan2(aa,b));assert abs(out[0]-expected)<=.0051
    else:
     assert 'arc'+f in a;assert out==([aa,c] if f=='sin' else [b,c] if f=='cos' else [aa,b])
    check=True
   assert check;count+=1
results={'status':'PASS','reviewedExistingTasks':count,'independentMainExamples':{'tan':9*math.tan(math.radians(36)),'cos':14*math.cos(math.radians(52)),'hyp':8/math.sin(math.radians(35)),'angle':math.degrees(math.acos(12/20)),'BCD':[math.degrees(math.atan2(6,13)),math.degrees(math.atan2(13,6)-math.atan2(8,6)),90+math.degrees(math.atan2(8,6))]}}
print(json.dumps(results,indent=2))
