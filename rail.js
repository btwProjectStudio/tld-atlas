'use strict';
const railMatch=q=>/железн|анна|анны|ж д участ|ветка пути|ремнант|участок|участка|путев|поезд|фулмар|anna|tramo|ferrocarril|tren|ferroviario|remnant|section|track|iron road|train|fulmar|cauldron/.test(q);
const railSection=q=>Number(q.match(/(?:участок пути|track section|tramo ferroviario|tramo|участок|участка|участке|ветка|ветка пути|section|track)\s*0?([1-6])(?: |$)/)?.[1]||0);
const railTitle=()=>t('Остров Анна','Anna Island');
const railButton=(i=0)=>row('rail:'+i,swatch(1),'<b>'+railTitle()+'</b><small>'+(i?trackLabel(i):t('Порт и 6 участков на карте мира','Port and 6 sections on the world map'))+'</small>',ico('next'),'railentry');
function trackInfo(n){
 const hard=run().level>=3;
 const pages=[
 [t('Порт-Ремнант','Port Remnant'),
  t('От «Фулмара» поднимитесь с подземного причала к маяку. У окна лежат ключ, карта и цилиндр № 2.','Go up from the underground Fulmar dock to the lighthouse. Find the key, map and cylinder 2 near the window.'),
  t('Путь к поезду','Reaching the train'),t('От маяка идите через лёд к складам. Первый ориентир — участок 5. Если пойдёте через пещеру к церкви, за ней можно закрепить трос для спуска к путям. На участке 5 ищите подъём по тросу на участок 6.','Cross the ice from the lighthouse to the warehouses. Head for section 5. If you take the cave to the church, a rope anchor beyond it lets you descend to the tracks. Look for the climb from section 5 to 6.'),
  t('Пополнение запасов','Resupply'),t('В порту нет заправки поезда. Запаситесь водой и китовым жиром до въезда. У причала можно разобрать ящики на топливо для катера.','There is no train refill station in port. Bring water and whale oil. Break down crates at the dock for boat fuel.')],
 [t('Два разъезда','Two yards'),
  t('Восточный разъезд ближе к порту. Дальше по линии — мост, склад и западный разъезд.','The eastern yard is closer to port. Follow the line past the bridge and warehouse to the western yard.'),
  t('Склад и хижина','Warehouse and cabin'),hard?t('Проверьте хижину и верх склада. Обычный топор исключён правилами режима.','Search the cabin and upper warehouse. The standard hatchet is excluded in this mode.'):t('Наверху склада может лежать топор. Загляните и в хижину у восточного разъезда.','A hatchet may appear upstairs in the warehouse. Also check the cabin at the eastern yard.'),
  t('Побережье','Coast'),t('На северном берегу две пещеры. Следите за волками. Западный разъезд даёт топливо, воду наберите заранее.','Two caves lie along the north shore. Watch for wolves. The western yard supplies fuel only, so bring water.')],
 [t('Ремонтное депо','Repair depot'),
  t('В западной части есть ремонтное депо. На двойном пути проверьте стрелку перед повреждённым участком.','A repair depot stands in the west. Check the switch before the broken section of double track.'),
  t('Центральная пещера','Central cave'),t('Место для передышки. Проверьте, остался ли спальник.','A spot for a rest. Check for a possible bedroll.'),
  t('Восточный тоннель','Eastern tunnel'),hard?t('Осмотрите пещеру у тоннеля. На обычную винтовку рассчитывать не стоит.','Check the cave near the tunnel. A standard rifle is unavailable in this preset.'):t('В пещере у тоннеля стоит поискать винтовочные патроны.','Look for rifle cartridges in the cave by the tunnel.')],
 [t('Разъезд у пруда','Pond junction'),
  t('Стрелки находятся у замёрзшего пруда. На центральном разъезде можно обогреться у печки и отдохнуть на травяной лежанке.','Find the switches by the frozen pond. The central yard has a barrel stove and grass bed.'),
  t('Южный залив','Southern inlet'),t('У пещеры бывает медведь. Осмотрите ящик и проверьте рецепт рагу из китового мяса.','A bear can patrol near the cave. Check the crate and look for the whale stew recipe.'),
  t('Хижина','Cabin'),t('Осмотрите металлическую полку рядом с камином. Здесь ищите цилиндр № 13.','Look for cylinder 13 on the metal shelving near the fireplace.')],
 [t('Развилка на участок 6','Branch to section 6'),
  t('Поворот к участку 6 ведёт к поезду. На основной линии между 3 и 5 есть депо для ремонта, воды и заправки.','The branch toward section 6 leads to the train. The main line between 3 and 5 has a depot for repairs, water and fuel.'),
  t('Красный мост','Red bridge'),t('Ориентиры — водопады, пруд с рогозом и закрытая шахта. У входа в шахту может быть котелок.','Use the waterfalls, cattail pond and sealed mine as landmarks. Check for a cooking pot outside the mine.'),
  t('Лагерь у крушения','Crash camp'),hard?t('На пути к участку 5 осмотрите лагерь у обломков. Возможен спальник.','Check the wreck camp on the way to section 5 for a possible bedroll.'):t('У обломков на пути к участку 5 проверьте лагерь. Возможны спальник и нож.','Search the crash camp towards section 5 for a possible bedroll and knife.')],
 [t('Путь от порта','From the port'),
  t('С запада ищите водонапорный бак, к югу от него — дом у берега. Двигайтесь к восточному разъезду у водопада.','Look for the western water tank and a coastal house to its south. Continue to the eastern yard near the waterfall.'),
  t('Пешком к поезду','Walk to the train'),t('У водопада рядом с воротами найдите трос. Поднимитесь, пройдите по мосткам и у путей поверните направо. На поезде к участку 6 можно попасть через участок 4.','Look for the rope by the waterfall near the gate. Climb up, cross the walkways and turn right at the tracks. Trains reach section 6 via section 4.'),
  t('Две пещеры','Two caves'),t('На северном островке проверьте пещеру на наличие лука и стрел.','Check the northern island cave for a bow and arrows.')+(hard?'':t(' В центральной пещере возможен револьвер.',' The central cave may hold a revolver.'))],
 [t('Поезд и домик','Train and hut'),
  t('Пеший трос ведёт с участка 5. Поезд выходит на участок 4. Перед отправлением пройдите в домик.','Arrive on foot by rope from section 5. The train departs towards section 4. Visit the hut first.'),
  t('Внутри домика','Inside the hut'),t('На столе проверьте ключ, журнал и цилиндр № 7. На кухне проверьте, есть ли молот и котелок. В домике есть кровать и печь.','Check the desk for the key, journal and cylinder 7. Check the kitchen for a hammer or a cooking pot. The hut has a bed and stove.'),
  t('У верстака','By the workbench'),t('Осмотрите верстак снаружи, там лежит цилиндр № 8.','Check the outdoor bench for cylinder 8.')]
 ];
 return pages[n];
}
const trackLabel=i=>i?t('Участок ','Section ')+i:nameOf(19);
function fulmarSupplies(){
 const lv=run().level;
 const report=lv===1?t('Скиталец · трут ×5, 8 л питьевой и 8 л непитьевой воды, 6 000 ккал, 36 ч горения.','Voyageur · 5 tinder plugs, 8 L potable and 8 L unsafe water, 6,000 kcal and 36 h of fuel.'):lv===3?t('Незваный гость · 6 л питьевой и 6 л непитьевой воды, 2 500 ккал и 48 ч горения. Трут проверьте на борту.','Interloper · 6 L potable and 6 L unsafe water, 2,500 kcal and 48 h of fuel. Check tinder aboard.'):t('Для этой сложности сверьте объём воды, трут, калории и часы в ящике катера.','Check the water quotas, tinder, calories and fuel hours on board for this difficulty.');
 return title(t('Рейс «Фулмара»','Fulmar crossing'))+note(t('Топливо считается в часах горения. Выбирайте еду с состоянием от 20%. Вода учитывается раздельно.','Fuel is counted in burn hours. Select food with at least 20% condition. Water types count separately.'))+
 (lv===1||lv===3?'<small>'+t('По отчётам игроков после обновления 2.61. Сверьте с ящиком катера.','Player reports after 2.61. Confirm in the boat locker.')+'</small>':'')+note(report)+
 row('select:l626',ico('target'),t('Завод «Хиберния»','Hibernia Processing'),ico('next'))+row('select:l628',ico('target'),t('Причал под маяком','Lighthouse dock'),ico('next'));
}

function focusIsland(){
 islandFocus=true;
 const [a,b]=rotatedSize(8150,8100);
 z=clamp(Math.min((w-178)/a,(h-170)/b),fit,.42);
 const [dx,dy]=unrotate(32/z,-6/z);
 cx=34550+dx;cy=6180+dy;constrain();frame();syncURL();
}
function openAnna(n=0){
 if(!annaKeys[n])return;
 $('dialog').close();cancelWheel();worldFocus.clear();
 if(n){changeRegion(annaKeys[n]);return}
 goHome();region=19;focusIsland();render();
}
function trackGuide(n){
 const [name,summary,a,first,b,second]=trackInfo(n);
 return '<details class="annaGuide"><summary>'+t('Ориентиры и советы','Landmarks and tips')+'</summary>'+
 title(name,levelName())+note(summary)+'<b>'+a+'</b>'+note(first)+'<b>'+b+'</b>'+note(second)+
 (n?'':fulmarSupplies())+'</details>';
}
const islandSymbols=[
 ['key','Ключ от локомотива','Locomotive key'],
 ['cylinder','Восковой цилиндр','Wax cylinder'],
 ['switch','Разъезд или стрелка','Yard or switch'],
 ['tank','Вода или топливо','Water or fuel'],
 ['heater','Обогреватель Маклауда','McLeod’s heater'],
 ['bridge','Мост или мостки','Bridge or walkway'],
 ['train','Локомотив','Locomotive'],
 ['gate','Ворота','Rail gate'],
 ['sealed','Закрытая шахта','Sealed mine'],
 ['passage','Пещера или проход, тип входа не уточнён','Cave or passage, entrance type unknown']
];
function islandPinStrip(){
 const filtered=active.size>0,show=allPinsShown();
 const counts=annaKeys.map(k=>regionTotal(k));
 const prompt=filtered?t('По фильтру','Filtered pins'):show?t('Все метки острова','All island pins'):railTitle();
 return `<div class="islandPins" role="navigation" aria-label="${railTitle()}">
  <div><b>${prompt}</b><span>${pinCountText(counts.reduce((a,b)=>a+b,0))}</span></div>
  <div>${annaKeys.map((k,i)=>{
    const text=prompt+' · '+nameOf(k)+' · '+pinCountText(counts[i]);
    return btn('islandPins:'+k,null,`<b>${i||t('Порт','Port')}</b><small>${counts[i]}</small>`,'',
      `aria-label="${esc(text)}" title="${esc(text)}" ${k===region?'aria-current="page"':''}`);
  }).join('')}</div>
 </div>`;
}
function sectionPanel(){
 const sheet=annaGrid[region];
 return islandPinStrip()+title(localized(sheet.title))+
 note(t('Метки привязаны к ориентирам на схеме. Положение приблизительное.','Pins use schematic landmarks. Positions are approximate.'))+
 trackGuide(region-25)+filters()+
 btn('rail:0','world',railTitle(),'secondary')+
 title(t('Переходы','Connections'))+
 sheet.exits.map(({to})=>row('region:'+to,swatch(crossings(region,to)[0]),nameOf(to),ico('next',16))).join('')+
 btn('sectionRoute','route',t('Построить маршрут','Plan a route'),'accent')+
 '<div class="annaPlaces">'+title(t('Ориентиры','Landmarks'),sheet.points.length)+'</div>'+sheet.points.map(({key})=>itemRow(get(key),nameOf(region))).join('');
}
