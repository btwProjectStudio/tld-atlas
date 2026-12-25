'use strict';
// Subset of empirical observations, 100 Interloper saves per area (Kycko).
// A search of the entire area and an inspection of one site have separate denominators.
Object.assign(extNames,{
 104:['Консервный нож','Can opener'],105:['Аварийный стимулятор','Emergency stim'],106:['Сигнальный патрон','Flare shell'],
 107:['Лесные волки','Timberwolves'],108:['Рыба','Fish'],109:['Чипсы','Chips'],110:['Крекеры','Crackers'],
 111:['Банка персиков','Peaches'],112:['Банка фасоли','Pork and beans'],113:['Вяленое мясо','Beef jerky'],114:['Белые куропатки','Ptarmigan']
});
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
const monitored=[...new Set([...Object.values(regionRolls),...Object.values(sampledSites)].flatMap(x=>Object.keys(x).map(Number)))];
const oddsTypes=[...types,...Object.keys(extNames).map(Number)];
const oddsIcon=j=>j<82?glyph(j,18):ico(j===107||j===108?'paw':'bag',17);
const sampleText=()=>note(t('Незваный гость · 100 сохранений на место. Доля поисков хотя бы с одной находкой. Замеры Kycko в версиях 2.26–2.27 и 2.44. Пропуски не означают 0%.','Interloper · 100 saves per location. Share of searches with at least one find. Kycko, versions 2.26–2.27 and 2.44. Missing data does not mean 0%.'));
const oddsButton=(ret='')=>btn('catalog:'+ret,'bag',t('Шансы по предметам и животным','Loot and wildlife chances'),'secondary oddsBtn');
function regionSample(k,from=''){
 const data=regionRolls[k];
 if(!data)return '';
 return `<details><summary>${t('Поиск по всему региону','Whole-region search')} · ${nameOf(k)}</summary>${sampleText()}${Object.entries(data).map(([j,n])=>row('compare:'+j+':'+from,oddsIcon(+j),lootName(j),'<strong>≈ '+n+'%</strong>','rate')).join('')}</details>`;
}
function wildRoll(j){
 const tips={
 107:['12–20% каждые 96 игровых часов на каждую возможную стаю в зонах смены волков. До трёх стай на Волчьей горе, до одной в Пепельном каньоне, Долине Тихой реки, на Прибрежном шоссе, Разбитой железной дороге и в Отрадной долине. Правило Hinterland, декабрь 2024.','12–20% every 96 game hours per possible pack in rotating zones. Up to three on Timberwolf Mountain and one each in Ash Canyon, Hushed River Valley, Coastal Highway, Broken Railroad and Pleasant Valley. Hinterland, December 2024.'],
 66:['В старых наблюдениях игроков встречается оценка 25–35% на проверку активной зоны раз в 48 игровых часов. Для нынешней версии и отдельных режимов точность неизвестна.','Earlier player reports suggest 25–35% per active zone check every 48 game hours. Accuracy on current builds and individual presets is unknown.'],
 65:['Старые наблюдения игроков для активных берлог дают 70% или 100% на суточную проверку вне периода восстановления после убийства. Это не вероятность встречи у значка. После обновления фауны цифры требуют проверки.','Old reports for active dens give 70% or 100% per daily check outside the post-kill cooldown. This is separate from the chance to see a bear at the pin. The figures predate wildlife changes.'],
 67:['Территория зависит от включённой пумы и её активности. Цифры у меток обозначают зоны.','Territory depends on cougar settings and activity. Numbers identify zones.'],
 64:['В ряде регионов обычных волков может сменить стая лесных. Сравните их отдельно.','Timberwolf packs can replace wolves in some regions. Compare the two separately.']
 };
 return tips[j]?note(t(...tips[j])):'';
}
function factFor(j,l,k=region){
 if(l>=3&&hardExclusions.has(j))return '0%';
 if(j===19)return l<3?'3 / 9 · ≈33%':'0 / 9 · 0%';
 if(j===88||j===89)return t('Золотая шахта · фикс.','Gold Mine · fixed');
 if(j in species)return l<4?densityName(density[l][species[j]]):t('Нет своей шкалы','Unverified scale');
 if(j===67)return t('По настройке','If enabled');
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
 const siteRows=rows.map(([id,data])=>row((siteFor(get(id))?'enter:':'select:')+id,ico('target',16),`<b>${label(get(id))}</b><small>${nameOf(get(id).k)}${sampleScope[id]?' · '+sampleScope[id][lang]:''}</small>`,'<strong>≈ '+data[j]+'%</strong>','rate')).join('');
 if(!regions.length&&!rows.length)return '';
 return title(t('Незваный гость · наблюдения','Interloper · field data'))+sampleText()+
 siteRows+(j===82?extraRates.map(([kn,n,ru,en])=>row(`region:${kn}`,ico("map",15),`<b>${t(ru,en)}</b><small>${nameOf(kn)}</small>`,`<strong>≈ ${n}%</strong>`,"rate")).join(""):"")+regionalRates()+
 regions.map(([k,data])=>row('region:'+k,ico('map',16),nameOf(k),'<strong>≈ '+data[j]+'%</strong>','rate')).join('');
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
 return `<details class="localOdds"><summary>${t('Шансы в этом месте','Chances at this site')} · ${keys.length}</summary>${sampleScope[o.id]?note(sampleScope[o.id][lang]):''}${sampleText()}
 ${keys.map(j=>row('compare:'+j+':'+from,oddsIcon(+j),lootName(j),'<strong>≈ '+data[j]+'%</strong>','rate')).join('')}</details>`;
}
function sampleIndex(k=0){
 const found=Object.entries(sampledSites).filter(([id])=>!k||get(id).k===k);
 if(!found.length)return '';
 return `<details><summary>${t('Замеры по местам','Samples by site')} · ${found.length}</summary>${sampleText()}
 ${found.sort(([a],[b])=>get(a).k-get(b).k).map(([id,d])=>row((siteFor(get(id))?'enter:':'select:')+id,ico('target',15),`<b>${label(get(id))}</b><small>${nameOf(get(id).k)} · ${Object.keys(d).map(j=>lootName(j)+' '+d[j]+'%').join(' · ')}</small>`,ico('next',16))).join('')}</details>`;
}
function siteComparison(obj,j){
 if(!obj)return '';
 const site=sampledSites[obj.id]?.[j],personal=obj.j===j;
 if(!personal&&!site)return '';
 const rows=experience.map(([ru,en],l)=>{
   const n=personal?personalPin(obj,l):'0/0';
   let value=l===3&&site?'≈ '+site+'%':l>=3&&hardExclusions.has(j)?'0%':t('Нет замера','No sample');
   return `<tr class="${l===run().level?'isMode':''}"><td>${t(ru,en)}</td><td>${value}</td>${personal?'<td>'+(n==='0/0'?'—':n)+'</td>':''}</tr>`;
 }).join('');
 return title(esc(label(obj)))+note([nameOf(obj.k),coords(obj),sampleScope[obj.id]?.[lang]].filter(Boolean).join(' · '))+
 `<table class="rateGrid"><thead><tr><th>${t('Сложность','Difficulty')}</th><th>${t('Здесь','Here')}</th>${personal?'<th>'+t('Мои проверки','My checks')+'</th>':''}</tr></thead><tbody>${rows}</tbody></table>`+
 (site?sampleText():'')+(personal?note(t('В последней колонке указаны находки и проверки. Личный процент появится после трёх проверенных прохождений.','The final column shows hits over checks. Your percentage appears after three checked runs.')):'')+
 title(t('По региону и режимам','Region and presets'));
}
function oddsCatalog(from){
 const k=scopeOf(from)?.k||region;
 const groups=[...monitored,19,88,89,107,65,66,64,61,62,63,67,108,...oddsTypes];
 const all=[...new Set(groups)];
 dialog(t('Шансы по категориям','Spawn guide'),`<div class="oddsTop">${btn('levels','back',t('Сложность','Difficulty'),'link')}${from==='site'&&viewing?btn('returnfloor','map',t('К объекту','Back to site'),'link'):''}</div>
 <input id="oddsSearch" type="search" aria-label="${t('Поиск по категориям','Find a category')}" placeholder="${t('Ножовка, лось, спички…','Hacksaw, moose, matches…')}"> <div id="oddRows"></div>`);
 const populate=()=>{
  const keys=normalize($('oddsSearch').value).split(' ').filter(Boolean);
  const hits=all.filter(j=>keys.every(word=>normalize((extNames[j]||A.legend[j]).join(' ')+' '+(typeIndex[j]||'')).includes(word)));
  $('oddRows').innerHTML=title(experience[run().level][lang],hits.length)+hits.map(j=>row('compare:'+j+':'+from,oddsIcon(j),`<b>${lootName(j)}</b><small>${factFor(j,run().level,k)}${j===19?t(' · полные',' · stocked'):run().level===3&&regionRolls[k]?.[j]?' · '+nameOf(k):''}</small>`,ico('next',16))).join('');
 };
 $('oddsSearch').oninput=populate;populate();
}
function compareOdds(j,from){
 if(!oddsTypes.includes(j))return;
 const source=scopeOf(from),focus=source?.j&&source.j!==j?null:source,k=source?.k||region;
 const point=from==='pin'&&get(selected)?.j===j?get(selected):null;
 const sites=Object.keys(profiles).filter(id=>profiles[id].poss.includes(j)||profiles[id].layout.some(z=>z.fixed.includes(j)));
 const status=experience.map((x,l)=>`<div class="split intel ${l===run().level?'isMode':''}"><b>${x[lang]}</b><strong>${factFor(j,l,k)}</strong></div>`).join('');
 const caption=j in species?t('Относительная численность в настройках выживания. Она не определяет, сколько животных окажется у знака.','Relative abundance in survival settings. Actual numbers at a pin vary.'):j===19?cacheNote(run().level):monitored.includes(j)?t('Проценты в сравнении приведены для поиска по всему региону','Comparison percentages refer to a complete search of')+' · '+nameOf(k):t('Стандартные режимы выживания. Если замеров нет, вероятность остаётся неизвестной.','Standard survival presets. Missing samples leave the probability unknown.');
 dialog(lootName(j),`<div class="oddsTop">${btn('catalog:'+from,'back',t('Все категории','All categories'),'link')}${point?btn('observe:'+point.id,'target',t('Моя проверка','My check'),'link'):from==='site'&&viewing?btn('returnfloor','map',t('К объекту','Back to site'),'link'):''}</div>`+
 siteComparison(focus,j)+note(caption)+status+recordsFor(j)+wildRoll(j)+(j===64?btn('compare:107','paw',lootName(107),'link'):'')+sampleList(j,k)+
 (sites.length?title(t('Объекты для осмотра','Sites to check'))+sites.map(id=>row('enter:'+id,ico('target',15),`<b>${label(get(id))}</b><small>${nameOf(get(id).k)}</small>`,ico('next',15))).join(''):'')+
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

