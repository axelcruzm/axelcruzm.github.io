(() => {
  const es=document.documentElement.lang.startsWith('es');
  const $=s=>document.querySelector(s);
  function syncLang(){document.querySelectorAll('.langs a').forEach(el=>el.hash=location.hash)}
  syncLang();addEventListener('hashchange',syncLang);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const signal=$('.signal');
  if(signal){
    const [center,blue,red]=signal.children;
    let frame,visible=false,start=0;
    // Two phase-shifted lobes. Stagger the crossings so each dot has its own beat.
    function paint(t){
      const phase=(t-start)%7200/7200;
      let proximity=0;
      [blue,red].forEach((dot,i)=>{
        const u=Math.max(0,Math.min(1,(phase-.045-i*.105)/.79));
        const a=2*Math.PI*(u-.048*Math.sin(2*Math.PI*u))+i*Math.PI;
        const x=92*Math.cos(a),y=21*Math.sin(2*a);
        const w=Math.exp(-Math.pow(x/17,2));
        dot.setAttribute('cx',100-x);dot.setAttribute('cy',30-y);
        dot.setAttribute('r',5+1.05*w);proximity=Math.max(proximity,w);
      });
      center.setAttribute('fill',proximity>.15?'#f7ca43':'#4d2ae8');
      center.setAttribute('r',5+5*proximity);
      frame=requestAnimationFrame(paint);
    }
    function sync(){
      cancelAnimationFrame(frame);
      if(motion.matches){[center,blue,red].forEach((d,i)=>{d.setAttribute('cx',[100,8,192][i]);d.setAttribute('cy',30);d.setAttribute('r',5)});center.setAttribute('fill','#4d2ae8');return}
      if(visible&&!document.hidden){start=performance.now();frame=requestAnimationFrame(paint)}
    }
    new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(signal);
    document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);
    const making=$('#making');
    $('.making').onclick=()=>making.showModal();
    making.querySelector('button').onclick=()=>making.close();
    making.addEventListener('click',e=>{if(e.target===making)making.close()});
    const scene=$('.command');
    let tick=0;
    function tint(){
      tick=0;const p=motion.matches?0:Math.min(1,Math.max(0,1-scene.getBoundingClientRect().top/innerHeight));
      document.documentElement.style.setProperty('--tint',Math.round(p*17)+'%');
    }
    function request(){if(!tick)tick=requestAnimationFrame(tint)}
    addEventListener('scroll',request,{passive:true});addEventListener('resize',request);motion.addEventListener('change',request);request();
  }
})();
;(()=>{
 const p=document.querySelector('.portrait'),es=document.documentElement.lang.startsWith('es');
 if(p){
 p.tabIndex=0;p.setAttribute('role','link');p.setAttribute('aria-label',es?'Axel Cruz · Ver experiencia':'Axel Cruz · View experience');
 p.onclick=()=>location.href=(es?'work-es':'work')+'.html#experience';
 p.onkeydown=e=>{if(e.key==='Enter')p.click()};
 const alt=new Image();alt.src='assets/axel-at-work.webp';const original=p.src;
 p.onpointerenter=()=>{if(alt.naturalWidth)p.src=alt.src};p.onpointerleave=()=>p.src=original;
 }
 const v=document.querySelector('.voices');if(!v)return;
 v.open=true;const summary=v.querySelector('summary');summary.tabIndex=-1;summary.onclick=e=>e.preventDefault();
 const rows=[...v.querySelectorAll('article')];let i=0,run=!matchMedia('(prefers-reduced-motion:reduce)').matches;
 function change(n){i=(i+n+rows.length)%rows.length;rows.forEach((r,j)=>r.hidden=i!==j);if(run)rows[i].animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],350)}
 function control(label,s,cb){let b=document.createElement('button');b.type='button';b.textContent=s;b.setAttribute('aria-label',label);b.onclick=cb;v.append(b);return b}
 control(es?'Anterior':'Previous','←',()=>change(-1));control(es?'Siguiente':'Next','→',()=>change(1));
 const pause=control(es?'Pausar o reproducir':'Pause or play',run?'Ⅱ':'▶',()=>{run=!run;pause.textContent=run?'Ⅱ':'▶'});
 change(0);setInterval(()=>{if(run&&!document.hidden&&!v.matches(':hover')&&v.getBoundingClientRect().top<innerHeight&&v.getBoundingClientRect().bottom>0)change(1)},7500)
})();
