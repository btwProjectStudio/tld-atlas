
'use strict';
// Taxonomy for the legend, independent of the historical storage categories.
// Every type belongs to exactly one section. No coordinates in this table.
const namedSigns={
 1000:['Переход между регионами','Region exit','Salida de región'],
 1001:['Снежное укрытие','Snow shelter','Refugio de nieve'],
 1002:['Лагерь спасения','Rescue camp','Campamento de rescate'],
 1003:['Шахта','Mine','Mina'],
 1004:['Стрелка или разъезд','Railway switch or siding','Aguja o apartadero'],
 1005:['Подъём по скале','Rock climb','Trepada'],
 1006:['Непрочный лёд','Weak ice','Hielo frágil'],
 1007:['Каменная пирамидка','Cairn','Hito de piedras'],
 1008:['Радиовышка или передатчик','Radio tower or transmitter','Torre de radio o transmisor'],
 1010:['Соль','Salt','Sal'],
 1011:['Находки на берегу','Beachcombing','Hallazgos en la costa'],
 1012:['Палки','Sticks','Palos'],
 1013:['Ветки','Branches','Ramas'],
 1014:['Крупные ветки','Large branches','Ramas grandes'],
 1015:['Можно разобрать','Breakable objects','Objetos desmontables'],
 1016:['Камни','Stones','Piedras'],
 1017:['Стрелы','Arrows','Flechas'],
 1018:['Костёр','Campfire','Hoguera'],
 1019:['Ориентир','Landmark','Punto de referencia'],
 1020:['Дрезина','Handcar','Vagoneta'],
 1021:['Мост или настил','Bridge or walkway','Puente o pasarela'],
 1022:['Обогреватель','Heater','Calefactor'],
 1023:['Ключ','Key','Llave'],
 1024:['Пещера · вход','Cave entrance','Entrada de cueva'],
 1025:['Здание','Building','Edificio'],
 1026:['Промышленное здание','Industrial building','Edificio industrial'],
 1027:['Самолёты и вертолёты','Aircraft & wrecks','Aeronaves y restos'],
 1028:['Засидка охотника','Hunting blind','Puesto de caza'],
 1029:['Вагончик','Trailer','Remolque'],
 1030:['Восковой цилиндр','Wax cylinder','Cilindro de cera']
};
const legendGroups=[
 {key:'items',icon:'tools',ink:'#f5b66e',title:()=>['Вещи и оружие','Items & weapons','Objetos y armas'][lang],
  ids:[52,53,54,47,46,102,49,48,50,51,1017,99,106,55,1023,82,83,84,85,86,87,88,89,90,91,92,93,94,96,97,98,100,101,104,105,109,110,111,112,113]},
 {key:'craft',icon:'fire',ink:'#70dbce',title:()=>['Ремесло и быт','Crafting & utilities','Artesanía y servicios'][lang],
  ids:[28,79,80,81,1022]},
 {key:'hunt',icon:'paw',ink:'#ff9c8b',title:()=>['Животные и рыбалка','Wildlife & fishing','Fauna y pesca'][lang],
  ids:[61,62,63,114,64,107,65,66,67,13,68,24,108]},
 {key:'gather',icon:'leaf',ink:'#9ed491',title:()=>['Ресурсы','Resources','Recursos'][lang],
  ids:[69,70,71,72,73,74,75,76,77,78,95,1010,1011,1012,1013,1014,1015,1016]},
 {key:'travel',icon:'route',ink:'#91c7fa',title:()=>['Пути и подъёмы','Travel & climbs','Rutas y escalada'][lang],
  ids:[1000,10,18,1021,20,21,22,23,1005,1006]},
 {key:'loot',icon:'bag',ink:'#c9abff',title:()=>['Контейнеры и тайники','Containers & caches','Contenedores y alijos'][lang],
  ids:[42,43,44,27,29,37,38,19,57,45]},
 {key:'shelter',icon:'shelter',ink:'#f4c38d',title:()=>['Укрытия','Shelter','Refugios'][lang],
  ids:[1025,14,15,16,1026,1029,17,1028,11,12,1024,1003,30,31,1020,25,26,1018,40,41,1001,1002]},
 {key:'discover',icon:'star',ink:'#f1d78f',title:()=>['Открытия','Discoveries','Descubrimientos'][lang],
  ids:[33,1019,39,1007,1008,1004,1027,32,34,1030,35,36,56,58,103,59,60]}
];
const legendOrder=[6,4,5,0,1,2,3,7];
A.legend[31]=['Вагон или поезд','Railcar or train'];
atlasES['Railcar or train']='Vagón o tren';
typeIndex[31]+=' поезд train';
const filterTypes=i=>legendGroups[i].ids;
for(const [id,pair] of Object.entries(namedSigns))atlasES[pair[1]]=pair[2];
for(const g of legendGroups)for(const id of g.ids){
 if(id<82)continue;
 const pair=namedSigns[id]||extNames[id];
 A.legend[id]=pair.slice(0,2);
 typeIndex[id]=normalize(pair.join(' '));
}
for(const [j,words] of [[1004,'механизм mechanism mecanismo'],[1007,'куча камней каирн'],[1000,'выход переход exit salida'],[17,'рыбалка fishing pesca'],[24,'место для рыбалки fishing spot pesca'],[74,'мох moss musgo'],[78,'желуди acorns bellotas'],[30,'транспорт vehicle coche'],[19,'бункер bunker búnker'],[42,'контейнер container contenedor'],[43,'контейнер container contenedor'],[1015,'можно разломать break down desmontar']])typeIndex[j]+=' '+normalize(words);
const legendIDs=legendGroups.flatMap(g=>g.ids);
if(legendIDs.length!==types.length||new Set(legendIDs).size!==types.length||types.some(j=>!legendIDs.includes(j)))throw Error('Legend type coverage');
// Existing BPS records only. One row per stable journal ID. Items attached
// to the same building are distinct observations and do not create new roofs.
const sheetBindings={
 "12": "l475 l476",
 "16": "l173 l326 l327 l622 l561 l562 l563 l391 l592 l564 l122 l231 l218 l586 l560 l559 l30 l10 l381 l235 l621",
 "17": "l369",
 "18": "l249",
 "30": "l520 l524 l525 l526 l132 l596 l521 l522 l518 l517",
 "31": "l573 l574 l354 l105 l572 l571 l568 l575 l569 l570 m31-1",
 "1000": "l416 l417 l418 l419 l423 l425 l426 l428 l429 l431 l432 l434 l435 l436 l441 l446 l447 l448 l449 l618 l626 l628 l634 l635 l636 l637 l638 l639 l640 l641 l642 l643 l644 l645 l646 l647 l648 l649 l650 l653 l654 l756 l757 l765 l766 l774 l775 l784 l785 l786 l795 l796 l797 l804 l805 l437",
 "1001": "l106 l601 m11-9007 m11-9008 m11-9009 m12-9015 m13-9000 m13-9001 m17-493 m26-9003 m27-9002 m30-9003 m31-9000",
 "1002": "m3-9007 m3-9008 m3-9009 m4-9008 m6-9000 m7-9000 m7-9001 m7-9002 m9-9001 m9-9002 m9-9003 m10-9002 m10-9003 m10-9004 m11-9010 m11-9011 m11-9012 m12-9016 m12-9017 m12-9018 l301 m14-9011 m15-9005 m16-9008 m16-9009 m16-9010 m17-9001 m17-9002 m17-9003 m18-9001 m18-9002 m18-9003 m19-9000 m19-9001 m19-9002 m26-9001 m26-9002 m27-9000 m27-9001 m28-9000 m28-9001 m29-9003 m29-9004 m30-9004 m30-9005 m31-9001",
 "1003": "m29-10 l352 l358 l347 l388 l748 l9601 l292 l241 l32 l414 l415 l0 l747",
 "1004": "m26-1 m27-0 m27-8 m28-0 m29-0 m30-7",
 "1008": "l102 l125 l213",
 "1018": "m11-9019 m11-9020 l144 l157",
 "1019": "l348 l339 l350 l384 l268 l101 l138 l142 l150 l153 l161 l141 l140 l148 l152 l633 l204 l206 l619 l297 l49 l19 l674 l793",
 "1020": "m17-215 l576",
 "1021": "m26-4 m29-4 m31-10 l169 l94 l303 l407 l232 l236 l92",
 "1022": "m27-5",
 "1023": "m31-3",
 "1024": "l9502 l9503 l9504 l9505 l9506 l9507 l494 l9703 l100 l9904 l121 l10100 l10101 l10102 l10103 l10104 l10105 l227 l10302 l247 l253 l47 l463 l10804 l409 l411 l238 l11600 l11900 l11901 l12000",
 "1025": "l192 l584 l186 l181 l174 l372 l376 l374 l353 l324 l328 l333 l338 l334 l344 l343 l552 l588 l9512 l9513 l9514 l398 l9604 l288 l110 l579 l581 l580 l93 l551 l126 l116 l130 l136 l118 l123 l128 l119 l582 l583 l600 l658 l209 l207 l215 l225 l10201 l298 l308 l587 l294 l299 l260 l265 l256 l585 l532 l56 l55 l75 l69 l529 l530 l531 l34 l41 l549 l550 l555 l10705 l10706 l454 l22 l7 l453 l535 l542 l13 l527 l528 l399 l408 l402 l410 l631 l632 l577 l754 l769 l12001 l10704",
 "1026": "l166 l389 l96 l224 l608 l611 l610 l609 l229 l248 l617 l82 l10500 l71 l68 l10612 l38 l33 l39 l547 l548 l516 l629 l630 l11200 l798",
 "1027": "m3-9003 m4-9002 l623 l672 l275 l278 l281 l286 l289 l9800 l129 l10106 l456 l457 l10600 l10601 l10602 l10611 l10700 l455",
 "1028": "l602 l603 l668 l669 l670 l671 l664 l665 l666 l667 l604 l67",
 "1029": "l167 l172 l9300 l9301 l9302 l355 l356 l362 l363 l366 l387 l392 l115 l217 l226 l10200 l223 l254 l257 l673 l77 l66 l46 l240",
 "1030": "m26-3 m27-2 m27-3 m28-6 m29-3 m29-6 m31-0 m31-5",
 "39": "l613 l661 l662 l663",
 "40": "l63 l264"
};
const sheetKind=new Map(Object.entries(sheetBindings).flatMap(([j,s])=>s.split(' ').map(id=>[id,+j])));
const legendRecords=new Map(K.map(k=>[k,[]])),legendById=new Map();
for(const p of items.values()){
 if(p.localField)byRegion[p.k].push(p);
 if(p.retired||p.aliasOf)continue;
 const j=sheetKind.get(p.id)||p.j;
 if(!j)continue;
 const r=j===p.j?p:{...p,j,...(!p.j?{legendSource:p.id}:{})};
 legendRecords.get(p.k).push(r);
 legendById.set(p.id,r);
}
const personalLegend=p=>({...p,j:p.pinType,legendSource:p.id});
function regionalPins(k){
 const notes=run().notes.filter(p=>p.k===k&&p.pinType);
 const rows=legendRecords.get(k);
 return notes.length?rows.concat(notes.map(personalLegend)):rows;
}
function countRecordByID(id){
 const p=legendById.get(id)||get(id);
 return p?.pinType?personalLegend(p):p;
}
const pinIndex=new Map(K.map(k=>[k,new Map()]));
for(const p of legendById.values()){
 const counts=pinIndex.get(p.k);
 counts.set(p.j,(counts.get(p.j)||0)+1);
}
const pinIndexHas=j=>K.some(k=>pinIndex.get(k).has(j));
const modeIndex=new Map([-1,0,1,2,3,4].map(level=>{
 const out=new Map(K.map(k=>[k,new Map()]));
 for(const p of legendById.values()){
  if(!visibleAt(p,level))continue;
  const c=out.get(p.k);c.set(p.j,1+(c.get(p.j)||0));
 }
 return [level,out];
}));
const pinTopics=[
 ['shelter','Укрытия','Shelter','Refugios',6],
 ['travel','Пути','Travel','Rutas',4],
 ['loot','Добыча','Loot','Botín',5,0],
 ['craft','Ремесло','Crafting','Artesanía',1],
 ['hunt','Охота','Hunting','Caza',2],
 ['gather','Сбор','Gathering','Recolección',3],
 ['discover','Открытия','Discoveries','Hallazgos',7]
].map(([key,ru,en,es,i,...rest])=>{
 const g=legendGroups[i];
 return {key,icon:g.icon,ink:g.ink,ids:[i,...rest].flatMap(filterTypes),title:()=>[ru,en,es][lang],detail:()=>[i,...rest].map(n=>legendGroups[n].title()).join(' · ')};
});
const pinTopicByKey=new Map(pinTopics.map(topic=>[topic.key,topic]));
let pinTopic=null,moreQuick=false;
const sumTypes=(counts,ids)=>ids.reduce((sum,id)=>sum+(counts.get(id)||0),0);
function setPinTopic(topic){
 pinTopic=topic;
 active=new Set(topic?topic.ids.filter(pinAllowed):[]);
 revealedRegion=null;
}
// The types list keeps links compatible with previous clients. Only restore
// a named topic if its types are present and match the sender's selection.
const linkedTopic=pinTopicByKey.get(params.get('topic'));
if(linkedTopic&&active.size&&matchesQuick(linkedTopic.ids.filter(pinAllowed)))pinTopic=linkedTopic;
function topicGrid(rows,scope='atlas'){
 return `<div class="topicGrid" role="group" aria-label="${t('Быстрые фильтры','Quick filters')}">${rows.map(({topic,count,pressed,detail})=>{
  const label=topic.title(),sub=detail||topic.detail();
  const attr=scope==='field'?'data-f':'data-a';
  const hint=pressed?t('Отключить фильтр','Turn filter off'):t('Показать только эту группу','Show only this group');
  return `<button type="button" class="topicTile" ${attr}="topic:${topic.key}" aria-pressed="${pressed}" title="${esc(label+' · '+sub+' — '+hint)}" style="--ink:${topic.ink}">
    ${ico(topic.icon,17)}<strong>${label}</strong><span>${count}</span>
   </button>`;
 }).join('')}</div>`;
}
function topicPicker(stats){
 return topicGrid(pinTopics.map(topic=>({topic,count:sumTypes(stats.local,topic.ids),pressed:pinTopic===topic})));
}
function toggleTopic(key,source){
 const topic=pinTopicByKey.get(key);
 if(!topic)return;
 const fromLegend=$('dialog').open;
 if(fromLegend)$('dialog').close();
 setPinTopic(pinTopic===topic?null:topic);
 // Leave a different section closed instead of showing irrelevant rows.
 if(openGroup>=0&&!filterTypes(openGroup).some(id=>active.has(id)))openGroup=-1;
 const fromSearch=!!search;
 search='';page='map';placing=false;resultPage=0;
 if(mobile()){mobileOpen=false;document.body.classList.remove('opened')}
 else if(fromLegend&&mode==='world')collapsed=false;
 if(originPin&&countRecordByID(originPin)?.j&&!active.has(countRecordByID(originPin).j))originPin=null;
 if(fromLegend||fromSearch){closePopup();render()}
 else filterChanged();
 if(fromLegend&&!mobile()&&!collapsed)$('list').querySelector('[data-a="topic:'+key+'"]')?.focus({preventScroll:true});
 if(pinTopic){
  const n=mode==='world'?K.reduce((a,k)=>a+mapItems(k).length,0):mapItems().length;
  if(!n)toast(t('По этому фильтру нет видимых меток','No visible pins for this filter'));
  else if(mobile()||collapsed)toast(topic.title()+' · '+n);
 }
}
function topicPanel(stats){
 const count=t('Проверено','Checked')+' · '+stats.found+' / '+stats.available;
 const more=moreQuick||annaKeys.includes(region);
 const heading=t('Другие фильтры','More filters');
 const selected=quickGroups.findIndex(([, ,ids])=>active.size&&matchesQuick(ids.filter(pinAllowed)));
 const narrow=mode==='detail'?(
  (annaKeys.includes(region)?'':btn('moreQuick',null,(selected<0?heading:t(...quickGroups[selected].slice(0,2)))+ico(more?'down':'next',15),'moreTopic',`aria-expanded="${more}" aria-controls="extraPinFilters"`))+
  '<div id="extraPinFilters"'+(more?'':' hidden')+'>'+quickFilters()+'</div>'):'';
 return topicPicker(stats)+
  `<div class="localProgress"><span>${count}</span><progress aria-label="${count}" value="${stats.found}" max="${stats.available||1}"></progress></div>`+
  row('visited',ico('check',16),t('Скрывать проверенные','Hide checked pins'),`<i class="switch ${hideDone?'on':''}"></i>`,'visited',`aria-pressed="${hideDone}"`)+narrow;
}

