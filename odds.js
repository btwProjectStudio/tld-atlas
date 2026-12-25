'use strict';
// Subset of empirical observations, 100 Interloper saves per area (Kycko).
// A search of the entire area and an inspection of one site have separate denominators.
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
 115:['¹ По наблюдениям игроков, готовая сумка лежит у горящего сигнального костра в Долине Тихой реки. Активен один из двух ориентиров. На двух самых сложных режимах сумку можно сшить.','¹ Reported by players at the smoking signal fire in Hushed River Valley. Only one of the two sites is active. On the hardest two presets the satchel can be crafted.'],
 116:['У горящего сигнального костра на «Незваном госте» и «Страданиях» игроки отмечают куртку и тяжёлый молот.','Players report a jacket and a heavy hammer by the active signal fire on Interloper and Misery.'],
 117:['В тюрьме Чёрного камня осмотрите блок камер. На «Незваном госте» бронежилет находили внутри. Отдельных замеров по режимам нет.','Check the cell block in Blackrock Prison. The vest has been reported on Interloper. No measured rates by mode.'],
 233:['В Приюте поселенца брюки находили на «Незваном госте» и «Страданиях». На «Страданиях» есть также сообщение о находке в Золотой шахте.','Reports place these at Homesteader’s Respite on Interloper and Misery. There is also a Misery report from the Gold Mine.'],
 239:['Есть сообщение о находке в Приюте поселенца на «Страданиях». Объём выборки неизвестен.','Reported at Homesteader’s Respite on Misery. Sample size unknown.'],
 228:['На «Страданиях» рабочие ботинки находили в Приюте бригадира.','Work boots were reported in Foreman’s Retreat on Misery.'],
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
const gearStops={88:[292],89:[292],115:[144,157],116:[144,157],117:[437],118:[304,296],119:[209,213],120:[437],121:[152],122:[61,55],123:[569,570],124:[267,284],102:[354,372,375],46:[165,166,234]};
function specialRate(j,l){
 if(j===115)return l<3?t('100% у активного костра¹','100% at lit fire¹'):t('0% у костра','0% at fire');
 if(j===116&&l>=3)return t('У активного костра','At the lit fire');
 if(j===233&&l>=3||[239,228].includes(j)&&l===4)return t('Есть наблюдение','Reported find');
 if(j===117)return t('Тюрьма','Prison');
 if(j>=118&&j<=123)return l>=3?'0%':t('С дополнением','With DLC');
 if(j===124)return t('С дополнением','With DLC');
 if(j===125&&l>=3)return t('Нет в обычной добыче','Outside standard loot');
 if(j===67||j===cougarHide){
  return l===0?'0%':l===1?t('После 30 дней¹','After 30 days¹'):l===4?t('От 5 дней¹','From 5 days¹'):l===3?t('От 10 дней¹','From 10 days¹'):t('20–30 дней¹','20–30 days¹');
 }
 if(sourceByItem.has(j))return sourceByItem.get(j)[lang];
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
function floorSamples(j,p,zone){
 const result=experience.map(()=>new Map()),prefix=':'+p.id+':'+zone;
 for(const r of book.runs){
  for(let l=0;l<5;l++){
   if(!r.surveys.includes(l+prefix))continue;
   const hit=r.finds.some(f=>f.level===l&&f.site===p.id&&f.zone===zone&&gearByTitle.get(normalize(f.title))===j);
   result[l].set(r.uid,hit);
  }
 }
 return result.map(m=>[[...m.values()].filter(Boolean).length,m.size]);
}
function myFloors(j,from){
 if(!gearByTitle.has(normalize(lootName(j))))return '';
 const list=new Set();
 if(from==='site'&&viewing)list.add(viewing.id+':'+floorIndex);
 for(const r of book.runs)for(const f of r.finds){
  if(gearByTitle.get(normalize(f.title))===j&&r.surveys.includes(f.level+':'+f.site+':'+f.zone))list.add(f.site+':'+f.zone);
 }
 if(!list.size)return '';
 return title(t('Мои осмотры по этажам','My floor inspections'))+
  note(t('Считаются завершённые осмотры. Укажите все находки из списка, иначе пропуск будет засчитан как отсутствие. С трёх прохождений показана доля и 95%-й интервал Уилсона.','Only completed searches count. Log all finds using the suggestions. Missing entries count as absence. After three runs the share and 95% Wilson interval are shown.'))+
  [...list].map(key=>{
   const [id,s]=key.split(':'),p=get(id),zone=+s,a=profiles[id]?.layout[zone];
   if(!p||!siteFor(p))return '';
   const data=floorSamples(j,p,zone);
   return `<details ${from==='site'&&id===viewing?.id&&zone===floorIndex?'open':''}><summary>${esc(label(p))} · ${zones[a?.key||'site'][lang]}</summary>
   <table class="rateGrid"><thead><tr><th>${t('Сложность','Mode')}</th><th>${t('Нашёл','Hits')}</th><th>%</th><th>${t('Интервал','Interval')}</th></tr></thead><tbody>
   ${data.map(([h,n],l)=>`<tr class="${l===run().level?'isMode':''}"><td>${experience[l][lang]}</td><td>${n?h+'/'+n:'—'}</td><td>${n>=3?Math.round(100*h/n)+'%':'—'}</td><td>${Wilson(h,n)}</td></tr>`).join('')}</tbody></table>
   ${btn('gearFloor:'+id+':'+zone+':'+j,'bag',t('Записать находку','Log this item'),'link')}</details>`;
  }).join('');
}
const species={61:5,62:4,64:0,65:2,66:3,107:1,108:6};
const regionRolls={
 3:{104:53,87:100,84:71,54:100,82:78,93:74,83:46,86:100,85:75,23:100,106:19},
 10:{104:23,87:100,84:80,54:77,82:46,93:100,86:100,85:100,105:100,23:100,50:22},
 18:{104:72,87:66,54:100,82:100,93:100,23:100},
 4:{84:75,54:78,83:25,85:47},5:{104:100,84:71,54:76,82:54,86:51,50:24},
 6:{84:54,82:46,83:29,23:79,50:43},7:{84:76,54:77,86:49,85:76,50:46,106:46},
 8:{104:67,84:100,54:1,93:55},9:{84:22,54:24,82:54,83:100},11:{104:86,84:100,105:10},
 12:{84:23,54:24,50:67},13:{87:43,54:54,85:46},14:{54:78,105:100},
 15:{87:3,93:6},16:{104:35,50:100,106:100},17:{23:3,50:100,106:100},21:{54:47,93:10,105:100},
 22:{82:22,93:38},23:{87:65,93:48},24:{93:31,85:29,50:100},25:{104:37,87:100,93:16}
};
const sampledSites={
 l181:{93:10,86:47},l187:{84:11},l166:{104:23,87:5,84:47,54:24,93:41,85:29},l174:{104:13,87:13,54:13,86:10,85:10},
 l192:{104:19,87:7,84:24,54:33,93:3,86:29,85:24},l168:{87:20,54:6,93:8,83:16},l176:{54:7,83:16},
 l130:{104:2,87:30,84:54,54:9,93:16},l118:{104:5,87:45,93:10},l116:{93:6,86:29,85:25},l123:{86:22},
 l126:{87:64,54:37,93:14,86:25,85:24,23:74},l136:{54:5,93:6},l115:{84:24,54:25,93:3,85:22},
 l119:{93:100,86:24,85:29,50:22},l0:{104:3,87:4,93:18,23:100},l5:{87:53,54:52,93:19,82:80},l455:{82:20}
};
const sampleScope={l187:['в сгоревшей хижине','burnt cabin'],l192:['дом и сарай','cabin and barn'],l455:['у обломков самолёта','aircraft wreckage'],l5:['станция, автомобиль и Второй столб','station, car and Second Pillar']};
// Empty cells in the study are omitted. No interpolation across game modes.
const regionalSupplement={
 4:{104:27,87:100,93:100,23:100},5:{87:100,93:100,85:25,105:100},
 6:{104:13,87:100,93:100,85:25,105:100},7:{87:30,93:100,83:100,105:100,23:100},
 8:{87:58,85:71,23:100},9:{104:13,87:100,93:100,105:100,23:100},
 11:{87:100,54:100,82:100,93:100},12:{104:55,87:100,82:100,93:100,23:100},
 13:{104:24,84:2,93:100,23:100},14:{104:10,87:100,84:100,82:100,93:100,85:100},
 16:{87:76,82:100,93:100,23:100},17:{104:100,87:100,93:100,83:100,85:100,105:100},
 21:{87:25,23:100},23:{104:2},24:{104:39,87:1},25:{23:100}
};
for(const [k,v] of Object.entries(regionalSupplement))Object.assign(regionRolls[k],v);
Object.assign(sampledSites,{
 l182:{86:6,85:14},l189:{87:21,93:19,86:8,85:14},l191:{84:2},l194:{84:1,93:6},l170:{87:17},
 l172:{84:4,93:4},l603:{84:8,83:14},l173:{54:8,85:13,23:100},
 l298:{93:47},l308:{93:100,23:100},l296:{104:19,54:30,93:6},l292:{93:100},
 l99:{87:20},l96:{104:6,87:100,84:22,54:24,93:100,105:42,23:100},l98:{87:26,93:5},
 l93:{104:7,93:100,83:26,105:100,23:100},l370:{54:15,93:31,23:30},l373:{104:3,54:10,93:7},
 l375:{104:2,87:1,93:39},l379:{87:13},l372:{87:6,84:53,93:21,85:47},
 l368:{104:7,87:14,84:5,54:5,93:51},l625:{54:17},l353:{84:8,93:30,23:36},
 l249:{54:29,93:3},l248:{87:15,54:24},l250:{87:16,84:23},l617:{87:16,84:22,93:31},
 l265:{87:9,93:19,85:26},l260:{84:22,93:33,85:22},l256:{87:15,84:33,93:100,85:32},l242:{87:17},l241:{87:17,54:25},
 l209:{23:100},l213:{104:6,93:12},l221:{87:20,93:31},l224:{104:20,87:24,93:25,50:33},
 l229:{104:4,87:100,84:22,54:24,93:100,23:100},l218:{87:19,93:30},l216:{93:3},
 l388:{84:25,93:8,83:29,85:1},l391:{93:1},l398:{93:15,105:100},l395:{87:31,93:3,23:47},
 l394:{104:7,87:3,93:7},l390:{87:100,84:29,93:100,85:24,50:43},l385:{93:4},
 l105:{84:17,93:2,85:21},l110:{87:13,84:17,93:4,85:17},l111:{84:15,85:18},l113:{84:3,54:1,93:4},
 l78:{104:2,93:10},l68:{104:4,93:100,50:37},l69:{87:8,93:10,106:100},l71:{104:11,87:70,93:20,23:100},
 l54:{87:16},l55:{93:40},l56:{104:17,93:3},l62:{93:5,50:63},
 l154:{104:36,93:12},l162:{84:1,54:1,93:6},l147:{93:8},
 l131:{87:18,93:8},l122:{87:28},l655:{93:12},l120:{84:5,54:8,93:3},l129:{105:100},l135:{93:4},
 l324:{104:100,87:30,93:23,86:29},l329:{104:1,87:12,84:11,93:3},l334:{104:12,87:12,54:22,93:16},
 l345:{86:8},l322:{84:12},l320:{93:7},l314:{104:2,93:5},l659:{93:4,85:25},l321:{87:16,93:10},
 l335:{87:18},l342:{104:18,87:42,84:19,93:100},l318:{86:5},
 l272:{84:38,54:24,93:100,83:100,105:100,23:100,50:46,106:46},l267:{93:42,85:25},l284:{85:22},
 l290:{93:23},l282:{54:17},l279:{84:3,54:3,93:7},l288:{84:26,54:17,93:100,86:24,23:100},
 l82:{93:3},l32:{104:100,87:66,93:89,83:100,85:100,105:100,50:100,106:100},
 l38:{104:12,87:100,93:100,105:42,23:3},l39:{93:5},l29:{87:88,93:4,50:54},l34:{104:100,93:14},
 l41:{93:15},l43:{104:6,93:1},l543:{93:7},l88:{104:35,93:6},l240:{104:1,87:1,93:12},
 l236:{104:39,50:100},l381:{87:2,93:4},l657:{93:41},l747:{87:63,93:8},
 l233:{54:8,105:100},l654:{93:3},l653:{93:3}
});
sampledSites.l126[104]=3;
for(const [id,p] of Object.entries(profiles))if(p.pct){
 (sampledSites[id]??={})[82]=p.pct;
 const area=bedArea[+id.slice(1)];if(area)sampleScope[id]=area;
}
Object.assign(sampleScope,{
 l182:['пещера на горе','cave on the mountain'],l189:['все хижины и скамейки','cabins and benches together'],l172:['вагончики и грузовик','trailers and truck'],
 l96:['мастерская и двор','shed and yard'],l93:['дом, сарай и машины','lodge, shed and cars'],
 l373:['дом и порог','house and doorstep'],l379:['руины и машина у выхода','ruins and car by the exit'],
 l368:['машины, два дома и земля у гаража','cars, two homes and ground by the garage'],l625:['вагончик','trailer'],
 l248:['станция и вход в тоннели','plant and tunnel entrance'],l265:['дом и сарай','residence and barn'],
 l213:['вышка и машины','tower and cars'],l218:['вагончики и лодки','trailers and boats'],
 l69:['терминал, малый ангар и техника','terminal, small hangar and vehicles'],l71:['ангар, машина и вертолёт','hangar, car and helicopter'],
 l122:['сарай за школой','shed behind school'],l329:['сарай, машина и столы у дома','barn, car and tables by the house'],
 l345:['рыбацкий домик','fishing hut'],l314:['тайник и постройки','cache and outbuildings'],l335:['машина','car'],
 l342:['дома, улица, причал и участок за мостом','houses, outdoors, pier and beyond bridge'],
 l272:['хвост самолёта и пещера','tail section and cave'],l282:['двигатель','engine'],l288:['хижина и лодки','hut and boats'],
 l32:['вся шахта вне сюжетных зон','entire non-story mine'],l38:['постройки до депо','buildings up to depot'],
 l240:['вагончик и машины','trailer and cars'],l236:['пещера под мостом','cave below the bridge'],
 l381:['подвал и машина','basement and car'],l657:['пещера','cave'],l233:['вагон на дне ущелья','railcar at the bottom']
});
// Kycko, Ash Canyon, 2024-02-07. Each entry counts saves with a find at the entire site.
// Kycko, Ice Fishing Hut (Bitter Marsh). The adjacent house is ac-ruins.
sampledSites.l621={23:41,85:22};
sampleScope.l621=['Рыбацкая хижина на Горьком болоте. Развалины соседнего дома учтены отдельно.','Ice fishing hut on Bitter Marsh. The nearby ruined house is counted separately.'];
Object.assign(sampledSites,{l620:{87:17,93:100},l307:{87:28,93:36}});
sampleScope.l620=['Вся хижина. Учитывается хотя бы одна находка за осмотр.','Entire cabin. At least one find per search.'];
sampleScope.l307=['Пещера без участка под скальным навесом к югу.','Cave only. Excludes the overhang to the south.'];
// Rare finds in the study methodology, omitted from the table.
sampledSites.l129[104]=1;
sampledSites.l136[104]=2;
const monitored=[...new Set([...Object.values(regionRolls),...Object.values(sampledSites)].flatMap(x=>Object.keys(x).map(Number)))];
const oddsTypes=[...types,...Object.keys(extNames).map(Number)];
const oddsIcon=j=>j<82?glyph(j,18):ico(animals.has(j)?'paw':'bag',17);
const surveyPatch={
 3:['2.27','2024-04-24'],4:['2.27','2024-02-21'],5:['2.26','2024-01-19'],6:['2.27','2024-03-07'],
 7:['2.27','2024-01-29'],8:['2.27','2024-04-24'],9:['2.27','2024-04-24'],10:['2.27','2024-04-24'],
 11:['2.27','2024-04-24'],12:['2.27','2024-04-09'],13:['2.27','2024-02-07'],14:['2.26','2024-01-29'],
 15:['2.27','2024-04-24'],16:['2.27','2024-05-02'],17:['2.27','2024-04-30'],18:['2.44','2025-10-11'],
 21:['2.27','2024-04-09'],22:['2.26','2024-01-19'],23:['2.27','2024-02-21'],24:['2.26','2024-01-19'],25:['2.27','2024-04-24']
};
const sampleURL='https://steamcommunity.com/sharedfiles/filedetails/?id=3027092241';
const refLink=(url,name)=>`<a class="fieldRef" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗</a>`;
// These survey rows are all based on 100 saves. Preserve the observed denominator.
const sampleLabel=n=>n===100?'100 / 100':'≈ '+n+'%';
function sampleText(k){
 const meta=surveyPatch[k];
 return note(t('Незваный гость · 100 сохранений. Хотя бы одна находка за осмотр. Даже 100 из 100 не гарантируют находку. Пропуск не означает 0%.','Interloper · 100 saves. At least one find per search. Even 100 out of 100 is no guarantee. Missing data does not imply 0%.')+' '+refLink(k===13?ashStudyURL:sampleURL,'Kycko')+' · '+(meta?'v'+meta[0]+' · '+meta[1]:'v2.26–2.27, v2.44'));
}
// Survey sites without a matching point in this edition. Never use these
// keys for map clicks or in totals for the nearest named building.
const surveyAreas=[
 ['ac-ruins',13,['Развалины дома возле рыбацкой хижины','House ruins by the fishing hut'],{104:5,93:6}],
 ['ac-mine',13,['Развалины перед входом в Золотую шахту','Ruins outside the Gold Mine entrance'],{54:16}],
 ['ac-fire',13,['Костёр за мостом со стороны Высокого луга','Campfire across the bridge from High Meadow'],{23:38}],
 ['ac-pass',13,['Проход между двумя тросами ниже Высокого луга','Passage between the rope climbs below High Meadow'],{54:8,23:37}]
];
const ashStudyURL='https://images.steamusercontent.com/ugc/2348133277475265964/3FAC57ACF5C18AB77461B8E1A8B2B0641D5429EB/';
function areaEvidence(k,j=0,nearby=null){
 const areas=surveyAreas.filter(([id,region,,items])=>region===k&&(!nearby||nearby.includes(id))&&(!j||Object.hasOwn(items,j)));
 if(!areas.length)return '';
 const heading=nearby?t('Рядом с лугом · костёр и проход','Near the meadow · campfire and passage'):t('Места без точной привязки','Sites without map pins');
 return '<details class="localOdds"><summary>'+heading+(nearby?'':' · '+nameOf(k)+' · '+areas.length)+'</summary>'+
 note(t('Незваный гость · v2.27 · 100 сохранений. Числа относятся к указанным местам. Точные координаты пока неизвестны.',
        'Interloper · v2.27 · 100 saves. Each result applies to the place named below. Exact coordinates are unverified.'))+
 areas.map(([,,names,items])=>title(esc(names[lang]))+Object.entries(items).filter(([id])=>!j||+id===j).map(([id,n])=>
  '<div class="split intel"><span>'+esc(lootName(+id))+'</span><strong>'+n+' / 100</strong></div>').join('')).join('')+
 note(refLink(ashStudyURL,t('Kycko · исходная таблица','Kycko · source table'))+' · '+refLink(sampleURL,t('Методика','Method')))+'</details>';
}
const variantsSource='https://code-red-crew.github.io/TLDInteractiveMap/?region=ash-canyon&marker=building-57-179&floor=ground&item=tool-m16-24';
const findReports=[
 [620,93,[3],'https://www.youtube.com/watch?v=e81pDv4hbWY&t=13s','Bashrobe · 0:13'],
 [308,233,[3],'https://onematchinterloper.github.io/unofficial_long_dark_maps/starting-locations/interloper/ash-canyon/','OneMatchInterloper'],
 ...[[308,233],[292,233],[308,239],[298,228]].map(([site,item])=>[site,item,[4],'https://www.reddit.com/r/thelongdark/comments/1fgryj9/','r/thelongdark · 2024']),
 [437,117,[3],'https://www.youtube.com/watch?v=m3vFZmdgvng','Blackrock · 2021']
];
function reportLinks(j){
 const reports=findReports.filter(r=>r[1]===j);
 if(!reports.length)return '';
 return `<details><summary>${t('Находки без процента','Finds without a measured rate')} · ${reports.length}</summary>${reports.map(([n,,l,url,name])=>note(label(get('l'+n))+' · '+experience[l[0]][lang]+' · '+refLink(url,name))).join('')}</details>`;
}
// A selection count describes the group, not how many layouts contain the tool.
const pryGroup={total:6,active:[3,2,2,1,1]};
function layoutEvidence(i){
 const n=pryGroup.active[i],total=pryGroup.total;
 return t('По данным Code Red Crew, активно '+n+' из '+total+'. Метка монтировки есть в одном варианте.',
          'Code Red Crew lists '+n+' active layouts out of '+total+'. One layout includes the prybar marker.');
}
function layoutTable(){
 const count=sampledSites.l620[87];
 return `<details id="anglerRoll"><summary>${t('Логово рыбака · монтировка','Angler’s Den · prybar')}</summary>`+
 note(t('Из шести вариантов добычи один содержит метку монтировки. Количество активных вариантов зависит от сложности. Вес каждого неизвестен.',
        'One of six loot layouts lists this prybar. Difficulty sets how many layouts are active. Their weights are unknown.'))+
 `<table class="rateGrid"><thead><tr><th>${t('Сложность','Mode')}</th><th>${t('Выбрано','Active')}</th><th>${t('Находки','Finds')}</th></tr></thead><tbody>${experience.map((x,i)=>`<tr class="${i===run().level?'isMode':''}"><td>${x[lang]}</td><td>${pryGroup.active[i]} / ${pryGroup.total}</td><td>${i===3?count+' / 100':t('Нет замера','No sample')}</td></tr>`).join('')}</tbody></table>`+
 note(t('Замер по всей хижине на «Незваном госте», версия 2.27. Частота находок зависит от версии игры.',
        'Interloper searches of the whole cabin in v2.27. Observed rates can change between builds.')+' '+refLink(ashStudyURL,'Kycko'))+
 note(refLink(variantsSource,t('Варианты добычи со спойлерами · Code Red Crew','Loot layouts with spoilers · Code Red Crew')))+'</details>';
}
function animalEvidence(j){
 const citations={
 107:[['https://hinterlandforums.com/topic/46031-quick-development-hotfixing-update-for-tld-leading-into-the-holidays-2024-edition/','Hinterland · 2024']],
 66:[['https://steamcommunity.com/app/305620/discussions/0/560232350276958344/','Steam'],['https://www.reddit.com/r/thelongdark/comments/1vqa5gf/','r/thelongdark']],
 65:[['https://steamcommunity.com/app/305620/discussions/0/560232350276958344/','Steam']],
 67:[['https://hinterlandforums.com/forums/topic/46024-cougar-tips-tricks/?comment=304377&do=findComment','Hinterland Forums'],['https://www.reddit.com/r/thelongdark/comments/1lx0ofv/','r/thelongdark']]
 };
 const list=citations[j===cougarHide?67:j];
 return list?note(list.map(v=>refLink(...v)).join(' · ')):'';
}
const oddsButton=(ret='')=>btn('catalog:'+ret,'bag',t('Шансы по предметам и животным','Loot and wildlife chances'),'secondary oddsBtn');
function regionSample(k,from=''){
 const data=regionRolls[k];
 if(!data)return '';
 return `<details><summary>${t('Поиск по всему региону','Whole-region search')} · ${nameOf(k)}</summary>${sampleText(k)}${Object.entries(data).map(([j,n])=>row('compare:'+j+':'+from,oddsIcon(+j),lootName(j),'<strong>'+sampleLabel(n)+'</strong>','rate')).join('')}</details>`+areaEvidence(k);
}
function wildRoll(j,k=region){
 const tips={
 107:['В отдельных зонах смены стай действует шанс 12–20% на стаю раз в 96 игровых часов. Шанс встретить зверя у конкретной метки неизвестен.','Some rotating zones use a 12–20% roll per pack every 96 game hours. The probability of an encounter at a pin is unknown.'],
 66:['Игроки сообщают о 25–35% на проверку активной зоны. Интервал в источниках расходится от двух до четырёх суток. Срок следующего появления у метки предсказать нельзя.','Players report 25–35% per active zone roll. Sources disagree on intervals of two to four days. The next sighting at a pin cannot be predicted.'],
 65:['Старые наблюдения игроков для активных берлог дают 70% или 100% на суточную проверку вне периода восстановления после убийства. Это не вероятность встречи у значка. После обновления фауны цифры требуют проверки.','Old reports for active dens give 70% or 100% per daily check outside the post-kill cooldown. This is separate from the chance to see a bear at the pin. The figures predate wildlife changes.'],
 67:['Территория зависит от включённой пумы и её активности. Цифры у меток обозначают зоны.','Territory depends on cougar settings and activity. Numbers identify zones.'],
 64:['В ряде регионов обычных волков может сменить стая лесных. Сравните их отдельно.','Timberwolf packs can replace wolves in some regions. Compare the two separately.']
 };
 return (tips[j]?note(t(...tips[j])):'')+
 ([64,107].includes(j)?packGuide(k):'')+
 ((j===67||j===cougarHide)?note(t('¹ При включённой пуме это ориентиры по наблюдениям игроков. На «Сталкере» есть разные оценки. Отсчёт идёт в полных днях выживания. Даже после отсрочки встреча не гарантирована.','¹ With cougars enabled these are community estimates in full days survived. Reports on Stalker differ. A sighting is still uncertain after the grace period.')):'');
}
function factFor(j,l,k=region){
 const special=specialRate(j,l);if(special)return special;
 if(l>=3&&hardExclusions.has(j))return '0%';
 if(j===63||j===114)return t('Места гнездования · % неизвестен','Nesting areas · % unknown');
 if(j===19)return l<3?'3 / 9 · ≈33%':'0 / 9 · 0%';
 if(j===88||j===89)return t('100% · Золотая шахта','100% · Gold Mine');
 if(j in species)return l<4?densityName(density[l][species[j]]):t('Нет своей шкалы','Unverified scale');

 if(l===3&&regionRolls[k]?.[j])return '≈ '+regionRolls[k][j]+'%';
 if(l===3&&monitored.includes(j))return t('Нет замеров здесь','No local sample');
 if([11,12,14,16,17,18,22,25,26,28,30,31,33,79,80,81].includes(j))return t('Объект карты','Map feature');
 if([46,48,102,103].includes(j))return t('С дополнением','With DLC');
 if([47,49,50,52,53,54,82,84,86,87,93].includes(j))return t('Возможно · % неизвестен','Possible · % unknown');
 return t('Нет замеров','No sample');
}
function scopeOf(from){
 return from==='site'&&viewing?viewing:from==='pin'?get(selected):null;
}
function sampleList(j,k=region){
 const rows=Object.entries(sampledSites).filter(([id,data])=>data[j]).sort(([a],[b])=>(get(b).k===k)-(get(a).k===k));
 const regions=Object.entries(regionRolls).filter(([k,data])=>data[j]).sort(([a,x],[b,y])=>(+b===k)-(+a===k)||y[j]-x[j]);
 const siteRows=rows.map(([id,data])=>row((siteFor(get(id))?'enter:':'select:')+id,ico('target',16),`<b>${label(get(id))}</b><small>${nameOf(get(id).k)} · v${surveyPatch[get(id).k][0]}${sampleScope[id]?' · '+sampleScope[id][lang]:''}</small>`,'<strong>'+sampleLabel(data[j])+'</strong>','rate')).join('');
 if(!regions.length&&!rows.length)return '';
 return title(t('Незваный гость · наблюдения','Interloper · field data'))+sampleText()+
 siteRows+areaEvidence(13,j)+(j===82?extraRates.map(([kn,n,ru,en])=>row(`region:${kn}`,ico("map",15),`<b>${t(ru,en)}</b><small>${nameOf(kn)}</small>`,`<strong>≈ ${n}%</strong>`,"rate")).join(""):"")+regionalRates()+
 regions.map(([k,data])=>row('region:'+k,ico('map',16),nameOf(k),'<strong>'+sampleLabel(data[j])+'</strong>','rate')).join('');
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
function regionalRates(){
 return title(t('Если обыскать весь регион','After searching a whole region'))+
 note(t('Числа относятся ко всем обследованным местам региона вместе. Их нельзя складывать.','Results cover all surveyed sites in a region together. Do not add these percentages.'));
}
function samplePanel(o,from){
 const data=sampledSites[o.id];if(!data)return '';
 const keys=Object.keys(data);
 return `<details class="localOdds"><summary>${t('Замеры в этом месте · Незваный гость','Site samples · Interloper')} · ${keys.length}</summary>${sampleScope[o.id]?note(sampleScope[o.id][lang]):''}${sampleText(o.k)}
 ${keys.map(j=>row('compare:'+j+':'+from,oddsIcon(+j),lootName(j),'<strong>'+sampleLabel(data[j])+'</strong>','rate')).join('')}</details>`;
}
function sampleIndex(k=0){
 const found=Object.entries(sampledSites).filter(([id])=>!k||get(id).k===k);
 if(!found.length)return '';
 return `<details><summary>${t('Замеры по местам','Samples by site')} · ${found.length}</summary>${sampleText(k)}
 ${found.sort(([a],[b])=>get(a).k-get(b).k).map(([id,d])=>row((siteFor(get(id))?'enter:':'select:')+id,ico('target',15),`<b>${label(get(id))}</b><small>${nameOf(get(id).k)} · ${Object.keys(d).map(j=>lootName(j)+' '+sampleLabel(d[j])).join(' · ')}</small>`,ico('next',16))).join('')}</details>`;
}
function siteComparison(obj,j){
 if(!obj)return '';
 const site=sampledSites[obj.id]?.[j],personal=obj.j===j;
 if(!personal&&!site&&!findReports.some(([n,id])=>obj.id==='l'+n&&id===j))return '';
 const rows=experience.map(([ru,en],l)=>{
   const n=personal?personalPin(obj,l):'0/0';
   let value=l===3&&site?sampleLabel(site):findReports.some(([n,item,levels])=>obj.id==='l'+n&&item===j&&levels.includes(l))?t('Находили','Reported'):l>=3&&hardExclusions.has(j)?'0%':t('Нет замера','No sample');
   return `<tr class="${l===run().level?'isMode':''}"><td>${t(ru,en)}</td><td>${value}</td>${personal?'<td>'+(n==='0/0'?'—':n)+'</td>':''}</tr>`;
 }).join('');
 return title(esc(label(obj)))+note([nameOf(obj.k),coords(obj),sampleScope[obj.id]?.[lang]].filter(Boolean).join(' · '))+
 `<table class="rateGrid"><thead><tr><th>${t('Сложность','Difficulty')}</th><th>${t('Здесь','Here')}</th>${personal?'<th>'+t('Мои проверки','My checks')+'</th>':''}</tr></thead><tbody>${rows}</tbody></table>`+
 (site?sampleText(obj.k)+note(t('Успешные поиски','Successful searches')+' · '+site+'/100 · '+t('95% интервал Уилсона','95% Wilson interval')+' · '+Wilson(site,100)):'')+(personal?note(t('В последней колонке указаны находки и проверки. Личный процент появится после трёх проверенных прохождений.','The final column shows hits over checks. Your percentage appears after three checked runs.')):'')+
 title(t('По региону и режимам','Region and presets'));
}
let lastOdds;
function oddsCatalog(from,restore=false){
 const back=restore&&$('dialog').open&&$('dialog').querySelector('.oddsTop [data-a^="catalog:"]')&&lastOdds?.from===from&&lastOdds?.lang===lang?lastOdds:null;
 const k=scopeOf(from)?.k||region;
 const groups=[...monitored,19,88,89,107,65,66,64,61,62,63,67,108,...oddsTypes];
 const all=[...new Set(groups)];
 dialog(t('Шансы по категориям','Spawn guide'),`<div class="oddsTop">${btn('levels','back',t('Сложность','Difficulty'),'link')}${from==='site'&&viewing?btn('returnfloor','map',t('К объекту','Back to site'),'link'):''}</div>
 <input id="oddsSearch" type="search" aria-label="${t('Поиск по категориям','Find a category')}" placeholder="${t('Ножовка, лось, спички…','Hacksaw, moose, matches…')}"><div id="oddsGroups" class="segments floors">${[t('Все','All'),t('Есть числа','With figures'),t('Животные','Wildlife'),t('Мои записи','My records')].map((x,i)=>`<button type="button" class="${i?'':'active'}" aria-pressed="${i===0}">${x}</button>`).join('')}</div><div id="oddRows"></div>`);
 let group=back?.group||0;
 const recorded=new Set(),level=run().level,prefix=level+':';
 for(const r of book.runs){
  for(const f of r.finds)if(f.level===level)recorded.add(gearByTitle.get(normalize(f.title)));
  for(const key of Object.keys(r.tallies))if(key.startsWith(prefix))recorded.add(get(key.slice(prefix.length))?.j);
 }
 const populate=()=>{
  const keys=normalize($('oddsSearch').value).split(' ').filter(Boolean);
  const hits=all.filter(j=>(group===0||group===1&&(monitored.includes(j)||[19,65,66,67,88,89,107,115].includes(j))||group===2&&animals.has(j)||group===3&&recorded.has(j))&&keys.every(word=>normalize((extNames[j]||A.legend[j]).join(' ')+' '+(typeIndex[j]||'')).includes(word)));
  const scope=group===3?note(t('Находки и проверки меток из всех прохождений на выбранной сложности, включая проверки без находок.','Finds and pin checks across all runs on this difficulty, including checks with no finds.')):'';
  $('oddRows').innerHTML=title(experience[run().level][lang],hits.length)+scope+(group===1?note(t('В выборке есть числа хотя бы для одного режима или отдельной механики. Откройте строку для сравнения.','At least one preset or mechanic has reported figures. Open a row to compare.')):'')+(!hits.length?note(t('Нет записей по этому фильтру.','No matching records.')):'')+hits.map(j=>row('compare:'+j+':'+from,oddsIcon(j),`<b>${lootName(j)}</b><small>${j in species&&level<4?t('Численность · ','Abundance · '):''}${factFor(j,level,k)}${j===19?t(' · полные',' · stocked'):run().level===3&&regionRolls[k]?.[j]?' · '+nameOf(k):''}</small>`,ico('next',16))).join('');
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
   const zone=zones[layout?.[f.zone]?.key||'site'][lang];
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
 const sites=[...new Set([...findReports.filter(r=>r[1]===j).map(r=>'l'+r[0]),...(gearStops[j]||[]).map(n=>'l'+n),...Object.keys(profiles).filter(id=>profiles[id].poss.includes(j)||profiles[id].layout.some(z=>z.fixed.includes(j)))])];
 const status=experience.map((x,l)=>`<div class="split intel ${l===run().level?'isMode':''}"><b>${x[lang]}</b><strong>${factFor(j,l,k)}</strong></div>`).join('');
 const caption=j===88||j===89?t('Фиксированная находка в Золотой шахте. Это правило для указанного места в стандартном выживании.','Fixed find in Gold Mine. Applies to this location in standard Survival.'):j in species?t('Относительная численность в настройках выживания. Она не определяет, сколько животных окажется у знака.','Relative abundance in survival settings. Actual numbers at a pin vary.'):j===19?cacheNote(run().level):monitored.includes(j)?t('Проценты в сравнении приведены для поиска по всему региону','Comparison percentages refer to a complete search of')+' · '+nameOf(k):t('Стандартные режимы выживания. Если замеров нет, вероятность остаётся неизвестной.','Standard survival presets. Missing samples leave the probability unknown.');
 dialog(lootName(j),`<div class="oddsTop">${btn('catalog:'+from,'back',t('Все категории','All categories'),'link')}${point?btn('observe:'+point.id,'target',t('Моя проверка','My check'),'link'):from==='site'&&viewing?btn('returnfloor','map',t('К объекту','Back to site'),'link'):''}</div>`+
 siteComparison(focus,j)+note(caption)+status+(gearRules[j]?note(gearRules[j][lang]):'')+reportLinks(j)+(j===87&&k===13?layoutTable():'')+pendingFloorFinds(j)+recordsFor(j)+myFloors(j,from)+wildRoll(j,k)+animalEvidence(j)+(j===64?btn('compare:107','paw',lootName(107),'link'):'')+sampleList(j,k)+
 (sites.length?title(t('Объекты для осмотра','Sites to check'))+sites.map(id=>row((siteFor(get(id))?'enter:':'select:')+id,ico('target',15),`<b>${label(get(id))}</b><small>${nameOf(get(id).k)}</small>`,ico('next',15))).join(''):'')+
 (j<82&&allowed(j)?`<details><summary>${t('Метки на карте','Pins on map')}</summary>${surveyRows(j)}</details>`:''));
}
function pinOdds(o){
 if(!o.j)return samplePanel(o,'pin');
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
 [...counts.values()].map(({p,l,hits,checks,sum})=>row('select:'+p.id,ico('target',16),`<b>${nameOf(p.k)} · ${coords(p)}</b><small>${experience[l][lang]} · ${t('Всего','Total')} ${sum}</small>`,`<strong>${checks>=3?Math.round(hits*100/checks)+'% · ':''}${hits}/${checks}</strong>`,'rate')).join('');
}
function tallyList(){
 const data=Object.entries(run().tallies).map(([key,n])=>[get(key.slice(2)),+key[0],n]);
 const l=run().level;
 const results=data.filter(a=>a[1]===l);
 dialog(t('Проверки меток','Pin checks'),title(levelName(),results.length)+note(t('Первая проверка каждой метки на выбранной сложности. Ноль означает, что вы осмотрели место и ничего не нашли. Нажмите строку, чтобы вернуться к метке.','First check of each pin for this preset. Zero means you searched but found nothing. Select a row to revisit the pin.'))+
 (results.length?results.map(([p,,n])=>row('select:'+p.id,oddsIcon(p.j),`<b>${lootName(p.j)}</b><small>${nameOf(p.k)} · ${coords(p)}</small>`,'<strong>'+n+'</strong>','rate')).join(''):note(t('На карте выберите значок предмета или животного и нажмите «Моя проверка».','Select an item or animal pin and choose “My check”.')))+
 btn('levels','mountain',t('Сменить сложность','Change difficulty'),'secondary')+oddsButton());
}

