(()=>{
 const langs=document.querySelector('.langs');
 if(!langs)return;
 const es=document.documentElement.lang.startsWith('es');
 const Audio=window.AudioContext||window.webkitAudioContext;
 if(!Audio)return;
 const button=document.createElement('button');
 button.type='button';button.id='sound';button.className='sound';
 button.innerHTML='<svg aria-hidden="true" fill="none" width="20" height="20" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="off" d="m16 9 6 6m0-6-6 6"/><path class="on" d="M16 8q5 4 0 8m3-11q8 7 0 14"/></svg>';
 langs.prepend(button);
 const key='axel-interaction-audio',tones=[261.63,329.63,392,440,523.25,659.25];
 let enabled=false,ctx,last=-1;
 function paint(){
   try{enabled=localStorage.getItem(key)==='on'}catch{}
   button.setAttribute('aria-pressed',String(enabled));
   button.title=es?(enabled?'Desactivar sonido':'Activar sonido'):(enabled?'Mute sounds':'Enable sounds');
   button.setAttribute('aria-label',button.title);
 }
 paint();addEventListener('pageshow',paint);addEventListener('storage',paint);
 async function play(index,confirm=false){
   if(!enabled)return;
   try{
     ctx ||= new Audio();
     if(ctx.state!=='running')await ctx.resume();
     if(!enabled||ctx.state!=='running')return;
     const now=ctx.currentTime;
     if(!confirm&&now-last<.08)return;
     last=now;
     for(const [multiple,volume] of [[1,.036],[2,.009]]){
       const osc=ctx.createOscillator(),env=ctx.createGain();
       osc.type='sine';osc.frequency.value=tones[index%6]*multiple*(confirm?1.5:1);
       env.gain.setValueAtTime(.00001,now);
       env.gain.exponentialRampToValueAtTime(volume,now+.008);
       env.gain.exponentialRampToValueAtTime(.00001,now+.25);
       osc.connect(env).connect(ctx.destination);osc.start(now);osc.stop(now+.27);
       osc.onended=()=>{osc.disconnect();env.disconnect()};
     }
   }catch{}
 }
 button.onclick=()=>{
   enabled=!enabled;
   try{localStorage.setItem(key,enabled?'on':'off')}catch{}
   paint();if(enabled)play(3,true);else ctx?.suspend().catch(()=>{});
 };
 const tiles=Array.from(document.querySelectorAll('.tile'));
 const selector='button,a[href],summary,[role="button"],[data-p]';
 function control(e){
   const el=e.target.closest?.(selector);
   if(el&&el!==button&&!el.matches(':disabled,[aria-disabled="true"]'))return el;
 }
 function pitch(el){
   const i=tiles.indexOf(el);
   if(i>=0)return i;
   if(el.id==='plus')return 4;
   if(el.id==='minus')return 0;
   return (el.getAttribute('aria-label')||el.textContent.trim()||el.id).length%6;
 }
 document.addEventListener('pointerover',e=>{
   const el=control(e);
   if(el&&e.pointerType==='mouse'&&!el.contains(e.relatedTarget))play(pitch(el));
 },true);
 document.addEventListener('focusin',e=>{
   const el=control(e);if(el&&el.matches(':focus-visible'))play(pitch(el));
 },true);
 document.addEventListener('click',e=>{const el=control(e);if(el)play(pitch(el),true)},true);
})();
