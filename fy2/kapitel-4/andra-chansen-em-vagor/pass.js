(()=>{
 function update(){
  const requested=new URLSearchParams(location.search).get('pass');
  const pass=requested==='1'||requested==='2'?requested:location.hash==='#fortsattning'?'2':'1';
  document.querySelector('[data-pass-heading]').textContent=pass==='2'?'Visa själv':'Hitta och rätta';
  document.querySelectorAll('[data-pass-copy]').forEach(el=>el.hidden=el.dataset.passCopy!==pass);
  document.querySelectorAll('[data-pass-link]').forEach(el=>{if(el.dataset.passLink===pass)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 }
 window.addEventListener('hashchange',update);update();
})();
