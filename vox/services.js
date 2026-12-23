(() => {
  'use strict';
  // Set to VOX's approved Google appointment schedule (or another hosted booking page).
  const BOOKING_URL='';
  const founder={src:'joanna.webp',alt:'Joanna Nichols',kind:'portrait'};
  const services=[
    {title:'Writing',summary:'Turn an idea into a script that sounds natural out loud and gives the audience a reason to listen.',
      facts:[['You bring','Your goal, audience and anything already on the page.'],['We shape','The message, structure and voice for the format.'],['You get','A script ready to review and take into production.']],media:{src:'art0.webp?v=231203',kind:'art'}},
    {title:'Editing',summary:'Keep what makes the writing yours. Tighten what gets in the way.',
      facts:[['We refine','Structure, clarity, rhythm and consistency.'],['We check','Grammar, tone and how the copy reads aloud.'],['You get','A polished text that keeps your point of view.']],media:{src:'art1.webp?v=231203',kind:'art'}},
    {title:'Translation',summary:'Carry the meaning, tone and intent across Spanish and English so the message feels at home in both.',
      facts:[['We adapt','Idioms, cultural references and phrasing for the audience.'],['For audio','We check how the translated script reads and sounds.'],['You get','A script ready for review, recording or publication.']],media:{src:'art2.webp?v=231203',kind:'art'}},
    {title:'Audio Production',summary:'Take your script from the right voice to a finished track in Spanish, English or both.',
      facts:[['Before recording','Cast and direct the voice to fit the brief.'],['In the studio','Record the read and agreed variations.'],['Before delivery','Edit, mix and check the final audio for its intended use.']],media:founder},
    {title:'Let’s talk.',summary:'Tell us what you’re making and where you need a hand. We’ll figure out the next step together.',
      facts:[],media:{src:'gaby.webp',alt:'Gaby Sánchez',kind:'portrait'}}
  ];
  const tr=window.voxText;
  const spanish=[
    {title:'Redacción',summary:'Convertimos tu idea en un guion que suena natural y despierta el interés de quien escucha.',facts:[['Nos compartes','Tu objetivo, tu público y los textos que ya tengas.'],['Definimos','El mensaje, la estructura y la voz que pide el formato.'],['Recibes','Un guion listo para revisar y producir.']]},
    {title:'Edición',summary:'Cuidamos lo que hace tuyo el texto y afinamos lo que distrae del mensaje.',facts:[['Afinamos','La estructura, la claridad, el ritmo y la coherencia.'],['Revisamos','La gramática, el tono y la lectura en voz alta.'],['Recibes','Un texto pulido que conserva tu punto de vista.']]},
    {title:'Traducción',summary:'Conservamos el sentido, el tono y la intención para que el mensaje suene natural en español e inglés.',facts:[['Adaptamos','Los modismos, las referencias culturales y las expresiones a tu público.'],['Para audio','Probamos el guion traducido en voz alta.'],['Recibes','Un guion listo para revisar, grabar o publicar.']]},
    {title:'Producción de audio',summary:'De la elección de la voz a la mezcla final, producimos tu audio en español, inglés o ambos.',facts:[['Antes de grabar','Elegimos la voz y definimos la dirección de la interpretación.'],['En el estudio','Grabamos el guion y las variantes acordadas.'],['Entrega','Editamos, mezclamos y verificamos el audio para su uso final.']]},
    {title:'Hablemos.',summary:'Cuéntanos qué estás creando y en qué podemos ayudarte. Juntos definiremos el siguiente paso.',facts:[]}
  ];
  const $=id=>document.getElementById(id);
  const dialog=$('services-dialog'), book=$('service-book');
  let index=0;
  function render(){
    const last=index===services.length-1, service=tr(services[index],spanish[index]);
    $('service-title').textContent=service.title;
    $('service-index').textContent=last?tr('VOX ET VERITAS / STUDIO','VOX ET VERITAS / ESTUDIO'):tr('VOX SERVICES','SERVICIOS DE VOX');
    $('service-summary').textContent=service.summary;
    const data=$('service-data');
    data.replaceChildren(...service.facts.map(([name,copy])=>{
      const row=document.createElement('div'), term=document.createElement('dt'), value=document.createElement('dd');
      term.textContent=name;value.textContent=copy;row.append(term,value);return row;
    }));
    const media=services[index].media, image=$('service-image');
    $('service-photo').dataset.media=media.kind;
    image.alt=media.alt??'';
    image.src=media.kind==='seal'?media.src:'services-media/'+media.src;
    $('service-caption').hidden=media.kind!=='portrait';
    $('service-caption').querySelector('strong').textContent=media.alt||'';
    $('service-caption').querySelector('span').textContent=last?'VOX ET VERITAS':tr('Founder','Fundadora')+' · VOX ET VERITAS';
    $('service-prev').disabled=index===0;
    $('service-next').disabled=last;
    $('service-progress').textContent=String(index+1).padStart(2,'0')+' / '+String(services.length).padStart(2,'0');
    book.hidden=!last;book.textContent=BOOKING_URL?'Book a Virtual Meeting':tr('Request a Virtual Meeting','Solicitar una reunión virtual');
    $('service-story').classList.remove('arriving');
    requestAnimationFrame(()=>$('service-story').classList.add('arriving'));
  }
  function step(dir){
    const next=index+dir;
    if(next<0||next>=services.length)return;
    index=next;render();$('service-title').focus({preventScroll:true});
  }
  for(const button of document.querySelectorAll('[data-service]')){
    button.onclick=()=>{
      document.dispatchEvent(new Event('vox:services'));
      index=Number(button.dataset.service);render();dialog.showModal();$('service-title').focus({preventScroll:true});
    };
  }
  $('service-prev').onclick=()=>step(-1);$('service-next').onclick=()=>step(1);
  $('close-services').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
  });
  book.onclick=()=>{
    if(BOOKING_URL){
      window.open(BOOKING_URL,'_blank','noopener,noreferrer');
      return;
    }
    dialog.close();document.dispatchEvent(new Event('vox:meeting'));
  };
})();

