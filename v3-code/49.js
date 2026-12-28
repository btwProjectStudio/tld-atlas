
'use strict';
function mouseGlyph(side){
 const mouse=side<=2;
 const shape=mouse?`<rect x="7" y="2" width="18" height="28" rx="9"/><path d="M7 14H25M16 2V14"/>
 <path fill="#ffc379" stroke="none" d="${['M15 3Q8 3 8 12V13H15Z','M17 3Q24 3 24 12V13H17Z','M14 6H18V12H14Z'][side]}"/>${side===2?'<path stroke="#ffbf70" d="M29 4V19M26 7l3-3 3 3M26 16l3 3 3-3"/>':''}`:
 `<path d="M12 27L6 18Q5 14 9 16L13 19V7Q15 4 17 7V15Q18 12 21 15Q24 14 25 17Q29 16 28 21L26 29H14Z"/>
 <path stroke="#ffc379" d="${['M9 10A7 7 0 1 1 21 10','M3 9H9M6 6 3 9 6 12M21 9H30M27 6 30 9 27 12','M3 11 11 3M3 6V11H8M6 3H11V8M21 12 29 4M24 4H29V9','M7 11A9 9 0 1 1 23 11M15 5V2'][side-3]}"/>`;
 return `<svg width="33" height="33" viewBox="0 0 34 32" stroke="#90daca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none">${shape}</svg>`;
}
function controls(){
 const mouse=[[0,'ЛКМ','Left button','Наведите мышь на регион или его название, чтобы увидеть границы. Нажмите, чтобы открыть регион. Удерживайте и тяните, чтобы двигать карту.','Hover over a region or its name to see its outline. Click to open the region. Hold and drag to pan.'],[2,'Колесо','Wheel','Приблизить или отдалить место под курсором.','Zoom at the pointer.'],[1,'ПКМ','Right button','Создать личную метку в открытом регионе.','Create a personal pin in a region.']];
 const touch=[[3,'Касание','Tap','Открыть место. Двойное касание свободного участка приближает карту.','Open a location. Double-tap an empty area to zoom.'],[4,'Один палец','One finger','Проведите по экрану, чтобы сдвинуть карту.','Swipe to move the map.'],[5,'Два пальца','Two fingers','Разведите для приближения, сведите для отдаления.','Spread to zoom in or pinch to zoom out.'],[6,'Удержание','Long press','Поставить личную метку в регионе.','Add a personal pin in a region.']];
 const group=arr=>arr.map(([art,ru,en,a,b])=>`<div class="row how">${mouseGlyph(art)}<span><b>${t(ru,en)}</b><small>${t(a,b)}</small></span></div>`).join('');
 const b=group(mouse)+`<div class="keys"><span>/</span> ${t('Поиск','Search')}<span>0</span>${t('Масштаб','Fit')} <span>Home</span>${t('Карта мира','World map')}</div>`;
 const narrow=matchMedia('(pointer:coarse)').matches;
 return (narrow?group(touch):b)+`<details><summary>${narrow?t('Мышь и клавиатура','Mouse and keyboard'):t('Сенсорный экран','Touchscreen')}</summary>${narrow?b:group(touch)}</details>`;
}
function about(){
 const link=(url,title)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`;
 dialog(t('О карте','About the map'),
 `<div class="calling"><img src="assets/explorer.webp" width="79" height="79" alt="BPS MAPS"><div><strong>THE LONG DARK</strong><small>BPS MAPS · v3.0.0 beta</small>${link('https://github.com/btwProjectStudio','fatalist_btw / btw Project Studio')}</div></div>`+
 note(t('На карте 28 регионов и переходных зон. Выберите порт или нужный участок пути на острове Анны. Карты участков схематичны. В маршрутах можно отключить трос. Esc возвращает к карте мира. Ваши заметки, метки и находки сохранятся.','Explore 28 regions and connecting zones. Choose the port or a track section on Anna Island. Section maps are schematic. You can exclude the rope climb in route options. Esc returns to the world map. Your notes, pins and finds stay saved.'))+
 `<div class="split">${btn('theme',day?'moon':'sun',t('Тема','Theme'),'secondary')}</div>`+
 btn('welcome','book',t('О карте и хранении данных','Map and local data'),'secondary welcomeReopen')+
 row('timing',ico('timing'),t('Проверить плавность','Check smoothness'),ico('next'))+
 railButton()+title(t('Быстрый старт','Quick start'))+
 row('tutorial:search',ico('search'),t('Найти регион и метки','Find a region and pins'),ico('next'))+
 row('tutorial:finds',ico('bag'),t('Записать находки','Log your finds'),ico('next'))+
 row('catalog:',ico('bag'),t('Шансы и наблюдения','Chances and observations'),ico('next'))+
 row('transfer',ico('save'),t('Экспорт и импорт журнала','Export and import a journal'),ico('next'))+
 `<details><summary>${t('Как отмечать осмотр','How to track a search')}</summary>${note(t('Нажмите номер на плане, затем «Проверил». Галочка остаётся в этом прохождении на выбранной сложности. Для подсчёта частоты внесите находки и завершите осмотр этажа отдельно. Ссылка на точку не передаёт ваши записи.','Select a plan number and mark it checked. The check applies to this run and difficulty. For personal rates, log your finds and finish the floor survey separately. Shared links exclude your notes.'))}</details>`+
 title(t('Управление','Controls'))+controls()+
 row('compass',ico('target'),t('Компас и поворот карты','Compass and rotation'),ico('next'))+
 `<details><summary>${t('Координаты и точность','Coordinates and accuracy')}</summary>${note(t('X растёт вправо, Y вниз от верхнего левого угла исходного листа. У мира и каждого региона своя сетка. На сенсорном экране показан центр.','X increases right and Y down from the original sheet’s top left. The world and each region use separate grids. Touchscreens show the centre.'))}${note(t('Рельеф схематичный. Границы показывают охват карты. Шесть участков Железной дороги показаны на отдельной схеме без масштаба. Наличие добычи зависит от прохождения, дополнений и версии игры.','Schematic terrain. Outlines show map coverage. The six track sections are on a separate diagram without scale. Loot depends on the run, expansions and game version.'))}</details>`+
 title(t('Авторство','Credits'))+link('https://steamcommunity.com/sharedfiles/filedetails/?id=3861265813','fatalist_btw / btw Project Studio · Steam')+
 link('https://steamcommunity.com/groups/bpsmaps',t('Группа BPS MAPS в Steam','BPS MAPS on Steam'))+
 link('https://github.com/btwProjectStudio','GitHub · btwProjectStudio')+
 link('https://github.com/btwProjectStudio/tld-atlas/blob/main/LICENSE',t('Условия использования BPS Maps','BPS Maps terms of use'))+
 link('https://github.com/btwProjectStudio/tld-atlas/issues/1',t('Сообщить о рывках карты','Report map stutter'))+
 `<div class="credits">${t('Независимый фанатский проект BPS Maps. Не авторизован, не спонсируется и не одобрен Hinterland Studio Inc.','BPS Maps is an independent fan project. It is not authorized, sponsored or otherwise approved by Hinterland Studio Inc.')}<br>${t('The Long Dark — товарный знак Hinterland Studio Inc.','The Long Dark is a trademark of Hinterland Studio Inc.')}</div>`+
 title(t('Поддержать BPS MAPS','Support BPS MAPS'))+
 note(t('Пожертвования помогают оплачивать инструменты разработки, хостинг и обновления карт. Поддержка добровольная. BPS Maps остаётся бесплатным проектом без рекламы и обязательных подписок.','Optional donations help pay for development tools, hosting and map updates. BPS Maps stays free, with no ads or required subscriptions.'))+
 `<div class="social">${link('https://www.donationalerts.com/r/fatalist_btw','DonationAlerts')}${link('https://www.twitch.tv/fatalist_btw','Twitch')}${link('https://www.youtube.com/@fatalist_btw','YouTube')}</div>`);
}
// Painted at thumbnail scale, on the same transparent sheet as the pickup.
let fieldGuideImage;
function fieldGuideThumb(){
 if(!fieldGuideImage){
  const tile=document.createElement('canvas');tile.width=216;tile.height=192;
  const g=tile.getContext('2d');g.scale(3,3);g.lineJoin=g.lineCap='round';
  const ink='#0b202b',snow='#fff3d4';
  function paint(d,body,border=ink,w=1.6){
   const path=new Path2D(d);
   if(body){g.fillStyle=body;g.fill(path)}
   if(border){g.strokeStyle=border;g.lineWidth=w;g.stroke(path)}
  }
  paint('M3 52L10 15L28 7L44 14L60 8L69 46L48 55L26 48Z','#33565d',ink,3);
  paint('M3 49L10 13L28 5L25 43Z',snow);
  paint('M25 43L28 5L44 12L48 51Z','#d4bd96');
  paint('M48 51L44 12L61 5L69 42Z',snow);
  paint('M7 43L13 16L26 10L23 40Z','#83ab91',null);
  paint('M28 40L30 10L42 15L46 46Z','#77a290',null);
  paint('M49 33L47 15L59 10L64 32Z','#8bb7a1',null);
  paint('M12 19Q18 19 18 23T24 27L30 29Q39 29 38 35T45 42',null,'#3b86a0',4.4);
  paint('M12 18Q18 18 18 22T24 26L30 28Q39 28 38 34T45 41',null,'#9bdded',1.7);
  paint('M29 25L35 13L43 30L36 24L33 27Z','#2e565f',null);
  paint('M32 20L35 13L39 21L35 19Z',snow,null);
  g.setLineDash([2.5,4]);paint('M13 38Q28 40 33 32T56 25',null,'#933d26',2.4);g.setLineDash([]);
  paint('M56 31C53 26 49 23 49 18A7 7 0 0 1 63 18C63 23 60 26 56 31Z','#f17d46');
  paint('M53 18a3 3 0 1 1 6 0a3 3 0 1 1 -6 0',snow,null);
  paint('M40 46a14 14 0 1 0 28 0a14 14 0 1 0 -28 0','#e4ab58',ink,2.1);
  paint('M43 46a11 11 0 1 0 22 0a11 11 0 1 0 -22 0','#244450');
  paint('M48 55L50 44L60 37L58 48Z',snow,null);
  paint('M50 44L60 37L58 48Z','#fc7545',null);
  fieldGuideImage=tile;
 }
 return mapPrint.thumbnail(fieldGuideImage,44);
}
let keyExpanded=false;
function mapKeyPanel(){
 const button=btn('mapKey',null,fieldGuideThumb()+'<strong>'+['Условные обозначения','Map symbols','Simbología'][lang]+'<small>'+['Дороги, рельеф и вода','Roads, terrain and water','Caminos, relieve y agua'][lang]+'</small></strong>'+
  ico(keyExpanded?'down':'next',16),'atlasToggle atlasBrowse','aria-expanded="'+keyExpanded+'" aria-controls="mapKeyRows"');
 return '<section class="atlasDirectory keyDirectory">'+button+'<div id="mapKeyRows"'+(keyExpanded?'':' hidden')+'>'+
  (keyExpanded?mapKeyRows():'')+'</div></section>';
}
function mapKeyRows(){
 // This key explains the cartography. The interactive index lives on the left.
 const sample=(name,art)=>'<div class="row sample">'+art+'<span>'+name+'</span></div>';
 const line=(name,art)=>sample(name,'<svg viewBox="0 0 42 18" width="62" height="24" fill="none" aria-hidden="true">'+art+'</svg>');
 const surfaceKey=title(t('Дороги и тропы','Roads and trails'))+
 line(t('Дорога с обочинами','Road with shoulders'),'<path d="M1 9H41" stroke="#91a392" stroke-width="11"/><path d="M1 9H41" stroke="#e0e9ce" stroke-width="8"/><path d="M1 9H41" stroke="#445b61" stroke-width="5"/>')+
 line(t('Грунтовая дорога','Unpaved road'),'<path d="M1 9H41" stroke="#d6b787" stroke-width="6"/><path d="M1 9H41" stroke="#987756" stroke-width="3"/>')+
 line(t('Протоптанная тропа','Well-worn trail'),'<path d="M1 13Q12 2 21 9T41 5" stroke="#ffce87" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="6 4"/>')+
 line(t('Узкая тропа','Narrow trail'),'<path d="M1 13Q12 2 21 9T41 5" stroke="#e0ebc9" stroke-width="1.25" stroke-linecap="round" stroke-dasharray="2.2 3.5"/>')+
 line(t('Следы на льду','Tracks on ice'),'<rect x="1" y="1" width="40" height="16" rx="3" fill="#6ba6c2"/><path d="M5 13Q14 5 23 9T37 5" stroke="#0c2731" stroke-width="4" stroke-linecap="round" stroke-dasharray="4.3 6"/><path d="M5 13Q14 5 23 9T37 5" stroke="#ffb25f" stroke-width="2.1" stroke-linecap="round" stroke-dasharray="4.3 6"/>')+
 note(t('Следы показывают путь по льду. Его прочность нужно проверять в игре.','Tracks show a route across the ice. Check the ice strength in the game.'))+
 line(passName(1),'<path d="M1 9H41" stroke="#424c4c" stroke-width="13"/><path d="M1 9H41" stroke="#c48657" stroke-width="12" stroke-dasharray="2.5 4"/><path d="M1 6H41M1 12H41" stroke="#11232b" stroke-width="3"/><path d="M1 6H41M1 12H41" stroke="#edf1dc" stroke-width="1.3"/>')+
 line(t('Автомобильный мост','Road bridge'),'<path d="M1 9H41" stroke="#b48560" stroke-width="16"/><path d="M1 9H41" stroke="#19282d" stroke-width="14" stroke-dasharray="1 6"/><path d="M1 9H41" stroke="#e8e4ce" stroke-width="10"/><path d="M1 9H41" stroke="#445a60" stroke-width="8"/>')+
 line(t('Железнодорожный мост','Railway bridge'),'<path d="M1 9H41" stroke="#a9573e" stroke-width="16"/><path d="M1 9H41" stroke="#0f212a" stroke-width="15" stroke-dasharray="1 6"/><path d="M1 9H41" stroke="#364645" stroke-width="11"/><path d="M1 9H41" stroke="#ce9367" stroke-width="10" stroke-dasharray="2 3"/><path d="M1 7H41 M1 11H41" stroke="#f4edd4" stroke-width="1.25"/>')+
 line(t('Пешеходный мост или настил','Footbridge or boardwalk'),'<path d="M1 9H41" stroke="#d7bb93" stroke-width="10"/><path d="M1 9H41" stroke="#48372d" stroke-width="8"/><path d="M1 9H41" stroke="#c39763" stroke-width="7" stroke-dasharray="3 1"/><path d="M1 9H41" stroke="#efe2c9" stroke-width="13" stroke-dasharray="1 12"/>')+
 note(t('Камни в конце дороги могут обозначать завал или обрыв. Некоторые мосты разрушены.','Rocks at the end of a road can mark a blockage or a drop. Some bridges are out.'))+
 title(t('Рельеф и вода','Terrain and water'))+
 line(t('Лёд','Frozen surface'),'<path d="M1 2H41V16H1Z" fill="#579ab2"/><path d="M1 3H41M1 15H41" stroke="#aadce1"/><path d="M4 10L18 7M14 12L34 8M28 6L38 4" stroke="#e5fcff" stroke-width="1.3"/>')+
 line(t('Слабый лёд','Weak ice'),'<path d="M1 2H41V16H1Z" fill="#2c6270"/><path d="M1 3H41M5 3L12 8L9 11L17 16M9 11L2 13M24 3L33 8L30 12L37 16M30 12L21 14" stroke="#ffd489" stroke-width="1.4"/>')+
 (region===17?line(t('Токсичная вода','Toxic water'),'<path d="M1 2H41V16H1Z" fill="#627839"/><path d="M3 9Q13 4 21 9T39 9M6 13H14M27 5H35" stroke="#e0e98f" stroke-width="1.5"/>'):'')+
 line(t('Открытая вода','Open water'),'<path d="M1 2H41V16H1Z" fill="#124462"/><path d="M4 7Q8 3 12 7T20 7T28 7T36 7M10 12Q14 8 18 12T26 12T34 12" stroke="#9cd8ec" stroke-width="1.35"/>')+
 note(region===3&&mode==='detail'?t('На этой карте озеро, пруд, ручей, река и водохранилище показаны замёрзшими.','The lake, pond, creek, river and reservoir are shown frozen on this map.'):
 region===4&&mode==='detail'?t('Жёлтые трещины отмечают слабый лёд. Граница у моря приблизительная. Следите за предупреждением в игре.','Yellow cracks mark weak ice. The sea ice edge is approximate. Watch for in-game warnings.'):
 t('Слабый лёд и открытая вода выделены только там, где известны их границы. Следите за предупреждениями в игре.','Only marked areas distinguish weak ice and open water. Watch for in-game warnings.'))+
 line(t('Водопад','Waterfall'),'<path d="M1 6L10 2L22 4L30 2L41 6L33 13L9 14Z" fill="#46646c"/><path d="M13 3H28L30 14L21 17L11 13Z" fill="#63afbf"/><path d="M12 3H29M15 4L14 12M19 4V14M23 4L24 11M27 4L29 13M12 13L16 11L21 14L26 12L30 13" stroke="#e4faff" stroke-width="1.5"/>')+
 line(t('Поваленное дерево','Fallen tree'),'<path d="M3 13L38 4M13 10L22 12M17 9L21 3M24 7L33 10M8 11L10 5" stroke="#9c6647" stroke-width="3"/><path d="M3 12L38 3" stroke="#dadfcf" stroke-width="1.3"/>')+
 line(t('Камнепад','Rockfall'),'<path d="M2 12L8 6L13 7L15 14L8 16ZM12 9L19 2L25 3L29 10L22 13ZM28 14L34 7L40 10L39 16Z" fill="#75878a" stroke="#0a222c"/><path d="M4 10L9 6L13 7L8 8ZM15 7L19 2L25 3L19 5ZM29 13L34 7L39 10L34 9Z" fill="#dfebe4"/>')+
 line(t('Линии рельефа','Terrain contours'),'<path d="M1 14Q6 16 11 11T28 9T41 5 M1 9Q5 11 10 6T25 4T38 1" stroke="#90b4a9" stroke-width="1.25" fill="none"/><path d="M15 16Q17 12 26 14T42 10" stroke="#537b7e" stroke-width="2.15" fill="none"/>')+
 line(t('Скалы и обрывы','Cliffs and rock faces'),'<path d="M1 9Q13 1 23 5T41 6L41 12Q30 16 22 12T2 15Z" fill="#526f78"/><path d="M2 9Q13 1 23 5T41 6M4 8l2 6m2-8 2 6m3-8 1 6m4-6v8m5-7-2 6m7-5-2 8m7-7v6m4-6 2 5" stroke="#a3c9c7" stroke-width="1.3"/>')+
 note(t('Линии и оттенки показывают перепады высот. Штриховка обозначает край скалы. По рисунку нельзя определить точную высоту или безопасный путь.','Lines and shading show relative elevation. Hatching marks the cliff edge. Exact heights and safe routes cannot be read from these lines.'));
 const links=title(t('Переходы между регионами','Regional connections'))+
 [0,2,3,4].map(i=>sample(passName(i),swatch(i))).join('')+
 note(t('На карте мира линии соединяют выходы из регионов. На карте региона пунктир обозначает тропу.','On the world map, lines connect region exits. On a regional map, dashes mark a trail.'));
 return '<section class="mapKey">'+(mode==='world'?links+surfaceKey:surfaceKey+links)+'</section>';
}
function tutorial(key){
 const media={
 transfer:[t('Перенос журнала','Transfer a journal'),(lang===2?'assets/transfer-es.gif':t('assets/transfer-ru.gif','assets/transfer-en.gif')),[
  t('На первом устройстве откройте «Журнал» и нажмите «Экспорт». Браузер скачает файл BPS-MAPS с датой и расширением .json.','On your first device, open Journal and select Export. The browser downloads a dated BPS-MAPS .json file.'),
  t('Скопируйте этот файл на другое устройство. В нём все прохождения, личные метки, найденные вещи, записи, запасы и наборы фильтров. Сохранений самой игры в нём нет.','Transfer that file to the other device. It includes all your runs, personal pins, finds, notes, supplies and filter sets. Game saves are separate.'),
  t('Откройте карту на втором устройстве. В «Журнале» нажмите «Импорт», выберите .json и проверьте число прохождений.','Open the map on your second device. In Journal, select Import, choose the .json and review the number of runs.'),
  t('Нажмите «Добавить». Старые записи останутся. Повторный импорт создаст копии. Лимит журнала — 30 прохождений.','Choose Add. Existing entries stay intact. Importing twice creates copies. The limit is 30 runs.')]],
 search:[t('Поиск и фильтры','Search and filters'),(lang===2?'assets/search-es.gif':t('assets/search-ru.gif','assets/search-en.gif')),[
  t('Нажмите лупу или откройте панель фильтров. Введите название региона или предмета.','Select the magnifier or open the filters panel. Type a region or item name.'),
  t('Нажмите на регион, чтобы открыть его без спойлеров. Для показа всех меток выберите регион через «Все метки» или подтвердите показ в самом регионе. Пока вы в нём, эта же кнопка скрывает и возвращает метки. Кнопка с глазом управляет названиями мест.','Select a region to explore without spoilers. Use All pins on the world map to pick a region, or confirm inside a region. Use the same button to hide and restore pins during this visit. The eye controls place labels.'),
  t('Для возврата нажмите логотип BPS MAPS.','Use the BPS MAPS logo to return.')]],
 finds:[t('Как записать находки','Recording finds'),(lang===2?'assets/finds-es.gif':t('assets/finds-ru.gif','assets/finds-en.gif')),[
  ['В панели фильтров откройте «Строения» и нажмите «Планы и фото». Выберите объект и нужный этаж.','In the filters panel, open Buildings and select Plans and photos. Choose a place and a floor.','En el panel de filtros, abre Edificios y selecciona Planos y fotos. Elige un lugar y una planta.'][lang],
  t('В разделе «Мои находки» введите название, количество и нажмите «Добавить». Отдельные продукты записывайте разными строками.','Under My finds enter a name and quantity and press Add. Keep different foods on separate lines.'),
  t('Кнопки плюс и минус меняют количество. Нажмите на название в карточке, чтобы его изменить. Общий список находится в журнале.','Use plus and minus to change quantities. Select the name on the site card to edit it. See all finds in Journal.')]]
 };
 const [name,src,steps]=media[key];
 dialog(name,`<div class="demobox"><img id="demo" alt="${name}" src="${src}"><canvas id="still" hidden></canvas></div>${btn('pauseDemo',null,t('Приостановить','Pause'),'link pauseDemo')}
 <ol class="guide">${steps.map(s=>`<li>${s}</li>`).join('')}</ol>`+
 (key==='transfer'?`<div class="split">${btn('export','save',t('Экспорт','Export'),'secondary')}${btn('import','upload',t('Импорт','Import'),'secondary')}</div>`:'')+
 btn('info','back',t('О карте','About the map'),'link'));
 const im=$('demo'),c=$('still'),toggle=document.querySelector('[data-a=pauseDemo]');
 toggle.onclick=()=>{
  if(!im.complete||!im.naturalWidth)return;
  if(!im.hidden){c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0)}
  im.hidden=!im.hidden;c.hidden=!im.hidden;toggle.textContent=im.hidden?t('Продолжить','Resume'):t('Приостановить','Pause');
 };
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)im.onload=()=>toggle.click();
}


