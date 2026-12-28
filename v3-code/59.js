
'use strict';
// BPS MAPS · Google Forms. This is the responder URL, never the editor or results.
const mapFeedback=(()=>{
 const form='https://docs.google.com/forms/d/e/1FAIpQLSf4JBuH1BezB1tzJLGtaSxlQr1emSAM10YREAGBq3yZV-Q9Rg/viewform';
 const entry='entry.988804489';
 const title=()=>t('Написать нам','Send feedback');
 const bubble='<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3.5h14A2.5 2.5 0 0 1 21.5 6v9a2.5 2.5 0 0 1-2.5 2.5h-8L5.5 21v-3.5H5A2.5 2.5 0 0 1 2.5 15V6A2.5 2.5 0 0 1 5 3.5ZM7.5 9h9m-9 4h5"/></svg>';
 function button(place){
  const caption=title();
  return btn('feedback',null,bubble+'<span>'+caption+'</span>','feedbackBtn '+place,
   'aria-haspopup="dialog" aria-label="'+caption+'" title="'+caption+'"');
 }

 // Build a fresh, canonical link from the public atlas index only. Never copy
 // the page URL, the current route, journal, filters, photos or a personal pin.
 function context(){
  const url=new URL('https://btwprojectstudio.github.io/tld-atlas/');
  const q=url.searchParams;
  q.set('lang',languageCode());
  const inSite=$('dialog').open&&$('findSlot')&&viewing&&items.has(viewing.id);
  const point=inSite?items.get(viewing.id):!$('popup').hidden?items.get(selected):null;
  const parts=['The Long Dark'];
  if(point||mode==='detail'){
   const k=point?point.k:region;
   q.set('region',A.slugs[k]);
   parts.push(nameOf(k));
   if(point){
    q.set('point',point.id);
    parts.push(label(point));
    if(inSite){
     const zone=currentZone();
     q.set('site',point.id);
     q.set('floor',String(floorIndex));
     if(zone.key!=='site'&&zones[zone.key])parts.push(localized(zones[zone.key]));
     const stop=$('roomSlot')?.dataset.stop;
     if(stop&&stationList(point,zone).some(id=>String(id)===stop)){
      q.set('stop',stop);
      if(inspection[stop])parts.push(localized(inspection[stop]));
     }
    }
   }
  }else{
   q.set('view','world');
   if(islandFocus)q.set('region','anna-island');
   parts.push(islandFocus?railTitle():t('Карта мира','World map'));
  }
  q.set('pins','none');
  const summary=parts.join(' · ');
  const prefilled=new URL(form);
  prefilled.searchParams.set('usp','pp_url');
  prefilled.searchParams.set(entry,summary+'\n'+url.href);
  return {summary,href:prefilled.href};
 }

 function open(source){
  if($('mapFeedback'))return;
  const {summary,href}=context();
  // A separate modal keeps the current room, floor and scroll position intact.
  const box=document.createElement('dialog');
  box.id='mapFeedback';
  box.setAttribute('aria-labelledby','feedbackTitle');
  box.setAttribute('aria-describedby','feedbackIntro');
  box.innerHTML=`<div class="split dialogTitle">
    <h2 id="feedbackTitle">${bubble}${title()}</h2>
    <button type="button" aria-label="${t('Закрыть','Close')}" title="${t('Закрыть','Close')}" autofocus>${ico('close')}</button>
   </div>
   <div class="body">
    <p id="feedbackIntro">${t('Сообщите об ошибке на карте, неточном переводе или проблеме с атласом. Здесь же можно предложить идею или новую игру.','Report a map error, translation issue or problem with the atlas. You can also suggest a feature or a new game.')}</p>
    <label class="feedbackPlace"><input type="checkbox" checked aria-describedby="feedbackLocation">
     <span>${t('Добавить место и ссылку на карту','Include location and map link')}
      <small id="feedbackLocation">${esc(summary)}</small></span>
    </label>
    <p class="feedbackPrivacy">${t('Место можно изменить в форме. Личные метки, маршруты и записи журнала не передаются.','You can edit the location in the form. Personal pins, routes and journal entries stay on your device.')}</p>
    <a class="accent" href="${esc(href)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">${t('Открыть форму','Open form')} <span aria-hidden="true">↗</span></a>
    <small class="feedbackHint">${t('Google Формы · В новой вкладке, без входа в аккаунт','Google Forms · Opens in a new tab, no sign-in needed')}</small>
   </div>`;
  const toggle=box.querySelector('input'),link=box.querySelector('a');
  toggle.onchange=()=>{link.href=toggle.checked?href:form};
  box.querySelector('button').onclick=()=>box.close();
  box.addEventListener('keydown',e=>{
   e.stopPropagation();
   if(e.key==='Escape'){e.preventDefault();box.close()}
  });
  box.addEventListener('click',e=>{
   if(e.target!==box)return;
   const r=box.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close();
  });
  box.onclose=()=>{
   box.remove();
   if(source?.isConnected)source.focus({preventScroll:true});
  };
  document.body.append(box);
  box.showModal();
 }
 return {button,open};
})();

