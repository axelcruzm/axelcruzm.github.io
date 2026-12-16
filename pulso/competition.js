(() => {
'use strict';
const root=document.querySelector('#s02 .comp-shell');
if(!root)return;
const C={vino:'#655365',pan:'#516a80',pri:'#47706a',mc:'#bf8951',verde:'#83C94B',neutral:'#a5aaa6',other:'#69776d'};
const fmt=(n,d=1)=>Number(n).toLocaleString('es-MX',{minimumFractionDigits:d,maximumFractionDigits:d});
const pct=n=>fmt(n)+'%';
const fmtCount=n=>n===null?'Sin registro':n>=1000000?fmt(n/1000000,n%1000000===0?0:1)+' M':n>=1000&&n%1000===0?fmt(n/1000,0)+' mil':fmt(n,0);
const full=n=>n===null?'Sin registro':fmt(n,0);

const names=['Panorama musical','Artistas y escenarios','Sedes','Redes sociales','Fuentes y metodología'],short=['Panorama','Artistas','Sedes','RRSS','Fuentes'],labels=names;
const P={leo:{name:'Leo Mar',party:'Piano',color:C.vino,img:0},vera:{name:'Vera Luz',party:'Voz',color:C.pan,img:1},lia:{name:'Lía Prado',party:'Saxofón',color:C.mc,img:'artist'},teo:{name:'Teo Gil',party:'Contrabajo',color:C.pri,img:2}};
const row=(name,v,color,photo)=>({name,v,color,photo});
const studies=['Patio Norte','Sala Central','Foro Azul','Parque del Río'].map((name,i)=>({name,id:'s'+i,type:'Simulación',date:'Enero 2027',ref:'Pulso · Encuesta ficticia',desc:'¿Qué sesión te gustaría escuchar en esta sede?',method:'Ejemplo de 100 respuestas por sede. Las categorías se refieren al formato del concierto.',rows:[row('Cuarteto',40-i*4,C.vino),row('Trío',23+i*2,C.pan),row('Saxofón',20+i*2,C.mc),row('Dúo',12,C.pri),row('Sin definir',5,C.neutral)]}));
const artists=(a)=>Object.entries(P).map(([id,r],i)=>row(r.name,a[i],r.color,id));
const careo=artists([38,29,21,12]);
const rrss=Object.fromEntries(Object.keys(P).map((key,i)=>[key,{facebook:2000+220*i,instagram:8900-300*i,x:1700+i*135,tiktok:12300+i*211,likes:40000+i*3000}]));
const sourceList=studies.map(x=>[x.id,x.name,x.ref,x.method]).concat([['social','Redes','Cuentas ficticias','Todos los datos se simulan para probar el tablero.']]);
const platforms={facebook:'Facebook',instagram:'Instagram',x:'X',tiktok:'TikTok',likes:'Me gusta TikTok'};
const state={tab:0,study:'s0',profile:'careo',party:'Trío',mc:'model',net:'facebook',scale:'linear',source:'s0'};
const img=(key,cls='')=>'<img class="comp-avatar '+cls+'" src="./assets/images/'+P[key].img+'.webp" alt="'+P[key].name+'">';
const controls=(key,items)=>'<div class="comp-filters" role="group" aria-label="Filtrar '+key+'">'+items.map(([id,name])=>'<button type="button" data-comp-filter="'+key+'" data-value="'+id+'" aria-pressed="'+(state[key]===id)+'" class="'+(state[key]===id?'chosen':'')+'">'+name+'</button>').join('')+'</div>';
const note=(s)=>'<div class="comp-note">'+s+'</div>';
const header=(title,sub)=>'<div class="comp-heading"><div><h2>'+title+'</h2><p>'+sub+'</p></div><div class="comp-cut">Corte documental<br><b>15 DIC 2026</b></div></div>';
const bar=(r,max=100,formatter=pct,transform=n=>n)=>'<div class="comp-bar-row" title="'+r.name+': '+formatter(r.v)+'"><div class="comp-bar-label">'+(r.photo?img(r.photo):'')+'<span>'+r.name+'</span></div><div class="comp-track"><i style="--bar:'+Math.max(0,Math.min(100,transform(r.v)/max*100))+'%;--color:'+r.color+'"></i></div><strong>'+formatter(r.v)+'</strong></div>';
const bars=(rows,max=100,formatter=pct,transform)=>'<div class="comp-bars">'+rows.map(r=>bar(r,max,formatter,transform)).join('')+'</div>';
const hero=(value,label,color,sub='')=>'<div class="comp-kpi" style="--color:'+color+'"><div class="comp-kpi-value">'+value+'</div><b>'+label+'</b>'+(sub?'<span>'+sub+'</span>':'')+'</div>';
const portraitCard=(key,v,label)=>'<article class="comp-person" style="--color:'+P[key].color+'">'+img(key,'large')+'<div><strong>'+P[key].name+'</strong><small>'+label+'</small><div class="comp-person-number">'+pct(v)+'</div></div></article>';
const panel=(title,html,extra='')=>'<section class="comp-panel '+extra+'"><div class="comp-panel-title">'+title+'</div>'+html+'</section>';
const sourceLine=(s)=>'<div class="comp-source">'+s+' <button type="button" data-comp-jump="4">Consultar fuentes</button></div>';
function panorama(){
 const s=studies.find(x=>x.id===state.study)||studies[0];
 const options=controls('study',[...studies.map(x=>[x.id,x.name]),['all','Comparar estudios']]);
 if(state.study==='all')return header('Panorama musical','Interés por formato y sede')+options+
 '<div class="comp-compare">'+studies.map(x=>panel(x.name+' <small>'+x.type+'</small>',bars(x.rows,50)+note(x.date+' · '+x.ref))).join('')+'</div>'+note('Escalas iguales (0–50%). Las preguntas, fechas y muestras difieren: no se calcula promedio ni una tendencia común.');
 const ranked=[...s.rows].filter(r=>r.color!==C.neutral).sort((a,b)=>b.v-a.v);
 const mc=s.rows.find(r=>r.color===C.mc), lead=ranked[0];
 return header('Panorama musical','Preferencias musicales · Datos simulados')+options+'<div class="comp-content comp-grid-main"><div class="comp-panel comp-chart"><div class="comp-panel-title">'+s.name+' <small>'+s.date+'</small></div><p class="comp-question">'+s.desc+'</p>'+bars(s.rows,50)+'<div class="comp-axis"><span>0%</span><span>25%</span><span>50%</span></div></div><aside class="comp-side">'+hero(pct(lead.v),lead.name,lead.color,s.type)+ (mc?hero(pct(mc.v),'Saxofón',C.mc,'En esta medición'): '')+panel('Lectura de la fuente', '<p>'+s.method+'</p>')+'</aside></div>'+sourceLine(s.ref+' · '+s.date);
}
function perfiles(){
 let opts=controls('profile',[['careo','En conjunto'],['sin','Solistas'],['direct','Artista favorito'],['party','Por formato'],['imagen','Sesión en vivo'],['pregon','Acústico']]);
 let hdr=header('Artistas y escenarios','Preferencias del público · Simulación');
 if(state.profile==='careo'){
  let start=0;const gradient=careo.map(r=>{const a=start;start+=r.v;return r.color+' '+a+'% '+start+'%'}).join(',');
  return hdr+opts+'<div class="comp-content comp-grid-careo"><div class="comp-person-stack">'+portraitCard('leo',38,'Piano')+portraitCard('vera',29,'Voz')+portraitCard('lia',21,'Saxofón')+'</div><section class="comp-panel comp-careo-chart"><div class="comp-panel-title">Preferencia por artista</div><div class="comp-donut-area"><div class="comp-donut" style="--gradient:conic-gradient('+gradient+')" role="img" aria-label="Total de respuestas, 100 por ciento"><div><b>100%</b><small>respuestas</small></div></div><div class="comp-donut-legend">'+careo.map(r=>'<div><i style="--color:'+r.color+'"></i><span>'+r.name+'</span><b>'+pct(r.v)+'</b></div>').join('')+'</div></div>'+note('Datos ficticios para explorar la programación.')+'</section></div>'+sourceLine('Pulso · Encuesta simulada');
 }
 const group=state.profile==='party';
 const groups=['Trío','Cuarteto','Dúo'];
 const vals=group?[[32,25,23,20],[19,37,28,16],[25,33,22,20]][groups.indexOf(state.party)]:({sin:[41,23,21,15],direct:[35,31,22,12],imagen:[24,23,40,13],pregon:[22,18,17,43]})[state.profile];
 const rows=artists(vals).sort((a,b)=>b.v-a.v);
 return hdr+opts+(group?controls('party',groups.map(g=>[g,g])):'')+'<div class="comp-content comp-grid-main">'+panel('Artistas · Preferencia',bars(rows,50),'comp-chart')+'<aside class="comp-side">'+hero(pct(rows[0].v),rows[0].name,rows[0].color,'Primera elección')+panel('Pregunta','<p>¿A qué músico te gustaría escuchar en este formato?</p>')+'</aside></div>'+sourceLine('Encuesta simulada · 100 respuestas por escenario');
}
function mc(){
 const hdr=header('Sedes','Interés por espacio · Datos simulados');
 const opts=controls('mc',[['model','Por sede'],['aug','Patio Norte'],['feb','Sala Central']]);
 const mcModel=[['Patio Norte',40,32],['Sala Central',25,30],['Foro Azul',20,21],['Parque del Río',15,17]];
 const artistPanel=panel('Lía Prado','<div class="comp-lia">'+img('lia','large')+'<div><strong>4 de enero</strong><p>Apertura del festival en el Patio Norte.</p></div></div>');
 if(state.mc==='model')return hdr+opts+'<div class="comp-content comp-grid-main"><section class="comp-panel comp-model"><div class="comp-panel-title">Interés por sede <small>dos métricas distintas</small></div><div class="comp-key"><span><i style="--color:'+C.mc+'"></i>Primera opción</span><span><i style="--color:#ffd0a1"></i>Reservas</span></div>'+mcModel.map(r=>'<div title="Reservas: '+r[2]+'%" class="comp-model-row"><div>'+r[0]+'</div><div><div class="comp-track"><i style="--bar:'+r[1]/50*100+'%;--color:'+C.mc+'"></i></div><div class="comp-track thin"><i style="--bar:'+r[2]/50*100+'%;--color:#e3a76c"></i></div></div><strong>'+pct(r[1])+'<small>'+pct(r[2])+'</small></strong></div>').join('')+'<div class="comp-axis"><span>0%</span><span>25%</span><span>50%</span></div></section><aside class="comp-side">'+artistPanel+hero('40%','Patio Norte',C.mc,'Primera opción')+'</aside></div>'+sourceLine('Preferencias de ejemplo');
 const rows=studies[state.mc==='aug'?0:1].rows;
 return hdr+opts+'<div class="comp-content comp-grid-main">'+panel('Formato favorito',bars(rows,50),'comp-chart')+'<aside class="comp-side">'+artistPanel+panel('Pregunta','<p>¿Qué formato te gustaría escuchar en esta sede?</p>')+'</aside></div>'+sourceLine('Encuesta simulada');
}
function social(){
 const hdr=header('Presencia en redes sociales','Seguidores de los cuatro perfiles · datos simulados');
 const opts=controls('net',[['all','Comparativo completo'],...Object.entries(platforms)]);
 const active=state.net==='all'?'facebook':state.net;
 if(state.net==='all')return hdr+opts+'<div class="comp-panel comp-table-wrap"><table class="comp-table"><thead><tr><th>Perfil</th>'+Object.keys(platforms).map(k=>'<th>'+platforms[k]+'</th>').join('')+'</tr></thead><tbody>'+Object.entries(rrss).map(([id,v])=>'<tr><th>'+img(id)+'<span>'+P[id].name+'</span></th>'+Object.keys(platforms).map(k=>'<td title="'+full(v[k])+'">'+fmtCount(v[k])+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+note('Cifras simuladas. Los me gusta son acumulados.')+sourceLine('Pulso · Redes');
 const data=Object.entries(rrss).map(([id,v])=>({name:P[id].name,v:v[active],color:P[id].color,photo:id})).sort((a,b)=>(b.v??-1)-(a.v??-1));
 const m=Math.max(...data.map(r=>r.v??0)),log=state.scale==='log';
 const trans=log?v=>Math.log10(1+v):v=>v;const upper=trans(m);
 return hdr+opts+'<div class="comp-rr-cards">'+data.map(r=>'<article class="comp-rr-person" style="--color:'+r.color+'">'+img(r.photo,'large')+'<div><small>'+r.name+'</small><strong title="'+full(r.v)+'">'+fmtCount(r.v)+'</strong></div></article>').join('')+'</div><div class="comp-content comp-grid-main comp-rr-grid">'+panel(platforms[active]+' '+(active==='likes'?'· me gusta acumulados':'· seguidores')+'<small>'+controls('scale',[['linear','Lineal'],['log','Logarítmica']])+'</small>',bars(data.filter(r=>r.v!==null),upper,fmtCount,trans)+(data.some(r=>r.v===null)?note('Sin registro.'): '')+note(log?'Escala logarítmica · útil para visualizar diferencias de varios órdenes de magnitud.':'Escala lineal · la longitud representa la cifra absoluta.'))+'<aside class="comp-side">'+panel('Cómo leer estas cifras','<p>Los seguidores pueden pertenecer a cualquier lugar y repetirse entre plataformas. No equivalen a alcance local, reservas ni asistencia.</p>')+'</aside></div>'+sourceLine('Pulso · Datos simulados');
}
function sources(){
 const s=sourceList.find(s=>s[0]===state.source)||sourceList[0];
 return header('Fuentes y metodología','Simulación de programación cultural')+'<div class="comp-content comp-sources-grid"><div class="comp-source-list">'+sourceList.map(r=>'<button type="button" data-comp-filter="source" data-value="'+r[0]+'" aria-pressed="'+(r[0]===s[0])+'" class="'+(r[0]===s[0]?'chosen':'')+'"><strong>'+r[1]+'</strong><small>'+r[2]+'</small><span>›</span></button>').join('')+'</div><div class="comp-side">'+panel(s[1],'<p class="comp-question">'+s[2]+'</p><p>'+s[3]+'</p>','comp-source-detail')+panel('Criterio','<p>Cada gráfico compara respuestas dentro de una misma sede o un mismo formato.</p>')+'</div></div>';
}
const views=[panorama,perfiles,mc,social,sources];
function render(){
 root.querySelectorAll('[data-comp-tab]').forEach((b,i)=>{b.setAttribute('aria-selected',String(i===state.tab));b.tabIndex=i===state.tab?0:-1;b.classList.toggle('chosen',i===state.tab)});
 const view=root.querySelector('.comp-view');view.innerHTML=views[state.tab]();view.setAttribute('aria-label',labels[state.tab]);view.scrollTop=0;
 root.querySelectorAll('[data-comp-step]').forEach(b=>{const next=state.tab+Number(b.dataset.compStep);b.disabled=next<0||next>=names.length;});
 const ft=document.querySelector('#slide-title');if(document.querySelector('#s02').classList.contains('active'))ft.textContent='Audiencia · '+(state.tab+1)+'/5';
}
function select(i){state.tab=Math.max(0,Math.min(4,i));render()}
root.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.compStep!==undefined){window.competition.step(Number(b.dataset.compStep));return}
 if(b.dataset.compTab!==undefined){select(+b.dataset.compTab);return}
 if(b.dataset.compJump!==undefined){
 state.source=state.tab===3?'social':state.tab===0&&state.study!=='all'?state.study:state.tab===2&&state.mc==='feb'?'s1':'s0';
 select(+b.dataset.compJump);return}
 const k=b.dataset.compFilter;if(k&&Object.hasOwn(state,k)){state[k]=b.dataset.value;render(); const replacement=root.querySelector('[data-comp-filter="'+k+'"][data-value="'+b.dataset.value+'"]');replacement?.focus({preventScroll:true});}
});
root.querySelector('.comp-tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();e.stopPropagation();select(e.key==='Home'?0:e.key==='End'?4:(state.tab+(e.key==='ArrowRight'?1:4))%5);root.querySelector('[data-comp-tab="'+state.tab+'"]').focus()});
window.competition={step(dir){const i=state.tab+dir;if(i<0||i>=names.length)return false;select(i);return true},activate(previous){select(previous===1?0:state.tab)}};
document.addEventListener('deck:render',e=>{if(e.detail.slide===2&&e.detail.previous!==2)window.competition.activate(e.detail.previous)});
root.querySelector('.comp-tabs').innerHTML=names.map((name,i)=>'<button type="button" data-comp-tab="'+i+'" role="tab" aria-controls="comp-view" title="'+name+'"><span>0'+(i+1)+'</span><b>'+short[i]+'</b></button>').join('');
render();
})();
