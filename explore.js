'use strict';
const experience=[
 ['Пилигрим','Pilgrim','Очень много ресурсов','Very high resource availability'],
 ['Скиталец','Voyageur','Много ресурсов','High resource availability'],
 ['Сталкер','Stalker','Умеренное количество ресурсов','Medium resource availability'],
 ['Незваный гость','Interloper','Мало ресурсов, ограниченный набор инструментов','Low supplies, restricted tools'],
 ['Страдания','Misery','Мало ресурсов, дополнительные недуги','Low supplies, extra afflictions']
];
const levelName=()=>experience[run().level][lang];
const levelButton=()=>btn('levels','mountain',`<span>${levelName()}</span>`,'level',`aria-label="${t('Сложность','Difficulty')} · ${levelName()}" title="${levelName()}"`);
let viewing=null, floorIndex=0,returnSite=false;
function siteCount(){return Object.keys(profiles).length}
function levels(returnTo=false){
 returnSite=returnTo;
 dialog(t('Сложность','Difficulty'),note(t('Для текущего прохождения. Меняет набор меток и сведения о добыче.','Applies to this playthrough. Adjusts the pin set and loot information.'))+
 experience.map((x,i)=>row('level:'+i,'<em>'+('I II III IV V'.split(' ')[i])+'</em>',`<b>${x[lang]}</b><small>${x[lang+2]}</small>`,run().level===i?ico('check'):'',run().level===i?'current':'')).join('')+
 note(t('В двух самых сложных режимах скрыты винтовки, револьверы, обычные ножи и топоры. Сигнальный пистолет остаётся. Учитываются стандартные режимы выживания.','The two hardest presets hide rifles, revolvers, standard knives and hatchets. The distress pistol stays. Applies to standard Survival settings.'))+
 note(t('Индекс точек собран для первых трёх сложностей. Отдельные места для других режимов сверены по таблицам сообщества. Оставшиеся метки служат ориентирами.','The base index covers the first three presets. Some harder-mode locations were checked against community tables. Remaining pins are for orientation.'))+sources());
}
function chooseLevel(n){
 run().level=n;commit();if(!returnSite)closePopup();render(true);
 if(returnSite&&viewing)showInterior(floorIndex);
 else $('dialog').close();
 returnSite=false;
}
const extNames={
 82:['Спальник','Bedroll'],83:['Огниво','Firestriker'],84:['Ножовка','Hacksaw'],85:['Штормовой фонарь','Storm lantern'],86:['Лупа','Magnifying lens'],87:['Монтировка','Prybar'],88:['Технический рюкзак','Technical backpack'],89:['Альпинистские кошки','Crampons'],90:['Еда','Food'],91:['Питьевая вода','Potable water'],92:['Одежда','Clothing'],93:['Спички','Matches'],94:['Медикаменты','Medicine'],95:['Дрова','Firewood'],96:['Металлолом','Scrap metal'],97:['Ткань','Cloth'],98:['Керосин','Lamp fuel'],99:['Боеприпасы','Ammunition'],100:['Швейный набор','Sewing kit'],101:['Инструменты','Tools'],102:['Винтовка Барб','Barb’s rifle'],103:['Рецепт','Recipe card']
};
const lootName=j=>(extNames[j]||A.legend[j])[lang];
const zones={
 lounge:['Комната отдыха','Break room'],main:['Внутри','Inside'],site:['Весь объект','Full site'],lower:['Первый этаж','Ground floor'],upper:['Второй этаж','Upstairs'],cellar:['Подвал','Basement'],forge:['Горн','Forge'],shop:['Мастерская','Workshop'],kitchen:['Кухня','Kitchen'],cabin:['Жилая зона','Living area'],office:['Кабинет','Office'],garage:['Гараж','Garage'],store:['Магазин','Shop'],hold:['Трюм','Hold'],deck:['Каюта','Cabin'],vault:['Хранилище','Vault'],mine:['Шахта','Mine'],bench:['Верстак','Workbench'],hall:['Зал','Hall'],yard:['Снаружи','Outside'],machine:['Машинный зал','Turbine hall'],locker:['Раздевалка','Locker room'],hangar:['Ангар','Hangar']
};
// Zone checklists show places to search. Only fixed fittings and sourced
// candidates below are called out explicitly. No synthetic room spawn rates.
const profiles={};
function define(ids,layout,poss=[],pct=null){
 for(const i of ids)profiles['l'+i]={layout:layout.split('|').map(v=>{
  const [key,...fixed]=v.split(' ');return {key,fixed:fixed.map(Number)};
 }),poss,pct};
}
define([181],'lower 28 26|upper 25 26',[82],53);
define([192,196],'main 25 26 28 29',[86]);
define([174],'main 25 26',[54,85,87]);
define([166,165],'site|machine 26|bench 28',[85]);
define([168],'site',[87]);
define([93],'lower 26|upper 25|cellar 28',[82],54);
define([96],'shop 28 79|yard',[87]);
define([110],'forge 79|upper 25',[84]);
define([111],'site',[84]);
define([105],'site',[84]);
define([116],'main 25',[86]);
define([118],'office|vault');
define([126],'lower 26|upper 25|yard',[54,87]);
define([130],'store',[84,82],22);
define([222],'site',[82]);
define([224],'site',[87,82],44);
define([229],'shop 80 81 28 26|lounge');
define([231],'site',[82],32);
define([241],'mine',[82,87],53);
define([249],'site',[54]);
define([250],'site',[84,87]);
define([256],'main',[84,85,87]);
define([265],'main',[85]);
define([617],'shop 28 26 25',[84,87]);
define([288],'main 25 26 28',[84,54]);
define([292],'mine 28 25 26',[54]);
define([324,329],'lower 26|upper 25|cellar 28');
define([325],'cellar 28',[86]);
define([344],'hall 25|kitchen 26|office');
define([372],'store|garage 28 26 25',[84,54,87]);
define([388],'mine',[83]);
define([390],'site|upper|lower',[84,87,82],22);
define([394],'deck 25|hold 79');
define([398],'main 25 26');
define([56],'main',[82],36);
define([67],'site',[82],32);
define([68],'site',[82],32);
define([71],'hangar 28|cellar 79|upper',[87]);
define([73],'cellar 79');
define([38],'site',[87]);
define([32],'mine',[83,85]);
define([404],'site',[82,54]);
define([403,401],'site',[82]);
define([672],'site',[83,84,54]);
define([298],'main 25 26');
define([308],'main 26',[93]);
define([353],'main 25 26',[93]);
define([129],'site',[82],8);
define([659],'site',[82],29);
define([260],'site',[93,84,85]);
define([296],'site',[54]);
for(const [id,spec] of Object.entries(profiles)){
 if([68,93,96,229,256,288,292,390,617,672].includes(+id.slice(1)))spec.poss.push(93);
}
const recipeSites={
 71:['Каша «Камбер»','Camber Flight Porridge'],
 93:['Пирог «Брейерхаус»','Breyerhouse Pie'],
 229:['Пирог докера','Dockworker’s Pie'],
 298:['Рагу рейнджера','Ranger Stew'],
 344:['Рагу семьи Томсон','Thomson Family Stew'],
 398:['Рыбные котлеты','Coastal Fishcakes']
};
const variants={165:46,166:46,372:102};
const buildings=/\b(office|forestry lookout|house|cabin|cabins|residence|garage|lodge|store|shed|workshop|control tower|weather station|church|dam|warehouse|warehouses|hut|huts|prepper cache|hangar|trailer|trailers|bunkhouse|bunkhouses|barn|barns|lighthouse|terminal|farmhouse|basement|power plant|cottage|bunker|depot|train station|bank|credit union|shelter|homestead)\b/i;
const siteFor=p=>!!p&&(!!profiles[p.id]||[14,15,17,19].includes(p.j)||(p.kind==='place'&&p.rank!==3&&p.show&&buildings.test(p.name[1])&&!/destroyed|derelict|by the |^to |key required|washed out|inside guard|footpath|gate|old schoolhouse|exit|entrance|code/i.test(p.name[1])));
const sites=Object.fromEntries(K.map(k=>[k,byRegion[k].filter(siteFor).sort((a,b)=>(!!profiles[b.id])-(!!profiles[a.id])||!!a.j-!!b.j)]));
const sitesButton=()=>btn('buildings',null,glyph(14,17)+t('Здания','Buildings'),'float');
function siteList(){
 const named=sites[region],remote=K.filter(k=>k!==region).flatMap(k=>sites[k]);
 dialog(t('Здания и укрытия','Buildings and shelters'),`<input type="search" autocomplete="off" id="siteQuery" placeholder="${t('Поиск по острову','Search island')}" aria-label="${t('Поиск зданий','Search buildings')}">`+note(t('Янтарным выделены места с данными. Для остальных доступен личный журнал осмотра.','Amber marks researched locations. Other entries have personal inspection logs.'))+'<div id="siteRows"></div>');
 const populate=()=>{
  const q=normalize($('siteQuery').value);
  const find=s=>(!q?s:s.filter(p=>normalize(p.name.join(' ')+' '+regions[p.k]).includes(q)));
  const section=(txt,group)=>group.length?title(txt,group.length)+group.map(p=>row('enter:'+p.id,glyph(p.j||14),`<b>${esc(label(p))}</b><small>${nameOf(p.k)} · ${coords(p)}</small>`,ico('next',16),profiles[p.id]?'surveyed':'')).join(''):'';
  $('siteRows').innerHTML=section(nameOf(region),find(named))+section(t('Другие регионы','Other regions'),find(q?remote:remote.filter(p=>profiles[p.id])))||note(t('Нет совпадений','No matches'));
 };
 $('siteQuery').oninput=populate;populate();
}
function openInterior(id,requested=0){
 const p=get(id);if(!siteFor(p))return;
 viewing=p;floorIndex=0;showInterior(requested);
}
function sources(){
 return `<details><summary>${t('Источники и ограничения','Sources and limitations')}</summary>${note(t('Индекс мест и координаты унаследованы из беты BPS MAPS на основе карт HokuOwl. Векторная графика и значки разработаны заново. Данные могут устареть после обновлений игры.','Place index and coordinates carried over from the BPS MAPS beta based on HokuOwl maps. Vector artwork and icons were redrawn. Game updates can affect the data.'))}
 <a target="_blank" rel="noopener noreferrer" href="https://hinterlandforums.com/topic/46280-50-days-without-the-bedroll/">${t('Оценки сообщества для спальника','Community bedroll estimates')} ↗</a>
 <a target="_blank" rel="noopener noreferrer" href="https://docs.google.com/spreadsheets/d/1sFqnIM9BPeI3ZitcDRekWeWEWfJL7BLyqyirBT3Y53E/edit?gid=0">${t('Добыча на «Незваном госте»','Interloper loot locations')} · Bashrobe ↗</a>
 <a target="_blank" rel="noopener noreferrer" href="https://www.bladerunner900.co.uk/tld/special_recipe_loper_finds.htm">${t('Карточки рецептов','Recipe cards')} ↗</a>
 <a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=e81pDv4hbWY">${t('Спички на «Незваном госте»','Interloper matches')} ↗</a>
 <a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=9VpSYekJ3Dw">${t('Особое снаряжение','Unique equipment')} ↗</a>
 <a target="_blank" rel="noopener noreferrer" href="https://steamcommunity.com/app/305620/discussions/0/341537388321796534/">${t('Наблюдения по лупе в старых сборках','Older magnifier reports')} ↗</a>
 <a target="_blank" rel="noopener noreferrer" href="https://survivorincognito.co.uk/the-long-dark/interloper-survival-guide-establishing-a-long-term-base/">${t('Базы и оснащение','Bases and facilities')} ↗</a>
 <a target="_blank" rel="noopener noreferrer" href="https://steamcommunity.com/app/305620/discussions/0/589566229677775959/">${t('Наблюдения по сложностям','Difficulty observations')} ↗</a>
 <a target="_blank" rel="noopener noreferrer" href="https://steamcommunity.com/sharedfiles/filedetails/?id=3255435617">${t('Происхождение координат','Coordinate provenance')} ↗</a></details>`;
}

// An interactive section index. Read the zone labels, not geometry, as data.
function cutaway(areas,index){
 const W=360,n=areas.length;
 const furniture={
 25:'M0 16V4M0 14H35V17M3 9H31Q35 9 35 13M4 8V6H12V9',
 26:'M5 18V4H21V18M3 4H23M12 4V-4H18V4M8 8H18V14H8ZM13 13L15 10',
 28:'M0 19V9H33V19M4 15H27M7 9V2H17V9M23 1L28-5M27-6L30-3',
 79:'M4 18V2L10-3H24L29 3V18M10 15V10Q16-2 23 10V15ZM13-4V-9H21V-4',
 29:'M3 18V-2H28V18ZM7 1H24V15H7ZM18 8a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
 80:'M0 19V9H33V19M6 4V9M12 4V9M18 4V9M24 4V9',
 81:'M3 18V0H21V5H9V14H22V18ZM17 5V11'
 };
 const rank=key=>({upper:-3,deck:-2,lower:1,cellar:4,hold:3}[key]||0);
 const sections=areas.map(({fixed,key},i)=>({fixed,key,i})).sort((a,b)=>rank(a.key)-rank(b.key)).map(({fixed,key,i},pos)=>{
  const y=43+pos*38,off=i!==index;
  const inner=fixed.length?fixed.map((j,m)=>`<path transform="translate(${22+40*m} ${y+12})" d="${furniture[j]||''}"/>`).join(''):`<path d="M32 ${y+29}v-18h14v18M52 ${y+12}h15v12H52zM60 ${y+12}v12m-8-6h15M82 ${y+29}v-12h14v12m0-7h10v7"/>`;
  return `<g data-zone="${i}" style="cursor:pointer" stroke="${off?'#81a6ae':'#ffbb74'}" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="1.45">
   <rect x="14" y="${y}" width="156" height="35" rx="2" fill="${off?'#18323b':'#41413a'}"/>${inner}
   <path d="M170 ${y+18}h16" stroke-dasharray="2 3"/><circle cx="188" cy="${y+18}" r="2" fill="currentColor"/>
   <rect fill="transparent" stroke="none" x="188" y="${y}" width="166" height="36"/>
   <text x="199" y="${y+23}" font-family="Inter,sans-serif" font-weight="700" font-size="12" stroke="none" fill="${off?'#c5dadb':'#ffc17c'}">${zones[key][lang]}</text></g>`;
 }).join('');
 const industrial=areas.some(o=>['hangar','machine','garage','shop','forge','mine','hold'].includes(o.key));
 return `<svg class="sectionArt" viewBox="0 0 ${W} ${56+n*38}" aria-hidden="true">
 <g stroke="#79a2aa" fill="#1e3c42" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
 <path d="${industrial?'M8 39V20L61 10V20L115 10V20L175 10V39Z':'M6 39L92 7 178 39ZM40 26V9H51V22'}"/>
 <path stroke="#deefe7" d="${industrial?'M8 20L61 10M61 20L115 10M115 20L175 10':'M5 36L92 4 179 36'}"/>
 <path d="M6 ${44+38*n}H178"/><path d="M203 26h127m-127-6v10m127-10v10" opacity=".3"/></g>${sections}</svg>`;
}
const personal=[90,91,92,93,94,95,96,97,98,99,100,101,82,83,84,85,86,87,54,47,49,52,53,50,51,55,88,89,46,102,103];
function observe(j,found){
 if(!viewing||!personal.includes(j)||!allowed(j))return;
 const k=observationKey(j),v=run().probes,el=$('dialog').querySelector('.body');
 const pos=el.scrollTop,more=el.querySelector('details.checklist')?.open;
 if(v[k]===found)delete v[k];else if(k in v||Object.keys(v).length<12000)v[k]=found;
 else return toast(t('Журнал заполнен','Journal full'));
 commit();showInterior(floorIndex);
 const next=$('dialog').querySelector('.body');
 if(more)next.querySelector('details.checklist').open=true;
 next.scrollTop=pos;
}
const observationKey=j=>[run().level,viewing.id,floorIndex,j].join(':');
function logRow(j){
 const k=observationKey(j),records=book.runs.filter(r=>Object.hasOwn(r.probes,k)),total=records.length;
 const yes=records.filter(r=>r.probes[k]).length,r=run().probes[k];
 const rate=total?`${Math.round(yes*100/total)}% · ${yes}/${total}`:t('Нет наблюдений','No checks');
 return `<div class="record"><span>${esc(lootName(j))}<small>${rate}</small></span>${chips('probe:'+j+':yes',t('Есть','Found'),r===true)}${chips('probe:'+j+':no',t('Нет','Absent'),r===false)}</div>`;
}
function showInterior(i=0){
 const o=viewing, spec=profiles[o.id], areas=spec?.layout||[{key:'site',fixed:[]}];
 floorIndex=clamp(i,0,areas.length-1);
 const area=areas[floorIndex],lv=run().level,known=lv===3&&spec?spec.poss:[];
 const fixed=o.id==='l292'?[88,89]:[];
 const nearby=byRegion[o.k].filter(p=>p.j&&p!==o&&allowed(p.j)&&![14,15,17,19].includes(p.j)).map(p=>[p,Math.round(Math.hypot(p.x-o.x,p.y-o.y))]).filter(v=>v[1]<=165).sort((a,b)=>a[1]-b[1]).slice(0,10);
 const entries=known.map(j=>[j,j===82&&spec.pct?'≈ '+spec.pct+'% ¹':t('Возможен','Possible')]).concat(fixed.map(j=>[j,t('Фиксировано','Fixed')]));
 const siteNo=+o.id.slice(1);
 if(recipeSites[siteNo])entries.push([103,t('Дополнение · возможен','DLC · possible')]);
 if(lv<3&&variants[siteNo])entries.push([variants[siteNo],t('Дополнение · возможна','DLC · possible')]);
 const header=`<div class="insideTop">${btn('buildings','back',t('Здания','Buildings'),'link')}${btn('site-level','mountain',levelName()+ico('down',14),'link')}</div>
 <div class="split"><small>${nameOf(o.k)} · ${coords(o)}</small><div class="split">${tip('site-copy','share',t('Ссылка на зону','Link to area'),'link')}${btn('select:'+o.id,'target',t('На карту','Locate'),'link')}</div></div>`;
 const detail=spec?cutaway(areas,floorIndex)+(areas.length>1?`<div class="segments floors">${areas.map((a,n)=>chips('floor:'+n,zones[a.key][lang],floorIndex===n)).join('')}</div>`:'')+`<small>${t('Условная схема зон, без масштаба','Zone selector, not to scale')}</small>`+
 (area.fixed.length?title(t('Оснащение','Facilities'))+`<div class="fixtures">${area.fixed.map(j=>`<span>${glyph(j,18)} ${typeOf(j)}</span>`).join('')}</div>`:''):note(t('Внутренняя планировка не проверена. Здесь можно вести личный список находок.','Interior layout not verified. Track your own finds here.'));
 const loot=title(t('Добыча на объекте','Site loot'))+
 (entries.length?entries.map(([j,rate])=>`<div class="split intel"><b>${j===103?recipeSites[siteNo][lang]:lootName(j)}</b><span>${rate}</span></div>`).join('')+
 (spec?.pct&&lv===3?note(t('¹ Оценка игроков для всего объекта на «Незваном госте». Это не шанс в отдельном ящике. После обновлений значение может измениться.','¹ Community estimate for the whole site on Interloper. This is not a per-container drop rate. It can change with updates.')):''):note(t('Проверенных шансов для этого места и сложности пока нет.','No verified rates for this place and difficulty yet.')))+
 (lv>=3?`<div class="split ban"><span>${t('Обычные топоры, ножи, винтовки и револьверы','Standard hatchets, knives, rifles and revolvers')}</span><b>0%</b></div>`:'')+sources();
 const preferred=[...new Set([...entries.map(q=>q[0]),...personal])].filter(allowed);
 const logs=title(t('Мои находки','My finds')+' · '+zones[area.key][lang])+note(t('Ваши наблюдения на этой сложности. Один ответ на предмет и зону в каждом прохождении. Повторное нажатие снимает ответ.','Your checks on this preset. One response per item and zone for each playthrough. Tap again to undo.'))+preferred.slice(0,4).map(logRow).join('')+
 `<details class="checklist"><summary>${t('Все предметы для осмотра','All checklist items')}</summary>${preferred.slice(4).map(logRow).join('')}</details>`;
 const around=nearby.length?title(t('Рядом на карте','Nearby pins'))+note(t('Близость метки не подтверждает, что предмет лежит внутри.','Nearby pins may be outside this building.'))+nearby.map(([p,d])=>itemRow(p,d+t(' пикс. на схеме',' map px'))).join(''):'';
 const scene=spec?`<div id="roomSlot">${room(o,area)}</div>`:'';
 dialog(esc(label(o)),header+detail+scene+loot+logs+around);
 const art=$('dialog').querySelector('.sectionArt');
 if(art)art.onclick=e=>{const el=e.target.closest('[data-zone]');if(el)showInterior(+el.dataset.zone)};
}

