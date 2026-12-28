
'use strict';
// Preserve all existing IDs, including the two different Carter Dam doors.
const exitIndex={
 425:[22],426:[21],427:[10],428:[8],445:[5],446:[21],648:[23],
 443:[4],444:[22],646:[7],647:[24],439:[13],440:[14],441:[13],644:[5],
 420:[12],640:[10],641:[3],650:[9],418:[8],419:[25],421:[11],422:[3],
 423:[8],424:[10],429:[21],430:[8],442:[7],645:[7],438:[7],618:[24],
 416:[17],417:[25],638:[18],639:[16],636:[15],652:[17,18],635:[15],
 651:[16,18],412:[17,16],634:[15],431:[4],432:[12],642:[3],433:[5],
 653:[3],447:[4],434:[14],643:[5],637:[15],649:[9],747:[6],748:[23],
 626:[19],628:[6],...annaExitIndex
};
const specialExits={...exitIndex,114:[11],134:[3],21:[17,16],234:[5]};
const exitsTo=(from,to)=>byRegion[from].filter(p=>p.kind==='place'&&exitIndex[p.id.slice(1)]?.includes(to));
// World-map connections are schematic. Bends separate nearby lines without
// moving the exits or creating a new junction where two lines cross.
const worldEnd=p=>annaProjected[p.id]||[p.x,p.y];
const worldPassages=(()=>{
 const bends={'18-15-0':-.65,'22-5-2':-.75,'7-13-2':.60};
 const pairs={'7-13-2':[439,442],'7-13-0':[441,645]};
 function link(start,end,kind,bend,oneWay=false){
  const [x,y]=worldEnd(start),[u,v]=worldEnd(end);
  if(kind===3)return {start,end,kind,oneWay,control:[29550,4400],
    d:'M'+x+' '+y+' C30300 9010 29050 6850 30080 4470 S32200 1370 '+u+' '+v};
  if(annaGrid[start.k])bend=0;
  const control=[(x+u)/2-(v-y)*bend,(y+v)/2+(u-x)*bend];
  return {start,end,kind,oneWay,control,d:`M${x} ${y} Q${control[0]} ${control[1]} ${u} ${v}`};
 }
 return A.edges.flatMap(([a,b,kind])=>{
  const id=[a,b,kind].join('-');
  // The door locks behind the player. Only the window leads back in.
  if(id==='3-22-0')return [link(get('l425'),get('l654'),0,.12,true),link(get('l653'),get('l425'),0,.12,true)];
  const [start,end]=pairs[id]?.map(n=>get('l'+n))||[exitsTo(a,b)[0],exitsTo(b,a)[0]];
  return start&&end?[link(start,end,kind,bends[id]??.12)]:[];
 });
})();
function activePassage(edge){
 const a=edge.start.k,b=edge.end.k;
 return route.some((k,i)=>i>0&&((route[i-1]===a&&k===b)||(!edge.oneWay&&route[i-1]===b&&k===a)));
}
const travelNotes={
 '3-8':['От дальнего конца железной дороги идите через тоннель. В топи держитесь насыпи, лёд у камышей ненадёжен.','Follow the rails through the tunnel. Keep to the embankment across the muskeg to avoid weak ice.'],
 '3-10':['У хижины зверолова найдите пещеру. На участке между пещерой и парком Милтона предстоят спуск и подъём по тросам.','Find the cave near Trapper’s Homestead. Allow stamina for a rope descent and a climb between the cave and Milton Park.'],
 '3-21':['Идите по рельсам мимо плотины. В ущелье путь идёт по узким участкам полотна.','Follow the rails past Carter Dam. Watch for narrow stretches of track in the ravine.'],
 '3-22':['Из нижней части ГЭС наружу ведёт односторонняя дверь. Для возвращения пройдите по выступу плотины и войдите в разбитое окно.','Leave the Lower Dam through the one-way door. To return, cross the narrow ledge and climb through the broken window.'],
 '4-5':['Ищите шахту «Пепельные холмы» выше дороги. Возьмите фонарь для тёмных развилок. Лифт нижней шахты для перехода не нужен.','Look for the Cinder Hills mine high above the highway. Bring light for the forks. The lower mine elevator is not part of this crossing.'],
 '4-21':['Поднимитесь к железной дороге. На разрушенной эстакаде обходите пролом по оставшейся балке.','Climb to the railway. Use the remaining beam to cross the broken trestle.'],
 '4-23':['Следуйте вдоль берега мимо заброшенной смотровой дороги в сторону дальнего завала. Следите за волками у машин.','Stay on the coastal road towards the far rockfall. Check for wolves around parked cars.'],
 '5-7':['Ориентир в долине — заброшенный бункер у подножия обрыва. Подъём к горе по тросу, оставьте запас сил.','Look for the abandoned bunker below the cliff in the valley. Save stamina for the rope to the mountain.'],
 '5-22':['Пройдите пещерную систему у реки с источником света. Со стороны долины ориентируйтесь на Сигнальный холм.','Take a light into the river cave system. Signal Hill is a landmark on the valley side.'],
 '5-24':['Держитесь дороги на южную часть перевала. На пути к тюрьме нужно пройти и северную часть.','Follow the road into Keeper’s Pass South. Cross the northern section as well to reach the prison region.'],
 '6-19':['«Фулмар» у завода «Хиберния» связывает материк с подземным причалом маяка. Запаситесь на обратный путь. Нужна «Железная дорога».','The Fulmar links Hibernia with the underground lighthouse dock. Allow supplies for the return crossing. Requires Iron Road.'],
 '6-23':['Переход через заброшенную шахту № 3. На шоссе ищите вход выше дороги, в Зоне запустения — за церковью у западного края. Возьмите свет.','Use Abandoned Mine No. 3. Look uphill from the road on the highway side and west of the church in Desolation Point. Bring light.'],
 '7-13':['Два варианта — пешком через ущелье у Эхо-Лощины или через пещеру со стороны Оленьей поляны. Выходы в каньоне разные.','Two options lead to different parts of the canyon. Walk through the Echo Ravine passage or take the cave by Deer Clearing.'],
 '7-14':['Через пещеру у северо-западных скал. До входа запаситесь светом, на открытом участке проверьте маршрут волков.','Take the cave by the northwestern cliffs. Pack a light and check for wolf patrols in the open.'],
 '8-9':['Пересеките тоннель по железной дороге. Дальше путь к ремонтной базе обходит завал.','Walk the tracks through the tunnel. Detour around the rockslide to reach the maintenance yard.'],
 '8-10':['Путь через котловину Милтона. Для подъёма к ферме оставьте силы на тросы и снимите перегруз.','Go through Milton Basin. Leave room in your pack and save stamina for the ropes up to the farm.'],
 '8-12':['Пещера в южной части топи ведёт к нижней части бухты. К вышке удобнее заходить сверху через Ущелье.','The southern muskeg cave reaches the low part of the inlet. Approach the lookout from above via the Ravine.'],
 '9-25':['За сломанным мостом пройдите через тоннель и следуйте по ветке. Возьмите свет для тёмных участков.','Beyond the broken bridge, walk through the tunnel and stay on the branch line. Carry a light.'],
 '10-11':['Доберитесь до пещеры за церковью св. Кристофера. В долине нет обычных домов, пригодится спальник.','Find the cave beyond St. Christopher’s Church. Pack a bedroll as the valley has no conventional houses.'],
 '12-21':['В Ущелье нужен спуск на дно. Проверьте трос у скалы и запас сил для возвращения. Путь ведёт к верхней части бухты.','Descend into the ravine. Check the rope anchor and save energy for the return climb. This route reaches the upper inlet.'],
 '14-24':['Северная часть перевала выходит к дороге через тоннель. На пути в долину пройдите обе половины перевала.','The north pass meets the road through a tunnel. Cross both halves of the pass on your way to the valley.'],
 '15-16':['От станции выбирайте дорогу к аэродрому. При тумане следуйте по дороге до ограждения.','Take the road from the depot towards the airfield. In fog, keep to the road until the fence.'],
 '15-17':['От станции идите по ветке в сторону рудника. В промышленной зоне обходите заражённые участки.','Follow the line from the depot towards the mine. Avoid contaminated ground in the industrial area.'],
 '15-18':['От перевалочной станции идите по дороге вверх к перевалу. Готовьтесь к сильному холоду и стаям.','Follow the uphill road from the depot to the pass. Prepare for extreme cold and wolf packs.'],
 '15-25':['Следуйте по путям к перевалочной станции. Дальше пути к аэродрому, шахте и перевалу расходятся.','Follow the tracks to the transfer depot. The airfield, mine and pass routes split here.']
};
const threeWay=['Общая пещера с тремя выходами. Возьмите свет и отмечайте пройденные развилки. Третий выход ведёт в другой район Дальней территории.','A shared cave with three exits. Carry a light and mark forks as you pass. The third exit leads to another Far Territory region.'];
for(const k of ['16-17','16-18','17-18'])travelNotes[k]=threeWay;
for(const [a,b,kind] of A.edges){
 if(!isTrack(a)&&!isTrack(b))continue;
 travelNotes[[Math.min(a,b),Math.max(a,b)].join('-')]=kind===4?
  ['Переход по тросу у водопадов и мосткам. Поезд идёт через участок 4.','Use the rope near the waterfalls and the walkways. Trains go via Section 4.']:
  a===29&&b===31?['Путь к укрытию поезда проходит через развилку на участке 4.','The branch at Section 4 leads to the train shelter.']:
  ['Железнодорожный переход. Проверьте стрелки и ворота перед отправлением.','Rail connection. Check switches and gates before leaving.'];
}
function passTip(a,b){return localized(travelNotes[[Math.min(a,b),Math.max(a,b)].join('-')])||''}
function exitNotes(a,b){
 return note(passTip(a,b))+exitsTo(a,b).map((o,i,all)=>btn('select:'+o.id,'target',t('Показать выход','Locate exit')+(all.length>1?' '+(i+1):''),'link')).join('');
}
function legInfo(a,b){return '<details class="leg"><summary>'+t('Как пройти','Directions')+'</summary>'+exitNotes(a,b)+'</details>'}

