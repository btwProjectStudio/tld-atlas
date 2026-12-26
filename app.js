'use strict';
function goHome(){
 $('dialog').close();$('popup').hidden=true;$('hover').hidden=true;
 selected=viewing=originPin=footpath=null;search='';active.clear();openGroup=-1;resultPage=0;
 page='map';mode='world';collapsed=true;placing=mobileOpen=hideDone=false;revealedRegion=null;
 namesOn=true;route=[];storeAngle('world',0);angleCache={};turns=0;position=null;meridian=region;destination=region===4?3:4;
 render();measure();resetCamera();
}
function changeRegion(k,{preserve=false,reveal=false,filter=null}={}){
 if(!K.includes(k))return;
 // Only a filter deliberately chosen on the world map follows a normal click.
 if(mode!=='world'||filter!==null)active.clear();
 if(filter!==null&&pinAllowed(filter))active.add(filter);
 revealedRegion=null;
 footpath=originPin=null;turns=0;position=null;region=k;mode='detail';selected=null;placing=false;
 if(reveal)showAllPins();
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
 active.clear();revealedRegion=region;namesOn=true;
 hideDone=false;save('hide','0');
}
function requestAllPins(){
 if(mode==='world')return choosePinRegion();
 if(allPinsShown())return;
 confirmAllPins();
}
function showWorld(keepFilters=false){
 cancelWheel();footpath=null;revealedRegion=null;
 if(!keepFilters)active.clear();
 if(page==='regions'||page==='results')page='map';
 search='';mobileOpen=false;placing=false;closePopup();
 mode='world';originPin=null;turns=0;position=null;resetCamera();render();
}
function flip(a,id){const i=a.indexOf(id);if(i<0)a.push(id);else a.splice(i,1)}
function filterChanged(){
 if(active.size)revealedRegion=null;
 footpath=null;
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
  case 'rail':railway(j);return;
  case 'exits':exitDialog();return;
  case 'trail':{
   const pick=trailList[j];if(!pick)return;
   originPin=null;footpath=pick;selectItem(pick.stops[0].id);return;
  }
  case 'walk':{
   const inSite=$('dialog').open&&$('findSlot');
   footpath=walkAt.get(inSite?viewing.id:selected)?.[j]||null;
   if(inSite)showInterior(floorIndex);else{popup();fitWalk(true)}syncURL();frame();return;
  }
  case 'showwalk':{
   if($('dialog').open&&$('findSlot')){
    const list=walkAt.get(viewing.id),id=viewing.id,choice=footpath;
    $('dialog').close();if(region!==viewing.k||mode==='world')changeRegion(viewing.k);
    footpath=list.includes(choice)?choice:list[0];
   }else if(!footpath)footpath=walkAt.get(selected)?.[0]||null;
   if(footpath)originPin=null;
   fitWalk();return;
  }
  case 'endwalk':footpath=null;toolbar();syncURL();frame();return;
  case 'origin':footpath=null;originPin=v&&originPin!==v&&get(v)?v:null;$('dialog').close();closePopup();toast(originPin?t('Точка отсчёта задана. Выберите цель.','Origin set. Select a destination.'):t('Отсчёт от центра','Using the map centre'));return;
  case 'compass':navigation();return;
  case 'northReset':turns=0;northOffset(0);return;
  case 'turn':turns=(turns+j+4)%4;applyRotation();return;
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
  case 'levels':levels();return;
  case 'site-level':levels(true);return;
  case 'level':chooseLevel(j);return;
  case 'buildings':siteList();return;
  case 'insidePin':{
   const p=get(selected),site=p?.fixtureSite&&get(p.fixtureSite),zone=site&&profiles[site.id]?.layout[j];
   if(!zone)return;
   const i=stationList(site,zone).indexOf(p.j);if(i<0)return;
   openInterior(site.id,j);inspectFixture(i);return;
  }
  case 'enter':openInterior(v);return;
  case 'checkStop':checkStop();return;
  case 'nextStop':nextStop();return;
  case 'fixture':inspectFixture(j);return;
  case 'still':showCapture(viewing,j);return;
  case 'site-copy':copySite();return;
  case 'expandPlan':$('dialog').classList.toggle('widePlan');$('roomSlot')?.scrollIntoView({block:'nearest'});return;
  case 'floor':showInterior(j,true);return;
  case 'page':pickPage(v);return;
  case 'mode':
   if(v==='world')showWorld();
   else if(v==='detail')requestAllPins();
   return;
  case 'totals':showWorld(true);return;
  case 'pinsIn':
   if(!K.includes(j)||mode!=='world'||!$('dialog').open||!$('pinRegions'))return;
   $('dialog').close();changeRegion(j,{reveal:true});return;
  case 'confirmPins':
   if(j!==region||mode!=='detail'||!$('dialog').open||!$('pinConsent'))return;
   $('dialog').close();showAllPins();mobileOpen=false;placing=false;footpath=null;closePopup();render();return;
  case 'region':case 'step':$('dialog').close();changeRegion(j,{preserve:a==='step'});return;
  case 'regions':pickPage('regions');return;
  case 'collapse':collapsed=!collapsed;break;
  case 'hide':mobileOpen=false;break;
  case 'moreSearch':expandSearch(v);return;
  case 'search':focusSearch();return;
  case 'in':zoom(1.33);return;
  case 'out':zoom(1/1.33);return;
  case 'fit':resetCamera();closePopup();return;
  case 'lang':$('hover').hidden=true;lang=1-lang;save('lang',t('ru','en'));render(true);return;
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
   active.clear();revealedRegion=null;namesOn=true;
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
  case 'trace':route=shortest(meridian,destination);showWorld();return;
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
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='from'||el.id==='to'){
  changeEndpoints(+$('from').value,+$('to').value);
 }
 if(el.id==='run'){footpath=originPin=null;book.current=+el.value;commit();closePopup();render(true)}
});
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='Escape'){
  if($('dialog').open&&($('pinRegions')||$('pinConsent')||$('packRows'))){e.preventDefault();$('dialog').close();return}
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
function boot(){
 const r=(params.get('route')||'').split(',').map(idOf);
 if(r.length===2&&r.every(Boolean)&&r[0]!==r[1]){
  [meridian,destination]=r;route=shortest(...r);
 }
 render();measure();
 new ResizeObserver(measure).observe(canvas);
 window.matchMedia('(max-width: 800px), (max-height: 510px)').addEventListener('change',()=>{mobileOpen=false;render()});
 const requestedWalk=params.has('walk')?trailList[Number(params.get('walk'))]:null;
 if(requestedWalk?.k===region&&mode!=='world')footpath=requestedWalk;
 if(items.has(params.get('point')))selectItem(params.get('point'));
 else if(footpath)fitWalk();
 const requestedSite=get(params.get('site')),fl=Number(params.get('floor'));
 if(siteFor(requestedSite)&&Number.isInteger(fl)&&fl>=0&&fl<10&&requestedSite.k===region){
  openInterior(requestedSite.id,fl);
  if(params.has('stop')&&fl===floorIndex){
   const i=stationList(requestedSite,currentZone()).findIndex(id=>String(id)===params.get('stop'));
   if(i>=0)inspectFixture(i);
  }
 }
 if(/^[0-6]$/.test(params.get('rail')||''))railway(+params.get('rail'));
 new ResizeObserver(()=>{if(footpath&&selected&&autoTrail&&!$('popup').hidden)fitWalk(true)}).observe($('popup'));
 document.fonts.ready.then(frame);startOffline();
}
boot();
