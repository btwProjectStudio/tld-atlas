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
 [[654,[29.5,10.1],653],'Дверь за спиной заперта. К окну нижней части ГЭС возвращайтесь по узкому выступу у стены.','The door locks behind you. Follow the narrow wall ledge to the Lower Dam window.']
];
const walkAt=new Map();
for(const [nodes,ru,en] of walks){
 const stops=nodes.filter(Number.isInteger).map(i=>get('l'+i));
 const k=stops[0].k,[x,y,a,b]=A.boxes[k];
 const path=nodes.map(v=>Array.isArray(v)?{x:x+v[0]*a/100,y:y+v[1]*b/100}:get('l'+v));
 const walk={stops,path,k,text:[ru,en]};
 for(const p of stops){
  const paths=walkAt.get(p.id)||[];
  paths.push(walk);walkAt.set(p.id,paths);
 }
}
let footpath=null;
const trackSample=()=>`<svg width="62" height="23" viewBox="0 0 62 23" aria-hidden="true"><path d="M5 18L32 5 57 16" stroke="#092934" fill="none" stroke-width="6"/><path d="M5 18L32 5 57 16" stroke="#56f5da" fill="none" stroke-width="3" stroke-dasharray="8 3"/><g stroke="#053130" fill="#6ef2d4"><circle cx="5" cy="18" r="4"/><circle cx="32" cy="5" r="4"/><circle cx="57" cy="16" r="4"/></g></svg>`;
function walkDetails(p){
 const paths=walkAt.get(p.id);if(!paths)return '';
 const i=Math.max(0,paths.indexOf(footpath)),route=paths[i];
 return `<section class="walkguide">${paths.length>1?'<div class="segments">'+paths.map((v,n)=>chips('walk:'+n,t('Путь ','Path ')+(n+1),n===i)).join('')+'</div>':''}
 <p>${route.text[lang]}</p><button type="button" class="link" data-a="showwalk">${trackSample()}${t('Показать весь путь','Show full path')}</button>
 <small>${t('По ориентирам · обходы уточняйте в игре','Landmarks only · check detours in game')}</small></section>`;
}
function fitWalk(){
 if(!footpath||region!==footpath.k)return;
 closePopup();
 const pts=footpath.path.map(p=>rotate(p.x,p.y)),xx=pts.map(p=>p[0]),yy=pts.map(p=>p[1]);
 const x=Math.min(...xx),y=Math.min(...yy),a=Math.max(...xx)-x,b=Math.max(...yy)-y;
 const roomW=w-(mobile()?78:172),roomH=h-(mobile()?238:202);
 z=clamp(Math.min(roomW/Math.max(a,1),roomH/Math.max(b,1)),fit,3);
 [cx,cy]=unrotate(x+a*.5+(mobile()?0:28)/z,y+b*.5-(mobile()?13:0)/z);
 position=null;toolbar();frame();
}
function drawWalk(){
 const s=footpath;if(!s||s.k!==region||mode==='world')return;
 const pts=s.path.map(p=>screen(p.x,p.y));
 ctx.save();
 const path=new Path2D();
 for(const [x,y] of pts)path.lineTo(x,y);
 line(path,'#07212df2',7);line(path,'#59f7d8',3.3,[9,5]);
 for(let i=1;i<pts.length;i++){
  const [a,b]=pts[i-1],[x,y]=pts[i];
  if(Math.hypot(x-a,y-b)<48)continue;
  ctx.save();ctx.translate((x+a)/2,(y+b)/2);ctx.rotate(Math.atan2(y-b,x-a));
  fill('M-6-6L7 0-6 6-3 0Z','#71ffe8');line('M-6-6L7 0-6 6-3 0Z','#09272d',1.25);ctx.restore();
 }
 for(const [i,p] of s.stops.entries()){
  const [a,b]=screen(p.x,p.y);
  if(a<0||b<0||a>w||b>h)continue;
  circle(a,b,13,'#68f3cf','#0b2232',3);font(12);words(String(i+1),a,b+1,'#09242a');
  hits.push([a,b,14,14,p]);occupied.push([a,b,30,30]);
  font(12);
  const tw=Math.min(188,ctx.measureText(label(p)).width+16);
  const x=clamp(a,tw/2+5,w-tw/2-5);
  for(const yy of [b-29,b+29,b-54,b+54]){
   if(yy<12||yy>h-15||!fits(x,yy,tw,23))continue;
   box(x-tw/2,yy-11,tw,22,6,'#0b2430','#65dbbf');words(label(p),x,yy+1,'#effefb',null,tw-9);
   hits.push([x,yy,tw/2,12,p]);occupied.push([x,yy,tw,23]);break;
  }
 }
 ctx.restore();
}
