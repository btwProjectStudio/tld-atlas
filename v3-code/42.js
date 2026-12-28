
'use strict';
// A field guide to confirmed search areas. This is a diagram of fixtures,
// not a game asset or a reconstruction of a specific interior.
const inspection={
 turbine:['Турбины','Turbines','Осмотрите проход вдоль турбин и лестницу к верхнему настилу.','Check the passage beside the turbines and the steps to the catwalk.'],
 door:['Выход к реке','River exit','Снаружи дверь не открыть. Для возврата найдите окно.','The door cannot be opened from outside. Find the window to return.'],
 window:['Окно','Window','Окно служит обратным входом с уступа плотины.','The window is the return entrance from the dam ledge.'],
 25:['Кровать','Bed','Проверьте край матраса, подушку и пол у стены.','Check the mattress edges, pillow and floor alongside the wall.'],
 26:['Печь','Stove','Осмотрите полку у печи и пространство за ней.','Examine the shelf by the stove and the space behind it.'],
 28:['Верстак','Workbench','Проверьте рабочую поверхность, ящик и нижнюю полку.','Check the worktop, drawer and lower shelf.'],
 29:['Сейф','Safe','Осмотрите сейф. Содержимое зависит от прохождения.','Inspect the safe. Contents vary between runs.'],
 79:['Горн','Forge','Подготовьте уголь, металлолом и тяжёлый молот.','Bring coal, scrap metal and a heavy hammer.'],
 80:['Верстак','Ammo bench','Осмотрите рабочую зону для изготовления патронов.','Inspect the ammunition crafting station.'],
 81:['Станок','Mill','Для работы станка нужно электричество во время сияния.','The milling machine needs power during an aurora.'],
 counter:['Стойка','Counter','Загляните под столешницу и за полку рядом со стойкой.','Look below the counter and behind the nearby shelf.'],
 shelves:['Полки','Shelves','Проверьте верхнюю полку и просвет между стеной и мебелью.','Check the top shelf and the gap between the furniture and the wall.'],
 chest:['Ящики','Crates','Осмотрите промежутки между ящиками.','Look between the crates.'],
 locker:['Шкаф','Locker','Проверьте нижнюю часть шкафа.','Check the bottom of the locker.'],
 table:['Стол','Table','Осмотрите столешницу и пол под столом.','Inspect the tabletop and look underneath.'],
 board:['Объявления','Noticeboard','Проверьте записки на доске объявлений.','Look over the papers on the noticeboard.']
};
const fixtures={
 turbine:'<path class="steel" d="M7 64V28H86V64ZM16 28V12H75V28M4 65H89V70H4Z"/><ellipse cx="46" cy="12" rx="30" ry="12"/><path d="M20 33V59M33 33V59M46 33V59M59 33V59M72 33V59"/>',
 door:'<path class="wood" d="M18 69V-9H75V69H18Z"/><path d="M25 67V-1H68V67M55 35H64M3 70H89"/>',
 window:'<path class="pale" d="M8 3H84V65H8Z"/><path d="M16 10H76V56H16ZM46 10V56M16 33H76M3 66H89M29 33L24 42 39 45 37 56"/>',
 25:'<path class="wood" d="M3 9h6v62H3zM82 9h6v62h-6zM9 29h73v5H9zM9 61h73v5H9z"/><path class="pale" d="M9 23q25-4 73 0v6H9zM9 55q25-4 73 0v6H9zM12 22q3-9 19-1zM12 54q3-10 19-1z"/><path class="cloth" d="M34 22l44 1v11H38zM34 53h44v10H42z"/><path d="M66 12v60m10-60v60M66 18h10M66 30h10M66 42h10M66 54h10M66 66h10"/>',
 26:'<path d="M41 25V-29h10v54M39-18h14M39 2h14M27 58v12m33-12v12"/><path class="steel" d="M24 24h39l5 8v22l-5 8H24l-4-10V34zM18 22h52v5H18z"/><path d="M30 33h28v20H30zM53 43h10"/><path class="spark" d="M34 48l6-8 2 4 5-10 4 14z"/>',
 28:'<path class="wood" d="M2 32h87v7H2zM8 39h6v32H8zM76 39h6v32h-6zM14 60h62v5H14zM14 39h33v13H14z"/><path d="M26 44h7M59 32V11h6v21M52 11h20v6H52zM19 54h23v6H19z"/><path class="steel" d="M10 24h26v8H10zM15 24v-6h15v6M53 54h13v6H53z"/>',
 29:'<path class="steel" d="M13 16h60v54H13zM18 22h49v42H18z"/><circle cx="40" cy="43" r="13"/><circle cx="40" cy="43" r="7"/><path d="M40 43v-7m18 3v10M11 28v8m0 14v8"/>',
 79:'<path class="stone" d="M9 70V24l18-14h7v-40h20v40h7l18 13v47z"/><path d="M9 32h70M9 23h70M9 42h13M68 42h11M9 55h13m46 0h11M27 34v-9m32 9v-9M22 69V52a22 18 0 0 1 44 0v17z"/><path class="spark" d="M29 61l7-15 6 8 8-14 3 10 5 11Z"/>',
 counter:'<path class="wood" d="M4 31h82v6H4zM10 37h70v33H10zM10 53h70M30 37v33M60 37v33"/><path class="steel" d="M22 30V17h18l7 13zM60 21h10v9H60z"/><path d="M26 21h10M38 42h14"/>',
 shelves:'<path class="wood" d="M11 4h6v67h-6zM74 4h6v67h-6zM17 7h57v4H17zM17 26h57v4H17zM17 45h57v4H17zM17 65h57v4H17z"/><path class="steel" d="M21 15h12v10H21zM36 17h8v8h-8zM51 34h17v10H51zM29 55h21v9H29z"/>',
 chest:'<path class="wood" d="M4 40h43v30H4zM47 48h36v22H47zM10 12h32v28H10z"/><path d="M6 42l39 26M6 68l39-26m5 8 31 18M50 68l31-18M12 14l28 24M12 38l28-24"/>',
 locker:'<path class="steel" d="M16 5h58v65H16zM45 6v63M22 13h16M22 18h16M22 23h16M51 13h16M51 18h16M51 23h16M38 35v7m28-7v7"/>',
 table:'<path class="wood" d="M4 33h82v6H4zM12 39h6v32h-6zM72 39h6v32h-6z"/><path class="pale" d="M31 29h27v4H31z"/><path d="M63 32l7-16h6M62 15l9-10 9 10z"/>',
 board:'<path class="wood" d="M1 7h89v51H1z"/><path class="pale" d="M9 13l18 2-1 22-18-2zM37 20h15v27H37zM58 14h22v20H58z"/><path d="M13 19h8m-8 5h8M42 25h5M63 21h12m-12 5h12"/>'
};
fixtures[80]=fixtures[28];fixtures[81]='<path class="steel" d="M10 64h70v6H10zM15 11h44v11H31v38H15zM45 22h14v11H45zM34 42h44v6H34zM49 48h10v15H49z"/><path d="M52 33v6M69 51h8v7h-8z"/>';
const extraStations={
 '166.entrance':['table','locker'],'165.entrance':['table','locker'],
 '166.machine':['turbine'],'165.machine':['turbine'],
 '166.bench':['shelves'],'165.bench':['shelves'],
 '166.spillway':['door','window'],'168.site':['locker','table'],
 '390.site':['locker'],'325.cellar':['shelves','locker'],
 
 '118.office':['table','counter','shelves'],'118.vault':['locker'],'130.store':['counter','shelves'],
 '119.lower':['table'],'126.kitchen':['table','counter'],'119.upper':['chest'],'126.cabin':['chest'],
 '93.lower':['table'],'93.upper':['chest'],'324.upper':['chest'],'329.upper':['chest'],
 '324.cellar':['shelves','locker'],'329.cellar':['shelves','locker'],'372.store':['shelves','counter'],'344.kitchen':['counter'],
 '399.main':['table'],'410.main':['shelves'],'402.main':['chest'],'628.main':['table'],'22.main':['shelves'],
 '181.lower':['counter'],'181.upper':['chest','table','locker'],'192.main':['shelves'],'196.main':['shelves'],
 '344.office':['table'],'71.upper':['shelves'],'93.cellar':['shelves'],'229.lounge':['table'],
 '398.main':['board'],'298.main':['table'],'68.site':['shelves','table'],'229.shop':['locker'],
 '390.upper':['shelves'],'390.lower':['chest'],'324.lower':['table'],'329.lower':['table']
};
// Keep names in sync with siteLoot. Player reports give search hints only.
function recipeTip(id,ru,en){
 const names=recipeSites[id];
 return [names[0]+' (DLC). '+ru,names[1]+' (DLC). '+en];
}
const fieldTips={
 '22.yard.28':['Осмотрите верстак снаружи рядом с бочкой.','Look outside by the barrel for a workbench.'],
 '399.main.table':['Осмотрите стол у печи и пол под ним.','Check the table by the stove and the floor beneath it.'],
 '410.main.25':recipeTip(410,'В уцелевшей хижине осмотрите спальню. Игроки находили рецепт в углу комнаты.','Check the bedroom in the intact cabin. Players found the recipe in a corner of the room.'),
 '181.lower.counter':['Игроки находили лупу за книжной полкой и под стойкой. Данные прежних сборок.','Older player reports place a lens behind the bookshelf or below the counter.'],
 '181.upper.25':['В старых прохождениях лупу находили под кроватью у печи.','Older runs recorded a magnifying lens beneath the bed near the stove.'],
 '181.upper.chest':['Проверьте пространство между ящиками и стеной у стола.','Check the gap between the crates and the wall beside the table.'],
 '196.main.shelves':['Поищите лупу на полках и в щели за креслом.','Look for a magnifying lens on the shelves and behind the armchair.'],
 '344.office.table':recipeTip(344,'В кабинете общинного зала игроки находили рецепт на письменном столе.','Players found the recipe on the desk in the Community Hall office.'),
 '71.upper.shelves':recipeTip(71,'На кухне второго этажа игроки находили рецепт на полке под микроволновкой.','Players found the recipe on the shelf below the microwave in the upstairs kitchen.'),
 '93.cellar.shelves':recipeTip(93,'В подвале найдите стеллаж с овощами рядом с контейнером. Игроки находили рецепт наверху стеллажа.','Find the vegetable rack beside the storage bin in the basement. Players found the recipe on top of the rack.'),
 '229.lounge.table':recipeTip(229,'В мастерской консервного завода игроки находили рецепт на столе в комнате отдыха.','Players found the recipe on the break room table in the cannery workshop.'),
 '298.main.table':recipeTip(298,'В Приюте бригадира игроки находили рецепт на столе.','Players found the recipe on the table at Foreman’s Retreat.'),
 '68.site.shelves':['На «Незваном госте» здесь отмечены спички. Проверьте и стол.','Interloper reports include matches here. Check the desk as well.'],
 '229.shop.locker':['На «Незваном госте» спички находили в шкафчике без дверцы.','Interloper players have found matches inside a locker with no door.'],
 '292.mine.28':['В шахте ищите технический рюкзак и кошки рядом с рабочей зоной.','Look for the technical backpack and crampons near the working area in the mine.']
};
fieldTips['192.main.shelves']=fieldTips['196.main.shelves'];
// The noticeboard is documented. Keep community suggestions at building level.
const buildingTips={
 l398:recipeTip(398,'Рецепт находили на доске объявлений в маяке. Игроки также советуют осмотреть ступени и заглянуть под шкафчик. Этаж не подтверждён.','Players found the recipe on the lighthouse noticeboard. They also suggest checking the steps and looking under a locker. The floor is unconfirmed.')
};
const supplementaryStops={};
function stationList(p,zone){
 const key=p.id.slice(1)+'.'+zone.key;
 return [...(samplePlans[p.id]?.points.map(q=>q.id)||extraStations[key]||[]),...zone.fixed,...(supplementaryStops[key]||[])].sort((a,b)=>!!fieldTips[key+'.'+b]-!!fieldTips[key+'.'+a]);
}
function stopNumber(p,zone,id){return run().level+':'+p.id+':'+zone.key+':'+id}
const stopChecks=(p,zone,ids)=>ids.map(id=>run().stops.includes(stopNumber(p,zone,id)));
function nextStopState(checked,current){
 // Start after the selected stop and never loop back to it.
 for(let step=1;step<checked.length;step++){
  const index=(current+step)%checked.length;
  if(!checked[index])return {index,text:t('Следующая','Next'),label:t('Следующая непроверенная точка в этой зоне','Next unchecked stop in this area')};
 }
 return checked[current]
  ?{index:-1,text:t('Все проверены','All checked'),label:t('Все точки в этой зоне проверены','All stops in this area are checked')}
  :{index:-1,text:t('Осталась одна','One left'),label:t('Осталась одна точка, она уже выбрана','One stop left, already selected')};
}
function nextStop(){
 const target=$('roomSlot');if(!target||!viewing)return;
 const zone=currentZone(),ids=stationList(viewing,zone);
 const current=Math.max(0,ids.findIndex(id=>String(id)===target.dataset.stop));
 const {index}=nextStopState(stopChecks(viewing,zone,ids),current);
 if(index>=0)inspectFixture(index);
}
function stopTip(p,zone,id){
 const record=typeof reportAt==='function'&&reportAt(p,zone,id);
 return record?.detail||fieldTips[p.id.slice(1)+'.'+zone.key+'.'+id]||inspection[id].slice(2);
}
function room(p,zone,current=0){
 const ids=stationList(p,zone);if(!ids.length)return '';
 const selected=ids[current],tip=stopTip(p,zone,selected);
 const checked=stopChecks(p,zone,ids),next=nextStopState(checked,current);
 return (typeof smallPlate==='function'&&(!mobile()||p.id==='l394')&&smallPlate(p,zone,current,ids,checked)||floorDrawing(p,zone,selected,ids,checked))+`<div class="room">
 <div aria-live="polite">${note(localized(tip))}</div><div class="stopActions">${btn('checkStop','check',t('Проверил · ','Checked · ')+localized(inspection[selected]),checked[current]?'active':'secondary',`aria-pressed="${checked[current]}"`)}
 ${btn('nextStop',null,next.text,'secondary',`title="${next.label}" aria-label="${next.label}"${next.index<0?' disabled':''}`)}
 <small aria-live="polite">${stopCount(checked)}</small></div>
 <div class="segments stations">${ids.map((id,i)=>chips('fixture:'+i,`<svg viewBox="-4 -30 100 106" aria-hidden="true"><g class="fixture">${fixtures[id]}</g></svg>`+(guideOf(p,zone)?(i+1)+' · ':'')+localized(inspection[id])+`<span class="stopTick" ${checked[i]?'':'hidden'}>✓</span>`,current===i)).join('')}</div>
</div>`+(buildingTips[p.id]?note(localized(buildingTips[p.id])):'');
}
const stopCount=flags=>t('Проверено','Checked')+' · '+flags.filter(Boolean).length+' / '+flags.length;
function currentZone(){return profiles[viewing.id]?.layout[floorIndex]||{key:'site',fixed:[]}}
function inspectFixture(i){
 const area=currentZone(),target=$('roomSlot'),ids=stationList(viewing,area),id=ids[i];
 if(!target||id===undefined)return;
 target.dataset.stop=selectedStop=String(id);
 for(const button of target.querySelectorAll('[data-a^="fixture:"]')){
  const on=button.dataset.a==='fixture:'+i;
  button.setAttribute('aria-pressed',String(on));
  button.classList.toggle(button.classList.contains('node')?'here':'active',on);
 }
 for(const path of target.querySelectorAll('[data-part]')){
  const on=+path.dataset.part===i;
  path.setAttribute('stroke',on?'#85ffde':'#f3c27b');path.setAttribute('fill',on?'#287562':'#7b5736');
 }
 const hint=stopTip(viewing,area,id);
 target.querySelector('.room .note').textContent=localized(hint);
 const checked=stopChecks(viewing,area,ids),next=nextStopState(checked,i);
 const advance=target.querySelector('[data-a="nextStop"]');
 advance.disabled=next.index<0;
 advance.textContent=next.text;
 advance.title=next.label;
 advance.setAttribute('aria-label',next.label);
 const count=target.querySelector('.stopActions small'),summary=stopCount(checked);
 if(count.textContent!==summary)count.textContent=summary;
 const button=target.querySelector('[data-a="checkStop"]'),done=checked[i];
 button.className=done?'active':'secondary';
 button.setAttribute('aria-pressed',String(done));
 button.lastChild.textContent=t('Проверил · ','Checked · ')+localized(inspection[id]);
 if($('findSlot'))syncURL();
}
function checkStop(){
 const target=$('roomSlot');if(!target)return;
 const zone=currentZone(),ids=stationList(viewing,zone),i=Math.max(0,ids.findIndex(id=>String(id)===target.dataset.stop));
 const record=run(),key=stopNumber(viewing,zone,ids[i]),was=record.stops.indexOf(key);
 if(was>=0)record.stops.splice(was,1);else record.stops.push(key);
 target.querySelectorAll('.stopTick')[i].hidden=was>=0;
 target.querySelector('.node[data-a="fixture:'+i+'"]')?.classList.toggle('visitedStop',was<0);
 inspectFixture(i);commit();
}
async function copySite(){
 const url=new URL(location.protocol==='file:'?'https://btwprojectstudio.github.io/tld-atlas/':new URL('./',location.href));
 url.search=new URLSearchParams({region:A.slugs[viewing.k],lang:languageCode(),point:viewing.id,site:viewing.id,floor:String(floorIndex)});
 if($('roomSlot')?.dataset.stop)url.searchParams.set('stop',$('roomSlot').dataset.stop);
 const button=document.querySelector('[data-a="site-copy"]');
 try{
  await navigator.clipboard.writeText(url.href);
  if(button?.isConnected){button.innerHTML=ico('check');setTimeout(()=>button.innerHTML=ico('share'),2500)}
 }catch{
  const existing=$('address');
  const input=existing||document.createElement('input');input.id='address';input.value=url.href;input.readOnly=true;
  if(!existing)$('dialog').querySelector('.insideTop').after(input);
  input.focus();input.select();
 }
}


// Distinguish a known arrangement from an illustrative search diagram.
// Never derive fixed equipment or spawn rates from a diagram.
Object.assign(zones,{
 lantern:['Фонарь и галерея','Lantern & gallery'],landing:['Площадка','Landing'],level1:['Уровень 1','Level 1'],level2:['Уровень 2','Level 2'],level3:['Уровень 3','Level 3'],
 approach:['Подход','Approach'],pier:['Причал','Pier'],roof:['Крыша','Roof'],radio:['Рубка','Radio room'],hatch:['Люк','Hatch'],platform:['Платформа','Platform']
});
function marker(key,ru,en,a,b,path,icon){
 inspection[key]=[ru,en,a,b];
 overhead[key]=path;
 fixtures[key]=fixtures[icon]||`<path transform="translate(46 32) scale(1.65)" class="steel" d="${path}"/>`;
}
marker('hole','Лунка','Fishing hole','Разбейте лёд подходящим инструментом. Снасти удобнее подготовить заранее.','Break the ice with a suitable tool. Prepare your tackle beforehand.','M-19 0a19 16 0 1 0 38 0a19 16 0 1 0-38 0M-12 0l6-3 6 3 6-3 6 3');
marker('steps','Лестница','Stairs','Осмотрите ступеньки и площадку перед переходом на следующий уровень.','Check the steps and landing before changing levels.','M-21-19H21V19H-21ZM-12-19V19M-4-19V19M4-19V19M12-19V19');
marker('lift','Лифт','Lift','Проверьте указатель уровня и путь назад к кабине. Схема охватывает только площадку лифта.','Check the floor indicator and return path to the car. Only the lift landing is shown.','M-19-20H19V20H-19ZM0-19V20M-15 0l7-9 5 9M3 0l5 9 7-9');
marker('entry','Вход','Entrance','Осмотрите порог и обе стороны дверного проёма.','Check the threshold and both sides of the doorway.','M-20 14V-16H20V14M-12 14V-8H12V14','door');
marker('rim','Периметр','Perimeter','Обойдите строение по внешней стороне. Проверьте углы и просветы у стен.','Follow the outside wall. Inspect corners and gaps along the foundation.','M-21 11V-12H22V11M-15 11V-6H16V11');
marker('floor','Пол','Floor','Проверьте пол вдоль стен. В темноте подсветите углы.','Sweep the floor along the walls. Light the dark corners.','M-20-10H20V10H-20ZM-9-10V10M2-10V10M13-10V10');
marker('debris','Обломки','Debris','Посмотрите между досками и за уцелевшими опорами.','Look between the boards and behind any remaining supports.','M-21-6L17 12L20 6L-18-12ZM-16 8L14-12L18-7L-12 13Z');
marker('hatch','Люк','Hatch','Сверьте ориентиры у люка до спуска. Внизу осмотрите основание лестницы.','Check landmarks around the hatch before descending. Search the foot of the ladder.','M-19-18H19V18H-19ZM-12-18V18M12-18V18M-12-9H12M-12 2H12M-12 12H12');
marker('radio','Радио','Radio','Осмотрите приборную панель и поверхность рядом с аппаратурой.','Inspect the instrument panel and the area next to the equipment.','M-23-14H23V14H-23ZM-18-9H4V9H-18ZM10 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0');
marker('pews','Скамьи','Pews','Пройдите по центральному проходу и проверьте пол под рядами с обеих сторон.','Walk the aisle and look under the rows on both sides.','M-22-15H22V-9H-22ZM-22-3H22V3H-22ZM-22 9H22V15H-22Z');
marker('lamp','Фонарь','Lamp','Выйдите на галерею. Сверьте береговые ориентиры и обратный путь по мосткам.','Step onto the gallery. Check the shoreline and your return route over the bridges.','M-20 0a20 20 0 1 0 40 0a20 20 0 1 0-40 0M-12 0a12 12 0 1 0 24 0a12 12 0 1 0-24 0');
marker('cargo','Груз','Cargo','Проверьте обе половины грузовых контейнеров. Перед вскрытием оцените состояние ножовки.','Check both sides of cargo containers. Inspect your hacksaw condition before opening them.','M-25-14H25V14H-25ZM0-14V14M-20-8H-6V8H-20ZM6-8H20V8H6Z');
marker('aisle','Проход','Aisle','Проверьте обе стороны прохода и пространство за ближайшей перегородкой.','Search both sides of the aisle and behind the first partition.','M-19-16H-12V16H-19ZM12-16H19V16H12Z');
marker('sight','Обзор','View','Осмотрите подходы к укрытию перед выходом. Животные перемещаются.','Scan the approaches before leaving cover. Animals move.','M-18 12L-7-10H7L18 12H5L0 0L-5 12Z');
const typical=['Типовая схема · обстановка может отличаться','Example layout · furnishings can vary'];
const circuit=['Ориентиры для осмотра · расположение условное','Search landmarks · schematic positions'];
const exteriorScope=['Обход снаружи · без схемы интерьера','Exterior survey · interior not mapped'];
const schematic=['Схема по описаниям игроков','Based on player descriptions'];
const threshold='M143 197v-33a33 33 0 0 1 33 33 M59 19h40m136 0h44';
function drawArea(numbers,area,bounds,walls,props,kind=typical,tip=null,detail='',steps=''){
 for(const n of numbers){
  const id='l'+n;
  if(!profiles[id])define([n],area);
  const spec=profiles[id],key=n+'.'+area;
  if(area==='main'&&spec.layout.length===1&&spec.layout[0].key==='site'&&!floorGuides[n+'.site'])spec.layout[0].key=area;
  let zone=spec.layout.find(a=>a.key===area);
  if(!zone){zone={key:area,fixed:[]};spec.layout.push(zone)}
  floorGuide([n],area,bounds,walls,props,steps);
  const g=floorGuides[key];
  Object.assign(g,{kind,tip,detail});
  extraStations[key]=g.points.map(q=>q.id).filter(k=>!zone.fixed.includes(k));
 }
}
const smallShed='M137 179H47V35H292V179H181',longShed='M94 161H23V52H316V161H135';
const walkRound='M45 181V32H295V181H202M134 181H45';
const ladderRing='M132 190L66 130V74L128 18H210L274 74V130L211 190H169';
const tiers='M136 58H193V146H136Z M136 76H193M136 94H193M136 112H193M136 130H193';
// A four-step inspection loop. No measurement of furniture or entrances is implied.
const hutNote=['Номера задают порядок проверки. Отметьте, где в вашем прохождении можно согреться и порыбачить. Перед выходом проверьте, забрали ли снасти.','Use the numbers as a checklist. Note where you can warm up and fish in this run. Check your tackle before leaving.'];
drawArea([188,...Array.from({length:21},(_,i)=>495+i)],'main',
 'M62 27H278L315 64V150L278 187H62L25 150V64Z',
 'M121 61H206M250 85V129M206 153H121M82 129V85',
 '26,82,61 hole,250,61 shelves,250,153 chest,82,153',circuit,hutNote,
 'M193 54L206 61L193 68M243 116L250 129L257 116M134 146L121 153L134 160M75 98L82 85L89 98');
drawArea(cacheIDs,'main',square,'M119 19V81H21 M209 19V91H317 M119 137V198','hatch,68,158 floor,165,104 shelves,263,51 chest,258,155',typical,['Пустой и обжитой варианты различаются. Сначала осмотрите спуск, затем боковые ниши и дальнюю стену.','Stocked and abandoned variants differ. Search the ladder, side alcoves and far wall.'],'M25 42H115M25 60H115M226 115H315M226 125H315');
drawArea([167,172,355,356,362,363,366,387,392,217,223,226,254,257,66,77,673,46,240],'main',longShed,'M181 52V96 M181 141V161','locker,55,93 table,137,81 floor,205,127 25,274,94,90',typical,['У вагончиков с общей площадкой обходите каждый вход отдельно. Вариант со спальными местами.','Inspect each trailer entrance separately. This example shows a sleeping trailer.'],'M96 160V126A34 34 0 0 1 130 160 M206 69H247 M205 151H247');
drawArea([177,186,189,195,197,357,359,360,369,371,136,207,225,294,299,301,306,76,623,620,75,43],'main',smallShed,'M181 36V95M182 145V179','25,243,80,90 table,107,81 floor,159,137 chest,248,144',typical,['Для группы домиков показан один жилой вариант. Проверьте, какие двери доступны в вашем мире.','One inhabited example is shown for a group of cabins. Check which doors are accessible in your run.'],'M138 179v-33a33 33 0 0 1 33 33M56 116h54v56H56Z');
drawArea([364,374,376,128,600,30],'main',square,'M121 19V100H23 M201 198V135M201 91V19 M201 108H318','table,71,63 25,263,64 counter,80,154 locker,277,154 floor,159,121',typical,['Вариант жилого дома. Часть зданий может быть разрушена или закрыта. Этажность конкретного варианта не установлена.','Residential example. Some buildings can be ruined or locked. Storey count for this variant is unknown.'],threshold);
drawArea([373,375],'site',square,'M126 19V97H23 M188 19V96H318 M187 198V153','counter,68,65 table,247,60 floor,151,119 shelves,254,162',typical,['Нижний уровень дома на острове. Для готовки заранее присмотрите место снаружи.','Island house, lower level. Consider an outdoor cooking spot before settling in.'],threshold,upstairs);
drawArea([373,375],'upper',loft,'M139 23V105H25 M230 23V78 M230 128V181','25,83,62 locker,270,66 chest,273,145 floor,153,131',typical,null,'',upstairs);
drawArea([379,222],'site',smallShed,'M182 37V79 M181 125V178','25,240,74,90 floor,167,119 table,98,72',typical,['Посёлок. Схема для осмотра одного уцелевшего дома.','Settlement. Search guide for one surviving house.']);
drawArea([322,256,265],'main',hut,'M180 31V86 M212 180V135H283','25,227,71,90 table,122,104 shelves,240,156 floor,108,151',typical);
drawArea([55,453,535,542],'main','M142 189H69V21H270V189H181','M70 46H268M93 189V108 M247 189V108','shelves,123,66 floor,168,143 table,220,85',typical,['Пример узкой хижины. Начните с торцевой стены, затем проверьте низкие ниши под скатами.','Narrow cabin example. Start at the end wall, then inspect low recesses under the eaves.']);
drawArea([584,328,333,588,579,580,581,578,582,583,598,587,585,586,532,529,530,531,527,528],'main',square,'M99 19V141M243 19V141 M23 85H98M243 85H318','entry,159,180 aisle,169,94 floor,64,126 chest,283,50',typical,['Сначала определите, сохранилась ли крыша. Проверьте центральный проход, углы и оставшиеся ящики.','Check whether the roof survives. Inspect the middle aisle, corners and remaining crates.'],threshold);
drawArea([319,382,10],'cellar',square,'M117 20V111H22 M198 87H316 M199 134V196','shelves,64,51 locker,273,57 chest,256,153 floor,156,118',typical,null,'',upstairs);
drawArea([343,658],'store',square,'M103 106V148H23 M152 50V118M220 50V118','counter,58,125 shelves,185,69 aisle,254,112 floor,120,168',typical,null,'M118 51V117M180 50V117M286 36V129H301V36Z '+threshold);
drawArea([338,391,408],'site','M146 193H60V51H129V20H209V51H280V193H191','M78 83H145 M194 83H261 M78 110H145 M194 110H261 M78 140H145 M194 140H261','pews,109,111 aisle,170,130 floor,229,169 table,169,46',circuit,['В разрушенных церквях ориентируйтесь по уцелевшим рядам скамей и алтарной части.','In ruined churches use the surviving pews and chancel as landmarks.']);
drawArea([123],'office',square,'M22 97H162 M219 98H318 M213 20V60','counter,103,103 shelves,65,46 table,172,44 locker,275,56 floor,227,149',circuit,['Осмотрите зал у входа и обратную сторону почтовой стойки.','Check the public hall, then the back of the postal counter.'],threshold);
drawArea([577,567,612,613,690,549,550,551,552],'main',smallShed,'M171 36V91','table,98,74 locker,246,75 floor,187,127',typical);
drawArea([602,671,67,603,604,664,665,666,667,668,669,670],'site','M137 171H83V38H258V171H175','M84 56H257','steps,151,161 floor,117,105 sight,217,75',typical,['Площадка охотника. Сверьте обзор из укрытия и место спуска.','Hunter’s platform. Check sight lines from cover and locate the way down.']);
drawArea([557,558,556],'main','M40 172V38H300V172','M59 56H280','rim,73,88 floor,167,75 sight,237,146',circuit);

drawArea([334,215],'main',smallShed,'M49 105H118 M191 35V91','radio,124,62 table,238,63 locker,238,140 floor,112,143',circuit,['Проверьте пульт и записки рядом с ним. В Бледной бухте ищите код мастерской у вышки.','Check the console and papers nearby. At Bleak Inlet look for the workshop code by the tower.']);
drawArea([209],'site','M146 187H65V26H275V187H186','M65 110H129 M165 28V88','table,105,66 25,228,70,90 sight,227,144 steps,139,145',typical,['Проверьте помещение наверху и наружный настил перед спуском.','Inspect the cabin and outer platform before descending.']);
drawArea([68],'radio','M143 187H78L42 131V65L91 23H246L294 65V133L245 187H185','M65 89L115 51H228L271 89','radio,172,46 table,245,106 sight,88,96 steps,165,148',circuit,['У пульта сверьте расположение полосы и ангара.','From the console, identify the runway and hangar.']);
drawArea([69,82,547],'main',square,'M22 84H104V20 M146 20V87H244 M266 19V127H318','counter,194,88 table,70,52 aisle,132,142 shelves,289,69 floor,246,155',circuit,['Сначала проверьте общую зону и стойку, затем боковые помещения, если они доступны.','Check the public area and counter, then any accessible side rooms.'],threshold);
drawArea([82],'platform',longShed,'M25 92H315 M25 104H315','entry,92,134 rim,263,128 sight,177,70',exteriorScope,['Проверьте вдоль платформы со стороны путей и вернитесь к входу.','Check the track side of the platform and return to the entrance.']);
drawArea([555,516],'garage',square,'M32 135H108V40 M225 19V87H317','shelves,62,54 floor,163,103 chest,278,56 entry,165,178',typical);
drawArea([608,609,610,611,629,630,631,548],'main',square,'M98 37V159M233 37V159 M125 37V159M207 37V159','chest,62,92 aisle,163,129 shelves,274,101 floor,163,48',typical,['Осмотрите проходы между грузом и стенами. У запертого здания сначала проверьте доступ.','Search the aisles between freight and walls. Verify access before entering a locked warehouse.'],threshold);
drawArea([248,39,38,33],'site',square,'M90 45H222V114H90Z M251 21V139M23 148H119','turbine,156,78 aisle,58,98 steps,279,58 floor,228,162',circuit,['Промышленная площадка. Условные зоны у механизмов и лестницы. Пути между корпусами здесь не показаны.','Industrial search areas around machinery and stairs. This diagram does not show routes between buildings.']);
drawArea([248],'landing',longShed,'M205 52V95 M205 140V161','entry,61,97 aisle,145,116 rim,273,104',circuit,['У перехода к паровым тоннелям проверьте двери и запомните обратный путь.','Check the doors by the steam tunnels and identify the route back.']);
drawArea([32],'mine',square,'M133 20V97H23 M188 19V100H317','lift,76,58 floor,154,124 board,252,60 entry,152,180',circuit,['Уровень 1. Проверьте объявление у лифта и ориентиры у входа.','Level 1. Check the mine notice by the lift and identify entrance landmarks.']);
drawArea([32,36],'level2',smallShed,'M149 35V98H47 M198 102H291','lift,94,67 aisle,166,135 floor,237,67',circuit,['Уровень 2. Схема площадки. Перед выходом проверьте направление обратного пути к лифту.','Level 2 landing. Check the way back to the lift before exploring.']);
drawArea([32,37],'level3',square,'M143 19V99H23 M200 96V198 M236 20V59H317','lift,74,59 aisle,159,127 floor,267,92 entry,252,161',circuit,['Уровень 3. Помните об участках с токсичным газом. На схеме они не отмечены.','Level 3. Watch for pockets of toxic gas. The diagram does not mark them.']);
drawArea([323,158,205,72],'site',square,'M99 19V86H22 M190 19V110 M190 150V197M191 98H318','hatch,59,53 aisle,132,127 shelves,255,54 table,252,151',typical,['Бункер из «Сигнальной пустоты». Доступ и содержимое зависят от продвижения по истории.','Signal Void bunker. Access and contents depend on story progress.'],threshold);
drawArea([5,454],'site','M144 192H33V40H191L216 20H294V126H183V192','M182 39V85 M32 107H90','radio,236,63 entry,151,163 floor,115,78 rim,62,142',circuit,['Сверьте ориентиры у купола, входа и приборов.','Check the dome, entrance and equipment as landmarks.']);
drawArea([437],'site',walkRound,'M64 54H129V119H64Z M189 54H272V119H189Z','entry,166,166 rim,94,85 sight,238,84',exteriorScope,['Вход к тюремным корпусам. Указываем только подход через двор.','Access to the prison buildings. Only the courtyard approach is shown.']);
drawArea([224,228],'site','M31 194V29H315V194','M46 51H140V121H46Z M205 51H295V121H205Z M128 141H249V162H128Z','entry,86,170 rim,89,82 aisle,171,89 sight,251,80',circuit,['Сверьте вход со стороны берега, склады и проходы над водой. Для мастерской нужна отдельная карточка.','Identify the shore entrance, warehouses and walkways above the water. Use the separate workshop card for the interior.']);
drawArea([224],'pier',longShed,'M144 53V91M237 161V126','aisle,67,103 steps,178,99 entry,280,109',circuit,['Для двери с клавиатурой нужны код с вышки и питание во время сияния.','The keypad door needs the tower code and power during an aurora.']);
drawArea([272,672],'site','M130 198L47 161V55L124 21H216L293 55V161L210 198','M114 28V138 M223 28V138','cargo,83,90,90 aisle,168,114 chest,257,90 floor,169,48',circuit,['Хвост самолёта на вершине. Проверьте груз вдоль обоих бортов и пол у разлома.','Aircraft tail at the summit. Check the cargo along both sides and the floor near the break.'],'M48 75H114 M48 110H114 M223 75H293M223 110H293');
drawArea([105,99,170,176],'site',longShed,'M43 69H292 M43 144H80 M184 144H292','entry,106,144 floor,163,93 chest,254,108',circuit,['Проверьте доступную часть вагона и землю у проёма.','Check the accessible part of the rail car and the ground by the opening.']);
drawArea([111,250,260,296,318,370,381,625,131,95,404],'site',walkRound,'M62 51H150V119H62Z M198 69H271V141H198Z','rim,99,80 entry,152,151 sight,232,99',exteriorScope,['Начните у входа и обойдите уцелевшие стены. Осмотрите открытые навесы, если они есть.','Start by the entrance and follow the surviving walls. Check any open lean-tos.']);
drawArea([96],'yard',walkRound,'M61 49H211V117H61Z M239 78H278V169H239Z','entry,135,125 rim,89,70 sight,258,123',exteriorScope);
drawArea([102,125,213,336],'site',walkRound,'M116 71L170 40L224 71V133L170 160L116 133Z M116 71L224 133 M116 133L224 71','rim,170,100 sight,66,156 entry,258,55',exteriorScope,['Найдите мачту и осмотрите площадку у основания.','Locate the mast and inspect the ground around its base.']);
drawArea([218,326,565,566,561,562,563,622,564,592,621,560,559,173,122],'site','M33 176V39H105 M156 39H292V110 M292 155V187H198','M83 39V114H148 M211 186V139','debris,168,89 rim,257,155 sight,64,158',exteriorScope,['У разрушенного здания проверьте обломки и землю снаружи. Вход внутрь не предполагается.','Search the wreckage and outside perimeter. This survey assumes no accessible interior.']);
drawArea([187],'yard','M45 181V32H295V181','M112 71H213V139H112Z','debris,164,101 rim,233,159 sight,72,61',exteriorScope,['У сгоревшей хижины сверьте направление к железной дороге и дому зверолова.','Use the burned cabin to get your bearings towards the track and Trapper’s Homestead.'],'M55 58L104 143 M245 43L278 144 M244 60L220 119 M119 155L191 174');
// Keep zone 0 on the ground floor so a saved first-floor search retains its index.
delete floorGuides['398.main'];delete extraStations['398.main'];
profiles.l398.layout=[{key:'lower',fixed:[26]},{key:'upper',fixed:[25]}];
drawArea([398],'lower',ladderRing,tiers,'26,222,102 steps,106,106 floor,166,46',schematic,['Внизу осмотрите печку, её основание и ступеньки винтовой лестницы.','Check the stove, its base and the spiral stair treads.']);
drawArea([398],'upper',ladderRing,tiers,'25,165,46 locker,229,102 steps,108,116 floor,170,166',schematic,['Проверьте кровать сверху и снизу, затем шкафчики у стены.','Look on and below the bed, then inspect the lockers against the wall.']);
drawArea([398],'lantern',ladderRing,'M90 74L132 39H206L248 74V129L202 169H134L90 129Z','lamp,171,98 sight,226,76 steps,119,122',circuit,['Наружная галерея. Сверьте выход к скалам и мосткам перед спуском.','Outer gallery. Locate the rocks and bridges before descending.']);
for(const n of [36,37]){
 profiles['l'+n].layout=profiles['l'+n].layout.filter(z=>z.key!=='site');
}
for(const n of [373,375]){
 const spec=profiles['l'+n];
 spec.layout[0].key='lower';
 floorGuides[n+'.lower']=floorGuides[n+'.site'];extraStations[n+'.lower']=extraStations[n+'.site'];
 delete floorGuides[n+'.site'];delete extraStations[n+'.site'];
}
// A marker and a label have different journal IDs. Use one diagram without
// moving notes across IDs. Do not equate buildings based on distance alone.
const nearbyCards={l224:[215,229,608,609,611,610],l228:[224,229],l213:[215],l336:[334],l187:[193,192],l437:[265,617],l95:[96],l272:[672],l168:[167,172],l342:[343,344,338],l124:[119,118,123,130],l38:[33,32],l5:[454,7],l32:[36,37],l370:[369]};
for(const k of K)for(const p of sites[k]){
 if(p.kind!=='item'||![14,15,17,19].includes(p.j))continue;
 const wanted=p.j===17?/Ice fishing hut/i:p.j===19?/Prepper cache/i:/House|Cabin|Cottage|Residences|Store|Trailer|Church|Office|Hall/i;
 const distance=q=>Math.hypot(p.x-q.x,p.y-q.y);
 const close=sites[k].filter(q=>!q.aliasOf&&q.kind==='place'&&wanted.test(q.name[1])&&distance(q)<=175).sort((a,b)=>distance(a)-distance(b));
 if(close.length)nearbyCards[p.id]=close.slice(0,2).map(q=>+q.id.slice(1));
 if(p.id==='m5-399')samplePlans[p.id]={...floorGuides['194.main'],kind:circuit,tip:['Заброшенный бункер. В число девяти тайников не входит.','Abandoned bunker. Excluded from the nine rotating caches.']};
 else if(p.j===17||p.j===19)samplePlans[p.id]=floorGuides[p.j===17?'188.main':'194.main'];
 else samplePlans[p.id]={bounds:walkRound,partitions:'M80 57H243V139H80Z',points:[{id:'entry',x:163,y:147},{id:'rim',x:67,y:92},{id:'sight',x:231,y:57}],kind:exteriorScope,
 tip:p.j===15?['Вход может быть закрыт. Сверьте здание по ближайшим подписям.','The entrance may be locked. Match it against nearby named sites.']:['Сверьте здание с подписями поблизости.','Compare the building with nearby named sites.']};
}
function linkedCards(p){
 const group=(nearbyCards[p.id]||[]).map(n=>get('l'+n)).filter(q=>siteFor(q)&&q.k===p.k);
 return group.length?`<div class="relatedSites">${title(t('Объекты рядом','Related sites'))}${group.map(q=>row('enter:'+q.id,objIcon(q),esc(label(q)),ico('next',16))).join('')}</div>`:'';
}

// Floor-specific search stops, drawn on the existing footprints.
// Search prompts and facilities are intentionally separate.
function stopsAt(ids,zone,points,detail=''){
 for(const n of ids){
  const key=n+'.'+zone,plan=floorGuides[key];
  const list=supplementaryStops[key]??=[];
  for(const entry of points.split(' ')){
   const [id,x,y,angle=0]=entry.split(',');
   if(plan.points.some(p=>p.id===id))continue;
   plan.points.push({id,x:+x,y:+y,angle:+angle});list.push(id);
  }
  if(detail)plan.detail=detail;
 }
}
stopsAt([181],'lower','steps,63,160 floor,267,125','M142 197V163A34 34 0 0 1 176 197 M38 30H77 M38 40H77 M278 83H310V93H278Z');
stopsAt([181],'upper','steps,62,157','M269 95H302 M269 156H302 M35 85H89V100H35Z');
stopsAt([165,166],'entrance','steps,65,161','M114 34H194M114 49H194 M226 146H291V186H226Z');
stopsAt([166],'spillway','aisle,172,80 floor,274,53');
stopsAt([192,196],'main','floor,162,117','M125 182V145A37 37 0 0 1 162 182 M234 94V116 M56 83H82V98H56Z');
stopsAt([288],'main','entry,144,167 floor,162,105','M173 38H195V71H173Z M177 47H191 M177 54H191 M228 135H267V163H228Z');
stopsAt([118],'office','entry,156,175 floor,279,122');
stopsAt([118],'vault','entry,171,149','M90 53H245V67H90Z M123 54V67M147 54V67M171 54V67M195 54V67M219 54V67');
stopsAt([119],'lower','steps,65,156 floor,155,146');
stopsAt([119],'upper','steps,63,158');
stopsAt([130],'store','entry,155,177 aisle,90,120','M46 40H85V139H46Z M112 68V143H126V68Z M189 46H221V68H189Z');
stopsAt([372],'store','entry,160,169 aisle,174,70');
stopsAt([372],'garage','floor,121,153');
stopsAt([324,329],'lower','steps,65,158');
stopsAt([324,329],'upper','steps,65,158');
stopsAt([324,329,325,93],'cellar','steps,65,159');
stopsAt([93],'upper','steps,65,159');
// Riken. Check names and numbers are independent of map marker filters.
marker("galley","Камбуз","Ship’s galley","Дверь из камбуза выходит на наружную палубу. Оттуда можно подняться в рубку.","The galley door leads onto the open deck. From there, climb to the wheelhouse.","M-18-14H18V14H-18ZM-12-9H0V8H-12ZM6-9H13M6-3H13M6 3H13");
marker("breach","Пробоина","Hull breach","Со льда заходите в трюм через пробоину в левом борту. Перед выходом проверьте, нет ли снаружи медведя.","Enter the hold from the ice through the breach on the port side. Check for a bear before going back out.","M-22-12H-8L-11-3L-6 2L-10 12H-22ZM22-12H9L6-3L13 3L6 12H22Z");
marker("wheelhouse","Рулевая рубка","Wheelhouse","Рубка над палубой считается открытым воздухом. Здесь можно развести костёр. Учитывайте направление ветра.","The wheelhouse above the deck counts as outdoors. You can light a campfire here. Check the wind direction.","M0-15A15 15 0 1 1 0 15A15 15 0 1 1 0-15ZM-21 0H21M0-21V21M-15-15L15 15M-15 15L15-15");
marker("shipMast","Мачта","Ship’s mast","Мачта с грузовой стрелой стоит между надстройкой и носом судна. Отсюда видны подходы по льду.","The mast and cargo boom stand between the deckhouse and the bow. Look out across the ice from here.","M-17 16H17M-3 15V-19H3V15ZM-14-12H14M3 8L16-6V6M13 6Q16 14 18 6");
marker("harpoon","Гарпунная пушка","Harpoon gun","На носу стоит неподвижная гарпунная пушка. Нос судна опущен к самому льду.","The fixed harpoon gun marks the bow, where the deck slopes down towards the ice.","M-10 15L-4 3H4L11 15ZM-18-7L10-11V-4L-18 1ZM6-8L22-11L15-14M22-11L16-5");
fieldTips['394.deck.25']=["От лестницы поверните налево и ещё раз налево до камбуза. В каюте можно спать на нижней койке ближе к корме.","Turn left at the top of the stairs, then left again before the galley. The lower bunk near the stern is usable."];
fieldTips['394.deck.steps']=["Вниз по лестнице можно вернуться в трюм к горну и пробоине в борту.","The stairs lead down to the forge and the breach in the hull."];
fieldTips['394.deck.floor']=["Осмотрите пол в проходе между каютой и камбузом. Для выхода на палубу идите через камбуз.","Check the passage between the cabin and the galley. Go through the galley to reach the deck."];
fieldTips['394.hold.79']=["Для ковки нужны тяжёлый молот и металлолом. Подготовьте уголь, чтобы нагреть горн до 150 °C. Сверху можно готовить.","Bring a heavy hammer and scrap metal. Use coal to heat the forge to 150 °C. You can cook on top."];
fieldTips['394.hold.steps']=["Лестница ведёт из трюма в жилую часть. Наверху поверните налево к каюте и камбузу.","Climb the stairs from the hold and turn left for the cabin and galley."];
fieldTips['394.hold.floor']=["Подсветите пол в трюме. Уголь для горна иногда встречается на самом судне.","Light the floor of the hold. You may find coal for the forge aboard the ship."];
fieldTips['394.hold.shelves']=["Осмотрите металлические стеллажи. С ножовкой их можно разобрать на металлолом.","Check the metal shelves. A hacksaw lets you break them down for scrap metal."];
supplementaryStops['394.deck']=["steps","floor","galley"];
floorGuides['394.deck'].kind=schematic;
supplementaryStops['394.hold']=["steps","floor","breach","shelves"];
floorGuides['394.hold'].kind=schematic;
supplementaryStops['394.weatherdeck']=["wheelhouse","shipMast","harpoon"];
floorGuides['394.weatherdeck'].kind=schematic;
stopsAt([71],'hangar','aisle,72,131 steps,246,52 floor,236,163','M141 110H200M170 74V151 M142 86L199 140 M142 140L199 86');
stopsAt([71,73],'cellar','steps,64,160 floor,178,132');
stopsAt([71],'upper','steps,63,159 floor,234,138');
stopsAt([229],'lounge','floor,90,142 entry,149,169');
stopsAt([344],'hall','table,178,72 aisle,160,147 floor,262,142','M125 52H215V88H125Z M122 117H213V127H122Z M232 50H298V65H232Z');
stopsAt([344],'office','floor,92,65 entry,151,154');
stopsAt([110],'forge','steps,91,134 floor,137,67');
stopsAt([110],'upper','steps,65,159 floor,77,69');
stopsAt([115],'main','floor,85,103 entry,142,146');
stopsAt([116],'main','pews,223,105 aisle,171,131 floor,168,51');
stopsAt([390],'site','steps,66,156 aisle,173,133');
stopsAt([390],'upper','steps,66,156 floor,167,61');
stopsAt([390],'lower','steps,66,156 aisle,161,63 floor,271,170');
stopsAt([308],'main','floor,99,66 entry,152,163');
stopsAt([405],'site','entry,150,159');
stopsAt([126],'yard','rim,75,147 sight,142,70');
stopsAt([13],'main','entry,150,163 floor,118,78');

// Revision 6. Preserve existing journal zone indices and append all new zones.
Object.assign(zones,{
 shelter:['Под навесом','Covered workshop'],hayloft:['Сеновал','Hayloft'],backroom:['Подсобка','Back room'],
 landingTop:['Верхняя площадка','Upper landing'],outer:['Подход снаружи','Outside approach']
});
marker('barrel','Бочка для огня','Burn barrel','Осмотрите землю у основания и поверхность рядом.','Check around the base and nearby surfaces.','M-12 -9H12V12H-12Z M-12 -4H12M-12 6H12 M-12 -9Q0 -18 12 -9','26');
marker('plank','Неплотная доска','Loose board','Присядьте и наведите курсор на доску у нижних ступенек.','Crouch and aim at the board by the bottom steps.','M-19 -5L18 -9L19 5L-18 9Z M-14 1L12 -2 M-15 -1h1 M14 1h1');
marker('box','Коробка','Cardboard box','Проверьте коробку и пол за ней.','Check the box and the floor behind it.','M-14 -9H14V10H-14Z M0 -9V10M-14 -9L-19 -14H9L14 -9','chest');
marker('seat','Скамья','Bench','Проверьте пол под сиденьем с обеих сторон.','Check the floor under the seat from both sides.','M-20 -6H20V6H-20Z M-16 -6V6M16 -6V6');
marker('mantel','Камин','Fireplace','Осмотрите каминную полку и пол перед очагом.','Inspect the mantel and floor in front of the hearth.','M-19 -10H19V12H10V-2H-10V12H-19Z M-19 -6H19','26');
marker('boards','Наклонные доски','Sloping boards','Двигайтесь по доскам пригнувшись. Сначала осмотрите край настила.','Crouch to follow the planks. Inspect the edge of the platform first.','M-18 -9H18V9H-18Z M-17 -3H17M-17 3H17');
marker('rope','Уступ','Ledge','Уточните путь обратно до спуска. На склоне проверьте, закреплена ли верёвка.','Plan your return before descending. Check whether a rope is attached.','M-17 -6L-9 -12H7L18 -5L7 3H-8Z M0 0V15l5 -5m-5 5l-5 -5');
marker('cells','Ячейки','Deposit boxes','Проверьте номера ячеек и ключи в инвентаре.','Check the box numbers against your keys.','M-17 -12H17V12H-17Z M-17 -4H17M-17 4H17M-6 -12V12M6 -12V12','locker');
const hearthTip=['На схеме отмечены зоны поиска. У камина проверьте полку и пространство по бокам.','Check the mantel and both sides of the hearth. The diagram shows search areas.'];
const pairHut='M148 188H38V26H300V188H188';
const wallIn='M148 188V148A40 40 0 0 1 188 188 M66 26h46 M226 188h35';
function resurvey(id,key,fixed,props,walls,tip,shape=pairHut,detail=wallIn,kind=schematic){
 const slot=profiles['l'+id].layout.find(z=>z.key===key);
 if(slot)slot.fixed=fixed;else profiles['l'+id].layout.push({key,fixed});
 delete supplementaryStops[id+'.'+key];
 drawArea([id],key,shape,walls,props,kind,tip,detail);
}
resurvey(620,'main',[25,26,28],'28,91,53 box,59,103 26,273,58 chest,272,104 shelves,177,49 seat,83,156 table,170,112 25,243,156 entry,154,169',
 'M133 27V70M218 26V78 M214 136V187',
 ['Проверьте четыре места для спичек возле верстака, печки, горшка на полке и под скамьёй. Ночью внутри темно.','Search by the workbench, stove, the pot on the shelf and under the bench for matches. The room is dark at night.']);
resurvey(620,'yard',[],'entry,64,140 barrel,169,100 sight,276,55','M37 118V66H96V118H79 M52 118H37',
 ['От Логова рыболова идите вверх по реке к Широкому водопаду. Справа от водопада поднимитесь мимо бочки к уступу за потоком.','Head upstream from Angler’s Den to Broad Falls. Climb the slope to the right of the falls, past the fire barrel, to the ledge behind the water.'],
 walkRound,'M87 133L145 110 M191 90L250 64 M91 124L102 127L97 137 M232 61L242 67L238 77 M248 97q9 -8 18 0t18 0t18 0 M248 108q9 -8 18 0t18 0t18 0',
 ['Порядок ориентиров · без масштаба','Landmarks in order · not to scale']);
resurvey(296,'site',[],'entry,88,83 rim,179,156 barrel,178,78 sight,260,106','M54 128V47H126V128H98 M68 128H54 M218 64H285V141H245',
 ['Найдите хижину, затем бочку и открытый сарай. Укрытый верстак отмечен на соседней вкладке.','Locate the cabin, barrel and open shed. The covered workbench has a separate tab.'],walkRound,'M194 135L233 155M210 161L254 178',circuit);
resurvey(296,'shelter',[28],'28,164,58 shelves,81,66 floor,172,111 chest,262,68 entry,170,167','M115 33V104H45 M221 33V92',
 ['Крытый верстак находится в глубине сарая. Осмотрите пространство под ним и вернитесь к бочке во дворе.','The workbench is inside the open shed. Check below it, then return to the barrel in the yard.'],
 'M99 181H44V33H298V181H241','M57 132H109 M229 132H287 M65 38V54M275 38V54');
resurvey(298,'main',[25],'table,136,105 mantel,182,50 25,257,132,90 shelves,79,54 floor,76,150 entry,164,168','M214 186V90H260 M112 27V66',
 ['Сначала осмотрите стол, затем спальню. В разделе «Объекты рядом» есть ссылка на «Безумие шахтёра».','Check the table first, then the sleeping area. Look under Related sites for the link to Miner’s Folly.']);
resurvey(308,'main',[],'mantel,249,54 shelves,89,51 table,166,108 floor,249,151 locker,76,130 entry,165,170','M129 27V84H61 M209 27V83 M210 124V185',hearthTip);
resurvey(308,'approach',[],'rope,73,137 entry,223,105 sight,157,60','M181 126V51H270V126H246 M205 126H181',
 ['От руин рыбацкого домика ищите подъём к дому над обрывом. Заранее проверьте путь вниз.','From the ruined fishing hut look for an ascent to the house above the cliff. Check the descent before leaving.'],walkRound,'M54 113L104 106 124 148 161 153 177 169 M59 91L119 85 143 115',circuit);
resurvey(292,'mine',[28,25],'entry,62,151 barrel,130,66 seat,68,71 chest,133,126 28,250,57 25,254,144 shelves,190,103','M165 26V78M165 142V187 M213 26V74',
 ['Сначала вход и стул возле бочки, затем металлический контейнер. Возле верстака проверьте рюкзак и кошки.','Start at the entrance and the chair by the barrel, then the metal container. Check for the backpack and crampons by the workbench.'],
 'M38 124V56L78 26H285L310 63V178L194 190H91L38 173','M110 32V48M105 35H118 M270 101L306 96 M86 181L110 161',circuit);
resurvey(56,'main',[26],'entry,156,169 steps,83,115 plank,83,162 table,171,101 26,261,53 shelves,136,48 floor,246,148',
 'M119 187V82H38 M210 27V78',['Под лестницей осмотрите доску у нижних ступеней.','Inspect the loose board at the foot of the stairs.'],
 pairHut,wallIn+' M52 93H111V135H52Z M52 103H111M52 113H111M52 123H111');
resurvey(56,'upper',[25],'steps,78,149 25,257,72,90 floor,171,130 sight,83,62','M122 22V110H38 M199 27V96',
 ['От лестницы осмотрите площадку, затем спальное место и пол возле него. Подлестничное укрытие внизу.','From the landing check the bed and the floor around it. The space under the stairs is downstairs.'],loft,upstairs,circuit);
define([327],'yard');
resurvey(327,'yard',[],'rim,75,139 debris,127,82 floor,227,111 sight,268,62','M75 132V43H132M168 43V100H116 M184 139V78H246 M243 150H274',
 ['Дом сгорел. Обойдите уцелевшие стены со стороны берёзовой рощи и осмотрите обломки.','The homestead burned down. Approach from the birch grove and check the remaining walls and debris.'],walkRound,'M71 66L82 48 89 66 M237 98L212 137 M226 133L214 116',exteriorScope);
resurvey(333,'main',[],'boards,244,99 aisle,166,109 entry,166,166 floor,78,68 chest,77,144','M115 30V125H39 M218 26V75 M214 122V184',
 ['Осмотрите проход возле сена. Вариант амбара у фермы с наклонными досками показан на вкладке сеновала.','Check the hay aisle. The hayloft tab shows the farm barn variant with sloped planks.'],pairHut,wallIn+' M226 74L282 120M222 79L277 126',circuit);
resurvey(333,'hayloft',[],'boards,247,139 floor,130,66 rim,79,146','M122 104H219V181 M121 105V181',
 ['По наклонным доскам можно подняться пригнувшись. Наличие добычи наверху не подтверждено.','Crouch to climb the slanted boards. Loot on this platform is unconfirmed.'],loft,'M218 181L278 110 M232 181L290 116',circuit);
resurvey(343,'store',[],'counter,89,124 shelves,178,64 aisle,181,119 floor,262,149 entry,164,169','M40 89H113V188 M222 26V92H255',
 ['Начните со стойки и торговых полок. Отдельно проверьте подсобное помещение.','Start at the counter and shop shelves. Check the back room separately.']);
resurvey(343,'backroom',[],'shelves,170,62 floor,240,126 entry,150,155','M74 82H115 M237 36V81',
 ['Осмотрите нижние полки. На «Незваном госте» здесь отмечали спички.','Check the lower shelves. Interloper players have reported matches here.'],smallShed,'M128 46H210V77H128Z',circuit);
resurvey(390,'upper',[],'steps,77,147 seat,96,60 counter,183,55 table,259,135 shelves,264,58 floor,166,133','M218 23V102H317 M126 24V91H26',
 ['Проверьте скамью, стойку и письменный стол в офисе. Осмотрите каждое место до спуска.','Inspect the bench, counter and office desk before going downstairs.'],loft,upstairs);
resurvey(118,'vault',[],'locker,109,91 cells,233,91 entry,162,140','M90 64H251M156 65V121',
 ['Для отдельных ячеек нужны ключи. Номера на плане обозначают места для осмотра.','Individual boxes require keys. Plan numbers identify inspection stops.'],'M145 166H65V41H273V166H183','M84 56H135 M192 56H245',circuit);
resurvey(256,'main',[25],'25,256,141 mantel,173,49 table,155,111 shelves,76,50 floor,76,137 entry,159,168','M213 187V100 M117 27V68',hearthTip);
resurvey(96,'shop',[28,79],'28,251,48 79,86,57 aisle,160,103 shelves,76,145 boards,257,125 entry,169,165',
 'M125 27V84H38 M217 27V84H300 M221 181V100',['От прохода сверните к горну, затем осмотрите верстак и доски у верхнего настила.','From the aisle inspect the forge, then the workbench and planks near the upper platform.']);
resurvey(96,'landingTop',[],'boards,250,144 floor,126,56 rim,65,136','M117 93H217V181M117 93V181',['Осмотрите край площадки над цехом. Схема охватывает только доступную часть.','Check the platform edge above the shed. Only the accessible area is shown.'],loft,'M216 181L283 98 M229 181L296 98',circuit);
// Angler’s Den falls outside the cabin name filter. Keep all three journal IDs separate.
Object.assign(nearbyCards,{'m13-273':[620,301],l301:[620],l620:[296,308],l296:[298,620],l298:[296],l308:[621],l621:[308],l333:[329,324],l343:[342]});
Object.assign(fieldTips,{
 '620.yard.entry':['От хижины идите вверх по реке к Широкому водопаду.','From the cabin, follow the river upstream to Broad Falls.'],
 '620.yard.barrel':['Ищите бочку на склоне справа от водопада. Её частично заслоняет поваленное дерево.','Look for the fire barrel on the slope to the right of the falls. A fallen tree partly hides it.'],
 '620.yard.sight':['Встаньте лицом к водопаду. Поднимитесь по склону справа и пройдите по узкому уступу за потоком.','Face the falls. Climb the slope on your right and follow the narrow ledge behind the water.'],
 '620.main.shelves':['Проверьте полку рядом с цветочным горшком. Здесь находили спички.','Check beside the flowerpot on the shelf for matches.'],
 '620.main.box':['У верстака осмотрите картонную коробку. Это один из вариантов для спичек.','Check the cardboard box near the workbench for matches.'],
 '620.main.chest':['Осмотрите ящик у печки. Возле него находили спички.','Check beside the crate near the stove for matches.'],
 '620.main.seat':['Посмотрите под скамьёй. Спички бывают у самого пола.','Look under the bench. Matches may be close to the floor.'],
 '620.main.26':['У печки одно место для готовки. Осмотрите зазор у ящика.','This stove has a single cooking slot. Check the gap beside the crate.'],
 '620.main.28':['Осмотрите рабочую поверхность и коробку рядом с верстаком.','Check the worktop and the box next to it.'],
 '308.main.mantel':['Проверьте спички на каминной полке.','Look for matches on the mantel.'],
 '292.mine.seat':['Осмотрите стул у бочки и пространство под ним.','Inspect the chair by the burn barrel and the space underneath.'],
 '292.mine.chest':['Проверьте землю рядом с металлическим контейнером у бочки.','Check beside the metal container by the burn barrel.'],
 '390.upper.table':['На рабочем столе в офисе находили спички. Ещё два места на этом уровне — скамья и стойка.','Check the office desk for matches, then the bench and counter on the same level.'],
 '256.main.mantel':['Проверьте спички на каминной полке, затем рабочее место.','Check the mantel for matches, then the work area.']
});

