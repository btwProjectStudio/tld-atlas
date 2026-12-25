'use strict';
// Subset of empirical observations, 100 Interloper saves per area (Kycko).
// A search of the entire area and an inspection of one site have separate denominators.
Object.assign(extNames,{
 104:['Консервный нож','Can opener'],105:['Аварийный стимулятор','Emergency stim'],106:['Сигнальный патрон','Flare shell'],
 107:['Лесные волки','Timberwolves'],108:['Рыба','Fish'],109:['Чипсы','Chips'],110:['Крекеры','Crackers'],
 111:['Банка персиков','Peaches'],112:['Банка фасоли','Pork and beans'],113:['Вяленое мясо','Beef jerky']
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
const monitored=[...new Set([...Object.values(regionRolls),...Object.values(sampledSites)].flatMap(x=>Object.keys(x).map(Number)))];
const oddsTypes=[...types,...Object.keys(extNames).map(Number)];
const oddsIcon=j=>j<82?glyph(j,18):ico(j===107||j===108?'paw':'bag',17);
const sampleText=()=>note(t('Незваный гость · 100 сохранений на место. Доля поисков хотя бы с одной находкой. Замеры Kycko в версиях 2.26–2.27 и 2.44. Пропуски не означают 0%.','Interloper · 100 saves per location. Share of searches with at least one find. Kycko, versions 2.26–2.27 and 2.44. Missing data does not mean 0%.'));
const oddsButton=(ret='')=>btn('catalog:'+ret,'bag',t('Шансы по предметам и животным','Loot and wildlife chances'),'secondary oddsBtn');
function regionSample(k){
 const data=regionRolls[k];
 if(!data)return '';
 return `<details><summary>${t('Поиск по всему региону','Whole-region search')} · ${nameOf(k)}</summary>${sampleText()}${Object.entries(data).map(([j,n])=>row('compare:'+j+':site',oddsIcon(+j),lootName(j),'<strong>≈ '+n+'%</strong>','rate')).join('')}</details>`;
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
function factFor(j,l){
 if(l>=3&&hardExclusions.has(j))return '0%';
 if(j===19)return l<3?'3 / 9 · ≈33%':'0 / 9 · 0%';
 if(j===88||j===89)return t('Золотая шахта · фикс.','Gold Mine · fixed');
 if(j in species)return l<4?densityName(density[l][species[j]]):t('Нет своей шкалы','Unverified scale');
 if(j===67)return t('По настройке','If enabled');
 if(l===3&&regionRolls[region]?.[j])return '≈ '+regionRolls[region][j]+'%';
 if(l===3&&monitored.includes(j))return t('Есть замеры','Sampled elsewhere');
 if([11,12,14,16,17,18,22,25,26,28,30,31,33,79,80,81].includes(j))return t('Объект карты','Map feature');
 if([46,48,102,103].includes(j))return t('С дополнением','With DLC');
 if([47,49,50,52,53,54,82,84,86,87,93].includes(j))return t('Возможно · % неизвестен','Possible · % unknown');
 return t('Нет замеров','No sample');
}
function sampleList(j){
 const rows=Object.entries(sampledSites).filter(([id,data])=>data[j]).sort(([a],[b])=>(get(b).k===region)-(get(a).k===region));
 const regions=Object.entries(regionRolls).filter(([k,data])=>data[j]).sort(([a,x],[b,y])=>(+b===region)-(+a===region)||y[j]-x[j]);
 const siteRows=rows.map(([id,data])=>row((siteFor(get(id))?'enter:':'select:')+id,ico('target',16),`<b>${label(get(id))}</b><small>${nameOf(get(id).k)}${sampleScope[id]?' · '+sampleScope[id][lang]:''}</small>`,'<strong>≈ '+data[j]+'%</strong>','rate')).join('');
 if(!regions.length&&!rows.length)return '';
 return title(t('Незваный гость · наблюдения','Interloper · field data'))+sampleText()+
 (j===82?siteRows+bedTable():siteRows)+title(t('Если обыскать весь регион','After searching a whole region'))+
 note(t('Числа относятся ко всем обследованным местам региона вместе. Их нельзя складывать.','Results cover all surveyed sites in a region together. Do not add these percentages.'))+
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
function oddsCatalog(from){
 const groups=[...monitored,19,88,89,107,65,66,64,61,62,63,67,108,...oddsTypes];
 const all=[...new Set(groups)];
 dialog(t('Шансы по категориям','Spawn guide'),`<div class="oddsTop">${btn('levels','back',t('Сложность','Difficulty'),'link')}${from==='site'&&viewing?btn('returnfloor','map',t('К объекту','Back to site'),'link'):''}</div>
 <input id="oddsSearch" type="search" aria-label="${t('Поиск по категориям','Find a category')}" placeholder="${t('Ножовка, лось, спички…','Hacksaw, moose, matches…')}"> <div id="oddRows"></div>`);
 const populate=()=>{
  const keys=normalize($('oddsSearch').value).split(' ').filter(Boolean);
  const hits=all.filter(j=>keys.every(word=>normalize((extNames[j]||A.legend[j]).join(' ')+' '+(typeIndex[j]||'')).includes(word)));
  $('oddRows').innerHTML=title(experience[run().level][lang],hits.length)+hits.map(j=>row('compare:'+j+':'+from,oddsIcon(j),`<b>${lootName(j)}</b><small>${factFor(j,run().level)}${j===19?t(' · полные',' · stocked'):run().level===3&&regionRolls[region]?.[j]?' · '+nameOf(region):''}</small>`,ico('next',16))).join('');
 };
 $('oddsSearch').oninput=populate;populate();
}
function compareOdds(j,from){
 if(!oddsTypes.includes(j))return;
 const point=from==='pin'&&get(selected)?.j===j?get(selected):null;
 const sites=Object.keys(profiles).filter(id=>profiles[id].poss.includes(j)||profiles[id].layout.some(z=>z.fixed.includes(j)));
 const status=experience.map((x,l)=>`<div class="split intel ${l===run().level?'isMode':''}"><b>${x[lang]}</b><strong>${factFor(j,l)}</strong></div>`).join('');
 const caption=j in species?t('Относительная численность в настройках выживания. Она не определяет, сколько животных окажется у знака.','Relative abundance in survival settings. Actual numbers at a pin vary.'):j===19?cacheNote(run().level):monitored.includes(j)?t('Проценты в сравнении приведены для поиска по всему региону','Comparison percentages refer to a complete search of')+' · '+nameOf(region):t('Стандартные режимы выживания. Если замеров нет, вероятность остаётся неизвестной.','Standard survival presets. Missing samples leave the probability unknown.');
 dialog(lootName(j),`<div class="oddsTop">${btn('catalog:'+from,'back',t('Все категории','All categories'),'link')}${point?btn('observe:'+point.id,'target',t('Моя проверка','My check'),'link'):from==='site'&&viewing?btn('returnfloor','map',t('К объекту','Back to site'),'link'):''}</div>`+
 note(caption)+status+recordsFor(j)+wildRoll(j)+(j===64?btn('compare:107','paw',lootName(107),'link'):'')+sampleList(j)+
 (sites.length?title(t('Объекты для осмотра','Sites to check'))+sites.map(id=>row('enter:'+id,ico('target',15),`<b>${label(get(id))}</b><small>${nameOf(get(id).k)}</small>`,ico('next',15))).join(''):'')+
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
   if(p.j===j)rows.set(r.uid+':'+key,[p,+key[0],n]);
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

