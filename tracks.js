'use strict';
// Keep order for existing ?walk= links. Only the stops are known.
const walks=[
 [[193,187,192],
  "От ж/д тоннеля пройдите вдоль рельсов. Сверните в сторону поваленных деревьев и сгоревшей хижины. За Буреломом держитесь к хижине зверолова.",
  "Follow the tracks from the rail tunnel. Turn towards the fallen trees and the burnt cabin. Continue beyond Deadfall towards Trapper’s Homestead."],
 [[193,198,192],
  "От тоннеля идите вдоль края долины к останкам Макса. Дальше за открытым участком ищите хижину зверолова.",
  "Keep to the edge of the valley from the tunnel to Max’s body. Look for Trapper’s Homestead beyond the clearing."],
 [[168,171,179],
  "От лесозаготовок выходите к пням на вырубке. За открытым склоном ищите русло замёрзшего ручья.",
  "From Logging Camp, follow the stumps to the clearcut. Look beyond the open slope for the frozen creek bed."],
 [[181,176,170,169],
  "От офиса турбазы выйдите к путям. Пройдите мимо разбитых вагонов и погрузочной площадки к железнодорожному мосту.",
  "Head to the railway from Camp Office. Pass the derailed cars and train loading area on your way to the railway bridge."],
 [[116,118,124,130],
  "От церкви следуйте по дороге к банку. Пройдите по главной улице Милтона к заправке «Орка».",
  "Follow the road from the church to the bank. Take the main street through Milton to Orca Gas Station."],
 [[130,131,134],
  "От заправки найдите парк Милтона. Дальше на пути к пещере у Загадочного озера понадобятся тросы.",
  "Reach Milton Park from the gas station. Allow time for the ropes on the way to the Mystery Lake cave."],
 [[116,115,114],
  "За церковью ориентируйтесь на вагончик. Тропа за ним ведёт к пещере в Долину Тихой реки.",
  "Use the trailer beyond the church as a landmark. The trail past it leads to the Hushed River Valley cave."],
 [[5,7],
  "От метеостанции идите к жилому корпусу.",
  "From the weather station, head to the bunkhouse."],
 [[22,23],
  "Найдите соседнюю хижину у Последнего дома.",
  "Look for the neighbouring cabin near Last Lonely House."],
 [[628,399,400],
  "Поднимитесь от причала к маяку. Пройдите мимо дома смотрителя к судну у берега.",
  "Climb from the dock to the lighthouse. Pass the keeper’s cabin on your way to the ship by the shore."],
 [[408,661],
  "Заберите трос у церкви. Ищите скалу у святилища, чтобы спуститься на участок 5.",
  "Get the rope from the church. Look for the anchor by the shrine to descend to section 5."],
 [[410,409,411],
  "Осмотрите дом у грота и вернитесь к пещере у берега.",
  "Search the cabin by the grotto and return to the coastal cave."],
 [[654,653],
  "Дверь за спиной заперта. К окну нижней части ГЭС возвращайтесь по узкому выступу у стены.",
  "The door locks behind you. Follow the narrow wall ledge to the Lower Dam window."],
 [[169,172,166],
  "За железнодорожным мостом пройдите мимо вагончиков к воротам ГЭС.",
  "Beyond the railway bridge, pass the trailers and head for the dam gates."],
 [[181,184,188,189],
  "От офиса спуститесь к озеру. Ориентируйтесь на рыбацкие домики и дальние хижины у берега. Проверяйте лёд.",
  "Head down to the lake from the office. Look for fishing huts and the cabins on the far shore. Check the ice."],
 [[180,603],
  "У безымянного пруда ищите укрытие охотника на юго-западном берегу.",
  "Look for the blind on the southwest side of Unnamed Pond."],
 [[124,122,126],
  "Из Милтона идите к старой школе. Дальше держитесь западнее, к полям фермы.",
  "Pass the old schoolhouse in Milton and head west to the farm fields."],
 [[118,119,123],
  "От банка пройдите мимо жилого дома к почте.",
  "Walk from the bank past the house towards the post office."],
 [[324,329,332],
  "От фермерского дома пересеките усадьбу в сторону моста.",
  "From the farmhouse, cross the farmstead towards Heartbreak Bridge."],
 [[338,342,343,344],
  "От церкви спуститесь в посёлок. У магазина поверните к общественному центру.",
  "Head down from the church to Thomson’s Crossing. Turn at the store towards the community hall."],
 [[68,69,71],
  "От диспетчерской вышки пройдите мимо терминала к главному ангару.",
  "From the control tower, pass the terminal and head for the main hangar."],
 [[368,372,379,380],
  "В прибрежном посёлке найдите гараж. Далее ориентируйтесь на коттеджи и конец дороги.",
  "Find the garage in the townsite. Follow the road past the cottages to Commuter’s Lament."],
 [[391,388],
  "От каменной церкви ищите вход в заброшенную шахту к северо-западу.",
  "Look northwest of the Stone Church for the abandoned mine entrance."],
 [[222,221,224],
  "От домов рабочих выйдите к длинному мосту. За ним держитесь к консервному заводу.",
  "From the residences, take the long bridge towards the cannery."],
 [[95,96],
  "Пройдите через ремонтный двор в сторону мастерской.",
  "Cross the maintenance yard towards the shed."],
 [[620,297],
  "От Логова рыбака идите вверх по реке мимо бочки для огня. У Широкого водопада ищите подъём к скрытому проходу за потоком. Осторожно, уступ узкий.",
  "Head upstream from Angler’s Den past the burn barrel. At Broad Falls, look for the climb to the hidden passage behind the water. Take care on the narrow ledge."]
];
const walkAt=new Map(),trailList=[];
for(const [nodes,ru,en] of walks){
 const stops=nodes.map(i=>get('l'+i));
 const walk={stops,k:stops[0].k,text:[ru,en],index:trailList.length,landmarksOnly:true};
 trailList.push(walk);
 for(const p of stops){
  const paths=walkAt.get(p.id)||[];
  paths.push(walk);walkAt.set(p.id,paths);
 }
}
let footpath=null,autoTrail=false;
const trackSample=()=>'<svg width="62" height="23" viewBox="0 0 62 23" aria-hidden="true"><g fill="#68f3cf" stroke="#173644" stroke-width="1.5"><circle cx="11" cy="12" r="9"/><circle cx="31" cy="10" r="9"/><circle cx="51" cy="12" r="9"/></g><g fill="#10323c" font-size="12" font-weight="700" text-anchor="middle"><text x="11" y="16">1</text><text x="31" y="14">2</text><text x="51" y="16">3</text></g></svg>';
function localWalks(){
 const list=trailList.slice().sort((a,b)=>(b.k===region)-(a.k===region)||a.k-b.k);
 return `<details class="localOdds"><summary>${t('Маршруты по ориентирам','Landmark routes')} · ${list.length}</summary>${list.map(v=>row('trail:'+v.index,ico('route',16),`<b>${v.stops.map(o=>esc(label(o))).join(' → ')}</b><small>${nameOf(v.k)}</small>`,ico('next',16))).join('')}</details>`;
}
function walkDetails(p){
 const paths=walkAt.get(p.id);if(!paths)return '';
 const i=Math.max(0,paths.indexOf(footpath)),route=paths[i];
 return `<section class="walkguide">${paths.length>1?'<div class="segments">'+paths.map((v,n)=>chips('walk:'+n,t('Путь ','Path ')+(n+1),n===i)).join('')+'</div>':''}
 <div class="itinerary">${route.stops.map((o,n)=>`<span class="${p===o?'here':''}"><b>${n+1}</b> ${esc(label(o))}</span>`).join('')}</div>
 <p>${route.text[lang]}</p><button type="button" class="link" data-a="showwalk">${ico('target',16)+(route.stops.length===2?t('Показать обе точки','Show both points'):t('Показать ориентиры','Show landmarks'))}</button>
 <small>${route.index===25?t('Схема условная. Точное положение бочки и путь за водопадом неизвестны.','Schematic only. The exact barrel location and the route behind the falls are unknown.'):t('Цифры задают порядок ориентиров. Проход между ними выбирайте по рельефу.','Numbers show the order of the landmarks. Use the terrain to find a way between them.')}</small></section>`;
}
function fitWalk(keep=false){
 if(!footpath||region!==footpath.k)return;
 if(!keep)closePopup();
 autoTrail=true;
 const pts=footpath.stops.map(p=>rotate(p.x,p.y)),xx=pts.map(p=>p[0]),yy=pts.map(p=>p[1]);
 const x=Math.min(...xx),y=Math.min(...yy),a=Math.max(...xx)-x,b=Math.max(...yy)-y;
 const base=canvas.getBoundingClientRect(),card=$('popup').getBoundingClientRect();
 const tools=document.querySelector('.maptop').getBoundingClientRect();
 const rail=document.querySelector('.rail').getBoundingClientRect();
 let l=38,r=Math.min(w-35,rail.left-base.left-19),u=tools.bottom-base.top+22,d=h-(mobile()?65:81);
 if(!rail.width)r=w-35;
 if(w<500)u=Math.max(119,u);
 if(keep&&card.width){
  const left=card.right-base.left+32,top=card.top-base.top-34;
  if((r-left)*(d-u)>(top-u)*(r-l))l=left;
  else d=top;
 }
 if(d-u<55){u=tools.bottom-base.top+17;d=Math.max(u+15,card.top-base.top-19)}
 z=clamp(Math.min((r-l)/Math.max(a,1),(d-u)/Math.max(b,1)),.002,3);
 [cx,cy]=unrotate(x+a*.5+(w-l-r)*.5/z,y+b*.5+(h-u-d)*.5/z);
 position=null;toolbar();frame();
}
function drawWalk(){
 const s=footpath;if(!s||s.k!==region||mode==='world')return;
 const bounds=$('popup').getBoundingClientRect(),base=canvas.getBoundingClientRect();
 ctx.save();
 for(const [i,p] of s.stops.entries()){
  const [a,b]=screen(p.x,p.y);
  if(a<0||b<0||a>w||b>h)continue;
  circle(a,b,13,'#68f3cf','#0b2232',3);font(12);words(String(i+1),a,b+1,'#09242a');
  hits.push([a,b,14,14,p]);occupied.push([a,b,30,30]);
  font(12);
  const tw=Math.min(188,ctx.measureText(label(p)).width+16);
  const floor=b>=bounds.top-base.top-13&&bounds.width?bounds.right-base.left+7:5;
  const x=clamp(a,tw/2+floor,w-tw/2-5);
  const options=[[x,b-32],[x,b+32],[a-tw/2-26,b],[a+tw/2+26,b],[x,b-56],[x,b+56]];
  for(const [xx,yy] of options){
   if(yy<12||yy>h-15||xx-tw/2<2||xx+tw/2>w-2||!fits(xx,yy,tw,23))continue;
   box(xx-tw/2,yy-11,tw,22,6,'#0b2430','#65dbbf');words(label(p),xx,yy+1,'#effefb',null,tw-9);
   hits.push([xx,yy,tw/2,12,p]);occupied.push([xx,yy,tw,23]);break;
  }
 }
 ctx.restore();
}
