
'use strict';
const btn=(a,ic,text='',classes='',attr='')=>`<button type="button" class="${classes}" data-a="${a}" ${attr}>${ic?ico(ic):''}${text}</button>`;
const tip=(a,ic,title,cls='')=>btn(a,ic,'',cls,`title="${esc(title)}" aria-label="${esc(title)}"`);
const row=(a,icon,text,meta='',cls='',attr='')=>btn(a,null,`${icon}<span>${text}</span>${meta}`,'row '+cls,attr);
const note=s=>`<p class="note">${s}</p>`;
const title=(s,side='')=>`<div class="sect"><h3>${s}</h3>${side}</div>`;
function pinToggleAttrs(){
 const hint=mode==='world'?t('Выбрать регион','Choose a region'):allPinsShown()?t('Скрыть спойлеры','Hide spoilers'):t('Показать все метки','Show all pins');
 return `title="${hint}"${hasPinConsent()?'':' aria-haspopup="dialog"'}`;
}
const chips=(a,s,on)=>btn(a,null,s,on?'active':'',`aria-pressed="${on}" ${a==='all'?pinToggleAttrs():''}`);
const toolsTitle=()=>t('Фильтры','Filters');
const area=()=>mode==='world'?(islandFocus?railTitle():t('Остров Большого Медведя','Great Bear Island')):nameOf(region);
const sections=()=>[['map','map',t('Карта','Map')],['route','route',t('Маршрут','Route')],['book','book',t('Журнал','Journal')]];
const feedbackControl=kind=>typeof mapFeedback==='undefined'?'':mapFeedback.button(kind);
function header(){
 const buttonSet=sections().map(([tab,ic,str])=>btn('page:'+tab,ic,str,page===tab?'active':'')).join('');
 const status=offlineStatus();
 $('head').innerHTML=`<button type="button" class="brand" data-a="home" title="${t('Карта мира · сбросить поиск и вид','World map · reset search and view')}"><img width="44" height="44" alt="" src="assets/explorer.webp"><strong>BPS <b>MAPS</b></strong><span>THE LONG DARK</span></button>
  <nav>${buttonSet}</nav><div class="actions">
  ${levelButton()}
  ${btn('offline',status[0],`<span>${status[1]}</span>`,'cloud '+(offlineReady?'ready':''),`aria-label="${status[1]}"`)}
  ${flags()}
  ${feedbackControl('bar')}
  ${tip('info','i',t('О карте','About this map'))}</div>`;
 $('mobile').innerHTML=btn('regions','layers',t('Регионы','Regions'),page==='regions'&&mobileOpen?'active':'')+
  btn('page:map','filter',toolsTitle(),page==='map'&&mobileOpen?'active':'')+
  sections().slice(1).map(([tab,ic,str])=>btn('page:'+tab,ic,str,page===tab&&mobileOpen?'active':'')).join('')+
  btn('place','pin',t('Метка','Pin'),placing?'active':'');
}
function mapTurnButton(sign){
 const hint=sign<0?t('Повернуть влево на 30°','Turn left 30°'):t('Повернуть вправо на 30°','Turn right 30°');
 const icon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path '+(sign>0?'transform="translate(24 0) scale(-1 1)" ':'')+'d="M3 4v6h6 M3.5 9.5A8.5 8.5 0 1 1 5.2 18"/></svg>';
 return btn('mapTurn:'+sign,null,icon,'','aria-label="'+esc(hint)+'" title="'+esc(hint)+'"');
}
function modeCaption(key,text){
 const short=(key==='detail'?['Все метки','All pins','Todos']:['Мир','World','Mundo'])[lang];
 return '<span class="modeLong">'+esc(text)+'</span><span class="modeSmall">'+short+'</span>';
}
function mapLevelsControl(){
 const level=mapDifficulty(),label=['Сложность карты','Map difficulty','Dificultad del mapa'][lang];
 const names=[['Все режимы','All modes','Todos los modos'][lang],...experience.map(x=>localized(x))];
 const sheets=mode==='detail'?[region]:K;
 const amounts=names.map((_,i)=>sheets.reduce((sum,k)=>sum+registeredCount(k,i-1),0));
 const caption=i=>esc(names[i]+' · '+['Метки до фильтрации','Pins before filtering','Marcadores sin filtrar'][lang]+' · '+amounts[i]);
 const choices=names.map((name,i)=>btn('mapLevel:'+(i-1),null,esc(name),'','aria-pressed="'+(level===i-1)+'" title="'+caption(i)+'" aria-label="'+caption(i)+'"')).join('');
 const options=names.map((name,i)=>'<option value="'+(i-1)+'"'+(level===i-1?' selected':'')+'>'+esc(name)+' · '+amounts[i]+'</option>').join('');
 return '<div class="difficultyBar float"><div class="difficultyChoices" role="group" aria-label="'+label+'">'+choices+'</div>'+
  '<label class="difficultyCompact" title="'+esc(names[level+1])+'">'+ico('mountain',16)+'<span>'+esc(names[level+1])+'</span>'+ico('down',13)+
  '<select id="mapLevelPicker" aria-label="'+label+'">'+options+'</select></label></div>';
}
function chooseMapLevel(n,focus){
 if((n!==-1&&!mapPresets.includes(n))||n===mapDifficulty())return;
 if(n===-1)useAllModes(true);else setRunLevel(n);
 closePopup();render(true);
 if(focus==='select')$('mapLevelPicker')?.focus({preventScroll:true});
 if(focus==='button')$('tools').querySelector('[data-a="mapLevel:'+n+'"]')?.focus({preventScroll:true});
 if(n===-1)toast(['Все режимы на карте. Журнал','All map modes. Journal','Todos los modos. Diario'][lang]+' · '+levelName());
}
function toolbar(){
 const world=mode==='world';
  topography.sync();
 const focusKey=$('tools').contains(document.activeElement)?document.activeElement.dataset.a:null;
 const on=!spoilerFree(),eyeHint=on?t('Скрыть метки','Hide pins'):t('Показать метки','Show pins');
 const labels=btn('names','eye',eyeHint,'float '+(on?'enabled':''),
  'aria-pressed="'+on+'" title="'+eyeHint+'" aria-label="'+eyeHint+'"');
 const results=(active.size||allPinsShown())&&!world?btn('results','target',t('Метки','Pins')+' · '+mapItems().length,'float'):'';
 const showAll=allPinsShown();
 const switcher=[['detail','layers',t('Все метки','All pins'),showAll],['world','world',t('Карта мира','World map'),world]];
 const top=`<div class="maptop">
  ${tip('collapse',collapsed?'next':'back',t('Боковая панель','Side panel'),'float sidebtn')}
  ${btn('regions',null,esc(area())+ico('down',15),'float mregion')}
  <div class="segments float">${switcher.map(([m,icon,s,on])=>btn('mode:'+m,icon,modeCaption(m,s),on?'active':'',`aria-pressed="${on}" ${m==='detail'?pinToggleAttrs():''}`)).join('')}</div>
  ${!world&&annaKeys.includes(region)&&!mobile()?btn('rail:0',null,landmarkSymbol('rail')+t('Остров Анна','Anna Island'),'float islandRail',`title="${t('Открыть карту острова Анна','Open Anna Island map')}"`):''}
  ${tip('search','search',t('Поиск','Search'),'float msearch')}
  ${mapLevelsControl()}
 </div>`;
 $('tools').innerHTML=top+`
 ${world?sourceGuide.control(true):topography.instrument()+sourceGuide.bar()}
 <div class="rail">${compass()}
  <span class="turnPair">${mapTurnButton(-1)}${mapTurnButton(1)}</span>
  <div class="float">${tip('in','plus',t('Приблизить','Zoom in'))}${world?'<output id="zoom"></output>':'<button type="button" id="zoom" style="height:25px;padding:0 1px" data-a="detailZoom" title="'+esc(t('Увеличить вдвое или показать карту целиком','Double zoom or fit the sheet'))+'"></button>'}${tip('out','minus',t('Отдалить','Zoom out'))}${tip('fit','fit',t('Показать целиком','Fit map'))}</div>
  <div class="float">${tip('theme',day?'moon':'sun',t('Переключить тему','Switch theme'))}${tip('copy','share',t('Скопировать ссылку','Copy link'))}</div>
 </div>
 <div class="corner">${world?'':(isTrack(region)?'':sitesButton())+tip('exits','route',t('Переходы','Exits'),'float exits')}${world?btn('regions','layers',t('Все регионы','All regions'),'float')+((mobile()||collapsed||page!=='map')?btn('openStructures','shelter',t('Строения','Buildings'),'float'):'' ):labels+results}
 </div>
 ${placing?btn('cancel','close',t('Укажите точку на карте','Pick a spot on the map'),'choose'):''}`;
 $('map').setAttribute('aria-label',area());
 $('mini').setAttribute('aria-label',t('Обзор региона','Overview'));
 const privateLabel=window.portable?t('Файл без сети','Offline file'):'';
 const build=privateLabel?'#'+PACK.tag.slice(0,6):'';
 if(privateLabel){
  const stamp=$('stamp');
  stamp.innerHTML='<b>fatalist_btw</b><span> · v3.0.0 beta</span> <code>'+build+'</code>';
  stamp.setAttribute('aria-label','fatalist_btw · v3.0.0 beta · '+privateLabel+' '+build);
 }
 document.title=area()+' · BPS MAPS · v3.0.0 beta'+(build?' '+build:'')+' · The Long Dark · 2027'+(privateLabel?' · '+privateLabel:'');
 document.body.classList.toggle('day',day);
 document.body.dataset.view=mode;document.body.classList.toggle('annaMap',mode==='detail'&&isTrack(region));
 if(focusKey==='mode:detail'||focusKey==='names')$('tools').querySelector(`[data-a="${focusKey}"]`)?.focus({preventScroll:true});
 frame();
}
function cover(){
 const ptitle=page==='route'?t('Маршрут','Route'):page==='book'?t('Журнал','Journal'):page==='regions'?t('Регионы','Regions'):area();
 $('cover').innerHTML=`<button type="button" data-a="${page==='map'?'regions':'page:map'}">
  <small>${page==='map'?(mode!=='world'&&annaKeys.includes(region)?railTitle():t('Большой Медведь','Great Bear Island')):'THE LONG DARK'}</small>
  <span>${ptitle} ${ico(page==='map'?'down':'back',21)}</span></button>${tip('hide','close',t('Закрыть','Close'),'hide')}`;
 $('query').innerHTML=['map','regions'].includes(page)?`<label class="input">${ico('search',18)}<input type="search" autocomplete="off" id="search" value="${esc(search)}" placeholder="${page==='regions'?t('Найти регион','Find a region'):t('Поиск по острову','Search the island')}" aria-label="${t('Поиск','Search')}"><kbd>/</kbd></label>`:'';
}
function regionRow(k){
 const n=K.indexOf(k)+1;
 const cnt=regionTotal(k);
 return row('region:'+k,`<em>${String(n).padStart(2,'0')}</em>`,nameOf(k),`<small>${cnt}</small>`+ico('next',15),region===k&&mode!=='world'?'current':'');
}
// One pass per filter list, including checked pins from the active run.
// Pin types and regions are immutable. Recompute the user's progress for each
// view, so changing a run or toggling "hide checked" never needs invalidation.
function pinTotals(){
 const totals=new Map(),local=new Map(),checked=new Map(),world=mode==='world';
 let found=0,available=0;
 for(const [k,counts] of modeIndex.get(mapDifficulty()))for(const [j,n] of counts){
  if(!pinAllowed(j))continue;
  totals.set(j,(totals.get(j)||0)+n);
  if(world||k===region){available+=n;local.set(j,(local.get(j)||0)+n)}
 }
 for(const p of run().notes)if(p.pinType&&pinAllowed(p.pinType)){
  const j=p.pinType;totals.set(j,(totals.get(j)||0)+1);
  if(world||p.k===region){available++;local.set(j,(local.get(j)||0)+1)}
 }
 for(const id of done()){
  const p=countRecordByID(id);
  if(!p?.j||p.retired||!visibleHere(p)||!p.pinType&&!legendById.has(id))continue;
  const here=world||p.k===region;
  if(here){found++;checked.set(p.j,(checked.get(p.j)||0)+1)}
  if(!hideDone)continue;
  totals.set(p.j,totals.get(p.j)-1);
  if(here)local.set(p.j,local.get(p.j)-1);
 }
 return {local,totals,checked,found,available};
}
const quickGroups=[
 ['Ночлег','Rest',[14,15,17,19,25,40,1001,1002,1025,1029]],
 ['Тепло','Heat',[26,76,79,1018,1022]],
 ['Ремонт','Repair',[28,80,81,54]],
 ['Тросы','Rope climbs',[20,21,22,23]],
 ['Коллекция','Collectibles',[34,1030]],
 ['Особые места','Special places',[39,1004,1021,1022,1023,1003]],
 ['Животные','Wildlife',[61,62,63,64,65,66,67,68,13]],
 ['Растения и грибы','Plants & fungi',[69,70,71,72,73,74,75,77,78]],
 ['Оружие','Weapons',[46,47,48,49,50,51]],
 ['Инструменты','Tools',[52,53,54]]
];
const matchesQuick=ids=>active.size===ids.length&&ids.every(id=>active.has(id));
function quickFilters(){
 return `<div class="quickChoices" role="group" aria-label="${t('Быстрые фильтры','Quick filters')}">${quickGroups.map(([ru,en,ids],i)=>((i===4||i===5)&&!annaKeys.includes(region)||i>=6&&(mobile()||isTrack(region)))?'':chips('quick:'+i,t(ru,en),matchesQuick(ids.filter(pinAllowed)))).join('')}</div>
`;
}
const extraGroups=new Set();
$('list').addEventListener('toggle',event=>{
 const d=event.target;
 if(!d.isConnected||!d.classList.contains('otherTypes'))return;
 if(d.open)extraGroups.add(+d.dataset.group);else extraGroups.delete(+d.dataset.group);
},true);
function filterRow(j,stats,all=false){
 if(!allowed(j))return row('levels',glyph(j),typeOf(j),'<small>0%</small>','excluded');
 if(!pinAllowed(j))return row('compare:'+j,glyph(j),`<b>${typeOf(j)}</b><small>${noPinLocations()}</small>`,ico('next',16),'excluded');
 const on=allPinsShown()||active.has(j),local=stats.local.get(j)||0,total=stats.totals.get(j)||0;
 const cylinders=j===1030;
 return row('toggle:'+j,cylinders?glyph(j,22,'cylinder'):glyph(j),cylinders?t('Восковые цилиндры','Wax cylinders'):typeOf(j),`<small>${all&&mode!=='world'?local+' / '+total:local}</small><i class="check">${on?ico('check',14):''}</i>`,on?'marked':'',`aria-pressed="${on}"`);
}
const objIcon=o=>isCustom(o)&&o.pinType?glyph(o.pinType,21):isCustom(o)?`<i style="color:${personalColors[o.tint]}">${ico('pin')}</i>`:o.j?((o.entrySite||o.drawingSite||o.legendSource)&&mapPrint.placeIcon(o,24)||glyph(o.j,22,o.sign)):o.kind==='place'?placeSymbol(o):ico('target',17);
function itemRow(o,label2=nameOf(o.k)){
 return row('select:'+o.id,objIcon(o),`${esc(label(o))}<small>${esc(label2)}</small>`,run().done.includes(o.id)?ico('check',16):ico('next',15));
}
function filters(){
 const stats=pinTotals();
 let s=mode==='detail'&&region===19?islandPinStrip()+trackGuide(0):'';
 if(mode==='detail'){
  s+=legendTools();
 }else{
  s+=title(toolsTitle(),btn('clear','clear',t('Сбросить','Reset'),'link',spoilerFree()?'disabled':''));
  s+='<div class="segments filterActions">'+chips('none',t('Без спойлеров','Spoiler-free'),spoilerFree())+chips('all',t('Все метки','All pins'),allPinsShown())+'</div>';
 }
 s+=mapPrint.sidebar()+mapKeyPanel()+topicPanel(stats);
 if(mode==='detail'){
  if(region===24&&!spoilerFree()){
   const count=passReview.length;
   s+='<details class="bankGuide"><summary>'+['Без координат','Unplaced pins','Sin coordenadas'][lang]+' · '+count+'</summary>'+
    note(['На старой схеме эти точки оказались за рамками перевала. Они временно исключены из подсчёта.','These points fell outside the two map panels. They are temporarily excluded from the totals.','Estos puntos quedaron fuera de los dos mapas. Por ahora no entran en el recuento.'][lang])+
    note([...new Set(passReview.map(id=>get(id).j))].map(j=>esc(typeOf(j))+' × '+passReview.filter(id=>get(id).j===j).length).join(' · '))+'</details>';
  }
  if(region===16&&!mobile())s+=btn('fieldBook','book',t('Где искать','Where to look')+'<span>'+esc(levelName())+'</span>'+ico('next',16),'fieldBook');

 }
 if(!spoilerFree()&&!mobile()&&byRegion[region].some(p=>p.reviewBank&&(!active.size||active.has(p.j)))){
  s+='<details class="bankGuide"><summary>'+t('Знак вопроса на карте','Question marks on the map')+'</summary>'+note(t('Для этих растений берег или точка сбора требуют проверки. Нажмите на метку, чтобы узнать причину.','The bank or gathering spot needs verification. Select a marked plant for details.'))+'</details>';
 }

 for(const i of legendOrder){
  const g=legendGroups[i],ids=g.ids,open=openGroup===i;
  const eligible=ids.filter(pinAllowed),enabled=eligible.filter(j=>allPinsShown()||active.has(j)).length;
  const found=sumTypes(stats.checked,ids),total=sumTypes(stats.local,ids)+(hideDone?found:0);
  const state=spoilerFree()?'':!enabled?'off':enabled===eligible.length?'on':'partial';
  const tally=t('Проверено','Checked')+' · '+found+' / '+total;
  const mark=state==='on'?ico('check',15):state==='partial'?'<b>−</b>':ico(g.icon,18);
  const available=ids.filter(j=>stats.totals.get(j)||stats.checked.get(j)||pinIndexHas(j));
  const others=ids.filter(j=>!available.includes(j));
  s+='<div class="group" style="--swatch:'+g.ink+'">'+btn('group:'+i,null,'<i>'+mark+'</i><span>'+g.title()+'</span><small title="'+tally+'" aria-label="'+tally+'">'+found+' / '+total+'</small>'+ico(open?'down':'next',16),'row major','aria-expanded="'+open+'" data-filtered="'+state+'" data-section="'+g.key+'"');
  if(open){
   const extra=others.length?'<details class="otherTypes" data-group="'+i+'"'+(extraGroups.has(i)?' open':'')+'><summary>'+
    ['Личные метки','Personal pins','Marcadores personales'][lang]+' · '+others.length+'</summary>'+
    note(['В атласе пока нет проверенных точек этих видов. Вы можете выбрать значок для своей метки.','No verified locations in the atlas yet. You can use these symbols for your own pins.','Aún no hay ubicaciones verificadas. Puedes usar estos iconos en tus marcadores.'][lang])+others.map(j=>filterRow(j,stats)).join('')+'</details>':'';
   s+='<div class="types">'+btn('bulk:'+i,null,enabled===eligible.length?t('Снять группу','Clear category'):t('Выбрать группу','Select category'),'link')+available.map(j=>filterRow(j,stats)).join('')+extra+'</div>';
  }
  s+='</div>';
 }
 if(mode==='detail'&&!mobile()&&!spoilerFree())s+=btn('clear','clear',t('Сбросить','Reset'),'link');
 s+=row('presets',ico('filter',17),t('Наборы фильтров','Filter presets'),(run().presets.length?'<small>'+run().presets.length+'</small>':'')+ico('next',16),'presets');
 
 return s;
}
// Keep full result counts. Build long lists in small batches as they are requested.
const searchParts=new Map(), searchDepth=new Map(), termIndex=new Map();
let previousQuery,searchRegion,restoreSearch,popupReturn;
function searchRows(group,items,format){
 const chunk=24;
 let offset=0;
 function batch(){
  const end=offset ? offset+chunk : searchDepth.get(group)||chunk;
  const rows=items.slice(offset,end).map(format).join('');
  offset=end;
  searchDepth.set(group,offset);
  if(offset>=items.length){searchParts.delete(group);return rows}
  searchParts.set(group,batch);
  return rows+btn('moreSearch:'+group,'next',t('Показать ещё','Show more')+' · '+Math.min(items.length-offset,chunk),'secondary');
 }
 return batch();
}
function expandSearch(group){
 const button=$('list').querySelector('[data-a="moreSearch:'+CSS.escape(group)+'"]');
 const batch=searchParts.get(group);
 if(!button||!batch)return;
 const before=button.previousElementSibling,focused=document.activeElement===button;
 button.insertAdjacentHTML('beforebegin',batch());
 button.remove();
 if(focused)before.nextElementSibling?.focus({preventScroll:true});
}
function itemTerms(id){
 if(!termIndex.has(id))termIndex.set(id,normalize(namesForSearch((extNames[id]||A.legend[id]))));
 return termIndex.get(id);
}
function searchPanel(){
 searchParts.clear();
 // Opening a distant result must not reorder the rest of the current search.
 if(previousQuery!==search){popupReturn=null;previousQuery=search;searchRegion=region;restoreSearch=null;searchDepth.clear()}
 const result=searchFor(search,searchRegion);
 const gear=normalize(search),words=gear.split(' '),level=run().level;
 const matchesItem=(text,required)=>{
  return required.every(word=>text.includes(word));
 };
 const matchingSites=[];
 if(gear.length>=2){
  const personal=personalItemsBySite(level);
  function matchSite(id){
   if(items.get(id)?.retired)return;
   const p=items.get(id);
   if(!p)return;
   // Generic map markers have localized names but no landmark text index.
   // Their numeric suffix is not a named building ID.
   const n=p.kind==='place'?Number(id.slice(1)):null;
   const recipe=n!==null&&recipeSites[n],variant=n!==null&&level<3&&variants[n];
   const recorded=personal.get(id);
   if(!recipe&&!variant&&n!==292&&!recorded)return;
   const place=p.terms??normalize(namesForSearch(p.name));
   const required=words.filter(word=>!place.includes(word));
   if(!required.some(word=>word.length>=2))return;
   const hit=j=>allowed(j)&&matchesItem(itemTerms(j),required);
   if(n===292&&(hit(88)||hit(89))||variant&&hit(variant)||
      recipe&&matchesItem(normalize(namesForSearch(recipe)+' '+namesForSearch(extNames[103])),required)){
    matchingSites.push(p);return;
   }
   // A journal entry belongs to the player even when no standard pin is available.
   if(recorded)for(const j of recorded)if(matchesItem(itemTerms(j),required)){matchingSites.push(p);return}
  }
  for(const id in profiles)matchSite(id);
  for(const id of personal.keys())if(!profiles[id])matchSite(id);
 }
 const localNotes=run().notes.filter(n=>normalize(n.title+' '+n.body+' '+(typeIndex[n.pinType]||'')).includes(gear));
 let s=railMatch(gear)&&!railSection(gear)?railButton():'';
 if(result.regions.length)s+=title(t('Регионы','Regions'),result.regions.length)+result.regions.map(regionRow).join('');
 if(localNotes.length)s+=title(t('Свои метки','My pins'))+searchRows('notes',localNotes,n=>itemRow(n));
 if(gear.length>=2)s+=findInBoxes(words,searchRegion)+vehicleCabin.searchEntries(words,searchRegion);
 if(result.types.length){
  const stats=pinTotals();
  s+=title(t('Типы меток','Pin types'))+note(mode==='world'?t('Количество по острову','Island totals'):t('В регионе / на острове','In region / on island'))+searchRows('pins',result.types,j=>filterRow(j,stats,true));
  const matching=result.types.some(j=>pinAllowed(j)&&active.has(j)&&stats.totals.get(j)>0);
  if(matching)s+=btn('totals','world',t('Показать на острове','Show island totals'),'accent');
 }
 if(gear.length>=3&&words.some(word=>word.length>=2)){
  const found=oddsTypes.filter(j=>matchesItem(itemTerms(j),words));
  if(found.length)s+=title(t('Шансы на пяти сложностях','Chances on five presets'),found.length)+searchRows('odds',found,j=>row('compare:'+j,oddsIcon(j),lootName(j),ico('next',16)));
 }
 // Explicit searches can open a single find without revealing its neighbours.
 if(gear.length>=3){
  if(typeof namedRecords!=='undefined'){
   const pins=namedRecords.filter(p=>visibleHere(p)&&(!hideDone||!run().done.includes(p.id))&&matchesItem(normalize((p.localTitle?p.localTitle.join(' '):namesForSearch(p.name))+' '+namesForSearch(A.names[p.k])),words));
   if(pins.length)s+=title(t('Подписанные метки','Named pins'),pins.length)+searchRows('named',pins,p=>itemRow(p,nameOf(p.k)+' · '+(p.sheetSite?label(get(p.sheetSite)):coords(p))));
  }
  const matches=Array.from(annaPinInfo.keys(),get).filter(p=>{
   if(p.retired||!p.anchor||get(p.anchor)?.retired)return false;
   if(!visibleHere(p)||(hideDone&&run().done.includes(p.id)))return false;
   const subject=normalize(namesForSearch(p.name));
   const context=normalize(namesForSearch(A.names[p.k])+' '+namesForSearch(get(p.anchor).name));
   return words.some(word=>word.length>=2&&subject.includes(word))&&matchesItem(subject+' '+context,words);
  });
  if(matches.length)s+=title(railTitle(),matches.length)+searchRows('anna',matches,p=>itemRow(p,nameOf(p.k)+' · '+coords(p)));
 }
 if(gear.length>=3)s+=nearLandmarks(words,searchRegion);
 if(matchingSites.length)s+=title(t('Находки в зданиях','Site finds'),matchingSites.length)+searchRows('sites',matchingSites,p=>row('enter:'+p.id,objIcon(p),esc(label(p))+'<small>'+nameOf(p.k)+'</small>',ico('next',16)));
 const interiors=gear.length>=3?result.places.filter(p=>siteFor(p)&&profiles[p.id]?.layout.some(a=>guideOf(p,a))).slice(0,5):[];
 if(interiors.length)s+=title(t('Открыть план','Open floor plan'))+interiors.map(p=>row('enter:'+p.id,objIcon(p),esc(label(p))+'<small>'+nameOf(p.k)+siteBadges(p)+'</small>',ico('next',16))).join('');
 if(result.places.length)s+=title(t('Места','Places'),result.places.length)+searchRows('places',result.places,p=>itemRow(p));
 if(s)return s;
 const empty=note(t('Ничего не найдено. Попробуйте другое название на русском, английском или испанском.','No matches. Try another name in English, Russian or Spanish.'));
 return words.length<2?empty:empty+note(t('Для поиска в здании укажите один предмет и место. Учитывается выбранная сложность. Отсутствие данных не означает, что предмета нет.','For site finds, enter one item and a place. Results depend on difficulty. Missing data does not rule out an item.'))+levelButton();
}
function spoilerNotice(message){
 return `<div class="spoilerNotice">${ico('eye',18)}<p><strong>${t('Спойлеры','Spoilers')}</strong> ${message}</p></div>`;
}
function confirmAllPins(){
 const area=esc(nameOf(region));
 dialog(t('Показать все метки?','Show all pins?'),`<div id="pinConsent">
  <div class="pinContext">${ico('layers',18)}<strong>${area}</strong><span>${pinCountText(noFiltersCount(region))}</span></div>
  ${spoilerNotice(t('На карте появятся места, где можно найти снаряжение, тайники и животных.','The map will reveal where to find gear, caches and wildlife.'))}
  <div class="split">${btn('close',null,t('Отмена','Cancel'),'secondary')}${btn('confirmPins:'+region,null,t('Показать все','Show all'),'accent')}</div>
 </div>`);
 $('pinConsent').querySelector('.secondary').focus({preventScroll:true});
}
function choosePinRegion(){
 const prompt=t('Сначала выберите регион','Choose a region first');
 const hint=t('Найти регион','Search regions');
 dialog(prompt,`<div id="pinRegions">
  <div class="pickerTop">
   ${spoilerNotice(t('Выбор региона откроет все метки, включая снаряжение, тайники и животных.','Choosing a region reveals all pins, including gear, caches and wildlife.'))}
   <label class="input">${ico('search',17)}<input type="search" id="pinRegionQuery" aria-label="${hint}" placeholder="${hint}" autocomplete="off"></label>
  </div>
  <div id="pinRegionRows"></div>
 </div>`);
 const query=$('pinRegionQuery'),rows=$('pinRegionRows');
 const order=K.slice().sort((a,b)=>nameOf(a).localeCompare(nameOf(b),languageCode()));
 function refresh(){
  const words=normalize(query.value).split(' ');
  rows.innerHTML=order.filter(k=>words.every(word=>regions[k].includes(word))).map(k=>
   row('pinsIn:'+k,ico('layers',17),esc(nameOf(k)),`<small>${noFiltersCount(k)}</small>`+ico('next',14))
  ).join('')||note(t('Регион не найден. Проверьте название.','No regions found. Check the name.'));
  $('dialog').querySelector('.body').scrollTop=0;
 }
 query.oninput=refresh;
 query.onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing&&rows.querySelectorAll('button').length===1)rows.querySelector('button').click();
 };
 refresh();
 if(!mobile())query.focus();
}
function regionsPanel(){
 const result=search?searchFor(search,region).regions:K;
 const q=normalize(search);
 return btn('mode:world','world',t('Карта мира','World map'),'accent')+(!q||railMatch(q)&&!railSection(q)?railButton():'')+
  (result.length?title(t('Регионы и переходы','Regions and passages'),result.length)+result.map(regionRow).join(''):'');
}
function resultsPanel(){
 const entries=mapItems(),pages=Math.max(1,Math.ceil(entries.length/60));
 resultPage=clamp(resultPage,0,pages-1);
 return btn('page:map','back',toolsTitle(),'link')+title(nameOf(region),entries.length)+(entries.length?entries.slice(resultPage*60,resultPage*60+60).map((o,i)=>itemRow(o,'№ '+(1+i+resultPage*60)+' · '+coords(o))).join(''):note(t('Здесь нет таких меток. Проверьте другие регионы.','No such pins here. Try another region.')))+
 (pages>1?`<div class="split">${tip('prev','back',t('Назад','Back'))}${resultPage+1} / ${pages}${tip('next','next',t('Далее','Next'))}</div>`:'');
}
function coords(p){
 if(p.sheetSite&&typeof transitRoot==='function'&&transitRoot(p)){
  const site=transitRoot(p);
  return t('Переход','Passage')+' · '+destinations(site).map(nameOf).join(' / ');
 }
 if(p.sheetSite&&p.scope==='near')return label(get(p.sheetSite))+' · '+t('ориентир','landmark');
 if(p.sheetSite&&p.scope==='example')return label(get(p.sheetSite))+' · '+t('схема','schematic');
 if(isTrack(p.k)){
 const place=p.anchor&&get(p.anchor);
 return place&&label(place)!==label(p)?label(place):t('Схема без масштаба','Not to scale');
}const [x,y]=A.boxes[p.k];return 'X '+Math.round(p.x-x)+'   Y '+Math.round(p.y-y)}
function estimate(){
 return +pace>=1&&+pace<=1440?t('≈ ','≈ ')+Math.round((shortest(meridian,destination).length-1)*pace)+t(' мин',' min'):'';
}
function routePanel(){
 const choose=(id,s,v)=>`<label class="field">${s}<select id="${id}">${[...K].sort((a,b)=>nameOf(a).localeCompare(nameOf(b),languageCode())).map(k=>`<option value="${k}" ${v===k?'selected':''}>${nameOf(k)}</option>`).join('')}</select></label>`;
 return choose('from',t('Откуда','From'),meridian)+choose('to',t('Куда','To'),destination)+btn('swap','switch',t('Поменять местами','Swap endpoints'),'link')+
 '<div id="routePlan">'+routePlan()+'</div>';
}
function changeEndpoints(from,to){
 const traced=route.length>0;
 meridian=from;destination=to;route=[];
 // Keep the region selectors and swap button intact.
 $('from').value=String(from);
 $('to').value=String(to);
 $('routePlan').innerHTML=routePlan();
 if(traced){syncURL();frame()}
}
function routePlan(){
 const trail=shortest(meridian,destination);
 return (isTrack(meridian)||isTrack(destination)?'<div class="segments annaWays">'+chips('rope:0',t('Без троса','No rope'),!useRope)+chips('rope:1',t('Можно по тросу','Allow rope'),useRope)+'</div>':'')+
 (trail.length>1?btn('trace','route',t('Показать маршрут','Show route'),'accent')+
 title(t('Переходы','Transitions'),trail.length-1)+trail.map((k,i)=>{
  const segment=i?crossings(trail[i-1],k).map(j=>[t('Пешком','On foot'),t('Железная дорога','Railway'),t('Пещера или шахта','Cave or mine'),t('Катер «Фулмар»','Fulmar boat'),t('Трос','Rope climb')][j]).join(' / '):t('Старт','Start');
  return row('step:'+k,`<em>${i+1}</em>`,`<small>${segment}</small>${nameOf(k)}`,ico('next',16))+(i?legInfo(trail[i-1],k):'');
 }).join('')+
 `<label class="field">${t('Ваш темп в минутах за переход','Your average minutes per link')}<input id="pace" value="${pace||''}" type="number" min="1" max="1440" placeholder="${t('По желанию','Optional')}"></label><strong id="eta">${estimate()}</strong>`+
 note(t('Путь с минимумом переходов. Время оценочное. Проверяйте направление, снаряжение и препятствия в игре.','Fewest connections. Times are estimates. Check direction, equipment and obstacles in game.')):note(t('Выберите два разных региона.','Pick two different regions.')))+
 railButton()+(route.length?btn('untrace','close',t('Убрать маршрут','Clear route'),'link'):'');
}
function bookTabs(){
 const r=run();
 const groups=[['notes',t('Метки','Pins')],['stars',t('Избранное','Saved')],['done',t('Проверено','Checked')]];
 const list=journalTab==='notes'?r.notes:r[journalTab].map(get).filter(Boolean);
 return `<div class="segments records">${groups.map(([id,n])=>chips('tab:'+id,n,journalTab===id)).join('')}</div>`+
 title(groups.find(g=>g[0]===journalTab)[1],list.length)+(list.length?list.slice().reverse().map(o=>itemRow(o,nameOf(o.k)+' · '+coords(o))).join(''):note(t('Выберите место на карте или поставьте свою метку.','Select a place on the map or add a pin.')));
}
function chooseJournalTab(id){
 if(journalTab===id||!['notes','stars','done'].includes(id))return;
 const slot=$('bookTabs');
 const focused=slot?.contains(document.activeElement)&&document.activeElement.dataset.a==='tab:'+id;
 journalTab=id;
 if(!slot)return;
 slot.innerHTML=bookTabs();
 if(focused)slot.querySelector(`button[data-a="tab:${id}"]`)?.focus({preventScroll:true});
}
function bookPanel(){
 const r=run();
 const name=(item,i)=>item.title||t('Выживание ','Survival ')+(i+1);
 return title(t('Прохождение','Playthrough'),tip('newrun','plus',t('Новое прохождение','New playthrough')))+
 `<div class="split"><select id="run" aria-label="${t('Прохождение','Playthrough')}">${book.runs.map((r,i)=>`<option value="${i}" ${book.current===i?'selected':''}>${esc(name(r,i))}</option>`).join('')}</select>${tip('rename','edit',t('Переименовать','Rename'))}</div>
 ${note(t('Журнал и наборы хранятся только в этом браузере. В ссылку на карту они не попадают.','Your journal and presets stay in this browser. Map links never include them.'))}
 ${btn('supplies','bag',t('Запасы','Supplies')+' · '+r.stock.length,'stockBtn secondary')}
 ${btn('findlist','list',t('Находки','Finds')+' · '+r.finds.reduce((sum,o)=>sum+o.qty,0),'stockBtn secondary')}
 ${btn('tallies','target',t('Проверки меток','Pin checks')+' · '+Object.keys(r.tallies).filter(k=>+k[0]===r.level).length,'stockBtn secondary')}
 <label class="field">${t('Записи','Field notes')}<textarea id="log" maxlength="20000" rows="3" placeholder="${t('Где оставлены припасы, что взять с собой…','Where you left supplies, what to bring…')}">${esc(r.journal)}</textarea></label>
 <div id="bookTabs">${bookTabs()}</div>`+
 (btn('place','pin',t('Добавить метку','Add pin'),'accent'))+note(t('Записи видны только в этом профиле браузера. Обновление карты их сохраняет. Другие игроки их не видят. Для переноса на другое устройство сохраните копию.','Saved in this browser profile through map updates. Other players cannot see your entries. Export a copy to move your journal to another device.'))+
 `<div class="split">${btn('export','save',t('Экспорт','Export'),'secondary')}${btn('import','upload',t('Импорт','Import'),'secondary')}</div>${btn('transfer','i',t('Как перенести журнал','How to transfer a journal'),'link tutorial')}`;
}
function list(keep=false){
 searchParts.clear();
 if(!search||page!=='map'){previousQuery=restoreSearch=popupReturn=null;searchDepth.clear()}
 const el=$('list'),old=el.scrollTop;
 // Restore only the same control. Never move to the next record by index.
 const current=keep&&page==='book'&&el.contains(document.activeElement)?document.activeElement:null;
 const runSelect=current?.id==='run';
 const tab=current?.dataset.a;
 const focus=keep&&page==='map'&&el.contains(document.activeElement)&&document.activeElement.dataset.a;
 const repeat=focus&&/^(group:\d+|toggle:\d+|bulk:\d+|quick:\d+|topic:[a-z]+|moreQuick|visited|none|all|clear)$/.test(focus);
 el.innerHTML=page==='book'?bookPanel():page==='regions'?regionsPanel():page==='route'?routePanel():page==='results'?resultsPanel():search?searchPanel():mode==='detail'&&isTrack(region)?sectionPanel():filters();
 el.scrollTop=keep?old:0;
 if(current&&(!mobile()||mobileOpen)){
  if(runSelect)$('run')?.focus({preventScroll:true});
  else if(/^tab:(notes|stars|done)$/.test(tab))el.querySelector(`button[data-a="${tab}"]`)?.focus({preventScroll:true});
 }
 if(repeat&&(!mobile()||mobileOpen)){
  const next=el.querySelector(`button[data-a="${focus}"]`);
  const target=next?.disabled&&focus==='clear'?el.querySelector('[data-a="none"]'):next;
  target?.focus({preventScroll:true});
 }
 const countHere=page!=='map'||!active.size?0:mode==='world'?K.reduce((n,k)=>n+mapItems(k).length,0):mapItems().length;
 $('foot').innerHTML=page==='map'?(active.size?btn('results','target',t('Показать метки','Browse pins')+' · '+countHere,'accent')+tip('clear','clear',t('Сбросить','Reset'),'secondary'):btn('place','pin',t('Добавить метку','Add a pin'),'accent')):(mobile()?btn('hide','map',t('Вернуться к карте','Back to map'),'secondary'):'');
 $('foot').hidden=!$('foot').innerHTML;
 restoreSearchPosition();
}
function restoreSearchPosition(){
 if(!restoreSearch)return;
 const el=$('list');
 // On phones the panel stays hidden until the magnifier is tapped again.
 if(el.clientHeight){restoreSearch();restoreSearch=null}
}
// Capture the visible action before translation changes line wrapping.
function languageAnchor(el){
 if(el.scrollTop<=0)return;
 const view=el.getBoundingClientRect(),buttons=el.querySelectorAll('button[data-a]');
 // Rows are in visual order. Avoid measuring every result in a long list.
 let lo=0,hi=buttons.length;
 while(lo<hi){
  const mid=(lo+hi)>>1;
  if(buttons[mid].getBoundingClientRect().bottom<=view.top)lo=mid+1;
  else hi=mid;
 }
 if(buttons[lo])return listAnchor(el,buttons[lo],view);
}
function listAnchor(el,first,view=el.getBoundingClientRect()){
 const offset=first.getBoundingClientRect().top-view.top;
 if(offset>=view.height)return;
 // Excluded types and some site links share a data-a value.
 const selector=`button[data-a="${CSS.escape(first.dataset.a)}"]`;
 const index=[...el.querySelectorAll(selector)].indexOf(first);
 return ()=>{
  const target=el.querySelectorAll(selector)[index];
  if(!target)return; // Keep list(true)'s scrollTop fallback.
  const box=target.getBoundingClientRect(),next=el.getBoundingClientRect();
  const y=offset+box.height<1||offset>=next.height?0:offset;
  el.scrollTop+=box.top-next.top-y;
 };
}
function render(keep=false){
 // Only named topics expand again when the difficulty permits more items.
 if(!active.size)pinTopic=null;
 else if(pinTopic&&!matchesQuick(pinTopic.ids.filter(pinAllowed)))setPinTopic(pinTopic);
 if(active.size){revealedRegion=null;pausedPins=null}
 for(const j of active)if(!pinAllowed(j))active.delete(j);
 if(selected&&!visibleHere(countRecordByID(selected)))closePopup();
 if(originPin&&!visibleHere(countRecordByID(originPin)))originPin=null;
 const locale=languageCode();
 const restore=keep&&document.documentElement.lang!==locale&&['map','regions','results'].includes(page)?languageAnchor($('list')):null;
 document.documentElement.lang=locale;
 document.body.classList.toggle('opened',mobileOpen);
 document.body.classList.toggle('collapsed',collapsed);
 header();cover();list(keep);restore?.();toolbar();syncURL();
 if(selected&&get(selected))popup();
}
function closePopup(){
 popupReturn=null;selected=null;$('popup').hidden=true;$('hover').hidden=true;syncURL();frame();
}
function selectItem(id,move=true){
 if(items.get(id)?.retired){id=items.get(id).aliasOf;if(!id)return}
 popupReturn=null;cancelWheel();
 const p=get(id);if(!p)return;
 if(p.j&&!allowed(p.j))return levels();
 if(p.j&&!visibleHere(p)){
  if(p.sourceKey!=null)return sourceGuide.open({region:0,pin:p.sourceKey,include:true});
  return compareOdds(p.j,'');
 }
 const jump=region!==p.k||mode==='world';
 leaveAnna();
 region=p.k;
 mode='detail';
 if(jump){keyExpanded=false;pausedPins=expandedSheet=vehicleSheet=null;revealedRegion=carryAllPins()?region:null;originPin=null;resetBearing();position=null;resetCamera()}
 // Opening a point from the journal must not turn its entire category on.

 if(hideDone&&run().done.includes(p.id)){hideDone=false;save('hide','0')}
 selected=id;mobileOpen=placing=false;
 if(move||jump){z=Math.max(z,fit*2,.68);const [dx,dy]=unrotate(0,mobile()?85:25);cx=p.x+dx/z;cy=p.y+dy/z;constrain()}
 render(true);
 if(typeof revealSelection==='function')revealSelection();
}
function fixtureLinks(p){
 const site=get(p.fixtureSite);
 if(!site)return '';
 return profiles[site.id].layout.map((zone,floor)=>stationList(site,zone).includes(p.j)?
  btn('insidePin:'+floor,'next',esc(label(site))+' · '+localized(zones[zone.key]),'accent'):'').join('')+
  note(t('Метка указывает на здание. Место внутри показано схематично.','The pin marks the building. The interior is schematic.'));
}
function fieldRegistrationNote(o){
 if(o.doorOnly)return bpsText('Метка указывает на вход. Возможное место предмета находится внутри. Откройте «Где искать» для проверки вариантов.',
  'Entrance only. The possible item location is inside. Open Where to look for details.',
  'Es una entrada. El objeto puede estar dentro. Abre Dónde buscar para ver las opciones.');
 if(o.modeCheck&&(mapDifficulty()===-1||o.modeCheck&1<<mapDifficulty()))return bpsText(
  'Координаты взяты из файлов игры. Для части режимов есть неопределённость в правилах выбора.',
  'Location from the game files. Selection rules for some modes are uncertain.',
  'Ubicación de los archivos del juego. Hay incertidumbre en las reglas de algunos modos.');
 if(o.fieldSource!==2)return bpsText('Примерное место по прежней карте BPS. Требуется проверка в игре.',
  'Approximate location from the earlier BPS map. Needs an in-game check.',
  'Ubicación aproximada del mapa anterior de BPS. Hay que comprobarla en el juego.');
 if(o.fieldRadius!=null){
  const radius=o.fieldRadius;
  return bpsText('Центр зоны появления по файлам игры. Радиус около '+radius+' м. Животные перемещаются и могут отсутствовать.',
   'Spawn zone centre from local game files. Radius about '+radius+' m. Animals can move or be absent.',
   'Centro de zona según los archivos locales. Radio de unos '+radius+' m. Los animales se mueven y pueden faltar.');
 }
 return bpsText('Сопоставлено по типу и координатам с местом в файлах игры. Наличие в вашем мире требует проверки.',
  'Matched by type and position to a site in the game files. Availability in your world is unconfirmed.',
  'Coincidencia por tipo y posición con un lugar de los archivos del juego. Comprueba su presencia en tu mundo.');
}
function popup(){
 $('hover').hidden=true;
 const o=get(selected),starred=run().stars.includes(o.id),checked=run().done.includes(o.id);
 $('popup').innerHTML=`<div class="split"><small>${nameOf(o.k)} · ${coords(o)}</small>${feedbackControl('compact')}${tip('dismiss','close',t('Закрыть','Close'))}</div>
 <h2>${objIcon(o)} ${esc(label(o))}</h2>
 ${o.surveyed?note(surveyEntries.get(o.id)?.optional?['Возможное укрытие или лагерь. Наличие зависит от прохождения. Позиция на карте приблизительная.','Possible shelter or camp. Availability varies by run. Position is approximate.','Posible refugio o campamento. Su presencia varía en cada partida. Posición aproximada.'][lang]:['Место определено по карте. Координаты в игре не измерялись.','Position estimated from the map. No in-game survey.','Posición estimada en el mapa. Sin mediciones en el juego.'][lang]):''}
 ${o.reviewBank?'<p class="bankWarning">'+surveyWarning(o)+'</p>':''}
 ${o.fieldSource?note(fieldRegistrationNote(o)):''}
  ${o.sourceKey!=null?btn('sourceKey:'+o.sourceKey,'search',bpsText('Где искать · 5 сложностей','Where to look · 5 modes','Dónde buscar · 5 modos'),'secondary'):''}
 ${isCustom(o)?`<p>${esc(o.body)}</p>`:o.fixtureSite?fixtureLinks(o):o.unverifiedSite?note(['Привязка предмета к укрытию требует проверки.','Shelter assignment needs verification.','Falta comprobar el refugio de este objeto.'][lang]):o.sheetSite?sheetText(o):pointFacts(o)}
 ${typeof insideLinks==='function'?insideLinks(o,true):''}
 ${siteFor(o)?btn('enter:'+o.id,'next',outdoors(o)?t('Мои фото и сведения','My photos and details'):under(o)?t('Осмотреть пещеру или тоннель','Explore cave or tunnel'):t('Осмотреть объект','Explore site'),'accent'):''}
 ${o.deck?note(t('Значок стоит в центре пролёта на схеме. Проходимость моста в игре не проверена.','The pin marks the middle of the drawn span. Crossing conditions have not been verified in game.')):''}
 ${vehicleCabin.link(o)}
 ${containerButton(o)}
 ${pinOdds(o)}
 <div class="mybearing">${btn('origin:'+o.id,'target',originPin===o.id?t('Снять точку отсчёта','Clear origin'):t('Я здесь','I am here'),'link')}<strong>${bearingTo(o)}</strong></div>
 ${o.id==='l435'||o.id==='l238'?btn('select:'+(o.id==='l435'?'l238':'l435'),'route',o.id==='l435'?t('Показать выход на севере','Show northern exit','Ver salida norte'):t('Показать выход на юге','Show southern exit','Ver salida sur'),'accent'):''}
 ${destinations(o).map(k=>btn('region:'+k,'route',nameOf(k),'accent')+note(passTip(o.k,k))).join('')}
 ${o.id==='l654'?note(passTip(22,3)):''}
 ${[6,19].includes(o.k)&&['l626','l627','l628','l390','l404'].includes(o.id)?railButton():''}
 <div class="split">
 ${btn('done','check',checked?t('Проверено','Checked'):t('Отметить','Mark checked'),checked?'secondary marked':'secondary')}
 ${tip('star','star',starred?t('Убрать из избранного','Unsave'):t('В избранное','Save place'),starred?'secondary marked':'secondary')}
 ${isCustom(o)?tip('edit','edit',t('Изменить','Edit'),'secondary'):tip('note','pin',t('Добавить заметку','Attach note'),'secondary')}
 ${isCustom(o)?tip('remove','trash',t('Удалить','Delete'),'secondary'):tip('copy','share',t('Скопировать ссылку','Copy link'),'secondary')}
 </div>`;
 $('popup').hidden=false;$('popup').scrollTop=0;
}
function dialog(title,content){
 const d=$('dialog');d.classList.remove('widePlan');d.setAttribute('aria-labelledby','dialogHeading');
 d.innerHTML=`<div class="split dialogTitle"><h2 id="dialogHeading">${title}</h2>${tip('close','close',t('Закрыть','Close'))}</div><div class="body">${content}</div>`;
 d.querySelector('.dialogTitle').addEventListener('wheel',forwardWheel,{passive:false});
 if(d.querySelector('#findSlot'))d.querySelector('.dialogTitle button').insertAdjacentHTML('beforebegin',feedbackControl('compact'));
 d.querySelector('.calling')?.insertAdjacentHTML('afterend',feedbackControl('inline'));
 const warning=d.querySelector('.spoilerNotice');
 if(warning){warning.id='spoilerExplanation';d.setAttribute('aria-describedby',warning.id)}
 else d.removeAttribute('aria-describedby');
 if(!d.open)d.showModal();
 // This scrollport was just created and starts at zero. Avoid a synchronous layout.
 syncURL();
}
function dialogRowPosition(body,button){
 return {action:button.dataset.a,offset:button.getBoundingClientRect().top-body.getBoundingClientRect().top,top:body.scrollTop};
}
function restoreDialogRow(body,back){
 const button=body.querySelector(`button[data-a="${CSS.escape(back.action)}"]`);
 if(!button){body.scrollTop=back.top;return}
 button.focus({preventScroll:true});
 // Nearby rows replace their intrinsic heights after the first paint.
 // Stop as soon as the user scrolls, changes focus or replaces the list.
 function align(frames){
  const box=button.getBoundingClientRect(),view=body.getBoundingClientRect();
  const y=back.offset+box.height<1||back.offset>=view.height?0:back.offset;
  const delta=box.top-view.top-y;
  if(Math.abs(delta)>.5)body.scrollTop+=delta;
  if(!frames)return;
  const top=body.scrollTop;
  requestAnimationFrame(()=>{
   if(document.activeElement===button&&body.scrollTop===top)align(frames-1);
  });
 }
 align(2);
}
function editNote(prev,x,y,defaultTitle=''){
 if(!prev&&run().notes.length>=3000)return toast(t('Достигнут лимит меток.','Pin limit reached.'));
 const available=new Set(types);
 function options(title,ids){
  const rows=ids.filter(id=>available.delete(id)).map(id=>`<option value="${id}"${prev?.pinType===id?' selected':''}>${esc(typeOf(id))}</option>`).join('');
  return rows?`<optgroup label="${esc(title)}">${rows}</optgroup>`:'';
 }
 const choices=legendOrder.map(i=>options(legendGroups[i].title(),legendGroups[i].ids)).join('')+options(['Другие значки','Other icons','Otros iconos'][lang],[...available]);
 dialog(prev?t('Изменить метку','Edit pin'):t('Своя метка','New pin'),`<form id="editNote">
 <small>${nameOf(region)} · ${coords({k:region,x,y})}</small>
 <label class="field" for="notePinType">${['Вид метки','Pin type','Tipo de marcador'][lang]}</label>
 <div class="split">
  <canvas id="notePreview" aria-hidden="true" width="76" height="88" style="width:38px;height:44px;flex:none"></canvas>
  <select id="notePinType" name="pinType"><option value="">${['Обычная метка','Plain pin','Marcador sencillo'][lang]}</option>${choices}</select>
 </div>
 <label class="field">${t('Название','Title')}<input required maxlength="80" name="title" value="${esc(prev?.title||defaultTitle)}"></label>
 <label class="field">${t('Заметка','Note')}<textarea maxlength="2000" rows="4" name="body">${esc(prev?.body)}</textarea></label>
 <div class="colors">${personalColors.map((c,i)=>`<label style="--co:${c}"><input type="radio" name="color" value="${i}" ${i===(prev?.tint||0)?'checked':''} aria-label="${[t('Оранжевый','Orange'),t('Мятный','Mint'),t('Красный','Red'),t('Фиолетовый','Purple')][i]}"></label>`).join('')}</div>
 <button class="accent" type="submit">${t('Сохранить','Save')}</button></form>`);
 const form=$('editNote'),fields=form.elements,preview=$('notePreview').getContext('2d');
 const selectedType=()=>types.includes(+fields.pinType.value)?+fields.pinType.value:undefined;
 function redraw(){
  preview.setTransform(2,0,0,2,38,82);preview.clearRect(-19,-41,38,44);
  personalMarker(preview,+fields.color.value,selectedType());
 }
 let suggested='';
 fields.pinType.onchange=()=>{
  const id=selectedType();
  if(!fields.title.value||suggested&&fields.title.value===suggested){
   suggested=id==null?'':typeOf(id).slice(0,80);
   fields.title.value=suggested;
  }
  redraw();
 };
 fields.title.oninput=()=>{suggested=''};
 for(const radio of form.querySelectorAll('[name="color"]'))radio.onchange=redraw;
 redraw();fields.title.focus();
 form.onsubmit=e=>{
  e.preventDefault();const title=form.elements.title.value.trim();if(!title)return;
  const obj=prev||{id:'n'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7),k:region,x,y};
  Object.assign(obj,{title,body:form.elements.body.value.trim(),tint:+form.elements.color.value});
  const pinType=selectedType();
  if(pinType==null)delete obj.pinType;else obj.pinType=pinType;
  if(!prev)run().notes.push(obj);
  $('dialog').close();commit();selectItem(obj.id,false);
 };
}
function showPack(pack){
 const shown=pack.map(o=>legendById.get(o.id)||o).filter(o=>!o.retired&&visibleHere(o)&&(!active.size||active.has(o.j))&&(!hideDone||!run().done.includes(o.id)));
 if(!shown.length||spoilerFree())return;
 const spread=z<5&&shown.some(p=>p.x!==shown[0].x||p.y!==shown[0].y);
 const hint=t('Найти в группе','Search this group');
 const shared=siteOfPack(shown);
 dialog((shared&&!shared.j?esc(label(shared)):t('Метки рядом','Nearby pins'))+' · '+shown.length,
  (shown.length>=8?`<label class="input pinQuery">${ico('search',17)}<input type="search" id="pinQuery" aria-label="${hint}" placeholder="${hint}" autocomplete="off"></label>`:'')+
  (spread?'<button type="button" class="secondary" id="zoomPack">'+ico('target')+t('Приблизить группу','Zoom to group')+'</button>':'')+
  '<div id="packRows"></div>');
 if(spread)$('zoomPack').onclick=()=>focusPack(shown);
 const query=$('pinQuery'),rows=$('packRows');
 const entries=shown.map(o=>{
  const site=o.sheetSite?get(o.sheetSite):o.fixtureSite&&get(o.fixtureSite);
  return {site,terms:normalize(namesForSearch(o.name)+' '+(site?namesForSearch(site.name):'')+' '+coords(o)),
    html:itemRow(o,o.reviewBank?t('Положение требует сверки','Location needs verification'):site?sheetScope(o):coords(o))};
 });
 function filterPack(){
  const words=normalize(query?.value||'').split(' ');
  const groups=new Map(),rest=[];
  for(const entry of entries){
   if(!words.every(word=>entry.terms.includes(word)))continue;
   if(!entry.site){rest.push(entry.html);continue}
   if(!groups.has(entry.site))groups.set(entry.site,[]);
   groups.get(entry.site).push(entry.html);
  }
  rows.innerHTML=Array.from(groups,([site,body])=>(siteFor(site)?btn('enter:'+site.id,'next',esc(label(site)),'accent'):title(esc(label(site))))+body.join('')).join('')+
   rest.join('')||note(t('В этой группе совпадений нет.','No matches in this group.'));
  $('dialog').querySelector('.body').scrollTop=0;
 }
 filterPack();
 if(query){
  query.oninput=filterPack;
  query.onkeydown=e=>{
   if(e.key!=='Enter'||e.isComposing||e.repeat)return;
   const targets=rows.querySelectorAll('button[data-a^="select:"]');
   if(targets.length===1){e.preventDefault();targets[0].click()}
  };
 }
}
let clock;
function toast(message,time=2800){
 const el=$('status');el.textContent=message;el.hidden=false;clearTimeout(clock);clock=setTimeout(()=>el.hidden=true,time);
}

