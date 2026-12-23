(() => {
 const dict={
 'VOICE STUDIO':'ESTUDIO DE VOZ',Audio:'Estudio de',Voiceover:'locución',Production:'y producción',House:'de audio',
 'Premium Spanish & English':'En español e inglés','Listen to voice samples':'Escucha nuestras voces',Voice:'Voz',Language:'Idioma de la voz',Women:'Mujeres',Men:'Hombres',English:'Inglés',Spanish:'Español','Eng.':'Ing.',
 'Available voices':'Voces disponibles','VOX voiceover studio':'Estudio de locución VOX','Vox et Veritas studio home':'Inicio de VOX ET VERITAS','VOX services':'Servicios de VOX','Meeting request':'Solicitud de reunión',
 Writing:'Redacción',Editing:'Edición',Translation:'Traducción','Audio Production':'Producción de audio',
 'A comprehensive solution for content that really connects.':'Todo lo que necesitas para conectar con tu audiencia.',
 'We are':'Somos','We bring stories to life with the right voice, in Spanish and English.':'Damos vida a tus historias con la voz indicada, en español e inglés.',
 'From the first line to the final mix, we make sure your message sounds like you.':'Desde la primera línea hasta la mezcla final, cuidamos que tu mensaje suene a ti.',
 'Remove selected voice':'Quitar voz seleccionada','Request a Meeting':'Solicitar una reunión','Close meeting form':'Cerrar solicitud de reunión','What You have in mind':'¿Qué tienes en mente?',
 'Project type, audience, and where the content will be used':'Tipo de proyecto, público y dónde usarás el contenido','Project language':'Idioma del proyecto','Spanish & English':'Español e inglés','Not sure yet':'Por definir','Target delivery':'Fecha de entrega',Optional:'Opcional','e.g. December 12':'Ej. 12 de diciembre','Prepare Meeting Request':'Preparar solicitud de reunión','Your brief':'Tu solicitud','Open email draft':'Abrir borrador de correo','Copy brief':'Copiar solicitud','Close services':'Cerrar servicios','Previous service':'Servicio anterior','Next service':'Servicio siguiente','Request a Virtual Meeting':'Solicitar una reunión virtual'
 };
 let es=false;
 try{es=localStorage.getItem('vox.ui')==='es'}catch{}
 window.voxText=(en,spanish)=>es?spanish:en;
 const updates=[], walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 for(let n=walker.nextNode();n;n=walker.nextNode()){
  const original=n.data,key=original.trim();
  if(Object.hasOwn(dict,key))updates.push(()=>n.data=es?original.replace(key,dict[key]):original);
 }
 for(const a of ['aria-label','placeholder'])for(const el of document.querySelectorAll('['+a+']')){
  const key=el.getAttribute(a);
  if(Object.hasOwn(dict,key))updates.push(()=>el.setAttribute(a,es?dict[key]:key));
 }
 const button=document.getElementById('site-lang'),title=document.title;
 function apply(){
  document.documentElement.lang=es?'es':'en';
  document.title=es?'VOX ET VERITAS · Estudio de locución y producción de audio':title;
  button.title=es?'Switch page to English':'Cambiar página a español';
  button.setAttribute('aria-label',button.title);
  updates.forEach(fn=>fn());
  document.dispatchEvent(new Event('vox:language'));
 }
 button.onclick=()=>{es=!es;try{localStorage.setItem('vox.ui',es?'es':'en')}catch{}apply()};
 apply();
})();
