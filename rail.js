'use strict';
const railMatch=q=>/железн|анна|анны|ж д участ|ветка пути|ремнант|участок|участка|путев|поезд|фулмар|anna|remnant|section|track|iron road|train|fulmar|cauldron/.test(q);
const railSection=q=>Number(q.match(/(?:участок|участка|участке|ветка|ветка пути|section|track)\s*0?([1-6])(?: |$)/)?.[1]||0);
const railTitle=()=>t('Остров Анна','Anna Island');
const railButton=(i=0)=>row('rail:'+i,swatch(1),'<b>'+railTitle()+'</b><small>'+(i?trackLabel(i):t('Карта острова · 6 участков','Island map · 6 track sections'))+'</small>',ico('next'),'railentry');
const trackLinks=[[1,5],[0,2],[1,3],[2,4],[3,5,6],[4,0,6],[4,5]];
const ropeLink=(a,b)=>a+b===11;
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
function railway(n){
 if(!trackLinks[n])return;
 const [name,summary,a,first,b,second]=trackInfo(n);
 const track='M192 30 C145 30 109 34 71 60 S34 138 55 158 Q86 207 190 207 T334 156 Q362 105 316 62 T192 30 M334 156 Q318 185 280 157 T199 121';
 const foot='M316 62 Q285 83 263 80 T199 121';
 const diagram=`<div class="railmap" data-rail="${n}"><svg preserveAspectRatio="none" viewBox="0 0 390 238" aria-hidden="true">
 <defs>
 <pattern id="gridR" width="21" height="21" patternUnits="userSpaceOnUse"><path d="M21 0H0V21" fill="none" stroke="#bce3e5" opacity=".079"/></pattern>
 <g id="railPine"><path d="M0-9 5-2H3L7 5H-7L-3-2H-5Z" fill="#152f34"/><path d="M0-9 5-2 0-5-5-2Z" fill="#7fa49e"/></g>
 </defs>
 <rect width="390" height="238" fill="url(#gridR)"/>
 <g stroke-linecap="round" fill="none">
 <path d="M34 107C38 38 111 19 184 19Q248 15 287 38T354 106Q368 142 336 177T205 219Q115 228 66 191T34 107Z" fill="#264342" stroke="#69958a" stroke-width="1.3"/>
 <path d="M21 108C28 33 104 9 184 9Q257 2 295 27T367 102Q382 147 345 186T205 231Q110 239 56 198T21 108Z" stroke="#739da5" stroke-width="1.2" opacity=".32"/>
 <path d="M72 145 107 85 120 102 139 68 167 133 155 142 114 147Z" fill="#18343b" stroke="#435e5e"/>
 <path d="M86 121 107 85 120 102 139 68 155 104 139 90 132 100 129 96 114 121 107 101Z" fill="#9abdb6"/>
 <path d="M126 107 139 68 136 89Z M116 100 107 85 107 98Z" fill="#5c817e"/>
 <path d="${track}" stroke="#0d252c" stroke-width="10"/>
 <path d="${track}" stroke="#e0b07b" stroke-width="9" stroke-dasharray="1 5"/>
 <path d="${track}" stroke="#ffc478" stroke-width="4.4"/>
 <path d="${track}" stroke="#20323a" stroke-width="1.8"/>
 <path d="${foot}" stroke="#102c33" stroke-width="5"/>
 <path d="${foot}" stroke="#8ef4ce" stroke-width="2.6" stroke-dasharray="3 5"/>
 </g>
 ${[[95,159],[113,154],[126,166],[145,160],[175,178],[189,169],[214,170],[223,181],[292,119],[302,129],[312,114]].map(([x,y])=>`<use href="#railPine" x="${x}" y="${y}"/>`).join('')}
 </svg></div>`;
 const links=trackLinks[n].map(i=>row('rail:'+i,ropeLink(i,n)?glyph(20):swatch(1),
  `<b>${trackLabel(i)}</b><small>${ropeLink(i,n)?t('Пешком по тросу','Rope climb'):t('Железная дорога','Railway')}</small>`,ico('next'))).join('');
 dialog(railTitle(),diagram+`<div class="split railkey"><span>${swatch(1)}${t('Рельсы','Track')}</span><span><svg width="37" height="18" aria-hidden="true"><path d="M3 9H34" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 4" stroke-linecap="round"/></svg>${t('Пешком по тросу','Rope climb')}</span></div>`+
 note(t('Схема без масштаба. Нажмите номер участка или порт.','Diagram not to scale. Select a section or the port.'))+
 title(trackLabel(n),levelName())+`<div class="railcard"><h3>${name}</h3>${note(summary)}<b>${a}</b>${note(first)}<b>${b}</b>${note(second)}</div>`+title(t('Соседние участки','Connections'))+links+
 (n===0?fulmarSupplies():btn('rail:0','back',t('Порт и рейс «Фулмара»','Port and Fulmar'),'link')));
 const card=document.querySelector('.railmap');
 [[192,30],[71,60],[55,158],[190,207],[334,156],[316,62],[199,121]].forEach(([x,y],i)=>{
  card.insertAdjacentHTML('beforeend',btn('rail:'+i,null,i||t('Порт','Port'),'depot'+(i===n?' current':''),`aria-label="${trackLabel(i)}" aria-pressed="${i===n}" style="top:${y/2.38}%;left:${x/3.9}%"`));
 });
 syncURL();
}
