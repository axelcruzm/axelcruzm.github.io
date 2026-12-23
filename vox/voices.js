(() => {
 const names={'women-es':['Alma','Lía','Inés'],'men-es':['Leo','Iván','Raúl'],'women-en':['Rose','Ivy','Mae'],'men-en':['Jack','Finn','Cole']};
 globalThis.VOX_VOICES=Object.fromEntries(Object.entries(names).map(([key,list])=>{
   const [gender,lang]=key.split('-');
   return [key,list.map((name,i)=>({name,gender,lang,seq:i+1,id:key+'-'+(i+1),src:'audio/'+key+'-'+(i+1)+'.mp3?v=23',prototype:false}))];
 }));
})();
