'use strict';
const slides=[...document.querySelectorAll('.slide')],deck=document.querySelector('#deck'),modal=document.querySelector('#modal'),body=document.querySelector('#modal-content');
const $=s=>document.querySelector(s),num=n=>String(n).padStart(2,'0'),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let current=1,period='7';
const metrics7=[{name:'Piano',open:79,total:240},{name:'Batería',open:92,total:340},{name:'Público',open:23,total:160}];
let coverNavTimer=0;

/* V04.7: measure the actual rendered slide, never crop content to hide overflow. */
let fitRaf=0;
function fitActiveSlide(){
  fitRaf=0;
  const slide=deck.querySelector('.slide.active:not(.cover-v4)');
  if(!slide)return;
  if(matchMedia('(max-width:850px)').matches){slide.style.setProperty('--slide-fit','1');return;}
  const wrap=slide.querySelector(':scope > .wrap');
  if(!wrap||!deck.clientHeight||!deck.clientWidth)return;
  const naturalH=Math.max(wrap.offsetHeight,wrap.scrollHeight);
  const naturalW=Math.max(wrap.offsetWidth,wrap.scrollWidth);
  if(!naturalH||!naturalW)return;
  const factor=Math.min(1,(deck.clientHeight-4)/naturalH,(deck.clientWidth-4)/naturalW);
  wrap.style.setProperty('--slide-fit',String(Math.max(.01,factor)));
  deck.scrollTop=0;deck.scrollLeft=0;
}
function scheduleSlideFit(){if(!fitRaf)fitRaf=requestAnimationFrame(fitActiveSlide)}
if('ResizeObserver' in window){
 const slideFitObserver=new ResizeObserver(scheduleSlideFit);
 slideFitObserver.observe(deck);
 slides.forEach(s=>{const w=s.querySelector(':scope > .wrap');if(w)slideFitObserver.observe(w)});
}
window.addEventListener('resize',scheduleSlideFit);
document.addEventListener('fullscreenchange',scheduleSlideFit);
if(document.fonts){document.fonts.ready.then(scheduleSlideFit);document.fonts.addEventListener?.('loadingdone',scheduleSlideFit)}

function go(n){n=Math.max(1,Math.min(10,Number(n)||1));const hash='#'+num(n);if(modal.open)modal.close();if(coverNavTimer){clearTimeout(coverNavTimer);coverNavTimer=0;slides[0].classList.remove('is-leaving')}const advance=()=>{coverNavTimer=0;slides[0].classList.remove('is-leaving');if(location.hash!==hash)location.hash=hash;else render(n)};if(current===1&&n!==1&&!matchMedia('(prefers-reduced-motion: reduce)').matches){slides[0].classList.add('is-leaving');coverNavTimer=setTimeout(advance,190)}else advance()}
function render(n){if(coverNavTimer){clearTimeout(coverNavTimer);coverNavTimer=0}slides[0].classList.remove('is-leaving');const previous=current;current=n;slides.forEach((s,i)=>{const active=i===n-1;s.classList.toggle('active',active);s.setAttribute('aria-hidden',String(!active));});document.body.classList.toggle('on-cover',n===1);$('#counter').textContent=num(n)+' / 10';$('#slide-title').textContent=slides[n-1].dataset.title;$('#progress').style.width=(n*10)+'%';$('.progress').setAttribute('aria-valuenow',n);$('#prev').disabled=n===1;$('#next').textContent=n===10?'Volver a portada':'Siguiente';deck.scrollTop=0;slides[n-1].scrollTop=0;fitActiveSlide();scheduleSlideFit();document.dispatchEvent(new CustomEvent('deck:render',{detail:{slide:n,previous}}))}
function fromHash(){const n=Number(location.hash.slice(1));render(n>=1&&n<=10&&Number.isInteger(n)?n:1)}
function show(title,html){body.innerHTML='<h2 id="popup-title">'+esc(title)+'</h2>'+html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function index(){show('Índice de la presentación','<div class="index-list">'+slides.map((s,i)=>'<button data-go="'+(i+1)+'"><b>'+num(i+1)+'</b>'+esc(s.dataset.title)+'</button>').join('')+'</div>')}
function metrics(p){
 period=p;const rate=p==='7';
 document.querySelectorAll('[data-period]').forEach(b=>{const active=b.dataset.period===p;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 const max=Math.max(...metrics7.map(m=>rate?m.open/m.total:m.open));
 $('#analytics').innerHTML=metrics7.map((m,i)=>{const ratio=m.open/m.total,win=(rate?ratio:m.open)===max;
 return '<article class="'+(win?'leading':'')+'"><img class="storypic" alt="" src="assets/images/'+["3.webp","5.webp","4.webp"][i]+'"><div class="number">'+(rate?(ratio*100).toFixed(1)+'<small>%</small>':m.open)+'</div><h3>'+esc(m.name)+'</h3><p>'+m.open+' de '+m.total+' sesiones</p><div class="metric-track"><i style="width:'+((rate?ratio:m.open/100)*100)+'%"></i></div></article>'}).join('');
 $('#analytics-note').textContent=rate?'Volver al piano. En una de cada tres sesiones se consultó una fuente. Grabemos un ensayo con Leo.':'Dar más difusión a la batería. Fue la historia con más consultas en total.';
}
function dashboard(){show('Consulta de fuentes por historia',`<p>Datos simulados del festival. Se divide el número de sesiones que abrieron una fuente entre las sesiones de cada historia.</p><div class="table-wrap"><table><thead><tr><th>Historia</th><th>Sesiones</th><th>Aperturas de fuente</th><th>Proporción</th></tr></thead><tbody>${metrics7.map(m=>'<tr><td>'+esc(m.name)+'</td><td>'+m.total+'</td><td>'+m.open+'</td><td>'+(m.open/m.total*100).toFixed(1)+'%</td></tr>').join('')}</tbody></table></div><p class="notice">Una apertura indica que alguien consultó la fuente. Por sí sola no revela su opinión.</p>`)}
function popup(k){switch(k){
case 'tablero':dashboard();break;
case 'calendario':show('Programa · Enero','<h3>4 de enero · 19:00</h3><p>Lía Prado en el Patio Norte.</p><h3>21 de enero · 17:00</h3><p>Taller de Leo Mar en la Sala Central.</p><a href="documentos/pulso-1.pdf">Programa</a> · <a href="documentos/pulso-2.pdf">Taller</a>');break;
}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.go)go(b.dataset.go);else if(b.dataset.popup)popup(b.dataset.popup);else if(b.dataset.period)metrics(b.dataset.period);});
$('#overview').onclick=index;function moveDeck(dir){go(dir>0?(current===10?1:current+1):current-1)}
window.addEventListener('hashchange',()=>{if(modal.open)modal.close()});
$('#prev').onclick=()=>moveDeck(-1);$('#next').onclick=()=>moveDeck(1);$('#close').onclick=()=>modal.close();modal.addEventListener('click',e=>{if(e.target!==modal)return;const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()});
$('#fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{alert('Usa F11 para activar la pantalla completa del navegador.')}};document.addEventListener('fullscreenchange',()=>{$('#fullscreen').innerHTML=document.fullscreenElement?'<span aria-hidden="true">⛶</span> Salir de pantalla completa':'<span aria-hidden="true">⛶</span> Pantalla completa'});
document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();moveDeck(1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();moveDeck(-1)}else if(e.key==='Home'){e.preventDefault();go(1)}else if(e.key==='End'){e.preventDefault();go(10)}});
window.addEventListener('hashchange',fromHash);metrics('7');fromHash();
const {data:books,sources,labels}=window.archiveData;
// Rank passages by inverse document frequency and term saturation.
const terms=text=>text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(x=>x.length>2&&!/^(pulso|festival|jazz|para|por|del|las|los|una|con|del|que|como|cual|donde|quien|cuando|sobre|fue|sus|hay|mas|tiene|hizo|entre|esta|este|dime|sabes|puedes|explica|tuvo|cuentame|era|dos|del|ano|anos|hacer|nombre|son|ese|esa)$/.test(x));
const passages=books.flatMap((b,i)=>b.pages.flatMap(([,chunks],j)=>chunks.map(([h,t],k)=>({id:[i,j,[k]],tokens:terms(h+' '+t)}))));
const avgLen=passages.reduce((s,x)=>s+x.tokens.length,0)/passages.length;
function searchText(q){
 const tokens=[...new Set(terms(q))];
 if(!tokens.length)return [];
 const idf=tokens.map(w=>Math.log((passages.length+1)/(passages.filter(p=>p.tokens.includes(w)).length+.5)));
 const matches=passages.map(p=>{
 let score=0,n=0;
 tokens.forEach((w,i)=>{const f=p.tokens.filter(t=>t===w).length;if(f){n++;score+=idf[i]*2.2*f/(f+1.2*(.25+.75*p.tokens.length/avgLen))}});
 return {score,n,id:p.id}
 }).filter(p=>p.n/tokens.length>=.6&&p.score>=2.3).sort((a,b)=>b.score-a.score);
 return matches.length?[matches[0].id]:[];
}
function retrieve(raw){const q=terms(raw).join(' ');return searchText(q).length?searchText(q):q.length?passages.filter(x=>terms(q).some(t=>x.tokens.includes(t))).slice(0,1).map(x=>x.id):[]}
function respond(q){
 const hits=retrieve(q);
 const result=hits.map(([i,j,keys])=>{
 const d=books[i], [title,chunks,refs]=d.pages[j];
 return '<section class="finding">'+keys.map(k=>'<p>'+esc(chunks[k][1])+'</p>').join('')+'<a class="book" target="_blank" rel="noopener" href="documentos/'+d.name+'.pdf#page='+(j+1)+'">'+esc(d.title)+' · pág. '+(j+1)+' ↗</a><details><summary>Fuentes de la página</summary><div class="doc-links">'+refs.map(r=>'<a target="_blank" rel="noopener" href="'+esc(sources[r])+'">'+esc(labels[r])+'</a>').join('')+'</div></details></section>'}).join('');
 show(q,result||'<p>El archivo no contiene ese dato. Consulta al equipo del festival.</p><a class="wa" href="https://wa.me/?text='+encodeURIComponent('Consulta para Pulso · '+q)+'" target="_blank" rel="noopener">Compartir por WhatsApp</a>');
 const again=document.createElement('button');again.className='solid';again.textContent='Otra pregunta';again.onclick=()=>{modal.close();$('#q').select()};body.append(again);
}
$('#q').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#ask').requestSubmit()}};
$('#ask').onsubmit=e=>{e.preventDefault();respond($('#q').value.trim()||'¿Cuándo toca Lía?')};
document.querySelectorAll('#ideas button').forEach(b=>b.onclick=()=>{ $('#q').value=b.textContent;respond(b.textContent)});
['Like','Dislike'].forEach((t,i)=>{
 const b=document.createElement('button');b.innerHTML='<svg width="25" height="25" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="M3 10h4v11H3zM7 10l5-8q3 0 2 4l-1 3h6q3 0 2 4l-2 7q0 1-2 1H7z"/></svg>'+t;
 b.onclick=()=>{b.classList.add('lit');setTimeout(()=>{b.classList.remove('lit');if(current===10)go(1)},850)};$('.votes').append(b)
});