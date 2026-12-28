
'use strict';
Object.assign(extNames,{
 104:['Консервный нож','Can opener'],105:['Аварийный стимулятор','Emergency stim'],106:['Сигнальный патрон','Flare shell'],
 107:['Лесные волки','Timberwolves'],108:['Рыба','Fish'],109:['Чипсы','Chips'],110:['Крекеры','Crackers'],
 111:['Банка персиков','Peaches'],112:['Банка фасоли','Pork and beans'],113:['Вяленое мясо','Beef jerky'],114:['Белые куропатки','Ptarmigan']
});
// Additional named equipment. Ids are persistent and independent of map icons.
const fieldEquipment=[
 ['Сумка из лосиной шкуры','Moose-hide satchel'],
 ['Куртка «Макинтош»','Mackinaw jacket'],
 ['Бронежилет','Ballistic vest'],
 ['Винтовка куратора','Curator’s rifle'],
 ['Револьвер лесника','Forester’s revolver'],
 ['Револьвер начальника тюрьмы','Warden’s revolver'],
 ['Лук плотника','Woodwright’s bow'],
 ['Спортивный лук','Sport bow'],
 ['Шахтёрский фонарик','Miner’s flashlight'],
 ['Фонарь спелеолога','Spelunker’s lantern'],
 ['Экспедиционная парка','Expedition parka'],
 ['Деревянные спички','Wood matches'],['Картонные спички','Cardboard matches'],
 ['Фальшфейер','Flare'],['Морской фальшфейер','Marine flare'],['Факел','Torch'],['Ускоритель горения','Accelerant'],
 ['Трут','Tinder plug'],['Палка','Stick'],['Кедровые дрова','Cedar firewood'],['Еловые дрова','Fir firewood'],['Вторичная древесина','Reclaimed wood'],
 ['Газета','Newspaper'],['Книга','Book'],['Древесный уголь','Charcoal'],['Масло для лампы','Lantern oil'],
 ['Фонарик','Flashlight'],['Простые инструменты','Simple tools'],['Качественные инструменты','Quality tools'],
 ['Ящик с инструментами для деревообработки','Woodworking tools'],['Точильный камень','Whetstone'],['Набор для чистки оружия','Firearm cleaning kit'],
 ['Кастрюля','Cooking pot'],['Сковорода','Skillet'],['Жестяная банка','Recycled can'],['Рыболовная снасть','Fishing tackle'],
 ['Крючок','Hook'],['Леска','Line'],['Наживка','Bait'],['Капкан для кроликов','Snare'],['Самодельные кошки','Improvised crampons'],
 ['Самодельный нож','Improvised knife'],['Самодельный топор','Improvised hatchet'],['Наконечник стрелы','Arrowhead'],['Простая стрела','Simple arrow'],
 ['Сломанная стрела','Broken arrow'],['Закалённая стрела','Fire hardened arrow'],['Ружейный патрон','Rifle cartridge'],['Револьверный патрон','Revolver cartridge'],
 ['Ружейная гильза','Rifle casing'],['Револьверная гильза','Revolver casing'],['Порох','Gunpowder'],['Сера','Dusting sulfur'],['Селитра','Stump remover'],
 ['Автомобильный аккумулятор','Car battery'],['Свинцовый лом','Scrap lead'],['Шумовая граната','Noisemaker'],
 ['Бинт','Bandage'],['Антисептик','Antiseptic'],['Антибиотики','Antibiotics'],['Обезболивающее','Painkillers'],['Таблетки для очистки воды','Water purification tablets'],
 ['Стариковая борода · повязка','Old man’s beard dressing'],['Чай из шиповника','Rose hip tea'],['Чай из гриба рейши','Reishi tea'],['Чай из берёзовой коры','Birch bark tea'],
 ['Травяной чай','Herbal tea'],['Кофе','Coffee'],['Энергетик','GO! Energy drink'],['Газировка «Стейси»','Stacy’s Grape Soda'],
 ['Апельсиновая газировка','Orange soda'],['Газировка «Шипучка»','Summit Soda'],['Сгущённое молоко','Condensed milk'],['Томатный суп','Tomato soup'],
 ['Банка сардин','Tin of sardines'],['Корм для собак','Dog food'],['Солонина','Corned beef'],['Арахисовая паста','Peanut butter'],['Шоколадный батончик','Candy bar'],
 ['Батончик мюсли','Granola bar'],['Энергетический батончик','Energy bar'],['Сухой паёк','MRE'],['Кленовый сироп','Maple syrup'],['Стебель рогоза','Cattail stalk'],
 ['Мука','Flour'],['Растительное масло','Cooking oil'],['Соль','Salt'],['Овсяные хлопья','Oats'],['Морковь','Carrot'],['Картофель','Potato'],['Жёлудь','Acorn'],
 ['Кроличья шкурка','Rabbit pelt'],['Волчья шкура','Wolf pelt'],['Оленья шкура','Deer hide'],['Медвежья шкура','Bear hide'],['Шкура лося','Moose hide'],
 ['Шкура пумы','Cougar hide'],['Перо ворона','Crow feather'],['Пух куропатки','Ptarmigan down'],['Кишки','Gut'],['Выделанная кожа','Cured leather'],
 ['Провод','Wire'],['Предохранитель','Fuse'],['Камень','Stone'],
 ['Шерстяная шапка','Wool toque'],['Балаклава','Balaclava'],['Шарф','Scarf'],['Утеплённые варежки','Insulated mittens'],['Рабочие перчатки','Work gloves'],
 ['Канадская шапка','Canadian toque'],['Шерстяные носки','Wool socks'],['Альпинистские носки','Climbing socks'],['Кроссовки','Running shoes'],['Рабочие ботинки','Work boots'],
 ['Утеплённые ботинки','Insulated boots'],['Ботинки для лыж','Ski boots'],['Джинсы','Jeans'],['Рабочие штаны','Work pants'],['Боевые штаны','Combat pants'],
 ['Утеплённые штаны','Snow pants'],['Термобельё','Thermal underwear'],['Шерстяные кальсоны','Wool longjohns'],['Футболка','T-shirt'],['Толстовка','Hoodie'],
 ['Тонкий шерстяной свитер','Thin wool sweater'],['Шерстяная рубашка','Wool shirt'],['Свитер рыбака','Fisherman’s sweater'],['Лыжная куртка','Ski jacket'],
 ['Военное пальто','Military coat'],['Городская парка','Urban parka'],['Ветровка','Windbreaker'],['Утеплитель для ушей','Wool ear wrap'],
 ['Кроличья шапка','Rabbitskin hat'],['Кроличьи варежки','Rabbitskin mitts'],['Штаны из оленьей шкуры','Deerskin pants'],['Оленьи ботинки','Deerskin boots'],
 ['Волчья шуба','Wolfskin coat'],['Медвежья шуба','Bearskin coat'],['Плащ из шкуры лося','Moose-hide cloak'],['Медвежий спальник','Bearskin bedroll'],
 ['Малоротый окунь','Smallmouth bass'],['Озёрный сиг','Lake whitefish'],['Радужная форель','Rainbow trout'],['Кижуч','Coho salmon'],
 ['Налим','Burbot'],['Золотоглазка','Goldeye'],['Морской окунь','Rockfish'],['Красный керчак','Red Irish lord'],
 ['Ворон','Crow'],['Аврора · волк','Aurora wolf'],['Аврора · медведь','Aurora bear'],['Ядовитый волк','Poisoned wolf']
];
fieldEquipment.forEach((v,i)=>{extNames[115+i]=v});
const gearId=name=>Object.keys(extNames).map(Number).find(i=>extNames[i][1]===name);
const cougarHide=gearId('Cougar hide');
const sourceByItem=new Map();
function sourceGroup(ru,en,names){
 for(const name of names.split('|')){
  const id=gearId(name);
  if(id)sourceByItem.set(id,[ru,en]);
 }
}
sourceGroup('Можно изготовить','Craftable','Improvised hatchet|Improvised knife|Improvised crampons|Moose-hide satchel|Arrowhead|Simple arrow|Fire hardened arrow|Fishing tackle|Hook|Line|Snare|Rabbitskin hat|Rabbitskin mitts|Deerskin pants|Deerskin boots|Wolfskin coat|Bearskin coat|Moose-hide cloak|Bearskin bedroll|Tinder plug|Bandage|Old man’s beard dressing|Noisemaker|Gunpowder|Rose hip tea|Reishi tea|Birch bark tea|Torch');
sourceGroup('Разделка','Harvest','Rabbit pelt|Wolf pelt|Deer hide|Bear hide|Moose hide|Ptarmigan down|Gut|Scrap lead|Bait');
sourceGroup('Пресная вода','Freshwater','Smallmouth bass|Lake whitefish|Burbot|Goldeye');
sourceGroup('Морская вода','Saltwater','Rainbow trout|Coho salmon|Rockfish|Red Irish lord');
sourceGroup('Во время сияния','During auroras','Aurora wolf|Aurora bear');
sourceGroup('Зона заражения','Zone of Contamination','Poisoned wolf');
sourceGroup('Сбор','Foraging','Stick|Crow feather|Acorn|Cattail stalk|Stone');
const gearRules={
 118:['Пепельный каньон. Проверьте обзорные площадки и окрестности горняцкого лагеря.','Ash Canyon. Check the overlooks and the area around the mining camp.'],
 119:['Бледная бухта. Проверьте вышку «Эхо-1», грузовик рядом и Тихую вышку.','Bleak Inlet. Search Echo One, the nearby truck and Pensive Lookout.'],
 120:['Чёрный камень. Осмотрите вход в тюрьму, кабинет начальника и доступную сторожевую башню.','Blackrock. Check the prison entrance, warden’s office and accessible guard tower.'],
 121:['В Долине Тихой реки проверьте высоты у водопада и обзорные площадки.','Hushed River Valley. Search the heights near the falls and the overlooks.'],
 122:['Брошенный аэродром. Осмотрите обломки у озера и домик на острове.','Forsaken Airfield. Search the crash sites near Shoulder Lake and Island Cottage.'],
 123:['Дальняя ж/д ветка. Проверьте вагончики, мост и постройку у тоннеля.','Far Range Branch Line. Check the railcars, bridge and tunnel shack.'],
 124:['На «Незваном госте» в числе вариантов есть переходные пещеры, пещера с водопадом и восточный пик Эха.','Interloper possibilities include transition caves, Waterfall Cave and Echo Peak East.'],
 102:['Проверьте гараж, товарный вагон у разгрузки, участок под мостом и рыбацкий домик в районе острова Мизантропа.','Check Quonset, the railcar at Train Unloading, below the bridge and a fishing hut near Misanthrope’s.'],
 46:['Проверьте помещения ГЭС и участок у труб, затем пещеру на Извилистой реке.','Check the dam rooms and pipes, then the Winding River cave.'],
 48:['Один из вариантов снаряжённого бункера. Доля таких бункеров не равна шансу найти револьвер у каждой метки.','Associated with one stocked cache type. Cache frequency does not give the revolver probability at every pin.']
};
const gearStops={88:[292],89:[292],118:[304,296],119:[209,213],120:[437],121:[152],122:[61,55],123:[569,570],124:[267,284],102:[354,372,375],46:[165,166,234]};
function specialRate(j,l){
 if(j===115)return t('Можно сшить','Craftable');
 if(j===117)return t('Тюрьма','Prison');
 if(j>=118&&j<=123)return l>=3?'0%':t('С дополнением','With DLC');
 if(j===124)return t('С дополнением','With DLC');
 if(j===125&&l>=3)return t('Нет в обычной добыче','Outside standard loot');
 if(j===67||j===cougarHide)return t('Зависит от настроек пумы','Depends on cougar settings');
 if(sourceByItem.has(j))return localized(sourceByItem.get(j));
 return '';
}
const animals=new Set([61,62,63,64,65,66,67,107,108,114,...['Smallmouth bass','Lake whitefish','Rainbow trout','Coho salmon','Burbot','Goldeye','Red Irish lord','Rockfish','Crow','Aurora wolf','Aurora bear','Poisoned wolf'].map(gearId)]);
const timberAreas={4:1,5:1,7:3,9:1,11:1,13:1};
function packGuide(k){
 const use=k in timberAreas;
 const noteHere=use?t('Возможных стай','Potential packs')+' · '+timberAreas[k]:k===18?t('Стаи встречались здесь до обновления фауны. Отдельный процент не указан.','Packs preceded the wildlife refresh. No separate rate reported.'):[12,14].includes(k)?t('Часть стай могут заменить обычные волки.','Regular wolves may replace some packs.'):t('Отдельный замер для региона не указан.','No regional value reported.');
 return title(nameOf(k))+note(noteHere)+
  `<details><summary>${t('Смена стай по регионам','Pack rotation by region')}</summary>${note(t('Данные Hinterland за декабрь 2024 года. Для каждой возможной стаи в перечисленных зонах проверка проходит каждые 96 игровых часов. Значения по сложностям отдельно не указаны.','Hinterland, December 2024. The roll applies to each possible pack every 96 in-game hours in these locations. No separate preset rates are reported.'))}
  <table class="rateGrid"><thead><tr><th>${t('Регион','Region')}</th><th>${t('Стай','Packs')}</th><th>${t('За проверку','Per roll')}</th></tr></thead><tbody>
  ${Object.entries(timberAreas).map(([id,n])=>`<tr class="${+id===k?'isMode':''}"><td>${nameOf(+id)}</td><td>${n}</td><td>12–20%</td></tr>`).join('')}</tbody></table></details>`;
}
const gearByTitle=new Map();
for(const [id,pair] of Object.entries(extNames))for(const word of pair)gearByTitle.set(normalize(word),+id);
for(const id of [23,46,47,48,49,50,51,52,53,54,55,60,69,70,71,72,73,74,75,76,77])for(const word of A.legend[id])gearByTitle.set(normalize(word),id);
function Wilson(hits,n){
 if(n<3)return '—';
 const x=hits/n,q=1.96,c=1+q*q/n,m=(x+q*q/(2*n))/c;
 const d=q*Math.sqrt(x*(1-x)/n+q*q/(4*n*n))/c;
 return Math.max(0,Math.round((m-d)*100))+'–'+Math.min(100,Math.round((m+d)*100))+'%';
}
// A completed empty inspection is evidence only for this exact floor and
// preset. Never mix quantities, skipped floors or copies of a saved run.
function inspectionIndex(){
 const areas=new Map();
 for(const r of book.runs){
  const checks=new Map();
  for(const key of r.surveys){
   const [level,id,z]=key.split(':'),p=get(id),zone=+z;
   if(!siteFor(p)||zone>=(profiles[id]?.layout.length??1))continue;
   const location=id+':'+zone;
   if(!areas.has(location))areas.set(location,{p,zone,levels:experience.map(()=>new Map())});
   const runs=areas.get(location).levels[level];
   if(!runs.has(r.uid))runs.set(r.uid,new Set());
   checks.set(key,runs.get(r.uid));
  }
  for(const f of r.finds){
   const hits=checks.get(f.level+':'+f.site+':'+f.zone);
   if(hits)hits.add(gearByTitle.get(normalize(f.title))??f.title.trim().toLowerCase());
  }
 }
 return areas;
}
function personalItemsBySite(level,index=inspectionIndex()){
 const result=new Map();
 for(const {p,levels} of index.values())for(const hits of levels[level].values())for(const j of hits){
  if(typeof j!=='number')continue;
  if(!result.has(p.id))result.set(p.id,new Set());
  result.get(p.id).add(j);
 }
 return result;
}
function personalItemsAt(id,level){
 return personalItemsBySite(level).get(id)||[];
}
function floorSamples(j,p,zone,index=inspectionIndex()){
 const area=index.get(p.id+':'+zone);
 return experience.map((_,l)=>{
  const checks=area?.levels[l];
  return checks?[[...checks.values()].filter(items=>items.has(j)).length,checks.size]:[0,0];
 });
}
function myFloors(j,from){
 if(!gearByTitle.has(normalize(lootName(j))))return '';
 const index=inspectionIndex(),list=new Set();
 if(from==='site'&&viewing)list.add(viewing.id+':'+floorIndex);
 for(const [key,{levels}] of index){
  if(levels.some(runs=>[...runs.values()].some(items=>items.has(j))))list.add(key);
 }
 if(!list.size)return note(t('Нет завершённых осмотров с этой находкой. Откройте объект, запишите находки и завершите осмотр зоны.','No completed searches with this find. Open a site, log your finds and finish searching the area.'));
 return title(t('Мои осмотры по зонам','My inspections by area'))+
  note(t('Учитываются только завершённые осмотры этой зоны. Укажите все находки из списка. Пустой осмотр считается проверкой без находок. Доля и 95%-й интервал Уилсона появятся после трёх прохождений на одной сложности. Прочерк означает, что данных недостаточно.','Only completed searches of this area count. Log all finds using the suggestions. An empty search counts as a miss. The rate and 95% Wilson interval appear after three runs on the same difficulty. A dash means insufficient data.'))+
  [...list].map(key=>{
   const [id,s]=key.split(':'),p=get(id),zone=+s,a=profiles[id]?.layout[zone];
   if(!siteFor(p))return '';
   const data=floorSamples(j,p,zone,index);
   return `<details class="personalArea" ${from==='site'&&id===viewing?.id&&zone===floorIndex?'open':''}><summary>${esc(label(p))} · ${localized(zones[a?.key||'site'])} · ${nameOf(p.k)}</summary>
   <table class="rateGrid"><thead><tr><th>${t('Сложность','Mode')}</th><th>${t('Нашёл','Hits')}</th><th>%</th><th>${t('Интервал','Interval')}</th></tr></thead><tbody>
   ${data.map(([h,n],l)=>`<tr class="${l===run().level?'isMode':''}"><td>${localized(experience[l])}</td><td>${n?h+'/'+n:'—'}</td><td>${n>=3?Math.round(100*h/n)+'%':'—'}</td><td>${Wilson(h,n)}</td></tr>`).join('')}</tbody></table>
   ${btn('gearFloor:'+id+':'+zone+':'+j,'bag',t('Записать находку','Log this item'),'link')}</details>`;
  }).join('');
}
const species={61:5,62:4,64:0,65:2,66:3,107:1,108:6};
const oddsTypes=[...types.filter(j=>j<82),...Object.keys(extNames).map(Number)];
// Share only the drawing. A gear variant retains its own journal key,
// difficulty restrictions and evidence even when its icon is identical.
const catalogueGlyphs=new Map();
for(const [shape,names] of [
 [1010,['Salt']],[1012,['Stick']],[1016,['Stone']],
 [1017,['Simple arrow','Fire hardened arrow','Broken arrow']],
 [47,['Curator’s rifle']],[49,['Forester’s revolver','Warden’s revolver']],
 [51,['Woodwright’s bow','Sport bow']],[52,['Improvised hatchet']],[53,['Improvised knife']],
 [64,['Aurora wolf','Poisoned wolf']],[65,['Aurora bear']],[69,['Cattail stalk']],
 [82,['Bearskin bedroll']],[85,['Spelunker’s lantern']],[89,['Improvised crampons']],
 [92,['Mackinaw jacket','Expedition parka','T-shirt','Hoodie','Thin wool sweater','Wool shirt','Fisherman’s sweater','Ski jacket','Military coat','Urban parka','Windbreaker','Wolfskin coat','Bearskin coat','Moose-hide cloak']],
 [93,['Wood matches','Cardboard matches']],
 [94,['Antiseptic','Antibiotics','Painkillers','Water purification tablets']],
 [95,['Cedar firewood','Fir firewood','Reclaimed wood']],[98,['Lantern oil']],
 [99,['Rifle cartridge','Revolver cartridge']],[101,['Simple tools','Quality tools','Woodworking tools']],
 [108,['Smallmouth bass','Lake whitefish','Rainbow trout','Coho salmon','Burbot','Goldeye','Rockfish','Red Irish lord']]
]){
 for(const name of names){
  const j=gearId(name);
  if(j!==undefined)catalogueGlyphs.set(j,shape);
 }
}
function oddsIcon(j){
 const id=catalogueGlyphs.get(j)??j;
 return signs[id]?glyph(id,18):ico(animals.has(j)?'paw':'bag',17);
}
const refLink=(url,name)=>`<a class="fieldRef" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗</a>`;
function animalEvidence(j){
 return [64,107].includes(j)?note(refLink('https://hinterlandforums.com/topic/46031-quick-development-hotfixing-update-for-tld-leading-into-the-holidays-2024-edition/','Hinterland · 2024')):'';
}
const oddsButton=(ret='')=>btn('catalog:'+ret,'bag',t('Шансы по предметам и животным','Loot and wildlife chances'),'secondary oddsBtn');
function wildRoll(j,k=region){
 const tips={
 107:['В отдельных зонах смены стай действует шанс 12–20% на стаю раз в 96 игровых часов. Шанс встретить зверя у конкретной метки неизвестен.','Some rotating zones use a 12–20% roll per pack every 96 game hours. The probability of an encounter at a pin is unknown.'],
 67:['Территория зависит от включённой пумы и её активности. Цифра на значке показывает количество меток в группе.','Territory depends on cougar settings and activity. A number on a pin is the number of grouped markers.'],
 64:['В ряде регионов обычных волков может сменить стая лесных. Сравните их отдельно.','Timberwolf packs can replace wolves in some regions. Compare the two separately.']
 };
 return (tips[j]?note(t(...tips[j])):'')+
 ([64,107].includes(j)?packGuide(k):'');
}
function factFor(j,l,k=region){
 const special=specialRate(j,l);if(special)return special;
 if(l>=3&&hardExclusions.has(j))return '0%';
 if(j===63||j===114)return t('Места гнездования · % неизвестен','Nesting areas · % unknown');
 if(j===19)return l<3?'3 / 9 · ≈33%':'0 / 9 · 0%';
 if(j===88||j===89)return t('100% · Золотая шахта','100% · Gold Mine');
 if(j in species)return l<4?densityName(density[l][species[j]]):t('Нет своей шкалы','Unverified scale');

 if([11,12,14,16,17,18,22,25,26,28,30,31,33,79,80,81].includes(j))return t('Объект карты','Map feature');
 if([46,48,102,103].includes(j))return t('С дополнением','With DLC');
 if([47,49,50,52,53,54,82,84,86,87,93].includes(j))return t('Возможно · % неизвестен','Possible · % unknown');
 return t('Нет замеров','No sample');
}
function scopeOf(from){
 return from==='site'&&viewing?viewing:from==='pin'?get(selected):null;
}
function personalPin(p,l){
 const checked=new Map();
 for(const r of book.runs){
  const count=r.tallies[l+':'+p.id];
  if(count!==undefined)checked.set(r.uid,count);
 }
 const n=checked.size,hit=[...checked.values()].filter(q=>q>0).length;
 return (n>=3?Math.round(100*hit/n)+'% · ':'')+hit+'/'+n;
}
function observe(id){
 const p=items.get(id);if(!p?.j)return;
 const l=run().level,v=run().tallies[l+':'+id];
 dialog(esc(label(p)),note(nameOf(p.k)+' · '+coords(p)+' · '+levelName())+title(t('Мои наблюдения','My observations'),personalPin(p,l))+
 note(t('Сколько здесь оказалось при первой проверке в этом прохождении? Введите 0, если ничего не нашли. Повторный ввод заменит запись.','How many did you see on your first check in this run? Enter 0 if absent. Editing replaces this observation.'))+
 `<form id="observe"><input aria-label="${t('Количество','Count')}" inputmode="numeric" name="amount" type="number" step="1" min="0" max="9999" required placeholder="${t('Количество','Count')}" value="${v??''}">${btn('record:'+id,'check',t('Сохранить','Save'),'accent')}</form>`+
 (v===undefined?'':btn('unrecord:'+id,'close',t('Убрать запись','Clear entry'),'link'))+
 note(t('Доля прохождений, в которых вы нашли хотя бы один экземпляр в этой точке на этой сложности. Процент появится после трёх проверенных прохождений.','Share of runs with at least one at this pin on this difficulty. Percentages appear after three checked runs.'))+
 btn('compare:'+p.j+':pin','bag',t('Все сложности','All difficulties'),'secondary'));
 $('observe').onsubmit=e=>{e.preventDefault();saveObservation(id,true)};
}
function saveObservation(id,keep){
 const form=$('observe');if(!form||!items.get(id)?.j)return;
 const key=run().level+':'+id;
 if(keep){
  if(!form.reportValidity())return;
  run().tallies[key]=Number(form.elements.amount.value);
 } else delete run().tallies[key];
 commit();$('dialog').close();if(page==='book')windowList();if(selected)popup();
}
function inspectionDirectory(k=0){
 const sites=personalItemsBySite(run().level);
 const rows=[];
 for(const [id,items] of sites){
  const p=get(id);
  if(k&&k!==p.k)continue;
  rows.push(row('enter:'+id,ico('target',15),`<b>${esc(label(p))}</b><small>${nameOf(p.k)} · ${[...items].map(lootName).join(' · ')}</small>`,ico('next',16)));
 }
 return rows.length?`<details><summary>${t('Мои находки по объектам','My finds by site')} · ${rows.length}</summary>${note(levelName()+' · '+t('Завершённые осмотры во всех прохождениях','Completed searches across all runs'))}${rows.join('')}</details>`:'';
}
function siteComparison(obj,j){
 if(obj?.j!==j)return '';
 return title(esc(label(obj)))+note(nameOf(obj.k)+' · '+coords(obj))+
 `<table class="rateGrid"><thead><tr><th>${t('Сложность','Difficulty')}</th><th>${t('Мои проверки','My checks')}</th></tr></thead><tbody>${experience.map(([ru,en],l)=>{
   const n=personalPin(obj,l);
   return `<tr class="${l===run().level?'isMode':''}"><td>${t(ru,en)}</td><td>${n==='0/0'?'—':n}</td></tr>`;
 }).join('')}</tbody></table>`+
 note(t('Находки и проверки этой метки. Доля появится после трёх проверенных прохождений.','Hits and checks at this pin. The rate appears after three checked runs.'))+title(t('Настройки игры','Game settings'));
}
let lastOdds;
function oddsCatalog(from,restore=false){
 const back=restore&&$('dialog').open&&$('dialog').querySelector('.oddsTop [data-a^="catalog:"]')&&lastOdds?.from===from&&lastOdds?.lang===lang?lastOdds:null;
 const k=scopeOf(from)?.k||region;
 const groups=[19,88,89,107,65,66,64,61,62,63,67,108,...oddsTypes];
 const all=[...new Set(groups)];
 dialog(t('Шансы по категориям','Spawn guide'),`<div class="oddsTop">${btn('levels','back',t('Сложность','Difficulty'),'link')}${from==='site'&&viewing?btn('returnfloor','map',t('К объекту','Back to site'),'link'):''}</div>
 <input id="oddsSearch" type="search" aria-label="${t('Поиск по категориям','Find a category')}" placeholder="${t('Ножовка, лось, спички…','Hacksaw, moose, matches…')}"><div id="oddsGroups" class="segments floors">${[t('Все','All'),t('Есть числа','With figures'),t('Животные','Wildlife'),t('Мои записи','My records')].map((x,i)=>`<button type="button" class="${i?'':'active'}" aria-pressed="${i===0}">${x}</button>`).join('')}</div><div id="oddRows"></div>`);
 let group=back?.group||0;
 const recorded=new Set(),level=run().level,prefix=level+':';
 const figures=new Set([19,88,89,107,...hardExclusions,118,119,120,121,122,123]);
 for(const items of personalItemsBySite(level).values())for(const j of items)figures.add(j);
 for(const r of book.runs){
  for(const f of r.finds)if(f.level===level)recorded.add(gearByTitle.get(normalize(f.title)));
  for(const key of Object.keys(r.tallies))if(key.startsWith(prefix)){
   const j=get(key.slice(prefix.length))?.j;
   recorded.add(j);figures.add(j);
  }
 }
 let lastGroup=-1,lastQuery;
 const populate=()=>{
  const query=normalize($('oddsSearch').value);
  if(lastGroup===group&&lastQuery===query)return;
  lastGroup=group;lastQuery=query;
  const keys=query.split(' ').filter(Boolean);
  const hits=all.filter(j=>(group===0||group===1&&figures.has(j)||group===2&&animals.has(j)||group===3&&recorded.has(j))&&keys.every(word=>normalize(namesForSearch((extNames[j]||A.legend[j]))+' '+(typeIndex[j]||'')).includes(word)));
  const scope=group===3?note(t('Находки и проверки меток из всех прохождений на выбранной сложности, включая проверки без находок.','Finds and pin checks across all runs on this difficulty, including checks with no finds.')):'';
  $('oddRows').innerHTML=title(localized(experience[run().level]),hits.length)+scope+(group===1?note(t('Правила игры с числовыми значениями и ваши проверки на выбранной сложности.','Game rules with numeric values and your checks on this difficulty.')):'')+(!hits.length?note(t('Нет записей по этому фильтру.','No matching records.')):'')+hits.map(j=>row('compare:'+j+':'+from,oddsIcon(j),`<b>${lootName(j)}</b><small>${j in species&&level<4?t('Численность · ','Abundance · '):''}${factFor(j,level,k)}${j===19?t(' · полные',' · stocked'):''}</small>`,ico('next',16))).join('');
 };
 const buttons=[...$('oddsGroups').children];
 buttons.forEach((b,i)=>b.onclick=()=>{
  group=i;
  buttons.forEach((v,k)=>{v.classList.toggle('active',i===k);v.setAttribute('aria-pressed',String(i===k))});populate();
 });
 const field=$('oddsSearch'),body=field.closest('.body');
 field.oninput=populate;field.value=back?.q||'';
 if(back){buttons[group].onclick();restoreDialogRow(body,back)}else populate();
 body.addEventListener('click',e=>{
  const button=e.target.closest('button[data-a^="compare:"]');
  if(button)lastOdds={q:field.value,...dialogRowPosition(body,button),group,from,lang};
 },{capture:true});
}
function pendingFloorFinds(j){
 const level=run().level,rows=new Map();
 for(const r of book.runs){
  const complete=new Set(r.surveys);
  for(const f of r.finds){
   if(f.level!==level||gearByTitle.get(normalize(f.title))!==j)continue;
   const key=f.site+':'+f.zone;
   if(rows.has(key)||complete.has(level+':'+key))continue;
   const p=get(f.site),layout=profiles[f.site]?.layout;
   if(!siteFor(p)||f.zone>=(layout?.length??1))continue;
   const zone=localized(zones[layout?.[f.zone]?.key||'site']);
   rows.set(key,row('gearFloor:'+key+':'+j,ico('bag',16),`<b>${esc(label(p))}</b><small>${nameOf(p.k)} · ${zone}</small>`,ico('next',16)));
  }
 }
 if(!rows.size)return '';
 const list=[...rows.values()];
 return title(t('Находки при незавершённых осмотрах','Finds from unfinished inspections'),levelName())+
  note(t('По всем прохождениям. Эти осмотры пока не входят в статистику. Выбор зоны откроет её в текущем прохождении.','Across all runs. These inspections are excluded from statistics until completed. Select an area to open it in your current run.'))+
  list.slice(0,4).join('')+(list.length>4?`<details><summary>${t('Ещё','More')} · ${list.length-4}</summary>${list.slice(4).join('')}</details>`:'');
}
function compareOdds(j,from){
 if(!oddsTypes.includes(j))return;
 const source=scopeOf(from),focus=source?.j&&source.j!==j?null:source,k=source?.k||region;
 const point=from==='pin'&&get(selected)?.j===j?get(selected):null;
 const sites=[...new Set([...(gearStops[j]||[]).map(n=>'l'+n),...Object.keys(profiles).filter(id=>!get(id).aliasOf&&profiles[id].layout.some(z=>z.fixed.includes(j)))])];
 const status=experience.map((x,l)=>`<div class="split intel ${l===run().level?'isMode':''}"><b>${localized(x)}</b><strong>${factFor(j,l,k)}</strong></div>`).join('');
 const caption=j===88||j===89?t('Фиксированная находка в Золотой шахте. Это правило для указанного места в стандартном выживании.','Fixed find in Gold Mine. Applies to this location in standard Survival.'):j in species?t('Относительная численность в настройках выживания. Она не определяет, сколько животных окажется у знака.','Relative abundance in survival settings. Actual numbers at a pin vary.'):j===19?cacheNote(run().level):t('Стандартные режимы выживания. Если замеров нет, вероятность остаётся неизвестной.','Standard survival presets. Missing samples leave the probability unknown.');
 dialog(lootName(j),`<div class="oddsTop">${btn('catalog:'+from,'back',t('Все категории','All categories'),'link')}${point?btn('observe:'+point.id,'target',t('Моя проверка','My check'),'link'):from==='site'&&viewing?btn('returnfloor','map',t('К объекту','Back to site'),'link'):''}</div>`+
 siteComparison(focus,j)+note(caption)+status+(gearRules[j]?note(localized(gearRules[j])):'')+pendingFloorFinds(j)+recordsFor(j)+myFloors(j,from)+wildRoll(j,k)+animalEvidence(j)+(j===64?btn('compare:107','paw',lootName(107),'link'):'')+
 (sites.length?title(t('Объекты для осмотра','Sites to check'))+sites.map(id=>row((siteFor(get(id))?'enter:':'select:')+id,ico('target',15),`<b>${label(get(id))}</b><small>${nameOf(get(id).k)}</small>`,ico('next',15))).join(''):'')+
 (j<82&&allowed(j)?`<details><summary>${t('Метки на карте','Pins on map')}</summary>${surveyRows(j)}</details>`:''));
}
function pinOdds(o){
 if(!o.j)return '';
 const q=run().tallies[run().level+':'+o.id];
 return `<div class="oddsTop">${btn('compare:'+o.j+':pin','bag',t('Шансы','Chances'),'link')}${btn('observe:'+o.id,'target',t('Моя проверка','My check')+(q===undefined?'':' · '+q),'link')}</div>`;
}


// Keep explicit absences and quantities distinct. One record per pin,
// difficulty and playthrough, even after importing the same backup twice.
function recordsFor(j){
 const rows=new Map();
 for(const r of book.runs){
  for(const [key,n] of Object.entries(r.tallies)){
   const id=key.slice(2),p=items.get(id);
   if(p?.j===j)rows.set(r.uid+':'+key,[p,+key[0],n]);
  }
 }
 if(!rows.size)return '';
 const counts=new Map();
 for(const [p,l,n] of rows.values()){
  const key=l+':'+p.id;
  const entry=counts.get(key)||{p,l,hits:0,checks:0,sum:0};
  entry.checks++;entry.sum+=n;entry.hits+=Number(n>0);counts.set(key,entry);
 }
 return title(t('Мои проверки по местам','My checks by location'))+
 note(t('Успехи и проверки на одной сложности. Количество указано отдельно.','Positive checks over visits on each preset. Quantities are listed separately.'))+
 [...counts.values()].map(({p,l,hits,checks,sum})=>row('select:'+p.id,objIcon(p),`<b>${p.anchor?esc(label(p))+' · ':''}${nameOf(p.k)} · ${coords(p)}</b><small>${localized(experience[l])} · ${t('Всего','Total')} ${sum}</small>`,`<strong>${checks>=3?Math.round(hits*100/checks)+'% · ':''}${hits}/${checks}</strong>`,'rate')).join('');
}
function tallyList(){
 const data=Object.entries(run().tallies).map(([key,n])=>[get(key.slice(2)),+key[0],n]);
 const l=run().level;
 const results=data.filter(a=>a[1]===l);
 dialog(t('Проверки меток','Pin checks'),title(levelName(),results.length)+note(t('Первая проверка каждой метки на выбранной сложности. Ноль означает, что вы осмотрели место и ничего не нашли. Нажмите строку, чтобы вернуться к метке.','First check of each pin for this preset. Zero means you searched but found nothing. Select a row to revisit the pin.'))+
 (results.length?results.map(([p,,n])=>row('select:'+p.id,objIcon(p),`<b>${esc(label(p))}</b><small>${nameOf(p.k)} · ${coords(p)}</small>`,'<strong>'+n+'</strong>','rate')).join(''):note(t('На карте выберите значок предмета или животного и нажмите «Моя проверка».','Select an item or animal pin and choose “My check”.')))+
 btn('levels','mountain',t('Сменить сложность','Change difficulty'),'secondary')+oddsButton());
}


