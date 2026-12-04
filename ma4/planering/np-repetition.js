'use strict';
// One source per topic. Copy the rendered source only when its NP area is opened.
for (const area of document.querySelectorAll('.np-area[data-np-source]')) {
  const host=area.querySelector('.np-topics');
  function sync() {
    if (!area.open) { host.querySelectorAll('details[open]').forEach(topic=>topic.open=false); return; }
    if (host.childElementCount) return;
    const source=document.querySelector('[data-repetition="'+area.dataset.npSource+'"]');
    if (!source) return;
    for (const original of source.querySelectorAll(':scope > .repetition-topic')) {
      const topic=original.cloneNode(true);
      topic.open=false;topic.name='ma4-np-topic';
      const ids=new Map();
      for(const node of topic.querySelectorAll('[id]')) {const old=node.id;node.id='np-'+area.dataset.npSource+'-'+topic.dataset.topic+'-'+old;ids.set(old,node.id);}
      for(const node of topic.querySelectorAll('*')) {for(const attr of ['for','aria-labelledby','aria-describedby','aria-controls','href','xlink:href','fill','stroke','clip-path','mask','filter','marker-start','marker-mid','marker-end']) {const value=node.getAttribute(attr);if(!value)continue;let next=value;for(const [old,id] of ids){if(next==='#'+old)next='#'+id;next=next.replaceAll('url(#'+old+')','url(#'+id+')');if(['for','aria-labelledby','aria-describedby','aria-controls'].includes(attr))next=next.split(/\s+/).map(v=>v===old?id:v).join(' ');}if(next!==value)node.setAttribute(attr,next);}}
      host.append(topic);
    }
  }
  area.addEventListener('toggle',sync);sync();
}
