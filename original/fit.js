(()=>{
 const game=document.querySelector('#game-dialog');
 const host=window.frameElement?.closest('.game-stage')?.ownerDocument.body;
 function sync(){host?.classList.toggle('playing',game.open)}
 new MutationObserver(sync).observe(game,{attributes:true,attributeFilter:['open']});
 sync();
})();
// Refit only when content or the available viewport changes.
(()=>{
 const dialogs=[...document.querySelectorAll('dialog')];
 function fit(d){
   if(!d.open)return;
   d.style.zoom='';
   d.style.maxHeight='';
   const room=innerHeight-12;
   let scale=1;
   for(let step=0;step<4;step++){
     const height=d.scrollHeight+2;
     if(height*scale<=room&&d.scrollHeight<=d.clientHeight)break;
     scale=Math.max(.65,Math.min(scale-.01,(room-7)/height));
     d.style.zoom=scale;
     d.style.maxHeight=Math.floor(room/scale)+'px';
   }
 }
 function fitAll(){dialogs.forEach(fit)}
 for(const d of dialogs){
   const watch=new MutationObserver(()=>fit(d));
   watch.observe(d,{attributes:true,attributeFilter:['open','hidden'],childList:true,characterData:true,subtree:true});
 }
 addEventListener('resize',fitAll);
 document.fonts.ready.then(fitAll);
})();
