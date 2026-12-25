import json,re,subprocess
from pathlib import Path
root='mato1c/kapitel-4/exakta-trigonometriska-varden/'
base='4d7188dde2e465ffeaae7dcaeb10cbecbacf679b'
old=lambda p:subprocess.check_output(['git','show',base+':'+p],text=True)
a=Path(root+'index.html').read_text();b=old(root+'index.html')
assert re.findall(r'data-title="(.*?)"',a)==re.findall(r'data-title="(.*?)"',b)
assert re.findall(r'<math\b.*?</math>',a,re.S)==re.findall(r'<math\b.*?</math>',b,re.S)
parse=lambda s:json.loads(re.search(r'const data=(.*);\nconst poses=',s)[1])
n=parse(Path(root+'jafla-v2-veckostart-utkast.html').read_text());o=parse(old(root+'jafla-v2-veckostart-utkast.html'))
assert len(n)==len(o)==11
assert all(x['problems']==y['problems'] for x,y in zip(n,o))
assert sum(len(t.get('concepts',[])) for t in n)==11
print('PASS: source titles, all original MathML and all Jafla exercises preserved')
