(() => {
'use strict';
const grid=document.querySelector('#s03 .foda-grid'),modal=document.querySelector('#foda-detail');
if(!grid||!modal)return;
const data={"F": {"title": "Fortaleza", "summary": "M\u00fasica a pocos pasos.", "description": "El p\u00fablico puede escuchar a los solistas desde el patio y conversar con ellos despu\u00e9s del concierto.", "actionLabel": "C\u00f3mo abordarla", "action": "Grabar el mismo comp\u00e1s desde cuatro lugares del p\u00fablico."}, "O": {"title": "Oportunidad", "summary": "Una primera clase abierta.", "description": "Los talleres permiten descubrir el jazz antes de elegir un concierto.", "actionLabel": "C\u00f3mo abordarla", "action": "Invitar a principiantes a tocar cuatro notas junto al pianista."}, "D": {"title": "Debilidad", "summary": "Dos sedes con nombres parecidos.", "description": "Las consultas de acceso se concentran en la hora previa al concierto.", "actionLabel": "C\u00f3mo abordarla", "action": "Grabar los recorridos desde la estaci\u00f3n hasta ambas entradas."}, "A": {"title": "Amenaza", "summary": "Cambios de \u00faltima hora.", "description": "La lluvia puede obligar a trasladar la sesi\u00f3n al interior.", "actionLabel": "C\u00f3mo abordarla", "action": "Preparar avisos con las rutas alternativas y el horario actualizado."}};const production={"F": {"duration": "30 s c/u", "copy": "Escenario, primera fila, balc\u00f3n y patio."}, "O": {"duration": "30 s c/u", "copy": "Llegada, ejercicio, improvisaci\u00f3n y despedida."}, "D": {"duration": "30 s c/u", "copy": "Estaci\u00f3n, cruce, entrada y zona accesible."}, "A": {"duration": "30 s c/u", "copy": "Aviso, mapa, hora y acceso."}};
const tiles=[...grid.querySelectorAll('[data-foda]')],nav=[...modal.querySelectorAll('[data-foda-detail]')];
let active='F',opener=null,closing=false,timer=0,swapTimer=0;
const reduce=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function setRect(tile){
 const r=tile.getBoundingClientRect(),w=window.innerWidth,h=window.innerHeight;
 const values={top:Math.max(0,r.top),right:Math.max(0,w-r.right),bottom:Math.max(0,h-r.bottom),left:Math.max(0,r.left)};
 for(const [key,value] of Object.entries(values))modal.style.setProperty('--foda-'+key,value+'px');
}
function fill(key){
 if(!data[key])return;
 active=key;const d=data[key];modal.dataset.fodaTheme=key;
 modal.querySelector('.foda-watermark').textContent=key;
 modal.querySelector('#foda-detail-title').textContent=d.title;
 modal.querySelector('.foda-detail-summary').textContent=d.summary;
 modal.querySelector('.foda-description').textContent=d.description;
 modal.querySelector('.foda-action-label').textContent=d.actionLabel;
 modal.querySelector('.foda-action').textContent=d.action;
 const p=production[key];
 const duration=modal.querySelector('.foda-production-duration');duration.textContent=p.duration;duration.hidden=!p.duration;
 modal.querySelector('.foda-production-copy').textContent=p.copy;
 const request=modal.querySelector('.foda-production-request');request.textContent=p.request||'';request.hidden=!p.request;
 modal.querySelector('.foda-detail-main').scrollTop=0;
 modal.querySelectorAll('[data-foda-photo]').forEach(figure=>{figure.hidden=figure.dataset.fodaPhoto!==key;});
 nav.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.fodaDetail===key)));
}
function open(tile){
 if(modal.open||closing)return;
 opener=tile;fill(tile.dataset.foda);setRect(tile);
 modal.classList.remove('is-open','is-switching');
 modal.showModal();modal.querySelector('.foda-detail-surface').scrollTop=0;
 // Ensure the initial clip matches the exact source column before expanding.
 modal.getBoundingClientRect();
 requestAnimationFrame(()=>{if(modal.open&&!closing){modal.classList.add('is-open');modal.querySelector('.foda-back').focus({preventScroll:true})}});
}
function switchTo(key){
 if(key===active||!data[key]||closing)return;
 fill(key);modal.classList.remove('is-switching');modal.getBoundingClientRect();modal.classList.add('is-switching');
 clearTimeout(swapTimer);swapTimer=setTimeout(()=>modal.classList.remove('is-switching'),470);
 if(modal.querySelector('.foda-detail-surface').scrollTop)modal.querySelector('.foda-detail-surface').scrollTop=0;
}
function close(immediate=false){
 if(!modal.open||closing&&!immediate)return;
 clearTimeout(timer);closing=true;const tile=tiles.find(t=>t.dataset.foda===active)||opener;
 if(tile)setRect(tile);modal.classList.remove('is-open','is-switching');
 const end=()=>{if(modal.open)modal.close();closing=false;const target=tile||opener;if(document.querySelector('#s03').classList.contains('active'))target?.focus({preventScroll:true})};
 if(immediate||reduce())end();else timer=setTimeout(end,710);
}
grid.addEventListener('click',e=>{const tile=e.target.closest('[data-foda]');if(tile)open(tile)});
modal.querySelector('.foda-back').addEventListener('click',()=>close());
nav.forEach(b=>b.addEventListener('click',()=>switchTo(b.dataset.fodaDetail)));
modal.addEventListener('cancel',e=>{e.preventDefault();close()});
modal.addEventListener('keydown',e=>{
 // Do not propagate navigation keystrokes to the main deck while the detail is open.
 if(['ArrowLeft','ArrowRight','PageUp','PageDown','Home','End'].includes(e.key))e.stopPropagation();
 if(e.target.closest('.foda-detail-nav')&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();const order=Object.keys(data),i=order.indexOf(active),next=order[(i+(e.key==='ArrowRight'?1:3))%4];switchTo(next);nav.find(b=>b.dataset.fodaDetail===next)?.focus();
 }
});
modal.addEventListener('close',()=>{clearTimeout(timer);clearTimeout(swapTimer);closing=false;modal.classList.remove('is-open','is-switching')});
document.addEventListener('deck:render',e=>{if(e.detail.slide!==3&&modal.open)close(true)});
window.addEventListener('resize',()=>{if(modal.open&&!closing){const t=tiles.find(t=>t.dataset.foda===active);if(t)setRect(t)}});
})();
