'use strict';
/* Reuse the shared controller's real controls. It hides its own UI in embedded
   Jafla frames; this visible proxy keeps its algorithms and keyboard picker. */
(() => {
 if(parent===window||!document.getElementById('context'))return;
 const init=()=>{
  const original=document.getElementById('pf-ui');if(!original)return;
  const tools=document.createElement('details');tools.id='j15-focus-tools';tools.setAttribute('data-focus-exclude','');
  tools.innerHTML='<summary>Fokus</summary><button type="button" id="j15-focus-toggle" aria-pressed="false">Fokusläge: av</button><div id="j15-focus-settings" hidden><label>Inaktiva block: <output id="j15-focus-value">20 %</output><input id="j15-focus-range" type="range" min="5" max="100" value="20"></label><div class="actions"><button type="button" id="j15-focus-all">Visa alla block</button><button type="button" id="j15-focus-none">Tona ned alla</button></div><label>Välj innehållsblock<select id="j15-focus-picker"></select></label><button type="button" id="j15-focus-block">Växla valt block</button></div>';
  document.querySelector('header').insertAdjacentElement('afterend',tools);
  const get=id=>document.getElementById(id),state=()=>({type:'jafla:focus-state',enabled:get('pf-toggle').getAttribute('aria-pressed')==='true',visibility:Number(get('pf-range').value)});
  const messageTarget=location.protocol==='file:'?'*':location.origin;
  function relay(action){for(const frame of document.querySelectorAll('#practice-host iframe'))frame.contentWindow?.postMessage({...state(),action},messageTarget)}
  function sync(){const s=state();get('j15-focus-toggle').textContent=s.enabled?'Fokusläge: på':'Fokusläge: av';get('j15-focus-toggle').setAttribute('aria-pressed',String(s.enabled));get('j15-focus-settings').hidden=!s.enabled;get('j15-focus-value').textContent=s.visibility+' %';get('j15-focus-range').value=String(s.visibility);get('j15-focus-picker').replaceChildren(...Array.from(get('pf-block-picker').options,x=>x.cloneNode(true)));relay()}
  for(const action of ['toggle','all','none','block'])get('j15-focus-'+action).onclick=()=>{if(action==='block')get('pf-block-picker').value=get('j15-focus-picker').value;get(action==='block'?'pf-block-toggle':'pf-'+action).click();sync();if(action==='all'||action==='none')relay(action)};
  get('j15-focus-range').oninput=e=>{get('pf-range').value=e.target.value;get('pf-range').dispatchEvent(new Event('input',{bubbles:true}));sync()};
  tools.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();tools.open=false;tools.querySelector('summary').focus()}});
  window.addEventListener('message',e=>{if(e.origin===location.origin&&e.data?.type==='jafla:focus-ready'&&Array.from(document.querySelectorAll('#practice-host iframe')).some(x=>x.contentWindow===e.source))relay()});
  new MutationObserver(sync).observe(original,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed','value']});sync();
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

