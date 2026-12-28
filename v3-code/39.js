
'use strict';
const experience=[
 ['Пилигрим','Pilgrim','Очень много ресурсов','Very high resource availability'],
 ['Скиталец','Voyageur','Много ресурсов','High resource availability'],
 ['Сталкер','Stalker','Умеренное количество ресурсов','Medium resource availability'],
 ['Незваный гость','Interloper','Мало ресурсов, ограниченный набор инструментов','Low supplies, restricted tools'],
 ['Страдания','Misery','Мало ресурсов, дополнительные недуги','Low supplies, extra afflictions']
];
const levelName=()=>localized(experience[run().level]);
const levelButton=()=>btn('levels','mountain',`<span>${viewingAllModes()?t('Сложность','Difficulty'):levelName()}</span>`,'level',`aria-label="${t('Сложность','Difficulty')} · ${levelName()}" title="${levelName()}"`);
let optionList,siteReturn;
let viewing=null, floorIndex=0,returnSite=false,selectedStop=null;
function siteCount(){return Object.keys(profiles).length}
function chooseLevel(n){
 setRunLevel(n);if(!returnSite)closePopup();render(true);
 if(returnSite&&viewing)showInterior(floorIndex);
 else levels(false);
 returnSite=false;
}
const extNames={
 82:['Спальник','Bedroll'],83:['Огниво','Firestriker'],84:['Ножовка','Hacksaw'],85:['Штормовой фонарь','Storm lantern'],86:['Лупа','Magnifying lens'],87:['Монтировка','Prybar'],88:['Технический рюкзак','Technical backpack'],89:['Альпинистские кошки','Crampons'],90:['Еда','Food'],91:['Питьевая вода','Potable water'],92:['Одежда','Clothing'],93:['Спички','Matches'],94:['Медикаменты','Medicine'],95:['Дрова','Firewood'],96:['Металлолом','Scrap metal'],97:['Ткань','Cloth'],98:['Керосин','Lamp fuel'],99:['Боеприпасы','Ammunition'],100:['Швейный набор','Sewing kit'],101:['Инструменты','Tools'],102:['Винтовка Барб','Barb’s rifle'],103:['Рецепт','Recipe card']
};
const lootName=j=>localized(extNames[j]||A.legend[j]);
const zones={
 entrance:['Верхняя ГЭС','Upper Dam'],spillway:['Нижняя ГЭС','Lower Dam'],lounge:['Комната отдыха','Break room'],main:['Внутри','Inside'],site:['Весь объект','Full site'],lower:['Первый этаж','Ground floor'],upper:['Второй этаж','Upstairs'],cellar:['Подвал','Basement'],forge:['Горн','Forge'],shop:['Мастерская','Workshop'],kitchen:['Кухня','Kitchen'],cabin:['Жилая зона','Living area'],office:['Кабинет','Office'],garage:['Гараж','Garage'],store:['Магазин','Shop'],hold:['Трюм','Hold'],deck:["Каюта и камбуз","Cabin and galley"],weatherdeck:["Палуба и рубка","Deck and wheelhouse"],vault:['Хранилище','Vault'],mine:['Шахта','Mine'],bench:['Верстак','Workbench'],hall:['Зал','Hall'],yard:['Снаружи','Outside'],machine:['Машинный зал','Turbine hall'],locker:['Раздевалка','Locker room'],hangar:['Ангар','Hangar']
};
// Zone checklists show places to search. Only fixed fittings and sourced
// candidates below are called out explicitly. No synthetic room spawn rates.
const profiles={};
function define(ids,layout){
 for(const i of ids)profiles['l'+i]={layout:layout.split('|').map(v=>{
  const [key,...fixed]=v.split(' ');return {key,fixed:fixed.map(Number)};
 })};
}
define([181],'lower 28 26|upper 25 26');
define([192,196],'main 25 26 28 29');
define([174],'main 25 26');
define([166,165],'entrance 29|machine 26|bench 28');
profiles.l166.layout.push({key:'spillway',fixed:[]});
define([168],'site');
define([93],'lower 26|upper 25|cellar 28');
define([96],'shop 28 79|yard');
define([110],'forge 79|upper 25');
define([111],'site');
define([105],'site');
define([116],'main 25');
define([118],'office|vault');


define([222],'site');
define([224],'site');
define([229],'shop 80 81 28 26|lounge');

define([241],'mine');
define([249],'site');
define([250],'site');
define([256],'main');
define([265],'main');
define([617],'shop 28 26 25');
define([288],'main 25 26 28');
define([292],'mine 28 25 26');
define([324,329],'lower 26|upper 25|cellar 28');
define([325],'cellar 28');
define([344],'hall 25|kitchen 26|office');
define([372],'store|garage 28 26 25');
define([388],'mine');
define([390],'site|upper|lower');
define([394],'deck 25|hold 79|weatherdeck');
define([398],'main 25 26');

define([67],'site');
define([68],'site');
define([71],'hangar 28|cellar 79|upper');
define([73],'cellar 79');
define([38],'site');
define([32],'mine');
define([404],'site');
define([403,401],'site');
define([672],'site');
define([298],'main 25 26');
define([308],'main 26');
define([353],'main 25 26');
define([129],'site');
define([659],'site');
define([260],'site');
define([296],'site');
const recipeSites={
 71:['Каша «Камбер»','Camber Flight Porridge'],
 93:['Пирог «Брейерхаус»','Breyerhouse Pie'],
 229:['Пирог докера','Dockworker’s Pie'],
 298:['Рагу рейнджера','Ranger Stew'],
 344:['Рагу семьи Томсон','Thomson Family Stew'],
 410:['Суп из китового мяса','Whale soup'],
 398:['Рыбные котлеты','Coastal Fishcakes']
};
define([385],'main');
define([655],'site');
define([131],'site');
define([170],'site');
define([602],'site');
define([654],'yard');
define([119],'lower 26|upper 25');
define([115],'main 28');
define([7],'main 25 26');
define([23],'main 25 26 29');
define([13],'main 25');
define([56],'main 25 26');
define([231],'main 25 26');
define([126],'kitchen 26|cabin 25|yard 28');
define([130],'store');
define([0,21,114,134,178,234,391,408,411,413,414,415,651,652,747,748],'site');
define([22],'main 26|yard 28 26');
define([399,402,410,632,628],'main 25 26');
define([405],'site 26');
define([409,661,437],'site');
define([124,187,198],'yard');
profiles.l404.layout.push({key:'upper',fixed:[25,26,28]});
const cacheIDs=[113,120,162,194,202,244,279,312,316];
define(cacheIDs,'main');
define([516],'garage');define([455],'site');define([102,671,159],"site");define([98,99,122,133,321,335,336,342,365,379],"site");define([144,157,176,304,370,625],"site");define([173],"site");define([9],"main");define([5],"site");// Register additional structures before building the regional directory.
define([373,209,272,620,75,381,95,318,33,36,37,43,454,567,213,125,228,612,613,690,549,550,551,552,603,604,664,665,666,667,668,669,670,323,158,205,72,218,326,565,566,561,562,563,622,564,592,621,560,559],'site');
const variants={165:46,166:46,372:102};
const buildings=/\b(office|forestry lookout|house|cabin|cabins|residence|garage|lodge|store|shed|workshop|control tower|weather station|church|dam|warehouse|warehouses|hut|huts|prepper cache|hangar|trailer|trailers|bunkhouse|bunkhouses|barn|barns|lighthouse|terminal|farmhouse|basement|power plant|cottage|bunker|depot|train station|bank|credit union|shelter|homestead)\b/i;
const under=p=>!!p&&!p.retired&&p.id!=='m24-50'&&p.id!=='l178'&&(['l401','l403','l411','l412','l413','l414','l415','l651','l652','l747','l748'].includes(p.id)||[11,12,13,18].includes(p.j)||p.kind==='place'&&p.rank!==3&&/\b(cave|caves|mine|tunnels?|cavern|coalmine)\b/i.test(p.name[1])&&!/mine road|to the mine|entrance to the mine/i.test(p.name[1]));
const outdoors=p=>['l124','l187','l198','l437','l661'].includes(p?.id);
// Preserve old journal keys while removing generic rooms and unrelated
// building photos from locations that turned out to be vehicles or camps.
const lacksInterior=p=>p.retired||p.surveyed||['l178','l301','l130','l601','l578','l598','l586','l549','l576'].includes(p.id);
const listedSite=p=>!!p&&!lacksInterior(p)&&!isTrack(p.k)&&(under(p)||p.id==='l152'||!!profiles[p.id]||[14,15,17,19].includes(p.j)||(p.kind==='place'&&p.rank!==3&&p.show&&buildings.test(p.name[1])&&!/destroyed|derelict|by the |^to |key required|washed out|inside guard|footpath|gate|old schoolhouse|exit|entrance|code/i.test(p.name[1])));
// Legacy entrance cards remain accessible from old links and saved observations.
const siteFor=p=>listedSite(p)||ashEntranceAliases.has(p?.id);
const sites=Object.fromEntries(K.map(k=>[k,byRegion[k].filter(listedSite).sort((a,b)=>(!!profiles[b.id])-(!!profiles[a.id])||!!a.j-!!b.j)]));
const sitesButton=()=>{
 const label=t('Планы и фото','Plans and photos');
 return btn('buildings','book',label,'float',`title="${label}"`);
};
function siteBadges(p){
 const areas=profiles[p.id]?.layout||[{key:'site'}];
 const count=areas.filter(a=>guideOf(p,a)).length;
 const photos=captures[p.id]?.length||0;
 const label=t('Мои фото','My photos');
 return (count?' · '+t('Схемы','Plans')+' '+count:'')+(photos?' · '+label+' '+photos:'');
}
const siteTerms=new Map();
// Forward a storage refresh to the current list only. Detached lists own their listeners.
if(typeof document!=='undefined')document.addEventListener('photoschanged',()=>{
 if($('dialog')?.open)$('siteQuery')?.dispatchEvent(new Event('refreshphotos'));
});
// Photos and checks entered under the old cabin ID must stay reachable.
// Do not merge or overwrite independent saves that happen to name both IDs.
function cabinArchive(o){
 const cabin=o.id==='l192'||o.id==='l196';
 const current=ashEntranceAliases.get(o.id);
 if(current)return note(['Прежние записи по этому входу хранятся отдельно.','Earlier records for this entrance are kept separately.','Los registros anteriores de esta entrada se conservan por separado.'][lang])+
  btn('enter:'+get(current).entrySite,'next',t('Открыть основную карточку','Open current record'),'link');
 if(cabin&&o.aliasOf)return note(t('Старая запись этой хижины. Записи сохранены отдельно.','Legacy record for this cabin. Earlier observations are kept separately.'))+
  btn('enter:l192','next',t('Открыть основную карточку','Open current record'),'link');
 const old=cabin?'l196':Array.from(ashEntranceAliases).find(([,id])=>o.id===id||o.id===get(id).entrySite)?.[0];
 if(!old)return '';
 const has=captures[old]?.length||book.runs.some(r=>
  r.done.includes(old)||r.stars.includes(old)||r.finds.some(f=>f.site===old)||
  r.surveys.some(q=>q.split(':')[1]===old)||r.stops.some(q=>q.split(':')[1]===old)||
  Object.keys(r.probes).some(q=>q.split(':')[1]===old));
 return has?btn('enter:'+old,'book',cabin?t('Прежние записи по этой хижине','Earlier records for this cabin'):['Прежние записи по этому входу','Earlier entrance records','Registros anteriores de la entrada'][lang],'link'):'';
}
function siteList(){
 const back=$('findSlot')&&siteReturn?.region===region?siteReturn:null;
 let tab=back?.tab||0;
 const options=[t('Все','All'),t('Несколько зон','Multi-zone'),t('С моими фото','With my photos'),t('Планы','Plans')];
 const named=sites[region],remote=K.filter(k=>k!==region).flatMap(k=>sites[k]);
 dialog(t('Планы и фото','Plans and photos'),`<input type="search" autocomplete="off" id="siteQuery" placeholder="${t('Поиск по острову','Search island')}" aria-label="${t('Поиск зданий','Search buildings')}">`+note(t('Сначала показан выбранный регион. Введите название места или региона для поиска по всей карте.','The current region appears first. Search for a location or region to look across the map.'))+'<div id="siteRows"></div>');
 const field=$('siteQuery'),body=field.closest('.body'),rows=$('siteRows');
 const chunk=24,markup=new Map();
 let local=[],other=[],shown=0,more=null;
 function append(amount){
  const end=Math.min(shown+amount,local.length+other.length);
  // End and a return to the expanded list can add hundreds of rows.
  // Skip layout in small blocks instead of tracking every offscreen button.
  const grouped=end===local.length+other.length&&end-shown>=chunk*2&&!rows.classList.contains('bulk');
  if(!grouped&&end-shown>chunk)rows.classList.add("bulk");
  const block=12;
  let html='',blocks='';
  for(let i=shown;i<end;i++){
   // Leave the final block unwrapped for immediate focus on the last row.
   if(grouped&&i>shown&&(i-shown)%block===0){
    blocks+=`<div style="content-visibility:auto;contain-intrinsic-size:auto ${block*58}px">${html}</div>`;
    html='';
   }
   if(!i&&local.length)html+=title(nameOf(region),local.length);
   if(i===local.length)html+=title(t('Другие регионы','Other regions'),other.length);
   const p=i<local.length?local[i]:other[i-local.length];
   let text=markup.get(p.id);
   if(!text){
    text=row('enter:'+p.id,objIcon(p),`<b>${esc(label(p))}${p.aliasOf?t(' · Архив',' · Archive'):''}</b><small>${vicinityName(p)}${siteBadges(p)}</small>`,ico('next',16),profiles[p.id]?'surveyed':'');
    // Cache common rows only. The rendered list already retains the rest.
    if(markup.size<chunk*2)markup.set(p.id,text);
   }
   html+=text;
  }
  const keyboard=amount===chunk&&more&&document.activeElement===more;
  more?.remove();
  const prev=rows.lastElementChild;
  rows.insertAdjacentHTML('beforeend',blocks+html);
  shown=end;
  const remaining=local.length+other.length-shown;
  more=null;
  if(remaining){
   more=document.createElement('button');
   more.type='button';more.className='secondary';more.id='moreSites';
   more.textContent=t('Показать ещё','Show more')+' · '+Math.min(chunk,remaining)+t(' из ',' of ')+remaining;
   more.onclick=()=>append(chunk);
   rows.append(more);
  }
  if(keyboard){
   const next=prev.nextElementSibling;
   (next.matches('button')?next:next.nextElementSibling)?.focus({preventScroll:true});
  }
 }
 function populate(depth=chunk){
  const q=normalize(field.value);
  const find=s=>s.filter(p=>{
   if((p.aliasOf||p.entrySite||(typeof transitRoot==='function'&&transitRoot(p)&&transitRoot(p)!==p))&&!(tab===2&&captures[p.id]?.length))return false;
   if(tab===1&&!(profiles[p.id]?.layout.length>1))return false;
   if(tab===2&&!captures[p.id]?.length)return false;
   if(tab===3&&!samplePlans[p.id]&&!profiles[p.id]?.layout.some(z=>guideOf(p,z)))return false;
   if(!q)return true;
   if(!siteTerms.has(p.id))siteTerms.set(p.id,normalize((p.terms||namesForSearch(p.name))+' '+regions[p.k]));
   return siteTerms.get(p.id).includes(q);
  });
  const here=find(named),away=find(q||tab?remote:remote.filter(p=>profiles[p.id]));
  // Equivalent queries can share both the rendered prefix and scroll position.
  if(shown&&here.length===local.length&&away.length===other.length&&
    here.every((p,i)=>p===local[i])&&away.every((p,i)=>p===other[i]))return;
  local=here;other=away;
  rows.replaceChildren();rows.classList.remove("bulk");more=null;shown=0;
  if(local.length+other.length)append(depth);
  else rows.innerHTML=note(t('Нет совпадений','No matches'));
 }
 body.addEventListener('scroll',()=>{
  if(!more||!body.isConnected||document.activeElement===more)return;
  const left=body.scrollHeight-body.clientHeight-body.scrollTop;
  if(left<640)append(chunk);
 },{passive:true});
 body.addEventListener('keydown',e=>{
  if(shown&&e.key==='End'&&e.target!==field){
   e.preventDefault();if(more)append(local.length+other.length);
   rows.lastElementChild.focus();
  }
 });
 const bar=document.createElement('div');bar.className='segments floors';bar.id='siteFilters';
 options.forEach((v,i)=>{
  const b=document.createElement('button');b.type='button';b.textContent=v;
  b.classList.toggle('active',i===tab);b.setAttribute('aria-pressed',String(i===tab));
  b.onclick=()=>{
   tab=i;[...bar.children].forEach((el,k)=>{el.classList.toggle('active',k===i);el.setAttribute('aria-pressed',String(k===i))});
   populate();
  };
  bar.append(b);
 });
 $('siteQuery').after(bar);
 field.addEventListener('refreshphotos',()=>{
  const depth=Math.max(shown,chunk),top=body.scrollTop;
  markup.clear();shown=0;populate(depth);body.scrollTop=top;
 });
 field.value=back?.q||'';field.oninput=()=>populate();populate(back?.shown||chunk);
 if(back)restoreDialogRow(body,back);
 body.addEventListener('click',e=>{
  const button=e.target.closest('button[data-a^="enter:"]');
  if(button)siteReturn={q:field.value,...dialogRowPosition(body,button),tab,region,shown};
 },{capture:true});
}
function openInterior(id,requested=0){
 if(!$('siteRows')&&!$('findSlot'))siteReturn=null;
 const p=get(id);if(!siteFor(p))return;
 viewing=p;floorIndex=0;selectedStop=null;showInterior(requested);
}

function habitat(p){
 const id=p.id;
 if(id==='l385')return t('В глубине за водопадом может быть волк Скраффи. Проверьте проход при свете.','Scruffy the wolf may be beyond the waterfall. Check the passage with a light.');
 if(['l21','l52','l64','l412','l651','l652'].includes(id))return t('В общей пещере Дальнего края встречается волк Мэйзи. Внутри есть развилки в соседние регионы.','Mazey the wolf can be in the Far Territory cave system. The branches link the neighbouring regions.');
 if(id==='l229')return t('В закрытой мастерской возможен волк. Не входите без источника света.','A wolf can be inside the locked workshop. Bring a light.');
 if(p.j===13)return t('Возможная медвежья берлога. Кости у входа — повод проверить окрестности до отдыха.','Possible bear den. Look for bones at the entrance and scan the surroundings before resting.');
 if(under(p)){
  if(p.k===11)return t('В одной из ледяных пещер долины обитает волк. Проверьте проход и ниши. Это предупреждение для региона.','One of the valley’s ice caves can house a wolf. Check passages and side chambers. This is a regional warning.');
  if(p.j===11||/mine|tunnel/i.test(p.name[1]))return t('Для тёмных проходов возьмите свет. В шахтах и переходах осматривайте боковые ниши и землю у стен в поисках угля.','Bring light. Search recesses and the ground along mine and passage walls for coal.');
  return t('Осмотрите дальнюю стенку, спальные места и нишу у входа. У открытых пещер проверяйте следы и кости.','Check the back wall, sleeping spots and alcoves. Look for tracks and bones at open caves.');
 }
 return '';
}
function guidance(p,zone){
 const text={
 166:t('Верхняя часть ведёт к машинному залу. Дверь из нижней части к Извилистой реке открывается только наружу. Возвращайтесь по уступу к разбитому окну.','The upper section leads to the turbine hall. The lower exit to Winding River locks behind you. Follow the ledge back to the broken window.'),
 165:t('Начните с кабинетов и сейфа. В машинном зале осмотрите площадку и лестницы.','Check the offices and safe first. Look around the catwalk and stairs in the turbine hall.'),
 5:t('Спальник ищите на подъёме, в развалинах и гараже.','Check the approach, ruins and garage for the bedroll.')+
  (pinAllowed(54)?t(' Молот также встречается у троса.',' A hammer can also turn up by the rope.'):''),
 399:t('У печки проверьте стол. В хижине смотрителя можно переночевать.','Check the table by the stove and rest at the keeper’s cabin.'),
 628:t('Под маяком находится причал. Чтобы выйти, возьмите у окна ключ, карту и цилиндр № 2.','The dock is underneath the lighthouse. Find the door key, map and cylinder 2 near the window.'),
 402:t('Можно войти только в один из трёх домиков у дороги. Осмотрите места хранения.','Only one of the three roadside cabins is accessible. Check the storage spots.'),
 404:t('В красном здании поднимитесь по настилу на второй этаж. Рядом с верстаком есть печь из бочки и травяная лежанка.','Follow the scaffolding into the upper room of the red building. There is a barrel stove and grass bed near the workbench.'),
 405:t('За ограду можно попасть после возвращения на поезде. Осмотрите канистры с китовым жиром и найдите цилиндр № 16.','The fence can be breached after returning by train. Look for whale oil cans and cylinder 16.'),
 632:t('Хижина у моста. Есть травяная лежанка и камин, верстака нет.','A cabin by the trestle with a grass bed and fireplace. No workbench here.'),
 411:t('Проход к церкви над обрывом. Проверьте кострище и соберите уголь.','This cave leads to the clifftop church. Check the campfire and gather coal.'),
 408:t('Возьмите трос перед входом. Внутри ищите цилиндры № 3–5. До ночлега лучше спуститься, здесь нет ни кровати, ни печи.','Collect the climbing rope outside and cylinders 3–5 inside. Head down before dark as there is no bed or stove.'),
 410:t('Ищите рецепт супа в уцелевшем доме. Начните со спальни.','Look for the soup recipe inside the intact cabin. Start in the bedroom.'),
 409:t('В группе разрушенных домиков один остался доступен. В нём можно обогреться и найти рецепт.','One cabin among the ruins remains accessible. Go inside for warmth and a recipe.'),
 403:t('Пещера за восточным святилищем у водопада. Проверьте снежный пол возле костей.','The waterfall cave lies beyond the eastern shrine. Check the snow near the bones.'),
 401:t('За севшим на мель судном поднимитесь по тросу, спуститесь к рогозу у моря и ищите вход.','Climb the rope beyond the beached boat and descend to the cattails at the coast to find the entrance.'),
 661:t('У святилища за церковью есть карта, самодельный нож и цилиндр № 6. Найдите рядом скалу под трос.','At the shrine beyond the church look for a map, improvised knife and cylinder 6. Find a rope anchor nearby.'),
 747:passTip(23,6),748:passTip(6,23),
 22:t('На юге от метеостанции. Проверьте путь к мосту, прежде чем выходить из укрытия.','South of the weather station. Check the approach to the bridge before leaving shelter.'),
 115:t('Вагончик за церковью. Загляните под верстак и на его нижнюю полку.','Trailer beyond the church. Look under the workbench and on its lower shelf.'),
 118:t('Банковские ячейки открываются отдельными ключами. Осмотрите кабинеты и хранилище.','Safety deposit boxes have separate keys. Check the offices and vault.'),
 126:t('Дом одноэтажный. Верстак расположен в открытом сарае у дома. Внутри дома проверьте кухню и спальню.','This is a single-storey house. The workbench is in the open barn beside the house. Check the kitchen and bedroom indoors.'),
 130:t('Проверьте пол у кассы и задние полки. Монтировка может лежать перед входом.','Check the floor by the till and the back shelves. A prybar may be outside the entrance.'),
 131:t('Здание находится у места для пикника в парке.','The office is by the park picnic area.'),
 170:t('Осмотрите вагон в погрузочной зоне.','Check the railcar at the loading area.'),
 181:t('Внизу проверьте стойку и верстак. Наверху осмотрите пол возле кроватей.','Check the counter and workbench downstairs. Search the floor by the beds upstairs.'),
 187:t('Здесь можно сверить своё положение по поваленным стволам.','Use the fallen trees to get your bearings.'),
 292:t('Проверьте участок у рабочего стола и спального места. Технический рюкзак увеличивает переносимый вес.','Look near the workbench and sleeping area. The technical backpack increases carry capacity.'),
 654:t('Осмотрите площадку у выхода с нижней плотины.','Check outside the Lower Dam exit.')
 };
 if(under(p)&&!text[p.id.slice(1)])return '';
 if(p.j===19||cacheIDs.includes(+p.id.slice(1)))return t('Уже обысканный бункер остаётся укрытием. Отдельные мелочи могут сохраниться.','A stripped bunker still offers shelter and may hold a few small items.');
 if(p.j===17)return t('Перед выходом на лёд проверьте запас топлива, снасти и инструмент для лунки. Добавьте фото своего места рыбалки.','Before crossing the ice, check your fuel, fishing tackle and ice-breaking tool. Add a photo of your fishing spot.');
 const tasks={
  kitchen:t('Проверьте кухонные шкафы и столешницы.','Check kitchen cabinets and counters.'),
  office:t('Осмотрите столы и картотеки.','Search desks and filing cabinets.'),
  cellar:t('Проверьте стеллажи и пространство за ящиками.','Check shelves and the space behind crates.')
 };
 return text[p.id.slice(1)]||tasks[zone]||'';
}
function siteLoot(o,spec){
 const lv=run().level,n=+o.id.slice(1),rates=[];
 const add=(j,s)=>rates.push(row('compare:'+j+':site',oddsIcon(j),'<b>'+esc(j===103?localized(recipeSites[n]):lootName(j))+'</b>','<strong>'+s+'</strong>','rate'));
 const cache=cacheAt(o);
 if(cache)rates.push(`<div class="split intel"><b>${cacheNote(lv)}</b><strong>${lv<3?'≈ 33%':'0%'}</strong></div>`);
 for(const [j,ids] of Object.entries(gearStops))if(ids.includes(n)&&+j>=117)add(+j,lv>=3&&+j>=118&&+j<=123?'0%':t('Ориентир','Search area'));
 if(n===292){add(88,t('Фиксировано','Fixed'));add(89,t('Фиксировано','Fixed'))}
 if(recipeSites[n])add(103,t('С дополнением','With DLC'));
 if(lv<3&&variants[n])add(variants[n],t('Возможна · DLC','Possible · DLC'));
 const cave=habitat(o);
 const side=(n===144||n===157)?t('В мире горит один из двух костров. Ищите дым.','Only one of the two fires is lit per world. Look for smoke.'):guidance(o,spec?.layout?.[floorIndex]?.key);
 const exits=destinations(o);
 let out=(side?note(side):'')+(cave?`<div class="wildnote">${ico(under(o)?'mountain':'paw',19)}<span>${cave}</span></div>`:'');
 if(exits.length)out+=title(t('Переходы','Exits'))+exits.map(k=>row('region:'+k,swatch(crossings(o.k,k)[0]),nameOf(k),ico('next'))).join('');
 if(o.k===19||n===390)out+=railButton();
 out+=title(t('Добыча','Loot'),levelName())+rates.join('');
 if(!rates.length)out+=note(t('Для этого места нет фиксированной вероятности. Запишите находки и завершите осмотр ниже.','No fixed rate for this site. Log your finds and finish searching below.'));
 const potential=byRegion[o.k].filter(p=>p.j&&[11,12,13,14,15,17,18,19].includes(p.j)).length;

 out+=oddsButton('site')+neighborhood(o)+`<details><summary>${t('В регионе','Region')} · ${nameOf(o.k)}</summary>
 ${commonChances(lv)}
 ${note(localized(experience[lv],2)+'. '+behavior(lv))}
 ${lv>=3?note(t('Обычные топоры, ножи, винтовки и револьверы · 0%','Standard hatchets, knives, rifles and revolvers · 0%')):''}
 ${note(t('Метки укрытий и входов','Shelter and entrance pins')+' · '+potential)}
 ${inspectionDirectory(o.k)}
 </details>`;
 return out;
}
function showInterior(i=0,maintainPhotos=false){
 const showPhotos=maintainPhotos&&$('photos')?.open,wide=maintainPhotos&&$('dialog').classList.contains('widePlan');
 $('dialog').classList.remove('widePlan');
 const o=viewing,spec=profiles[o.id],areas=spec?.layout||[{key:'site',fixed:[]}];
 const nextFloor=clamp(i,0,areas.length-1);
 if(nextFloor!==floorIndex)selectedStop=null;
 floorIndex=nextFloor;
 const area=areas[floorIndex];
 const header=`<div class="insideTop">${btn('buildings','back',t('Все объекты','All sites'),'link')}${btn('site-level','mountain',levelName()+ico('down',14),'link')}</div>
 <div class="split"><small>${nameOf(o.k)}</small><div class="split">${tip('site-copy','share',t('Ссылка на зону','Link to area'),'link')}${btn('select:'+o.id,'target',t('На карту','Locate'),'link')}</div></div>`;
 const detail=(areas.length>1?`<div class="segments floors">${areas.map((a,n)=>chips('floor:'+n,localized(zones[a.key]),floorIndex===n)).join('')}</div>`:'')+
 (area.fixed.length?title(t('Оснащение','Facilities'))+`<div class="fixtures">${area.fixed.map(j=>`<span>${glyph(j,18)} ${typeOf(j)}</span>`).join('')}</div>`:'');
 // Rebuilding a card after a difficulty change should keep the selected fixture,
 // but checked state always comes from the current playthrough and difficulty.
 const stops=stationList(o,area);
 const at=selectedStop===null?-1:stops.findIndex(v=>String(v)===selectedStop);
 const attr=at<0?'':` data-stop="${esc(selectedStop)}"`;
 const scene=stops.length?`<div id="roomSlot"${attr}>${room(o,area,Math.max(0,at))}</div>`:'';
 const falls=o.id==='l620'&&area.key==='yard'?btn('select:l297','target',t('Широкий водопад на карте','Locate Broad Falls'),'link'):'';
 dialog(esc(label(o)),header+(typeof insideLinks==='function'?insideLinks(o):'')+cabinArchive(o)+(o.id==='l328'&&floorIndex===0?btn('vehicle:m5-312','fit',esc(label(get('m5-312'))),'accent vcEntry','aria-haspopup="dialog"'):'')+detail+(typeof fieldCard==='function'?fieldCard(o):'')+photoCard(o)+scene+falls+linkedCards(o)+vicinityCard()+siteLoot(o,spec)+'<div id="findSlot"></div>');
 if(wide)$("dialog").classList.add("widePlan");
 enablePhotos(o);if(showPhotos&&$('photos'))$('photos').open=true;findForm();
 enableVicinity(o);
}
function findRow(f,j,full=false){
 const p=get(f.site),zone=profiles[f.site]?.layout[f.zone]?.key||'site';
 const sub=[full?nameOf(p.k)+' · '+label(p):'',vehicleCabin.findZone(f)||(zone==='site'?'':localized(zones[zone])),f.level!==run().level?localized(experience[f.level]):''].filter(Boolean).join(' · ');
 return `<div class="found">${btn((full?'findSite:':'findEdit:')+j,null,`<span>${esc(f.title)}<small>${esc(sub)}</small></span>`,'findTitle')}<div>${tip('changeQty:'+j+':-1','minus',t('Уменьшить','Decrease'),'secondary')}<strong>${f.qty}</strong>${tip('changeQty:'+j+':1','plus',t('Увеличить','Increase'),'secondary')}${tip('removeFind:'+j,'trash',t('Удалить','Delete'),'link')}</div></div>`;
}
function findList(){
 const list=run().finds;
 dialog(t('Находки','Finds'),note(t('Количество предметов в этом прохождении. Нажмите название для перехода к месту.','Items collected in this run. Select an item to revisit the location.'))+
 (list.length?list.map((f,j)=>findRow(f,j,true)).join(''):note(t('Откройте карточку места и запишите первую находку.','Open a site and record your first find.'))));
}
function adjustFind(j,delta){
 const f=run().finds[j];if(!f)return;
 const container=$('findSlot')?.dataset.container;
 const list=!$('findSlot'),pos=$('dialog').querySelector('.body').scrollTop;
 const update=()=>{commit();if(list)findList();else if($('findSlot'))findForm();else if(container)openContents(container);else showInterior(floorIndex);$('dialog').querySelector('.body').scrollTop=pos;if(page==='book'||search)windowList()};
 if(!delta||f.qty+delta<1){
  const origin=list?findList:container?()=>openContents(container):()=>showInterior(floorIndex);
  dialog(t('Удалить находку?','Delete find?'),note(esc(f.title)+' × '+f.qty)+`<div class="split">${btn('backFind',null,t('Отмена','Cancel'),'secondary')}${btn('delFind','trash',t('Удалить','Delete'),'accent')}</div>`);
  $('dialog').querySelector('[data-a=backFind]').onclick=()=>{origin();$('dialog').querySelector('.body').scrollTop=pos};
  $('dialog').querySelector('[data-a=delFind]').onclick=()=>{run().finds.splice(j,1);update()};return;
 }
 f.qty=clamp(f.qty+delta,1,9999);update();
}
function windowList(){list(true)}
const surveyKey=()=>run().level+':'+viewing.id+':'+floorIndex;
function surveyReport(){
 const key=surveyKey(),complete=run().surveys.includes(key);
 const samples=inspectionIndex().get(viewing.id+':'+floorIndex)?.levels[run().level]||new Map();
 const tally=new Map();
 for(const names of samples.values())for(const id of names)tally.set(id,(tally.get(id)||0)+1);
 const n=samples.size;
 const stats=[...tally].sort((a,b)=>b[1]-a[1]).map(([j,h])=>{
  const count=h+' / '+n+(n>=3?' · '+Math.round(100*h/n)+'%':'');
  if(typeof j==='number')return row('compare:'+j+':site',oddsIcon(j),esc(lootName(j)),'<strong>'+count+'</strong>','rate');
  return `<div class="split intel"><b>${esc(j)}</b><strong>${count}</strong></div>`;
 }).join('')+(n<3?note(t('Частота появится после трёх завершённых осмотров в разных прохождениях.','Frequencies appear after completed searches in three different runs.')):!tally.size?note(t('В завершённых осмотрах пока нет находок.','Nothing recorded in completed searches.')):'');
 return `<div class="research">${btn('finishSurvey',complete?'check':'eye',complete?t('Осмотр завершён','Search completed'):t('Завершить осмотр','Finish searching'),complete?'secondary marked':'secondary',`aria-pressed="${complete}"`)}
 <details ${complete?'open':''}><summary>${t('Моя статистика','My statistics')} · ${n}</summary>
 ${note(t('Отметьте осмотр, даже если ничего не нашли. Сравниваются только эта зона и эта сложность. Одинаковая вещь считается один раз за прохождение, независимо от количества. Это ваши наблюдения.','Mark the search complete even if you found nothing. Only this area and difficulty are compared. An item counts once per run regardless of quantity. These are your own observations.'))}
 ${stats}</details></div>`;
}
const gearSuggestions=[];
function gearOptions(){
 return gearSuggestions[lang]??=[...new Set(gearByTitle.values())].map(lootName).sort((a,b)=>a.localeCompare(b,languageCode())).map(v=>`<option value="${esc(v)}"></option>`).join('');
}
function findForm(index=-1){
 const box=$('findSlot');if(!box)return;
 const container=box.dataset.container;
 const r=run(),l=r.level,site=container||viewing.id,zone=container?0:floorIndex;
 const here=f=>f.site===site&&f.zone===zone&&f.level===l;
 const edit=r.finds[index],qty=r.finds.filter(here).reduce((sum,f)=>sum+f.qty,0);
 const old=Object.entries(r.probes).filter(([key])=>key.split(':')[1]===site&&+key.split(':')[2]===zone);
 box.innerHTML=title(t('Мои находки','My finds'),qty+' '+t('шт.','items'))+
 note(t('Укажите вещь и количество. Повторный ввод прибавляет штуки. Ваши записи не меняют шансы выпадения.','Enter an item and quantity. Adding the same item increases its count. Personal records do not change spawn rates.'))+
 `<form id="finding"><label>${t('Предмет','Item')}<input name="nameOfItem" autocomplete="off" required maxlength="80" placeholder="${t('Чипсы, крекеры…','Chips, crackers…')}" value="${esc(edit?.title)}" list="gearOptions"></label>

 <label>${t('Шт.','Qty')}<input type="number" inputmode="numeric" name="qty" value="${edit?.qty||1}" min="1" max="9999" required></label>
 <button type="submit" class="accent">${ico(edit?'check':'plus',17)}${edit?t('Изменить','Update'):t('Добавить','Add')}</button></form>`+
 r.finds.map((f,i)=>here(f)?findRow(f,i):'').join('')+(container?'':surveyReport())+
 (old.length?`<details><summary>${t('Старые отметки без количества','Legacy checks without quantities')}</summary>${old.map(([key,v])=>{const [lev,,,j]=key.split(':');return note(localized(experience[lev])+' · '+localized(extNames[j]||A.legend[j]||['Предмет','Item'])+' · '+(v?t('Найдено','Found'):t('Не найдено','Not found')))}).join('')}</details>`:'');
 const form=$('finding');
 // Reuse a single list across floors. It is needed only for a manual entry.
 const field=form.elements.nameOfItem;
 field.addEventListener('focus',()=>{
  if(!optionList||optionList.langKey!==lang){
   optionList=document.createElement('datalist');optionList.langKey=lang;
   optionList.id='gearOptions';optionList.innerHTML=gearOptions();
  }
  form.append(optionList);
 },{once:true});
 if(edit)field.focus();
 form.onsubmit=e=>{
  e.preventDefault();const title=form.elements.nameOfItem.value.trim().replace(/\s+/g,' '),qty=+form.elements.qty.value;
  if(!title||!Number.isInteger(qty)||qty<1||qty>9999)return;
  const found=r.finds.find(f=>here(f)&&f.level===(edit?edit.level:l)&&f.title.toLowerCase()===title.toLowerCase()&&f!==edit);
  if(found&&found.qty+qty>9999||!found&&!edit&&r.finds.length>=6000){
   const el=form.elements.qty;el.setCustomValidity(t('Достигнут лимит журнала или количества','Journal or quantity limit reached'));el.reportValidity();el.oninput=()=>el.setCustomValidity('');return;
  }
  if(found){found.qty+=qty;if(edit)r.finds.splice(index,1)}
  else if(edit)Object.assign(edit,{title,qty});
  else r.finds.push({site,level:l,zone,title,qty});
  const persisted=commit();findForm();if(!persisted)box.insertAdjacentHTML('afterbegin',note(t('Только в этом сеансе. Экспортируйте копию.','Session only. Export a copy.')));
  if(page==='book'||search)list(true);
 };
}


// Render only when opened. Geography comes from the same regional paths,
// independent of the current selection, camera, filter and journal.
function vicinityCard(){
 return `<details id="vicinity"><summary>${ico('map',17)} ${t('Окрестности сверху','Surroundings from above')}</summary><div></div></details>`;
}
function enableVicinity(p){
 const el=$('vicinity');if(!el)return;
 el.ontoggle=()=>{
  if(!el.open||!el.isConnected||el.querySelector('canvas'))return;
  const host=el.querySelector('div'),c=surface(880,552),pen=c.getContext('2d');
  const dist=o=>Math.hypot(o.x-p.x,o.y-p.y);
  const names=byRegion[p.k].filter(o=>o.show&&o.kind==='place'&&o.id!==p.id&&dist(o)>18).sort((a,b)=>dist(a)-dist(b));
  const nearest=names.slice(0,5),span=Math.max(300,Math.min(1240,(dist(nearest[3]||nearest.at(-1)||p))*1.12));
  const scale=240/span,points=[],turn=-northBase(p.k)*Math.PI/180;
  const co=Math.cos(turn),si=Math.sin(turn);
  for(const o of names){
   const u=o.x-p.x,v=o.y-p.y;
   const x=440+(u*co-v*si)*scale,y=276+(u*si+v*co)*scale;
   if(x<33||x>847||y<35||y>516||Math.hypot(x-440,y-276)<72||points.some(n=>Math.hypot(x-n.x,y-n.y)<68))continue;
   points.push({o,x,y});if(points.length===5)break;
  }
  const frameState=[ctx,z,cx,cy,w,h,spruceCache.tilt];
  try{
   spruceCache.tilt=turn;cx=p.x;cy=p.y;w=880*Math.abs(co)+552*Math.abs(si);h=880*Math.abs(si)+552*Math.abs(co);ctx=pen;z=scale;pen.fillStyle=day?'#adbfaf':'#142d36';pen.fillRect(0,0,880,552);
   pen.lineCap=pen.lineJoin='round';pen.save();
   pen.translate(440,276);pen.rotate(turn);pen.scale(scale,scale);pen.translate(-p.x,-p.y);paintLand(p.k);pen.restore();
   for(const r of [90,176,248])circle(440,276,r,null,'#ffffff3b',2);
   circle(440,276,24,'#0e2429','#ffbd6b',5);circle(440,276,10,'#ffb757');
   font(27);
   points.forEach(({x,y},i)=>{circle(x,y,24,'#11252d','#89fcda',4);words(String(i+1),x,y+1,'#a4ffe9')});
  }finally{[ctx,z,cx,cy,w,h,spruceCache.tilt]=frameState}
  c.setAttribute('aria-label',label(p));c.setAttribute('role','img');
  host.append(c);
  host.insertAdjacentHTML('beforeend',`<small>↑ ${t('Север','North')} · <b>● ${esc(label(p))}</b></small>`+
   points.map(({o},i)=>row('select:'+o.id,'<b>'+(i+1)+'</b>',esc(label(o)),azimuth(headingBetween(p,o.x,o.y)))).join(''));
 };
}

