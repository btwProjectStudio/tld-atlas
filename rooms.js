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
const fieldTips={
 '22.yard.28':['Осмотрите верстак снаружи рядом с бочкой.','Look outside by the barrel for a workbench.'],
 '399.main.table':['В первых трёх режимах проверяйте стол у печи на наличие ножа.','On the first three presets, check the table by the stove for a knife.'],
 '410.main.25':['Загляните в углы комнаты с кроватью. Здесь находили рецепт супа.','Check the corners of the bedroom. Players report finding the soup recipe here.'],
 '181.lower.counter':['Игроки находили лупу за книжной полкой и под стойкой. Данные прежних сборок.','Older player reports place a lens behind the bookshelf or below the counter.'],
 '181.upper.25':['В старых прохождениях лупу находили под кроватью у печи.','Older runs recorded a magnifying lens beneath the bed near the stove.'],
 '181.upper.chest':['Проверьте пространство между ящиками и стеной у стола.','Check the gap between the crates and the wall beside the table.'],
 '196.main.shelves':['Поищите лупу на полках и в щели за креслом.','Look for a magnifying lens on the shelves and behind the armchair.'],
 '344.office.table':['Рецепт семейного рагу Томсонов находили на письменном столе.','The Thomson family stew recipe has been found on the office desk.'],
 '71.upper.shelves':['На кухне проверьте полку под микроволновкой. Здесь находили рецепт каши.','Check below the microwave in the kitchen for a flight porridge recipe.'],
 '93.cellar.shelves':['На стеллаже с овощами в подвале встречается рецепт пирога.','A pie recipe can be on the basement vegetable rack.'],
 '229.lounge.table':['В комнате отдыха на столе встречается рецепт пирога докера.','A dockworker’s pie recipe can appear on the break room table.'],
 '398.main.board':['На доске может быть рецепт рыбных котлет.','Look for a fishcake recipe on the noticeboard.'],
 '298.main.table':['На столе находили рецепт рагу рейнджера.','A ranger stew recipe has been found on the table.'],
 '68.site.shelves':['На «Незваном госте» здесь отмечены спички. Проверьте и стол.','Interloper reports include matches here. Check the desk as well.'],
 '229.shop.locker':['На «Незваном госте» спички находили в шкафчике без дверцы.','Interloper players have found matches inside a locker with no door.'],
 '292.mine.28':['В шахте ищите технический рюкзак и кошки рядом с рабочей зоной.','Look for the technical backpack and crampons near the working area in the mine.']
};
fieldTips['192.main.shelves']=fieldTips['196.main.shelves'];
function stationList(p,zone){
 const key=p.id.slice(1)+'.'+zone.key;
 return [...(extraStations[key]||[]),...zone.fixed].sort((a,b)=>!!fieldTips[key+'.'+b]-!!fieldTips[key+'.'+a]);
}
function room(p,zone,current=0){
 const ids=stationList(p,zone);if(!ids.length)return '';
 const selected=ids[current],tip=fieldTips[p.id.slice(1)+'.'+zone.key+'.'+selected]||inspection[selected].slice(2);
 return floorDrawing(p,zone,selected,ids)+title(t('Где искать','Where to look'))+`<div class="room">
 <div class="segments stations">${ids.map((id,i)=>chips('fixture:'+i,`<svg viewBox="-4 -30 100 106" aria-hidden="true"><g class="fixture">${fixtures[id]}</g></svg>`+(floorGuides[p.id.slice(1)+'.'+zone.key]?(i+1)+' · ':'')+inspection[id][lang],current===i)).join('')}</div>
 ${note(tip[lang])}</div>`;
}
function inspectFixture(i){
 const area=profiles[viewing.id].layout[floorIndex],target=$('roomSlot');
 target.innerHTML=room(viewing,area,i);
}
async function copySite(){
 const url=new URL(location.protocol==='file:'?'https://btwprojectstudio.github.io/tld-atlas/':new URL('./',location.href));
 url.search=new URLSearchParams({region:A.slugs[viewing.k],lang:t('ru','en'),point:viewing.id,site:viewing.id,floor:String(floorIndex)});
 if(footpath?.stops.includes(viewing))url.searchParams.set('walk',String(footpath.index));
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

