/* Apply the existing local Jafla 1.8 memory to the selected older lesson panels.
   The original lesson rendering and all non-selected routes are unchanged. */
(()=>{
 const route=location.pathname.match(/\/fy1\/kapitel-([2349])\/([^/]+)\/(?:index\.html)?$/);
 if(!route)return;
 const [ch,slug]=route.slice(1),selected={'2':['matnoggrannhet','storheter-och-enheter'],'3':['hastighet','s-t-graf','acceleration','v-t-och-a-t-grafer','konstant-acceleration'],'4':['newtons-forsta-lag','newtons-andra-lag','newtons-tredje-lag'],'9':['karnreaktioner','aktivitet-och-halveringstid','stralning-moter-materia','straldoser','fusion-och-fission','medicinska-metoder']};
 // Use the explicitly supplied repetition week, without changing direct/historical links.
 const week=new URLSearchParams(location.search).get('fran');
 if(ch!=='9'&&week==='v2027-'+(Number(ch)+4)&&[...selected[ch],...(ch==='2'?['si-systemet','densitet']:[])].includes(slug)){
  for(const a of document.querySelectorAll('a[href]')){const u=new URL(a.href,location.href);if(u.origin===location.origin&&/\/fy1\/planering\/(?:index\.html)?$/.test(u.pathname)&&a.textContent.trim()==='Till kursplaneringen')a.hash=week}
 }
 // The three voluntary study paths in week 5 return to the same question session.
 if(ch==='9'&&week==='v2027-5'&&['aktivitet-och-halveringstid','fusion-och-fission','medicinska-metoder'].includes(slug)){
  const crumbs=document.querySelector('.crumbs');
  if(crumbs){const a=document.createElement('a');a.textContent='Till frågestunden i kursplaneringen';a.href=new URL('../../planering/#v2027-5',location.href);crumbs.append(document.createTextNode(' / '),a)}
 }
 if(!selected[ch].includes(slug))return;
 const root=new URL('../../../jafla/pedagogik/',location.href);
 const load=name=>new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=new URL(name,root);script.onload=resolve;script.onerror=reject;document.head.append(script)});
 load('jafla18-memory.js').then(()=>load('fy1-question-support.js')).then(()=>load('fy1-legacy-memory.js')).catch(()=>{});
})();
