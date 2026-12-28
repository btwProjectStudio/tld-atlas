
'use strict';
// An independent native dialog keeps Escape, tab order and the map camera local.
const welcome=(()=>{
 function content(){
  const close=t('Закрыть','Close');
  const storage=t('Журнал и личные метки','Journal and personal pins');
  return `<div class="welcomeArt">
    <strong>BPS <b>MAPS</b></strong>
    <button type="button" data-dismiss aria-label="${close}" title="${close}">${ico('close',18)}</button>
   </div>
   <div class="welcomeText">
    <h2 id="welcomeTitle">${t('Карта в разработке','Map in progress')}</h2>
    <p id="welcomeMessage">${t('Мы уточняем рельеф, входы и места находок. Метки подсказывают, где искать. Предметы и животные могут появиться в других местах или не появиться вовсе.','We’re still checking terrain, entrances and item locations. Pins suggest where to look. Items and wildlife may appear elsewhere or be absent from your run.')}</p>
    <details class="welcomeData">
     <summary>${ico('book',19)}<span>${storage}</span>${ico('down',16)}</summary>
     <p>${t('Журнал хранится в браузере. Если хранение данных отключено, записи исчезнут после закрытия вкладки. Сохраните копию через «Журнал» → «Экспорт». Чтобы вернуть записи, выберите «Импорт» и откройте файл JSON.','Your journal stays in this browser. If storage is disabled, closing the tab clears your entries. Save a copy with Journal → Export. To restore it, choose Import and open the JSON file.')}</p>
     <p>${t('Атлас не читает сохранения игры. Ссылка на карту не включает записи журнала и личные метки.','The atlas does not read your game saves. Shared map links leave out journal entries and personal pins.')}</p>
    </details>
    <div class="welcomeActions">
     <label class="welcomeLocale">${ico('world',17)}<select id="welcomeLanguage" aria-label="${t('Язык','Language')}">${localeOptions()}</select>${ico('down',15)}</label>
     <button type="button" data-dismiss class="accent" autofocus>${t('Понятно','Got it')}${ico('next',16)}</button>
    </div>
   </div>`;
 }
 function show(manual=false){
  // One dialog for each document visit. A restored tab can already have one.
  if($('welcome'))return;
  const initialLanguage=lang;
  const box=document.createElement('dialog');
  box.id='welcome';
  box.setAttribute('aria-labelledby','welcomeTitle');
  box.setAttribute('aria-describedby','welcomeMessage');
  box.innerHTML=content();
  document.body.append(box);
  box.addEventListener('keydown',e=>{
   e.stopPropagation();
   // Native Escape may also dismiss the linked floor underneath.
   if(e.key==='Escape'&&!e.isComposing){e.preventDefault();box.close()}
  });
  box.addEventListener('click',e=>{
   if(e.target.closest('[data-dismiss]'))box.close();
  });
  box.addEventListener('change',e=>{
   if(e.target.id!=='welcomeLanguage')return;
   const expanded=box.querySelector('details').open;
   chooseLanguage(e.target.value);
   box.innerHTML=content();
   box.querySelector('details').open=expanded;
   box.querySelector('select').focus({preventScroll:true});
  });
  box.addEventListener('close',()=>{
   box.remove();
   if(manual&&$('dialog').open){
    about();
    $('dialog').querySelector('[data-a="welcome"]')?.focus({preventScroll:true});
   }else if(lang!==initialLanguage&&$('dialog').open&&$('findSlot')&&viewing){
    // A linked floor may already be open below the welcome dialog.
    showInterior(floorIndex,true);
   }
  },{once:true});
  box.showModal();
 }
 return {show};
})();

