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
 `<div class="calling"><img src="assets/explorer.webp" width="79" height="79" alt="BPS MAPS"><div><strong>THE LONG DARK</strong><small>BPS MAPS · v2.0.0 beta</small>${link('https://github.com/btwProjectStudio','fatalist_btw / btw Project Studio')}</div></div>`+
 note(t('На карте 28 регионов и переходных зон. Нажмите «Остров Анна», чтобы приблизить порт и шесть участков пути. Откройте участок по его названию или контуру. Карты участков схематичны. В маршрутах можно отключить трос. Esc возвращает к карте мира. Ваши заметки, метки и находки сохранятся.','Explore 28 regions and connecting zones. Select Anna Island to zoom to the port and six track sections. Select a title or a region outline to explore it. Section maps are schematic. You can exclude the rope climb in route options. Esc returns to the world map. Your notes, pins and finds stay saved.'))+
 `<div class="split">${btn('legend','list',t('Обозначения','Legend'),'secondary')}${btn('theme',day?'moon':'sun',t('Тема','Theme'),'secondary')}</div>`+
 row('timing',ico('timing'),t('Проверить плавность','Check smoothness'),ico('next'))+
 railButton()+title(t('Быстрый старт','Quick start'))+
 row('tutorial:search',ico('search'),t('Найти регион и метки','Find a region and pins'),ico('next'))+
 row('tutorial:finds',ico('bag'),t('Записать находки','Log your finds'),ico('next'))+
 row('buildings',glyph(14,18),t('Планы этажей и мои фото','Floor plans and my photos'),ico('next'))+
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
function legend(){
 const names=[0,1,2,3,4].map(passName);
 const marks=[['flag','Именной ориентир','Named landmark'],['cave','Вход в пещеру или шахту','Cave or mine entrance'],['cabin','Строение','Building'],['church','Церковь','Church'],['beacon','Маяк','Lighthouse'],['depot','Склад, гараж или сарай','Warehouse, garage or barn'],['trailer','Вагончик','Trailer'],['bunker','Бункер','Bunker'],['fishHut','Рыбацкий домик','Ice fishing hut'],['ruins','Разрушенное строение','Ruined structure'],['tower','Вышка','Tower'],['rail','Железная дорога','Railway'],['power','Электростанция или плотина','Power plant or dam'],['water','Водоём','Water'],['cross','Могила или мемориал','Grave or memorial'],['tree','Лес или бурелом','Forest or deadfall'],
 ["bridge", "Мост или эстакада", "Bridge or trestle"],
 ["blind", "Охотничья засидка", "Hunting blind"],
 ["steps", "Верхний этаж", "Upper floor"],
 ["cellar", "Подвал", "Basement"],
 ["ship", "Судно", "Ship"],
 ["firepit", "Сигнальный костёр", "Signal fire"],
 ["crash", "Место крушения или обломки", "Crash or wreckage"],
 ["peak", "Вершина или скала", "Peak or crag"],
 ["overlook", "Смотровая площадка", "Viewpoint"],
 ["path", "Ориентир на тропе", "Trail landmark"],
 ["camp", "Лагерь или стоянка", "Camp or rest area"],
 ["group", "Группа построек", "Group of buildings"],
 ["factory", "Промышленное здание", "Industrial building"],
 ["pier", "Причал", "Pier"],
 ["sign", "Путевой ориентир или подсказка", "Waypoint or clue"],
 ["vehicle", "Транспорт", "Vehicle"],
 ["room", "Помещение", "Room"],
 ["office", "Общественное или служебное здание", "Public or service building"]];
 dialog(t('Условные обозначения','Legend'),(lakeLocal()?lakeWorksLegend():regionalLocal()?regionalLegend():'')+title(t('Переходы между регионами','Regional connections'))+
 names.map((s,i)=>s&&`<div class="row sample">${swatch(i)}${s}</div>`).join('')+
 note(t('Тёмная штриховка показывает скалы на схеме. Высоты, крутизна и проходимость склонов не измерены. Пунктир на карте мира связывает выходы регионов.','Hatching indicates rock on the schematic. Elevation, slope and walkability are unmeasured. Dashes on the world map connect regional exits.'))+
 (lakeLocal()?note(t('Деления рамки соответствуют координатам X и Y на карте. Подписи местности и пунктирные тропы видны всегда. Глазок управляет дополнительными названиями. Тропы и рельеф показаны схематично.','The frame uses the map’s X and Y coordinates. Map lettering and dashed trails stay visible. The eye toggles extra names. Trails and terrain are illustrative.')):'')+
 title(t('Покрытие и вода','Surfaces and water'))+
 [[t('Дорога с обочинами','Road with shoulders'),'<path d="M1 8H39" stroke="#b9c9b8" stroke-width="8"/><path d="M1 8H39" stroke="#5f7573" stroke-width="5"/>'],
 [t('Грунтовая дорога','Unpaved road'),'<path d="M1 8H39" stroke="#b2bca5" stroke-width="6"/><path d="M1 8H39" stroke="#707969" stroke-width="3"/>'],
 [t('Тропа на схеме','Mapped trail'),'<path d="M1 8H39" stroke="#eed5a5" stroke-width="2.5" stroke-dasharray="4 4"/>'],
 [t('Мост или эстакада','Bridge or trestle'),'<path d="M1 8H39" stroke="#cdad84" stroke-width="14"/><path d="M1 8H39" stroke="#755f4e" stroke-width="11"/><path d="M1 8H39" stroke="#b9c9b8" stroke-width="8"/><path d="M1 8H39" stroke="#5f7573" stroke-width="5"/>'],
 [t('Река, ручей или озеро','River, stream or lake'),'<path d="M1 6Q10 1 20 6T39 6V12Q30 17 20 12T1 12Z" stroke="#74cbda" fill="#3185a0"/>']].map(([label,d])=>`<div class="row sample"><svg viewBox="0 0 40 16" width="40" height="16">${d}</svg>${label}</div>`).join('')+
 note(t('Пунктир на листе региона показывает тропу. Камни у края дороги обозначают завал или обрыв. Изгибы и длина пролётов условны. Не каждый мост проходим.','Dashes on regional sheets mark trails. Rocks at road ends indicate debris or a break. Bends and span lengths are approximate. Some bridges are impassable.'))+
 (mode==='detail'&&annaKeys.includes(region)?title(railTitle())+
 islandSymbols.map(([sign,ru,en])=>`<div class="row">${glyph(sign==='cylinder'?34:39,24,sign)}${t(ru,en)}</div>`).join(''):'')+
 '<div class="row">'+glyph(39,24,'passage')+t('Переходная пещера на схеме','Cave link on the map')+'</div>'+
 '<div class="row">'+glyph(24,24,'unlocated')+t('Запись без точной позиции','Record with no exact location')+'</div>'+
 note(t('Число на здании открывает группу меток. Наведите мышь на крышу, чтобы увидеть список. Пометка «Рядом» не подтверждает наличие предмета внутри.','A number on a building opens a pin group. Hover over the roof for a list. A Nearby entry does not confirm the item is indoors.'))+
 title(t('Ориентиры','Landmarks'))+
 marks.map(([id,a,b])=>`<div class="row"><svg viewBox="-12 -12 24 24" width="26" height="26"><path d="${illustrations[id]}" fill="none" stroke="#94e9ce" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>${t(a,b)}</div>`).join('')+
 note(t('Число под названием региона показывает количество меток. Нажмите на значок с числом, чтобы выбрать одну из соседних меток.','The number below a region name counts pins. Select a numbered symbol to see the pins grouped there.'))+
 A.groups.map(([n,ids])=>title(localized(n)||n[0])+ids.map(j=>`<div class="row">${glyph(j,24)}${typeOf(j)}</div>`).join('')).join(''));
 if(lakeLocal()||regionalLocal())lakeKeyIcons();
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
  t('Откройте «Здания и пещеры» и выберите объект. Если есть этажи, переключитесь на нужный.','Open Sites & caves and pick a place. Choose the floor if available.'),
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

