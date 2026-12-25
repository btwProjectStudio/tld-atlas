'use strict';
// A field route describes the sequence of landmarks. Intermediate nodes guide
// the eye across the local sheet. No straight-line collision or safe-ice claims.
const walks=[
 [[193,[47.9,90.2],[48.5,86.5],[49.1,83],[49.7,79.8],[48.4,78.1],[45.2,77.4],[42.4,78],[39.6,77.3],[36.3,77],187,[32.7,77.9],[31,78.5],[29,79],[27,80.8],[24.6,82.6],[24.3,85.4],[23.2,87.3],[20.7,88.4],[18.4,88.2],[16.1,88.5],192],
  'От ж/д тоннеля пройдите вдоль рельсов. Сверните в сторону поваленных деревьев и сгоревшей хижины. За Буреломом держитесь к дому зверолова.',
  'Follow the tracks from the rail tunnel. Turn towards the fallen trees and the burnt cabin. Continue beyond Deadfall towards Trapper’s Homestead.'],
 [[193,[39,92],198,[22.8,92.4],[17.9,90.1],192],
  'От тоннеля идите вдоль края долины к останкам Макса. Дальше за открытым участком ищите дом зверолова.',
  'Keep to the edge of the valley from the tunnel to Max’s body. Look for Trapper’s Homestead beyond the clearing.'],
 [[168,[47,21.8],[37,22],171,[23,29.3],[23.6,35.6],179],
  'От лесозаготовок выходите к пням на вырубке. За открытым склоном ищите русло замёрзшего ручья.',
  'From Logging Camp, follow the stumps to the clearcut. Look beyond the open slope for the frozen creek bed.'],
 [[181,[54.1,59],[55.2,47.6],176,[64.8,33],[71.7,27.5],170,169],
  'От офиса турбазы выйдите к путям. Пройдите мимо разбитых вагонов и погрузочной площадки к железнодорожному мосту.',
  'Head to the railway from Camp Office. Pass the derailed cars and train loading area on your way to the railway bridge.'],
 [[116,[20.9,12.8],[29,14.4],[38.8,13.2],118,[45.4,32.2],124,[46.1,40.5],130],
  'От церкви следуйте по дороге к банку. Пройдите по главной улице Милтона к заправке «Орка».',
  'Follow the road from the church to the bank. Take the main street through Milton to Orca Gas Station.'],
 [[130,[49,50.7],131,[46.2,57.4],[55.3,58.8],[65,62.6],[74,65],134],
  'От заправки найдите парк Милтона. Дальше на пути к пещере у Загадочного озера понадобятся тросы.',
  'Reach Milton Park from the gas station. Allow time for the ropes on the way to the Mystery Lake cave.'],
 [[116,[23,9.3],[34.3,6.6],115,114],
  'За церковью ориентируйтесь на вагончик. Тропа за ним ведёт к пещере в Долину Тихой реки.',
  'Use the trailer beyond the church as a landmark. The trail past it leads to the Hushed River Valley cave.'],
 [[5,[28.7,26.8],7],'От метеостанции идите к жилому корпусу.','From the weather station, head to the bunkhouse.'],
 [[22,[30.3,70.2],23],'Найдите соседнюю хижину у Последнего дома.','Look for the neighbouring cabin near Last Lonely House.'],
 [[628,399,400],'Поднимитесь от причала к маяку. Пройдите мимо дома смотрителя к судну у берега.','Climb from the dock to the lighthouse. Pass the keeper’s cabin on your way to the ship by the shore.'],
 [[408,[19,62.2],[11,61.8],661],'Заберите трос у церкви. Ищите скалу у святилища, чтобы спуститься на участок 5.','Get the rope from the church. Look for the anchor by the shrine to descend to section 5.'],
 [[410,409,[55.6,85.8],411],'Осмотрите дом у грота и вернитесь к пещере у берега.','Search the cabin by the grotto and return to the coastal cave.'],
 [[654,[29.5,10.1],653],'Дверь за спиной заперта. К окну нижней части ГЭС возвращайтесь по узкому выступу у стены.','The door locks behind you. Follow the narrow wall ledge to the Lower Dam window.'],
 [[169,[87,25],172,[96,22],166],'За железнодорожным мостом пройдите мимо вагончиков к воротам ГЭС.','Beyond the railway bridge, pass the trailers and head for the dam gates.'],
 [[181,184,[71,70],188,[85,82],189],'От офиса спуститесь к озеру. Ориентируйтесь на рыбацкие домики и дальние хижины у берега. Проверяйте лёд.','Head down to the lake from the office. Look for fishing huts and the cabins on the far shore. Check the ice.'],
 [[180,[17.3,52],603],'У безымянного пруда ищите укрытие охотника на юго-западном берегу.','Look for the blind on the southwest side of Unnamed Pond.'],
 [[124,122,[29,35],[19,37],126],'Из Милтона идите к старой школе. Дальше держитесь западнее, к полям фермы.','Pass the old schoolhouse in Milton and head west to the farm fields.'],
 [[118,119,123],'От банка пройдите мимо жилого дома к почте.','Walk from the bank past the house towards the post office.'],
 [[324,329,332],'От фермерского дома пересеките усадьбу в сторону моста.','From the farmhouse, cross the farmstead towards Heartbreak Bridge.'],
 [[338,[71,79],342,343,344],'От церкви спуститесь в посёлок. У магазина поверните к общественному центру.','Head down from the church to Thomson’s Crossing. Turn at the store towards the community hall.'],
 [[68,69,71],'От диспетчерской вышки пройдите мимо терминала к главному ангару.','From the control tower, pass the terminal and head for the main hangar.'],
 [[368,372,[82,61],379,380],'В прибрежном посёлке найдите гараж. Далее ориентируйтесь на коттеджи и конец дороги.','Find the garage in the townsite. Follow the road past the cottages to Commuter’s Lament.'],
 [[391,[39.8,39],388],'От каменной церкви ищите вход в заброшенную шахту к северо-западу.','Look northwest of the Stone Church for the abandoned mine entrance.'],
 [[222,221,224],'От домов рабочих выйдите к длинному мосту. За ним держитесь к консервному заводу.','From the residences, take the long bridge towards the cannery.'],
 [[95,96],'Пройдите через ремонтный двор в сторону мастерской.','Cross the maintenance yard towards the shed.'],
 // Keep existing indices stable for shared ?walk= links. Only these two map positions are known.
 [[620,297],
  'От Логова рыбака идите вверх по реке мимо бочки для огня. У Широкого водопада ищите подъём к скрытому проходу за потоком. Осторожно, уступ узкий.',
  'Head upstream from Angler’s Den past the burn barrel. At Broad Falls, look for the climb to the hidden passage behind the water. Take care on the narrow ledge.',
  {landmarksOnly:true}]
];
const walkAt=new Map(),trailList=[];
for(const [nodes,ru,en,options] of walks){
 const stops=nodes.filter(Number.isInteger).map(i=>get('l'+i));
 const k=stops[0].k,[x,y,a,b]=A.boxes[k];
 const path=nodes.map(v=>Array.isArray(v)?{x:x+v[0]*a/100,y:y+v[1]*b/100}:get('l'+v));
 const walk={stops,path,k,text:[ru,en],index:trailList.length,landmarksOnly:!!options?.landmarksOnly};
 trailList.push(walk);
 for(const p of stops){
  const paths=walkAt.get(p.id)||[];
  paths.push(walk);walkAt.set(p.id,paths);
 }
}
let footpath=null,autoTrail=false;
const trackSample=()=>`<svg width="62" height="23" viewBox="0 0 62 23" aria-hidden="true"><path d="M5 18L32 5 57 16" stroke="#092934" fill="none" stroke-width="6"/><path d="M5 18L32 5 57 16" stroke="#56f5da" fill="none" stroke-width="3" stroke-dasharray="8 3"/><g stroke="#053130" fill="#6ef2d4"><circle cx="5" cy="18" r="4"/><circle cx="32" cy="5" r="4"/><circle cx="57" cy="16" r="4"/></g></svg>`;
function localWalks(){
 const list=trailList.slice().sort((a,b)=>(b.k===region)-(a.k===region)||a.k-b.k);
 return `<details class="localOdds"><summary>${t('Пути по ориентирам','Local trails')} · ${list.length}</summary>${list.map(v=>row('trail:'+v.index,ico('route',16),`<b>${v.stops.map(o=>esc(label(o))).join(' → ')}</b><small>${nameOf(v.k)}${v.landmarksOnly?t(' · Только ориентиры',' · Landmarks only'):''}</small>`,ico('next',16))).join('')}</details>`;
}
function walkDetails(p){
 const paths=walkAt.get(p.id);if(!paths)return '';
 const i=Math.max(0,paths.indexOf(footpath)),route=paths[i];
 return `<section class="walkguide">${paths.length>1?'<div class="segments">'+paths.map((v,n)=>chips('walk:'+n,t('Путь ','Path ')+(n+1),n===i)).join('')+'</div>':''}
 <div class="itinerary">${route.stops.map((o,n)=>`<span class="${p===o?'here':''}"><b>${n+1}</b> ${esc(label(o))}</span>`).join('')}</div>
 <p>${route.text[lang]}</p><button type="button" class="link" data-a="showwalk">${route.landmarksOnly?ico('target',16)+t('Показать обе точки','Show both points'):trackSample()+t('Показать весь путь','Show full path')}</button>
 <small>${route.landmarksOnly?t('Схема условная. Точное положение бочки и путь за водопадом неизвестны.','Schematic only. The exact barrel location and the route behind the falls are unknown.'):t('По ориентирам · обходы уточняйте в игре','Landmarks only · check detours in game')}</small></section>`;
}
function fitWalk(keep=false){
 if(!footpath||region!==footpath.k)return;
 if(!keep)closePopup();
 autoTrail=true;
 const pts=footpath.path.map(p=>rotate(p.x,p.y)),xx=pts.map(p=>p[0]),yy=pts.map(p=>p[1]);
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
 if(!s.landmarksOnly){
  const pts=s.path.map(p=>screen(p.x,p.y));
  const path=new Path2D();
  for(const [x,y] of pts)path.lineTo(x,y);
  line(path,'#07212df2',7);line(path,'#59f7d8',3.3,[9,5]);
  for(let i=1;i<pts.length;i++){
   const [a,b]=pts[i-1],[x,y]=pts[i];
   if(Math.hypot(x-a,y-b)<48)continue;
   ctx.save();ctx.translate((x+a)/2,(y+b)/2);ctx.rotate(Math.atan2(y-b,x-a));
   fill('M-6-6L7 0-6 6-3 0Z','#71ffe8');line('M-6-6L7 0-6 6-3 0Z','#09272d',1.25);ctx.restore();
  }
 }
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
