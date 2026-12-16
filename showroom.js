(() => {
 const es=document.documentElement.lang.startsWith('es'),t=(a,b)=>es?b:a;
 const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
 const {people,stages,systems}=chapters;
 const colors=['#31b4f5','#4d2ae8','#f2573f','#f7ca43'];
 const network=$('#network'),person=$('#person'),qty=$('#qty'),counts=people.map(()=>0);
 const esc=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;');
 const pos=people.map((_,i)=>({x:333*Math.cos(i*Math.PI/9),y:333*Math.sin(i*Math.PI/9)}));
 function draw(){
   const current=+person.value,p=people[current],total=counts.reduce((a,b)=>a+b,0);
   let lines='',dots='';
   const radii=counts.map((n,i)=>44+10*Math.sqrt(n)+(i===current?4:0));
   const center=110;
   pos.forEach((p,i)=>{p.x=333*Math.cos(i*Math.PI/9);p.y=333*Math.sin(i*Math.PI/9)});
   for(let step=0;step<60;step++)pos.forEach((p,i)=>{
    for(let j=0;j<i;j++){const q=pos[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy)||1,f=Math.max(0,radii[i]+radii[j]+10-d)/(2*d);
     p.x+=dx*f;p.y+=dy*f;q.x-=dx*f;q.y-=dy*f}
    const d=Math.hypot(p.x,p.y)||1,k=Math.max(1,(center+10+radii[i])/d);p.x*=k;p.y*=k
   });
   const edge=Math.max(400,...pos.map((p,i)=>Math.max(Math.abs(p.x),Math.abs(p.y))+radii[i]+6));
   const old=Array.from(network.querySelectorAll('g[data-p] circle'),e=>['cx','cy','r'].map(k=>+e.getAttribute(k)));
   people.forEach((role,i)=>{
     const a=i*Math.PI/9-Math.PI/2,x=400+pos[i].x,y=400+pos[i].y,on=i===current;
     const r=radii[i],c=colors[i%4],ink=on||counts[i]?i%4===1?'#fff':'#000':'#fff';
     let words=role.name.split(' ');
     if(words.length>2)words=[words[0],words.slice(1).join(' ')];
     const size=Math.min(18,151/Math.max(...words.map(w=>w.length)));
     lines+='<line x1="400" y1="400" x2="'+x+'" y2="'+y+'" stroke="'+(on?c:'#393939')+'" stroke-width="'+(on?5:2)+'"/>';
     dots+='<g data-p="'+i+'" transform="translate('+x+' '+y+')"><circle r="'+r+'" fill="'+(on||counts[i]?c:'#121212')+'" stroke="'+c+'" stroke-width="3"/><text fill="'+ink+'" font-size="'+size+'">'+words.map((w,j)=>'<tspan x="0" y="'+((j-(words.length-1)/2)*18+5-(counts[i]?7:0))+'">'+esc(w)+'</tspan>').join('')+(counts[i]?'<tspan x="0" dy="20">'+counts[i]+'</tspan>':'')+'</text></g>';
   });
   network.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(400-edge)+' '+(400-edge)+' '+(edge*2)+' '+(edge*2)+'" font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle"><rect x="'+(400-edge)+'" y="'+(400-edge)+'" width="'+(2*edge)+'" height="'+(2*edge)+'" fill="#080808"/>'+lines+dots+'<circle cx="400" cy="400" r="110" fill="#fff"/><text x="400" y="399" font-size="52" letter-spacing="-3">'+(total||'AXEL')+'</text><text x="400" y="434" font-size="17">'+(total?t('TEAM SIZE','PERSONAS'):'CRUZ')+'</text></svg>';
   if(old.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches)network.querySelectorAll('g[data-p]').forEach((g,i)=>{const c=g.querySelector('circle'),[x,y,r]=old[i];g.animate([{transform:'translate('+(x-c.getAttribute('cx'))+'px,'+(y-c.getAttribute('cy'))+'px)'},{transform:'translate(0,0)'}],350);c.animate([{r:r+'px'},{r:c.getAttribute('r')+'px'}],350)});
   $('#roleInfo').textContent=p.detail;qty.value=counts[current];$('#minus').disabled=!counts[current];
   $('#headcount').textContent='Total '+total;
   $('#roleCase').dataset.case=p.case;$('#roleCase').textContent=t('See case','Ver caso')+' · '+p.case.toUpperCase();
   $('#roster').replaceChildren();
   counts.forEach((x,i)=>{if(x){const li=document.createElement('li'),b=document.createElement('button');b.textContent=people[i].name+' × '+x;b.onclick=()=>{person.value=i;draw()};li.append(b);$('#roster').append(li)}});
 }
 network.addEventListener('click',e=>{const node=e.target.closest('[data-p]');if(node){person.value=node.dataset.p;draw()}});
 person.onchange=draw;
 function set(n){counts[+person.value]=Number.isSafeInteger(n)&&n>=0?n:0;draw()}
 qty.onchange=()=>set(+qty.value);$('#plus').onclick=()=>set(+qty.value+1);$('#minus').onclick=()=>set(+qty.value-1);
 $('#reset').onclick=()=>{counts.fill(0);person.value=0;draw()};
 $('#save').onclick=()=>{
  const url=URL.createObjectURL(new Blob([network.innerHTML],{type:'image/svg+xml'})),img=new Image();
  img.onload=()=>{let canvas=document.createElement('canvas');canvas.width=canvas.height=2000;canvas.getContext('2d').drawImage(img,0,0,2000,2000);URL.revokeObjectURL(url);const a=document.createElement('a');a.href=canvas.toDataURL();a.download='Axel-Cruz-Team.png';a.click()};img.src=url;
 };
 draw();
 function mark(sel,idx){all(sel).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)))}
 let stage=0;
 function phase(i){
  stage=i;mark('[data-stage]',i);const x=stages[i];
  $('#phase').innerHTML='<div><h4>'+x.title+'</h4><p>'+x.text+'</p></div><dl>'+[t('Who','Quién'),t('Deliverable','Entregable'),t('Ready when','Avanzamos si')].map((a,j)=>'<dt>'+a+'</dt><dd>'+[x.owner,x.output,x.gate][j]+'</dd>').join('')+'</dl>';
  $('#forward').textContent=i===7?t('Start over','Volver al inicio'):t('Next stage','Siguiente etapa');
  $('.stepBody').style.setProperty('--step',colors[i%4]);
 }
 all('[data-stage]').forEach((b,i)=>b.onclick=()=>phase(i));$('#forward').onclick=()=>phase((stage+1)%8);phase(0);
 let sys='hino',v='user';
 function system(){
  const x=systems[sys],nodes=x.views[v];$('#metric').textContent=x.metric;
  mark('[data-system]',Object.keys(systems).indexOf(sys));mark('[data-view]',['user','architecture','ownership'].indexOf(v));
  $('#nodes').replaceChildren();
  function node(j){const n=nodes[j];mark('#nodes button',j);$('#nodeInfo').innerHTML='<strong>'+esc(n[1]||n[0])+'</strong><p>'+esc(n[2])+'</p>'}
  nodes.forEach((n,j)=>{const b=document.createElement('button');b.textContent=n[0];b.onclick=()=>node(j);$('#nodes').append(b)});node(0);
 }
 all('[data-system]').forEach(b=>b.onclick=()=>{sys=b.dataset.system;system()});
 all('[data-view]').forEach(b=>b.onclick=()=>{v=b.dataset.view;system()});system();
 function ratio(){const n=+$('#den').value;$('#ratio').textContent=(12000/n).toLocaleString(es?'es-MX':'en',{maximumFractionDigits:1})+'%';$('#decision').textContent=n===200?t('52 did not finish. I would check where learners stopped.','52 personas no terminaron. Revisaría en qué etapa abandonaron.'):t('28 finished without passing. I would review the assessment.','28 terminaron sin aprobar. Revisaría la evaluación.')}
 $('#den').onchange=ratio;ratio();
 function route(){const hash=location.hash.slice(1);if(hash==='analytics')$('#analytics').open=true;
  if(hash==='architecture'){v='architecture';system();$('#systems').scrollIntoView()}
  if(hash.startsWith('case-')){const id=hash.slice(5);const target=all('.exhibit').find(b=>b.dataset.case===id);if(target){target.scrollIntoView({block:'center'});target.click()}}
 }
 addEventListener('hashchange',route);route();
 const nav=all('.chapterNav a');let scheduled=false;
 function highlight(){scheduled=false;let active=nav.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.42).pop()||nav[0];
  nav.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))}
 addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(highlight)}},{passive:true});highlight();
})();
// Begin decoding the illustration before it scrolls into view.
if('IntersectionObserver' in window){
 const art=document.querySelector('#creative-practice');
 const near=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return;
  art.querySelectorAll('img').forEach(img=>{if(getComputedStyle(img).display!=='none')img.loading='eager'});
  near.disconnect();
 },{rootMargin:'1300px 0px'});
 near.observe(art);
}
