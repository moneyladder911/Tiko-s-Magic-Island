// Register after the initial page is usable; do not compete with the hero image.
(()=>{
 if(!('serviceWorker' in navigator)||location.protocol==='file:')return;
 const button=document.getElementById('offline-download'),note=document.getElementById('offline-note');
 const pl=document.documentElement.lang==='pl';
 const msg=(en,po)=>pl?po:en;
 let ready;
 function start(){
  if(ready)return ready;
  ready=navigator.serviceWorker.register('/sw.js',{scope:'/'}).then(()=>navigator.serviceWorker.ready);
  ready.then(()=>{if(button)button.hidden=false;
    // Warm only the current page, plus its already loaded artwork.
    const warm=()=>{const worker=navigator.serviceWorker.controller;if(!worker)return;
      worker.postMessage({type:'WARM_PAGE',path:location.pathname,assets:[...new Set([...document.images].filter(i=>i.complete&&i.naturalWidth&&i.currentSrc).map(i=>i.currentSrc).concat(performance.getEntriesByType('resource').filter(r=>r.name.endsWith('.webp')).map(r=>r.name)))]})};
    if(navigator.serviceWorker.controller)warm();else navigator.serviceWorker.addEventListener('controllerchange',warm,{once:true});
  }).catch(()=>{if(note)note.textContent=msg('Offline saving is unavailable in this browser.','Zapisywanie offline jest niedostępne w tej przeglądarce.')});
  return ready;
 }
 if(document.readyState==='complete')start();else window.addEventListener('load',start,{once:true});
 if(button)button.addEventListener('click',async()=>{
  button.disabled=true;
  note.textContent=msg('Preparing offline download…','Przygotowujemy pobieranie offline…');
  try{
   const registration=await start();
   const worker=registration.active;if(!worker)throw Error('Worker unavailable');
   const channel=new MessageChannel();
   channel.port1.onmessage=({data})=>{
    if(data.type==='progress'){note.textContent=msg('Saving island: ','Zapisywanie wyspy: ')+data.done+'/'+data.total;return}
    button.disabled=false;channel.port1.close();
    note.textContent=data.type==='complete'?msg('Island saved! Games, stories and activities are ready for offline play. Videos need internet.','Wyspa zapisana! Gry, bajki i zabawy są dostępne offline. Filmy wymagają internetu.'):msg('Some files could not be saved. Please try again when connected.','Nie udało się zapisać wszystkich plików. Spróbuj ponownie po połączeniu z internetem.');
   };
   worker.postMessage({type:'DOWNLOAD_OFFLINE'},[channel.port2]);
  }catch{button.disabled=false;note.textContent=msg('Could not save the island. Please try again.','Nie udało się zapisać wyspy. Spróbuj ponownie.')}
 });
})();
