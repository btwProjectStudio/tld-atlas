'use strict';
function goHome(){
 leaveAnna();
 $('dialog').close();$('popup').hidden=true;$('hover').hidden=true;
 selected=viewing=originPin=null;search='';active.clear();openGroup=-1;resultPage=0;
 page='map';mode='world';collapsed=true;placing=mobileOpen=hideDone=false;revealedRegion=null;
 namesOn=true;route=[];storeAngle('world',0);angleCache={};turns=0;position=null;meridian=region;destination=region===4?3:4;
 render();measure();resetCamera();
}
function changeRegion(k,{preserve=false,reveal=false,filter=null,islandTabs=false}={}){
 if(!K.includes(k))return;
 leaveAnna();
 // Only the dedicated island pin strip carries the current view across
 // sheets. Following an exit or an ordinary region link never reveals loot.
 const keep=islandTabs&&mode==='detail'&&annaKeys.includes(region)&&annaKeys.includes(k);
 const keepAll=keep&&allPinsShown();
 if(!keep&&(mode!=='world'||filter!==null))active.clear();
 if(filter!==null&&pinAllowed(filter))active.add(filter);
 revealedRegion=null;
 originPin=null;turns=0;position=null;region=k;mode='detail';selected=null;placing=false;
 if(keepAll)revealedRegion=k;
 else if(reveal)showAllPins();
 if(!preserve){page='map';search='';if(!route.length)meridian=k}
 mobileOpen=false;$('popup').hidden=true;resetCamera(true);render();
}
function pickPage(id){
 closePopup();placing=false;search='';
 mobileOpen=!(mobile()&&page===id&&mobileOpen);collapsed=false;page=id;
 if(id==='route'&&!route.length){meridian=region;if(destination===region)destination=region===3?4:3}
 render();
}
function showAllPins(){
 active.clear();revealedRegion=region;pinsHidden=false;
 hideDone=false;save('hide','0');
}
function requestAllPins(){
 if(mode==='world')return choosePinRegion();
 if(!hasPinConsent())return confirmAllPins();
 // Keep the choice local to this visit. Only the eye controls landmark labels.
 pinsHidden=!pinsHidden;
 if(pinsHidden&&get(originPin)?.j)originPin=null;
 filterChanged();
}
function showWorld(keepFilters=false){
 leaveAnna();
 cancelWheel();revealedRegion=null;
 if(!keepFilters)active.clear();
 if(page==='regions'||page==='results')page='map';
 search='';mobileOpen=false;placing=false;closePopup();
 mode='world';originPin=null;turns=0;position=null;resetCamera();render();
}
function flip(a,id){const i=a.indexOf(id);if(i<0)a.push(id);else a.splice(i,1)}
function filterChanged(){
 if(active.size)revealedRegion=null;

 closePopup();toolbar();list(true);syncURL();
}
function renameRun(isNew){
 if(isNew&&book.runs.length>=30)return toast(t('Достигнут лимит прохождений.','Playthrough limit reached.'));
 dialog(isNew?t('Новое прохождение','New playthrough'):t('Переименовать','Rename'),`<form id="rename"><label class="field">${t('Название','Name')}<input maxlength="50" name="title" value="${isNew?'':esc(run().title)}" required></label><button class="accent" type="submit">${t('Сохранить','Save')}</button></form>`);
 const form=$('rename');form.elements.title.focus();
 form.onsubmit=e=>{
  e.preventDefault();const title=form.elements.title.value.trim();if(!title)return;
  if(isNew){book.runs.push(blank());book.current=book.runs.length-1}
  run().title=title;$('dialog').close();commit();closePopup();render();
 };
}
function exportBook(){
 if(locked)return toast(t('Исходный журнал не читается. Экспорт отменён.','The original journal is unreadable. Export cancelled.'));
 const data=JSON.stringify(book);
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download='BPS-MAPS-'+new Date().toISOString().slice(0,10)+'.json';
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
$('import').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';if(!file)return;
 try{
  if(file.size>5500000)throw Error();
  const next=validate(JSON.parse(await file.text()));
  if(book.runs.length+next.runs.length>30)return toast(t('Нельзя добавить больше 30 прохождений.','Only 30 playthroughs are supported.'));
  dialog(t('Импорт журнала','Import journal'),note(t('Текущие записи сохранятся. Будет добавлено прохождений','Existing notes will be kept. Playthroughs to add')+' — '+next.runs.length)+btn('append','plus',t('Добавить','Add'),'accent'));
  $('dialog').querySelector('[data-a="append"]').onclick=()=>{
    const old=book;
    book={schema:old.schema,current:old.runs.length+next.current,runs:old.runs.concat(next.runs)};
    if(!commit()){book=old;toast(t('Не удалось сохранить импорт. Прежний журнал сохранён.','Import not saved. Your old journal is intact.'),5200)}
    $('dialog').close();closePopup();render();
  };
 }catch{toast(t('Не удалось прочитать журнал BPS MAPS.','Invalid BPS MAPS journal.'))}
};
async function share(){
 if(!location.protocol.startsWith('http')){
  dialog(t('Локальная карта','Local map'),note(t('Эта копия открыта с устройства. Для ссылки нужен опубликованный адрес. Параметры вида можно перенести в другую копию. Личные записи в них не входят.','This file is open locally. A shareable link needs a published address. View parameters can be transferred to another copy. They exclude personal notes.'))+`<input readonly value="${esc(new URL(linkURL(true)).search)}">`);
  return;
 }
 try{await navigator.clipboard.writeText(linkURL(true));toast(t('Ссылка скопирована','Link copied'))}
 catch{dialog(t('Скопируйте ссылку','Copy this link'),`<input readonly value="${esc(linkURL(true))}">`);$('dialog').querySelector('input').select()}
}
function focusSearch(){
 const keep=page==='map'&&!!search;
 const reuse=keep&&!collapsed&&!placing&&$('search')?.value===search;
 mobileOpen=true;collapsed=false;page='map';placing=false;closePopup();
 if(reuse){
  // The result list already reflects the current region. Reopening it should
  // not rebuild hundreds of rows or discard keyboard navigation state.
  document.body.classList.add('opened');
  $('mobile').querySelector('[data-a="page:map"]')?.classList.add('active');
  restoreSearchPosition();
 }else render(keep);
 $('search').focus({preventScroll:true});
}
function focusNote(){
 const p=get(selected);if(!p)return;
 const [x,y,a,b]=A.boxes[p.k];
 editNote(null,clamp(p.x,x,x+a),clamp(p.y,y,y+b),label(p));
}
function action(raw,source,keyboard=false){
 const [a,v]=raw.split(':'),j=+v;
 switch(a){
  case 'tallies':tallyList();return;
  case 'catalog':oddsCatalog(v||'',true);return;
  case 'compare':compareOdds(j,raw.split(':')[2]||'');return;
  case 'observe':observe(v);return;
  case 'record':case 'unrecord':saveObservation(v,a==='record');return;
  case 'gearFloor':{
   const [,,floor,item]=raw.split(':');
   openInterior(v,+floor);
   const input=$('finding').elements.nameOfItem;
   input.value=lootName(+item);input.focus();input.scrollIntoView({block:'center'});return;
  }
  case 'returnfloor':returnSite=false;if(viewing)showInterior(floorIndex);return;
  case 'home':goHome();return;
  case 'rail':openAnna(j);return;
  case 'exits':exitDialog();return;
  case 'origin':originPin=v&&originPin!==v&&get(v)?v:null;$('dialog').close();closePopup();toast(originPin?t('Точка отсчёта задана. Выберите цель.','Origin set. Select a destination.'):t('Отсчёт от центра','Using the map centre'));return;
  case 'compass':navigation();return;
  case 'northReset':northOffset(0);return;
  case 'turn':quarterTurn(j);return;
  case 'orient':northOffset(j);return;
  case 'tutorial':tutorial(v);return;
  case 'transfer':tutorial('transfer');return;
  case 'finishSurvey':{
   const key=surveyKey();const pos=$('dialog').querySelector('.body').scrollTop;
   if(!run().surveys.includes(key)&&run().surveys.length>=12000)return toast(t('Журнал заполнен','Journal full'));
   flip(run().surveys,key);commit();findForm();$('dialog').querySelector('.body').scrollTop=pos;return;
  }
  case 'findlist':findList();return;
  case 'changeQty':adjustFind(j,+raw.split(':')[2]);return;
  case 'removeFind':adjustFind(j,0);return;
  case 'findSite':{const f=run().finds[j];openInterior(f.site,f.zone);return}
  case 'findEdit':findForm(j);return;
  case 'distribution':$('seriesRows').innerHTML=surveyRows(j);for(const b of $('series').children)b.classList.toggle('active',b.dataset.a===raw);return;
  case 'groupMap':hideDone=false;$('dialog').close();changeRegion(j,{filter:+raw.split(':')[2]});return;
  case 'fieldBook':showFieldBook();return;
  case 'fieldLevel':
   if(region!==16||!Number.isInteger(j)||!experience[j])return;
   returnSite=false;run().level=j;commit();closePopup();render(true);showFieldBook();return;
  case 'fieldSpot':openFieldStop(j);return;
  case 'levels':levels();return;
  case 'site-level':levels(true);return;
  case 'level':chooseLevel(j);return;
  case 'landmarks':pickPage('map');$('list').querySelector('.annaPlaces')?.scrollIntoView({block:'start'});return;
  case 'buildings':siteList();return;
  case 'insidePin':{
   const p=get(selected),site=p?.fixtureSite&&get(p.fixtureSite),zone=site&&profiles[site.id]?.layout[j];
   if(!zone)return;
   const i=stationList(site,zone).indexOf(p.j);if(i<0)return;
   openInterior(site.id,j);inspectFixture(i);return;
  }
  case 'enter':openInterior(v);return;
  case 'cut':openCut(v);return;
  case 'sitePins':if(get(v))showPack(readablePins(get(v)));return;
  case 'cavern':openCavern(v,Number(raw.split(':')[2]));return;
  case 'checkStop':checkStop();return;
  case 'nextStop':nextStop();return;
  case 'fixture':inspectFixture(j);return;
  case 'still':showCapture(viewing,j);return;
  case 'site-copy':copySite();return;
  case 'expandPlan':if(!mobile())return openCut(viewing.id);$('dialog').classList.toggle('widePlan');$('roomSlot')?.scrollIntoView({block:'nearest'});return;
  case 'floor':showInterior(j,true);return;
  case 'page':pickPage(v);return;
  case 'mode':
   if(v==='world')showWorld();
   else if(v==='detail')requestAllPins();
   return;
  case 'totals':showWorld(true);return;
  case 'islandPins':
   if(!annaKeys.includes(j)||!annaKeys.includes(region)||mode!=='detail'||region===j)return;
   changeRegion(j,{islandTabs:true});
   if(keyboard)$('list').querySelector(`[data-a="islandPins:${j}"]`)?.focus({preventScroll:true});
   return;
  case 'pinsIn':
   if(!K.includes(j)||mode!=='world'||!$('dialog').open||!$('pinRegions'))return;
   $('dialog').close();changeRegion(j,{reveal:true});return;
  case 'confirmPins':
   if(j!==region||mode!=='detail'||!$('dialog').open||!$('pinConsent'))return;
   $('dialog').close();showAllPins();mobileOpen=false;placing=false;closePopup();render();return;
  case 'region':case 'step':$('dialog').close();changeRegion(j,{preserve:a==='step'});return;
  case 'regions':pickPage('regions');return;
  case 'collapse':collapsed=!collapsed;break;
  case 'hide':mobileOpen=false;break;
  case 'moreSearch':expandSearch(v);return;
  case 'search':focusSearch();return;
  case 'in':zoom(1.33);return;
  case 'out':zoom(1/1.33);return;
  case 'fit':resetCamera();closePopup();return;

  case 'presets':presets();return;
  case 'usePreset':
   revealedRegion=null;active=new Set(run().presets[j].ids);$('dialog').close();mobileOpen=false;closePopup();break;
  case 'forgetPreset':
   confirmErase(run().presets[j].title,()=>{run().presets.splice(j,1);presets()});return;
  case 'supplies':supplies();return;
  case 'stock':supplyForm(v);return;
  case 'clearStock':
   confirmErase(run().stock[j].title,()=>{run().stock.splice(j,1);supplies()});return;
  case 'inc':case 'dec':{
   const it=run().stock[j],top=$('dialog').querySelector('.body').scrollTop;
   it.total=clamp(it.total+(a==='inc'?1:-1),0,9999);commit();supplies();$('dialog').querySelector('.body').scrollTop=top;return;
  }
  case 'theme':$('dialog').close();day=!day;save('palette',day?'day':'night');toolbar();return;
  case 'legend':legend();return;
  case 'feedback':mapFeedback.open(source);return;
  case 'info':about();return;
  case 'timing':frameCheck.open();return;
  case 'timingStart':frameCheck.start();return;
  case 'timingCancel':frameCheck.cancel();return;
  case 'timingCopy':frameCheck.copy();return;
  case 'timingHide':$('frameMeter').hidden=true;return;
  case 'copy':share();return;
  case 'offline':offlineDialog();return;
  case 'download':cacheAll();return;
  
  case 'names':namesOn=!namesOn;toolbar();return;
  case 'close':$('dialog').close();return;
  case 'dismiss':{
   const back=keyboard&&page==='map'&&search&&popupReturn;
   if(back&&back.id===selected&&back.query===search&&back.run===run()){
    if(collapsed||(mobile()&&!mobileOpen))focusSearch();else closePopup();
    const row=$('list').querySelector(`button[data-a="select:${CSS.escape(back.id)}"]`);
    if(row){row.focus({preventScroll:true});row.scrollIntoView({block:'nearest'})}
    else $('search')?.focus({preventScroll:true});
   }else closePopup();
   return;
  }
  case 'group':
   openGroup=openGroup===j?-1:j;list(true);
   if(openGroup>=0)$('list').querySelector('[aria-expanded=true]').scrollIntoView({block:'nearest'});
   return;
  case 'quick':{
   if(mode!=='detail'||!quickGroups[j])return;
   const ids=quickGroups[j][2].filter(pinAllowed);
   active=new Set(matchesQuick(ids)?[]:ids);
   revealedRegion=null;
   if(mobile()){mobileOpen=false;document.body.classList.remove('opened')}
   filterChanged();return;
  }
  case 'toggle':if(!pinAllowed(j))return;if(active.has(j))active.delete(j);else active.add(j);filterChanged();return;
  case 'bulk':{
   const ids=A.groups[j][1].filter(pinAllowed),remove=ids.every(id=>active.has(id));
   for(const id of ids)remove?active.delete(id):active.add(id);filterChanged();return;
  }
  case 'all':requestAllPins();return;
  case 'none':case 'clear':
   active.clear();revealedRegion=null;
   filterChanged();return;
  case 'visited':hideDone=!hideDone;save('hide',hideDone?'1':'0');filterChanged();return;
  case 'results':if(mode==='world'){pickPage('regions');return}resultPage=0;pickPage('results');return;
  case 'prev':case 'next':resultPage+=a==='prev'?-1:1;list();return;
  case 'select':{
   const result=search&&page==='map'&&source&&$('list').contains(source);
   if(result)restoreSearch=listAnchor($('list'),source);
   $('dialog').close();selectItem(v);
   if(result&&keyboard&&selected===v&&!$('dialog').open){
    popupReturn={id:v,query:search,run:run()};
    $('popup').querySelector('[data-a="dismiss"]')?.focus({preventScroll:true});
   }
   return;
  }
  case 'done':case 'star':flip(run()[a==='star'?'stars':'done'],selected);commit();list(true);popup();toolbar();return;
  case 'place':
   closePopup();if(mode==='world'){mode='detail';turns=0;resetCamera()}
   placing=!placing;mobileOpen=false;break;
  case 'cancel':placing=false;break;
  case 'note':focusNote();return;
  case 'edit':{const o=get(selected);editNote(o,o.x,o.y);return}
  case 'remove':dialog(t('Удалить метку?','Delete pin?'),note(esc(get(selected).title))+btn('confirmRemove','trash',t('Удалить','Delete'),'accent'));return;
  case 'confirmRemove':
   $('dialog').close();run().notes=run().notes.filter(n=>n.id!==selected);
   for(const set of ['done','stars'])run()[set]=run()[set].filter(id=>id!==selected);
   commit();closePopup();break;
  case 'tab':chooseJournalTab(v);return;
  case 'newrun':case 'rename':renameRun(a==='newrun');return;
  case 'export':$('dialog').close();exportBook();return;
  case 'import':$('dialog').close();$('import').click();return;
  case 'swap':changeEndpoints(destination,meridian);return;
  case 'sectionRoute':meridian=region;destination=region===31?19:31;route=[];pickPage('route');return;
  case 'rope':useRope=!!j;changeEndpoints(meridian,destination);syncURL();return;
  case 'trace':route=shortest(meridian,destination);showWorld();if(route.every(k=>annaKeys.includes(k)))focusIsland();return;
  case 'untrace':route=[];break;
  default:return;
 }
 render();
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button[data-a]');
 if(button&&!button.disabled)action(button.dataset.a,button,e.detail===0);
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='search'){search=el.value;list()}
 if(el.id==='pace'){pace=+el.value||'';save('pace',pace);$('eta').textContent=estimate()}
 if(el.id==='log'){run().journal=el.value;commit()}
});
function switchLanguage(e){
 const el=e.target;
 if(el.id!=='languageSelect')return;
 const next=['ru','en','es'].indexOf(el.value);
 if(next<0||next===lang)return;
 $('hover').hidden=true;
 lang=next;
 save('lang',languageCode());
 render(true);
 frame();
 $('languageSelect')?.focus({preventScroll:true});
}
document.addEventListener('change',switchLanguage);
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='from'||el.id==='to'){
  changeEndpoints(+$('from').value,+$('to').value);
 }
 if(el.id==='run'){originPin=null;book.current=+el.value;commit();closePopup();render(true)}
});
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||$('atlasDesk')?.open)return;
 if(e.key==='Escape'){
  if($('dialog').open&&($('angleDial')||$('pinRegions')||$('pinConsent')||$('packRows')||$('dialog').querySelector('.presetGrid'))){e.preventDefault();$('dialog').close();return}
  if($('dialog').open&&$('dialog').querySelector('#editNote,#preset,#supply'))return;
  e.preventDefault();if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
  goHome();return;
 }
 if($('dialog').open)return;
 if(e.target.matches('input,textarea,select'))return;
 // Holding Enter must not shuttle between a result and its close button.
 if(e.repeat&&e.key==='Enter'&&page==='map'&&search&&
   ((popupReturn&&e.target.dataset.a==='dismiss')||
    (e.target.dataset.a?.startsWith('select:')&&$('list').contains(e.target)))){
  e.preventDefault();return;
 }
 if(e.key==='/'){e.preventDefault();focusSearch()}
 if(e.key==='+'||e.key==='=')zoom(1.25);
 if(e.key==='-')zoom(.8);
 if(e.key==='0')resetCamera();if(e.key==='Home'){e.preventDefault();goHome()}
});
$('dialog').onclose=()=>{
 const d=$('dialog');
 // A queued close can run after another dialog has already opened.
 if(!d.open){
  lastOdds=null;siteReturn=null;
  if(d.querySelector('#siteRows')&&d.querySelector('#siteQuery'))d.replaceChildren();
 }
 syncURL();
 if(placing){placing=false;toolbar()}
};
window.addEventListener('storage',e=>{if(e.key===prefix+'book'){book=loadBook();closePopup();render(true)}});
// Keep cancellable wheel events off the scrollports and their ancestors.
// The fixed title and side panel controls forward only their own wheel events.
function forwardWheel(e){
 if(e.ctrlKey||!e.deltaY||e.defaultPrevented)return;
 const box=e.currentTarget.closest('dialog')?.querySelector('.body')||$('list');
 if(!box)return;
 e.preventDefault();
 const unit=e.deltaMode===1?18:e.deltaMode===2?box.clientHeight:1;
 box.scrollBy(0,e.deltaY*unit);
}
for(const id of ['cover','query','foot'])$(id).addEventListener('wheel',forwardWheel,{passive:false});
function indexSpanish(){
 for(const k of K)regions[k]+=' '+normalize(intoES(A.names[k][1]))+(annaSections.includes(k)?' isla anna '+normalize(intoES(annaGrid[k].title[1])):'');
 for(const id of types)typeIndex[id]+=' '+normalize(intoES(A.legend[id][1]));
 for(const p of landmarks)if(p.terms&&p.name)p.terms+=' '+normalize(intoES(p.name[1]));
 for(const id of new Set(gearByTitle.values()))gearByTitle.set(normalize(intoES((extNames[id]||A.legend[id])[1])),id);
}
indexSpanish();
function boot(){
 const r=(params.get('route')||'').split(',').map(idOf);
 if(r.length===2&&r.every(Boolean)&&r[0]!==r[1]){
  [meridian,destination]=r;route=shortest(...r);
 }
 render();measure();
 new ResizeObserver(measure).observe(canvas);
 window.matchMedia('(max-width: 800px), (max-height: 510px)').addEventListener('change',()=>{mobileOpen=false;render()});
 if(items.has(params.get('point')))selectItem(params.get('point'));
 const requestedSite=get(params.get('site')),fl=Number(params.get('floor'));
 if(siteFor(requestedSite)&&Number.isInteger(fl)&&fl>=0&&fl<10&&requestedSite.k===region){
  openInterior(requestedSite.id,fl);
  if(params.has('stop')&&fl===floorIndex){
   const i=stationList(requestedSite,currentZone()).findIndex(id=>String(id)===params.get('stop'));
   if(i>=0)inspectFixture(i);
  }
 }
 const oldSheet=/^[0-6]$/.test(params.get('rail')||'')?+params.get('rail'):null;
 if(!selected&&!$('dialog').open){
  const legacy=/^([0-6])-([0-6])-([01])$/.exec(params.get('journey')||'');
  if(islandRequest&&legacy){
   useRope=legacy[3]==='1';meridian=annaKeys[+legacy[1]];destination=annaKeys[+legacy[2]];
   route=shortest(meridian,destination);page='route';collapsed=false;render();measure();focusIsland();
  }else if(oldSheet!==null)openAnna(oldSheet);
  else if(islandRequest&&!route.length)openAnna(0);
  else if(mode==='world'&&route.length&&route.every(k=>annaKeys.includes(k)))focusIsland();
 }
 document.fonts.ready.then(frame);startOffline();
}
boot();
