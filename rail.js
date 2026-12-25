'use strict';
const railMatch=q=>/железн|анна|анны|участок|путев|поезд|фулмар|anna|track|iron road|train|fulmar|cauldron/.test(q);
const railTitle=()=>t('Железная дорога','Iron Road');
const railButton=(i=0)=>row('rail:'+i,swatch(1),'<b>'+railTitle()+'</b><small>'+t('Остров Анна · 6 участков','Anna Island · 6 track sections')+'</small>',ico('next'),'railentry');
const trackLinks=[[1,5],[0,2],[1,3],[2,4],[3,5,6],[4,0,6],[4,5]];
const ropeLink=(a,b)=>a+b===11;
function trackInfo(n){
 const hard=run().level>=3;
 const pages=[
 [t('Порт-Ремнант','Port Remnant'),
  t('От «Фулмара» поднимитесь с подземного причала к маяку. У окна лежат ключ, карта и цилиндр № 2.','Go up from the underground Fulmar dock to the lighthouse. Find the key, map and cylinder 2 near the window.'),
  t('Путь к поезду','Reaching the train'),t('Перейдите по льду к складам, доберитесь через пещеру до церкви. За ней закрепите трос и выходите на участок 5.','Cross the ice towards the warehouses and go through the cave to the church. Set a rope beyond it to reach section 5.'),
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
 [t('Путь от церкви','From the church'),
  t('С запада ищите водонапорный бак, к югу от него — дом у берега. Двигайтесь к восточному разъезду у водопада.','Look for the western water tank and a coastal house to its south. Continue to the eastern yard near the waterfall.'),
  t('Пешком к поезду','Walk to the train'),t('Поднимитесь по тросу у разъезда на участок 6. Перейдите мосты и поверните направо. По рельсам с участка 5 туда напрямую не попасть.','Climb the rope by the yard to section 6. Cross the bridges and turn right. There is no direct track from section 5 to 6.'),
  t('Две пещеры','Two caves'),t('На северном островке проверьте пещеру на наличие лука и стрел.','Check the northern island cave for a bow and arrows.')+(hard?'':t(' В центральной пещере возможен револьвер.',' The central cave may hold a revolver.'))],
 [t('Поезд и домик','Train and hut'),
  t('Пеший трос ведёт с участка 5. Поезд выходит на участок 4. Перед отправлением пройдите в домик.','Arrive on foot by rope from section 5. The train departs towards section 4. Visit the hut first.'),
  t('Внутри домика','Inside the hut'),t('На столе проверьте ключ, журнал и цилиндр № 7. Ищите тяжёлый молот и котелок на кухне. В домике есть кровать и печь.','Check the desk for the key, journal and cylinder 7. Look for a heavy hammer and a cooking pot in the kitchen. The hut has a bed and stove.'),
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
function railway(n){
 if(!trackLinks[n])return;
 const [name,summary,a,first,b,second]=trackInfo(n);
 const diagram=`<div class="railmap" data-rail="${n}"><svg preserveAspectRatio="none" viewBox="0 0 340 162" aria-hidden="true"><defs><pattern id="gridR" width="17" height="17" patternUnits="userSpaceOnUse"><path d="M17 0H0V17" fill="none" stroke="#bce3e5" opacity=".085"/></pattern></defs>
 <rect width="340" height="162" fill="url(#gridR)"/>
 <g fill="none" stroke="#f1bf79"><path stroke-width="5" d="M170 36H55V125H287V36H170 M287 125L247 81H170"/><path stroke-width="2" stroke="#152736" d="M170 36H55V125H287V36H170 M287 125L247 81H170"/></g>
 <path stroke-width="2" stroke="#72e6d3" stroke-dasharray="4 4" d="M287 36L231 65H191L170 81"/>

 </svg></div>`;
 const links=trackLinks[n].map(i=>row('rail:'+i,ropeLink(i,n)?glyph(20):swatch(1),trackLabel(i),ico('next'))).join('');
 dialog(railTitle(),diagram+`<div class="split railkey"><span>${swatch(1)}${t('Рельсы','Track')}</span><span>${glyph(20)}${t('Пешком по тросу','Rope climb')}</span></div>`+
 title(trackLabel(n),levelName())+`<div class="railcard"><h3>${name}</h3>${note(summary)}<b>${a}</b>${note(first)}<b>${b}</b>${note(second)}</div>`+title(t('Соседние участки','Connections'))+links+
 (n===0?fulmarSupplies():btn('rail:0','back',t('Порт и рейс «Фулмара»','Port and Fulmar'),'link'))+
 note(t('Схема связей без масштаба. Нажмите номер участка для подробностей.','Connections only, not to scale. Tap a number to see details.')));
 const card=document.querySelector('.railmap');
 [[170,36],[55,36],[55,125],[170,125],[287,125],[287,36],[170,81]].forEach(([x,y],i)=>{
  card.insertAdjacentHTML('beforeend',btn('rail:'+i,null,i||t('Порт','Port'),'depot'+(i===n?' current':''),`aria-label="${trackLabel(i)}" aria-pressed="${i===n}" style="top:${y/1.62}%;left:${x/3.4}%"`));
 });
 syncURL();
}
