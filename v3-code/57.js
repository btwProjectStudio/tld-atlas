
'use strict';
// A field report is not a new world coordinate. Its most precise address
// can be a landmark, an existing floor stop or the vicinity of the site.
// level = null is a general hint. A report scoped to one preset does not
// imply absence on the others. See reports/field/README.md for evidence.
const fieldRecords=[
 {site:'l56',levels:[0,1,2],j:49,stop:'main.plank',pin:'m16-191',
  name:['Револьвер и патроны','Revolver and cartridges'],
  detail:['На нижних ступенях присядьте и осмотрите неплотную доску сбоку от лестницы. Там находили револьвер с патронами.','Crouch at the foot of the stairs. Players found a revolver and ammunition behind a loose board on the side.']},
 {site:'l56',levels:[3],j:86,stop:'main.plank',
  name:['Лупа','Magnifying lens'],
  detail:['У нижних ступеней проверьте неплотную доску. На «Незваном госте» здесь находили лупу. Наблюдение из ранней версии игры.','Check the loose board at the foot of the stairs. An earlier Interloper run yielded a magnifying lens here.']},
 {site:'l68',levels:[0,1,2,3],j:null,stop:'radio.radio',device:true,
  name:['Коротковолновый приёмник','Handheld Shortwave'],
  detail:['Поднимитесь в рубку диспетчерской. Приёмник нужен для «Сигнальной пустоты» (DLC). На «Незваном госте» доступен с версии 2.15.','Go upstairs to the control room. The radio starts Signal Void (DLC). Available on Interloper since v2.15.']},
 {site:'l55',levels:[1],j:51,
  name:['Спортивный лук','Sport bow'],
  detail:['В домике осмотрите столешницу. Здесь находили спортивный лук. Точное положение на плане не установлено.','Inspect the cottage countertop. Players found a sport bow here. The exact position on the plan is unknown.']},
 {site:'l71',levels:[3],j:62,area:true,name:['Олени','Deer'],
  detail:['Оленей встречали в лесу за главным ангаром. Это район поиска, животные перемещаются.','Look in the woods behind the main hangar. Deer move through the area.']},
 {site:'l68',levels:[3],j:64,area:true,name:['Волки и кролики','Wolves and rabbits'],
  detail:['На открытом лётном поле встречали волков и кроликов. Диспетчерская служит ориентиром.','Players saw wolves and rabbits on the open airfield. Use the control tower as a landmark.']},
 {site:'l71',j:58,stop:'upper.shelves',pin:'m16-203',name:recipeSites[71],
  detail:['На кухне второго этажа ангара осмотрите полку под микроволновкой. Здесь находили рецепт каши (DLC).','Check the shelf below the microwave in the upstairs hangar kitchen for the porridge recipe (DLC).']},
 {site:'l457',j:50,pin:'m16-415',name:['Ракетница','Distress pistol'],
  detail:['Осмотрите разбившийся спасательный вертолёт у дороги. В нём находили ракетницу, но футляр бывает пуст.','Search the rescue helicopter wreck by the road. Players found a flare gun, but the case can be empty.']},
 {site:'l57',j:71,area:true,name:['Саженцы клёна и берёзы','Maple and birch saplings'],
  detail:['Клён отмечали на северной стороне острова, берёзу тоже встречали на острове. Ориентир по наблюдениям игроков.','Players reported maple saplings on the north side and birch saplings elsewhere on the island.']},
 {site:'l55',j:61,area:true,name:['Кролики и куропатки','Rabbits and ptarmigans'],
  detail:['Проверьте открытые места с обеих сторон домика. Здесь наблюдали кроликов и стаи куропаток.','Scan the clearings on both sides of the cottage. Players have seen rabbits and ptarmigan flocks here.']}
];
const fieldAt=(site,l=run().level)=>fieldRecords.filter(q=>q.site===site&&(!q.levels||q.levels.includes(l)));
function fieldIcon(o){
 return o.device?ico('signal',19):o.j===86?ico('search',19):glyph(o.j,20);
}
function reportAt(p,zone,id){
 if(mobile()||p.k!==16||spoilerFree())return;
 return fieldAt(p.id).find(q=>q.stop===zone.key+'.'+id&&(!active.size||active.has(q.j)));
}
function fieldCard(o){
 if(mobile()||o.k!==16||spoilerFree())return '';
 const list=fieldAt(o.id).filter(q=>!active.size||active.has(q.j));
 if(!list.length)return '';
 return '<div class="fieldCard">'+title(t('Где искать','Where to look'),esc(levelName()))+list.map(q=>
  row('fieldSpot:'+fieldRecords.indexOf(q),fieldIcon(q),'<b>'+esc(localized(q.name))+'</b><small>'+esc(localized(q.detail))+'</small>',ico(q.stop?'fit':'target',14),'fieldLine')
 ).join('')+'</div>';
}
function showFieldBook(){
 if(region!==16||mode!=='detail'||mobile())return;
 const level=run().level;
 const list=fieldRecords.filter(q=>!q.levels||q.levels.includes(level));
 let html='<div class="presetGrid">'+experience.map((name,i)=>chips('fieldLevel:'+i,localized(name),level===i)).join('')+'</div>'+
  note(t('Смена сложности применяется к текущему прохождению. Места поиска основаны на наблюдениях. Количество и шанс появления неизвестны.','Changing difficulty updates this run. Search hints come from reports. Quantities and odds are unknown.'));
 for(const exact of [true,false]){
  const rows=list.filter(q=>!!q.levels===exact);
  html+=title(exact?levelName():t('Общие ориентиры · сложность не уточнена','General hints · preset unspecified'));
  if(!rows.length)html+=note(t('Для этой сложности пока нет отдельных наблюдений.','No separate reports for this difficulty yet.'));
  for(const q of rows){
   const site=get(q.site),n=fieldRecords.indexOf(q);
   const target=q.stop?'fieldSpot:'+n:'select:'+site.id;
   html+='<div class="clue">'+row(target,fieldIcon(q),'<b>'+esc(localized(q.name))+'</b><small>'+esc(label(site))+'</small>',ico(q.stop?'fit':'target',16),'fieldLine')+
    note(esc(localized(q.detail)))+(q.stop?btn('select:'+site.id,'target',t('Показать здание','Show building'),'link'):'')+'</div>';
  }
 }
 dialog(nameOf(region),html);
}
function openFieldStop(index){
 const q=fieldRecords[index];
 if(!q||!fieldAt(q.site).includes(q))return;
 if(!q.stop){$('dialog').close();selectItem(q.site);return}
 const [key,stop]=q.stop.split('.'),floor=profiles[q.site].layout.findIndex(a=>a.key===key);
 if(floor<0)return;
 openInterior(q.site,floor);
 const at=stationList(viewing,currentZone()).findIndex(n=>String(n)===stop);
 if(at<0)return;
 inspectFixture(at);
 drawDesk({site:viewing,floor,active:at,report:q});
}

