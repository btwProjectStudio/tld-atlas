
'use strict';
// BPS · Vehicle inspection. Schematics are search aids. Map annotations
// identify a vicinity only. Never assign them to a compartment by distance.
const vehicleCabin=(()=>{
 const text=(ru,en,es)=>[ru,en,es][lang];
 const kinds=new Set(['sedan','truck','car','tractor','bus','railTruck','mattTruck']);
 // BPS transport appendix. Only these full vehicle marks accept an inspection.
 // Generic engine/wing/gear marks, crash sites and any site with an existing
 // floor plan keep their own behaviour. The IDs are from the BPS register.
 const rollingTypes=new Map();
 for(const [kind,ids] of [
  ['plane','l10600 l10601'],['heli','l10602 m16-220'],
  ['handcar','l576 m17-215'],['engine','l799'],
  ['speeder','l573 l571'],['wagons','l574 l572 m15-9001 l575 l569 l570 m25-36 l770 m29-9002 m30-9006 m30-9007 m26-9200 m26-9201 m26-9202 m26-9203 m28-9200 m28-9201 m28-9202 m28-9203 m28-9204']
 ])for(const id of ids.split(' '))rollingTypes.set(id,kind);
 function rollingEntry(p){
  const wanted=rollingTypes.get(p?.id);
  if(!wanted||p.retired||p.pack||!items.has(p.id)||siteFor(p))return null;
  const q=mapPrint.sheet(p.k).index.get(p.id);
  return q&&q.id===p.id&&q.type===wanted?q:null;
 }
 // Coordinates below refer only to the 600 by 260 inspection panel.
 const rollingZones={
  plane:[[[2,172,99],[4,238,93]],[[3,238,166],[5,329,154]]],
  heli:[[[2,105,104],[4,170,92]],[[3,170,172],[5,264,162]]],
  handcar:[[[1,299,129]],[[6,170,169],[7,423,164]]],
  speeder:[[[6,172,105],[7,428,105]],[[8,300,184]]],
  wagons:[[[6,126,108],[7,472,108]],[[8,298,183]]],
  engine:[[[2,102,105],[7,454,106]],[[3,163,165],[8,327,191]]]
 };
 const flightNames={
  2:['Приборы','Controls','Mandos'],3:['Пилот','Pilot','Piloto'],
  4:['Второе кресло','Other seat','Otro asiento'],5:['Позади кресел','Behind seats','Tras los asientos']
 };
 const rollingNames={plane:flightNames,heli:flightNames,
  handcar:{1:['Рычаг','Lever','Palanca'],6:['Передний край','Front edge','Borde frontal'],7:['Задний край','Rear edge','Borde trasero']},
  speeder:{6:['Левая лавка','Left bench','Banco izquierdo'],7:['Правая лавка','Right bench','Banco derecho'],8:['У двери','Doorway','Entrada']},
  wagons:{6:['Левый торец','Left end','Extremo izq.'],7:['Правый торец','Right end','Extremo der.'],8:['У проёма','Doorway','Abertura']},
  engine:{2:['Приборы','Controls','Mandos'],3:['Кабина','Cab','Cabina'],7:['Задняя часть','Rear','Parte trasera'],8:['У прохода','Walkway','Pasillo']}
 };
 function rollingFoot(s){
  if(['m30-9006','l770','m26-9200','m26-9202','m28-9200','m28-9204'].includes(s.id)){
   return '<p>'+text('Одна карточка на группу вагонов. Номер вагона неизвестен.','This record covers a group of cars. The individual car is unknown.','Esta ficha abarca un grupo de vagones. Se desconoce el vagón concreto.')+'</p>';
  }
  if(s.id!=='l799'||items.get('m31-1')?.anchor!==s.id)return '';
  const token=items.get('m31-1');
  if(token.retired||!visibleAt(token,s.level))return '';
  return '<button type="button" class="vcReveal" data-cabin="train-info">'+ico('book',16)+text('Подсказка к поезду','Train hint','Pista del tren')+'</button>';
 }
 // Original sectional artwork based on the BPS exterior palettes and shapes.
 // No item, chest, battery or seat in the drawing is a recorded spawn.
 function rollingDrawing(k,plate,each,seat,id){
  const stroke=(d,color,size)=>'<path d="'+d+'" stroke="'+color+'" stroke-width="'+size+'" fill="none"/>';
  const platePath=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>';
  const glass='url(#vcGlass)',slate='#384e53',metal='#8aa6a5',ice='#f2ecd6';
  const rim='#142832',rust='#aa583e',ocher='#c38852';
  const both=fn=>fn(false)+'<g transform="translate(0 260) scale(1 -1)">'+fn(true)+'</g>';
  const screw=(x,y,r=4,c=metal)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const controls=(x,y)=>'<g transform="translate('+x+' '+y+')">'+plate(-13,-49,26,98,6,slate)+
   each(4,i=>screw(0,-34+i*22,8,rim)+stroke('M0 '+(-34+i*22)+'l-4-3',i%2?'#a7c7c0':'#ffb96e',2.4))+
   plate(10,-12,14,24,4,'#acc4b8')+stroke('M16 -6V6',rim,3)+'</g>';
  if(k==='plane'){
   const airfoil=()=>platePath('M207 74L233 13L258 7H320L315 80Z',ice)+
    platePath('M227 29L233 13L258 7H320L317 29Z',rust)+
    stroke('M228 39H317M285 39V63','#64838a',2)+
    platePath('M460 111L495 59H542L535 115Z',ice)+platePath('M481 80L495 59H542L538 80Z',rust);
   return both(airfoil)+
    plate(49,109,66,42,11,slate)+platePath('M53 125Q36 92 44 52Q56 38 62 110L66 130Q76 190 62 211Q52 221 52 146Z','#364d54')+
    both(()=>stroke('M48 53L47 68',ice,6))+
    platePath('M76 90L142 69Q250 47 341 69L522 109L564 119V141L522 151L341 191Q250 213 142 191L76 170Q58 130 76 90Z',ice)+
    both(()=>platePath('M78 93L141 73L145 91L90 107Z M330 73L524 113L501 120L361 98Z',rust))+
    platePath('M136 77Q118 130 136 183L186 191V69Z',glass)+stroke('M128 130H177',rim,3)+
    plate(172,65,191,130,16,'url(#vcMat)')+plate(289,80,61,100,10,'url(#vcBed)')+
    both(()=>stroke('M208 68H272',metal,5))+controls(175,130)+seat(238,99,53,52)+seat(238,161,53,52)+
    stroke('M279 80V180',metal,4)+plate(370,125,179,10,5,'#c75739')+plate(468,120,87,20,7,ice)+
    each(3,i=>plate(85+i*9,108,5,44,2,slate))+screw(58,130,10,metal);
  }
  if(k==='heli'){
   const rail=()=>plate(63,34,275,9,4,metal)+
    platePath('M111 42L127 84L139 79L125 41Z M260 43L274 84L286 80L273 42Z',slate);
   const vane=()=>platePath('M210 130L13 43L7 29L20 27L221 117Z M205 121L414 16L426 24L219 135Z',slate)+
    stroke('M24 37L43 45M389 36L406 27',ice,5);
   return both(vane)+both(rail)+
    platePath('M310 92L527 114L568 70L584 75L568 126L559 140L328 158Z','#d2673f')+
    stroke('M353 124L520 127',ice,7)+
    platePath('M50 104Q75 53 159 56L297 62Q350 70 372 128Q351 194 268 200H144Q43 200 44 129Z','#c8603b')+
    platePath('M52 128Q58 84 127 72V186Q53 175 52 128Z',glass)+stroke('M53 128H120',rim,3)+
    plate(111,66,196,129,9,'url(#vcMat)')+controls(110,130)+
    seat(169,99)+seat(169,162)+plate(207,89,13,83,4,slate)+
    seat(264,130,51,104)+both(()=>stroke('M140 61H275',ice,5))+
    each(4,i=>stroke('M'+(317+i*9)+' '+(94+i*4)+'v'+(69-i*8),rim,4))+
    plate(447,92,16,76,5,'#dc673d')+stroke('M527 91L569 162M526 161L569 91',rim,10)+
    stroke('M527 91L569 162M526 161L569 91',metal,4)+screw(548,128,9,ocher);
  }
  const track=each(15,j=>plate(j*41-1,31,15,198,2,'#674c3d','opacity=".59" stroke-width="1"'))+
   both(()=>stroke('M0 64H600',rim,11)+stroke('M0 64H600','#8b9b99',6)+stroke('M0 62H600','#c1ccbd',1.8));
  const bogies=(x,y)=>both(()=>[x,y].map(l=>plate(l-27,50,54,24,7,rim)+plate(l-23,57,46,6,2,metal)).join(''));
  if(k==='speeder'){
   const bench=x=>plate(x-57,83,114,50,6,'#163846')+
    plate(x-54,87,108,38,6,'#3b758b')+plate(x-54,76,108,16,4,'#598da2')+
    each(3,i=>stroke('M'+(x-27+i*27)+' 96v24','#255466',2));
   return track+bogies(167,433)+plate(77,46,446,168,10,'#925631')+plate(82,51,436,158,9,'#e1a344')+
    plate(96,65,408,130,6,'url(#vcMat)')+both(()=>[116,180,368,432].map(x=>plate(x,51,52,13,3,glass)).join(''))+
    both(()=>[85,503].map(x=>plate(x,76,12,43,3,glass)).join(''))+
    (id==='l571'?both(()=>[116,458].map(x=>plate(x,76,26,48,5,'#325c71')+plate(x+3,78,19,44,4,'#598da2')).join('')+
       plate(158,73,93,26,5,'#25485a')+plate(162,76,84,17,3,'#467e90')+
       plate(275,34,58,18,3,rim)+stroke('M281 41h46',ice,2))+
       plate(317,91,104,75,10,rim)+plate(322,95,94,64,7,'#647985')+
       plate(331,102,77,49,6,'#7f9296')+each(5,i=>stroke('M'+(348+i*10)+' 111v30',slate,3)):
     bench(172)+bench(428))+
    plate(254,183,92,32,3,metal)+plate(262,201,76,12,2,slate)+stroke('M269 207H331',ice,2)+
    both(()=>stroke('M112 68H241M358 68H488','#ffe1a3',3))+plate(248,52,104,10,2,ocher);
  }
  if(k==='handcar'){
   return track+bogies(190,409)+plate(133,58,334,144,6,'#604633')+
    each(9,j=>plate(139+j*36,64,35,131,3,j%2?'#b97d47':'#c89052','stroke-width="1.4"'))+
    both(()=>plate(145,76,310,9,2,slate)+each(5,j=>screw(155+j*72,80,3,metal)))+
    plate(258,86,84,89,6,slate)+plate(277,90,46,81,5,'#829795')+
    plate(203,120,194,20,5,slate)+stroke('M214 126H388','#b4c6bf',4)+
    [208,392].map(x=>plate(x-7,87,14,86,4,slate)+both(()=>plate(x-9,83,18,23,4,'#203038'))).join('')+
    screw(299,130,16,rim)+screw(299,130,9,metal);
  }
  const couplers=both(()=>plate(14,101,46,29,4,slate)+plate(535,101,52,29,4,slate))+
   plate(26,104,24,52,5,metal)+plate(548,104,24,52,5,metal);
  if(k==='wagons'){
   const planks=each(28,j=>plate(71+j*16.4,64,16,132,0,['#815539','#976a43','#986a40','#b08052'][j%4],'stroke-width="1" stroke="#483a30"'));
   return track+bogies(126,474)+couplers+plate(43,45,514,170,4,rust)+
    plate(53,53,494,154,5,rim)+planks+
    both(()=>stroke('M58 53H538','#bf694c',8)+stroke('M70 55H530',ocher,2)+
     each(7,j=>screw(82+j*73,53,3,ice)))+
    [74,519].map(x=>plate(x,60,8,141,2,'#354954')).join('')+
    plate(228,194,135,28,2,slate)+plate(239,185,112,19,3,'#93998a')+stroke('M248 192H343',ice,2)+
    plate(355,202,149,24,4,'#854630')+each(6,j=>plate(364+j*23,205,15,16,1,'#ba6e4a','stroke-width="1.3"'))+
    stroke('M59 83H72M59 102H72M59 121H72M59 140H72M59 159H72M59 178H72',metal,3);
  }
  if(k==='engine'){
   return track+bogies(140,477)+couplers+plate(45,50,507,160,6,slate)+
    plate(55,58,483,144,6,'url(#vcBed)')+
    plate(55,42,164,176,15,'#af513a')+plate(68,56,136,148,11,'url(#vcMat)')+
    plate(67,63,28,134,6,glass)+controls(110,130)+seat(166,165,47,50)+
    plate(144,70,43,47,5,'#465b5f')+stroke('M150 80H180M150 88H180',metal,2.4)+
    plate(221,76,302,108,9,'#253c44')+each(5,j=>plate(235+j*19,87,13,86,3,'#6d817e'))+
    screw(380,130,43,'#31454a')+screw(380,130,32,'#172c34')+screw(380,130,14,metal)+
    plate(450,86,56,88,5,'#ab7547')+each(5,j=>stroke('M462 '+(99+j*15)+'h30',rim,3))+
    both(()=>stroke('M230 64H528','#edc274',4)+stroke('M65 47H205',ice,3));
  }
  return '';
 }
 function entry(p){
  const rolling=rollingEntry(p);if(rolling)return rolling;
  if(!p||p.retired||p.pack||!items.has(p.id)||p.j&&p.j!==30)return null;
  const q=mapPrint.sheet(p.k).index.get(p.id);
  if(!q||!kinds.has(q.type))return null;
  // A location can share its printed footprint with several loot pins. The
  // pins must remain individual records, not alternate vehicle entrances.
  if(p.id===q.id||p.id===q.target.id||p.j===30&&[p.drawingSite,p.sheetSite].includes(q.id))return q;
  return null;
 }
 function kind(q){
  if(rollingTypes.has(q.id))return rollingTypes.get(q.id);
  if(q.type==='bus'||q.type==='tractor')return q.type;
  if(typeof fleetKind==='function'){
   const k=fleetKind(q.type,q.id);
   if(k==='railTruck'||k==='mattTruck'||k==='sedan'||k==='truck')return k;
  }
  if(['m9-9000','m9-128','m14-9000','m14-288'].includes(q.id))return 'railTruck';
  return q.type==='car'?'sedan':q.type;
 }
 const siteHint=()=>text('Осмотреть транспорт','Inspect vehicle','Examinar vehículo');
 const zoneTitle=(z,k)=>{
  if(k==='speeder'&&z===7&&state?.id==='l571')return text('Правый кожух','Right cover','Cubierta derecha');
  if(rollingNames[k]?.[z])return rollingNames[k][z][lang];
  const t=[
   ['Место не указано','Unspecified','Sin ubicación'],
   ['Под капотом','Under hood','Bajo el capó'],
   ['Бардачок','Glove box','Guantera'],
   ['Водитель','Driver','Conductor'],
   ['Пассажир','Passenger','Pasajero'],
   ['Задний ряд','Back seat','Fila trasera'],
   ['Багажник','Trunk','Maletero'],
   ['Кузов','Truck bed','Caja de carga'],
   ['Проход','Aisle','Pasillo'],
   ['Пол','Floor','Suelo']
  ];
  if(z===3&&lang===2&&k!=='tractor')return 'Al volante';
  if(z===2&&['sedan','truck','railTruck','mattTruck'].includes(k))return text('Панель и бардачок','Dash & glove box','Panel y guantera');
  if(z===8&&k==='mattTruck')return text('Снаружи','Outside','Exterior');
  if(z===9&&k==='tractor')return text('Кабина','Cab','Cabina');
  if(z===9&&['sedan','railTruck','truck','mattTruck'].includes(k))return text('Козырёк','Visor','Parasol');
  if(k==='bus'&&z===4)return text('Передние ряды','Front seats','Filas delanteras');
  if(k==='tractor'&&z===3)return text('Сиденье','Seat','Asiento');
  if(k==='tractor'&&z===7)return text('Справа у стекла','Right dash','Panel derecho');
  if(k==='tractor'&&z===8)return text('Слева у стекла','Left dash','Panel izquierdo');
  return (t[z]||t[0])[lang];
 };
 const category=k=>({
  sedan:['Легковой автомобиль','Passenger car','Automóvil'],
  railTruck:['Грузовик на рельсах','Rail truck','Camión en las vías'],
  truck:['Грузовик','Truck','Camión'],mattTruck:['Грузовик','Truck','Camión'],
  bus:['Автобус','Bus','Autobús'],tractor:['Трактор','Tractor','Tractor']
 }[k])[lang];
 // Zone IDs are stable numeric journal codes. Zero remains unassigned.
 // x and y belong to these drawings only and are never exported as world XY.
 function areas(k){
  if(rollingZones[k])return rollingZones[k];
  if(k==='bus')return [[[4,252,95],[5,489,95]],[[3,103,170],[8,364,130]]];
  // 1 was an unverified hood action. Never recycle it for another search zone.
  if(k==='tractor')return [[[7,300,91],[3,390,130]],[[8,300,169],[9,405,180]]];
  if(k==='mattTruck')return [[[2,197,92],[4,270,94],[8,348,24]],
    [[1,106,151],[9,188,183],[3,275,170],[7,452,138]]];
  const sedan=k==='sedan';
  return [[[2,197,92],[4,270,94],...(sedan?[[6,499,117]]:[])],
          [[1,106,151],[9,188,183],[3,275,170],sedan?[5,386,167]:[7,464,169]]];
 }
 function vehicleDrawing(k,id){
  const bus=k==='bus',sedan=k==='sedan',tractor=k==='tractor',rail=k==='railTruck';
  const baseColor=tractor?'#49755b':bus?'#c5a85e':sedan?'#4b8597':rail?'#b78547':'#ae6551';
  const light=tractor?'#9bc7a2':bus?'#edd39b':sedan?'#85bbca':rail?'#e7b769':'#efa985';
  const attrs='stroke="#091b23" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const plate=(x,y,w,h,r,fill,attr='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" '+attr+'/>';
  const each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const tyre=(x,y,w=62,h=22)=>'<g transform="translate('+x+' '+y+')">'+plate(-w/2,-h/2,w,h,7,'#162831')+
    '<path d="M'+(-w/2+7)+' 0h'+(w-14)+'" stroke="#394a50" stroke-dasharray="3 5" stroke-width="'+(h-5)+'" stroke-linecap="butt"/></g>';
  const wheel=(x,y)=>'<g transform="translate('+x+' '+y+')"><circle r="16" stroke="#071823" fill="none" stroke-width="7"/><path d="M0-15V0l12 9M0 0l-12 9" stroke="#b3c9c4" stroke-width="4"/><circle r="5" fill="#c6d3c7"/><circle r="16" stroke="#acbbb2" fill="none" stroke-width="2"/></g>';
  function seat(x,y,w=54,h=53){
   return '<g transform="translate('+x+' '+y+') scale('+w/54+' '+h/53+')">'+
    plate(-27,-26,54,52,10,'#4e3933')+plate(-28,-26,50,48,9,'url(#vcLeather)')+
    '<path d="M-21-19H16M-21 16H16" stroke="#f4be8b" stroke-width="1.7"/><path d="M-19-10H16M-19-2H16M-19 6H16" stroke="#653e32" stroke-width="2"/>'+
    plate(9,-26,17,51,6,'#a86343')+plate(16,-14,15,28,5,'#c7875b')+
    '<path d="M14-18V-22H19M21-8V8" stroke="#f1b881" stroke-width="2"/></g>';
  }
  const hood='<path d="M47 64L150 57V205L47 196Q34 130 47 64Z" fill="url(#vcPaint)"/>'+
    '<path d="M60 82L140 75M60 178L140 185M52 105V156" stroke="'+light+'" stroke-width="2.4"/>'+
    '<path d="M133 100v60M126 102v56M119 104v52" stroke="#1b3642" stroke-width="3" opacity=".8"/>';
  const glass='<path d="M159 58L188 64V196L159 202Q143 130 159 58Z" fill="url(#vcGlass)"/>'+
    '<path d="M162 85L181 69M155 122L181 96M154 147L180 122" stroke="#ecfffa" stroke-width="4" opacity=".45"/>'+
    '<path d="M186 70L171 115M186 139L169 188" stroke="#233d44" stroke-width="3"/>';
  const lamps='<path d="M35 73l11-8v28L34 97ZM35 187l11 8v-28l-12-4Z" fill="#fbe7a5"/>'+
    '<path d="M558 64h10v25h-10zM558 196h10v-25h-10z" fill="#e67654"/>';
  const dash=plate(186,65,21,130,4,'#40535a')+plate(189,73,17,40,4,'#b5b69c')+
    '<path d="M201 89v8M193 121v17M199 121v17" stroke-width="2"/>'+
    plate(197,124,101,12,4,'#33464d')+'<circle cx="235" cy="130" r="5" fill="#d2c8a9"/>'+wheel(213,168);
  const cabin=plate(182,56,145,148,5,'#22353b')+plate(197,66,100,129,4,'url(#vcMat)')+dash+
    seat(269,94)+seat(269,166)+'<path d="M305 66V194M311 66V194" stroke="#517275" stroke-width="3"/>';
  const bed=plate(332,53,218,154,6,'#223438')+plate(339,60,204,140,5,'url(#vcBed)')+
    '<path d="M342 61H540M342 198H541M541 67V190" stroke="#92a396" stroke-width="2"/>'+
    '<path fill="#667d7b" d="M435 59H512L505 79H442ZM435 201H512L505 181H442Z"/>'+
    '<path d="M353 66V194M526 66V194" stroke="#1c3135" stroke-width="3"/>';
  const rear=plate(319,56,102,148,4,'#20353c')+plate(332,67,66,126,6,'url(#vcMat)')+
    seat(386,130,49,133)+seat(386,95,49,59)+seat(386,165,49,59)+
    '<path d="M421 59L454 65V195L421 201Z" fill="url(#vcGlass)"/>'+
    '<path d="M428 111l19-21M428 147l19-21" stroke="#ecfffa" stroke-width="4" opacity=".45"/>'+
    plate(454,64,96,132,14,'#25393d')+plate(464,76,76,108,10,'url(#vcMat)')+
    '<path d="M544 102V158M530 171H475" stroke="#87aaab" stroke-width="2.8"/>';
  const mirrors='<path d="M175 52V29l11-10h8v29M175 208v23l11 10h8v-29" fill="url(#vcPaint)"/>'+
    '<path d="M189 27v16M189 233v-16" stroke="#c3e3db" stroke-width="4"/>';
  let body;
  if(rollingZones[k]){
   body=rollingDrawing(k,plate,each,seat,id);
  }else if(tractor){
   body=tyre(146,65,92,37)+tyre(146,195,92,37)+tyre(421,54,130,51)+tyre(421,206,130,51)+
    plate(68,96,457,68,9,'#354950')+plate(84,84,188,92,12,'url(#vcPaint)')+
    each(5,j=>plate(99+j*9,99,4,62,2,'#674d38','stroke-width="1"'))+
    plate(260,52,201,156,14,'url(#vcPaint)')+plate(276,64,166,132,9,'url(#vcMat)')+
    '<path d="M273 61h27v138h-27z" fill="url(#vcGlass)"/>'+
    plate(452,102,46,54,11,'#627b7c')+seat(390,130,73,79)+wheel(321,130)+
    '<path d="M356 85h33M356 174h33M183 91h68" stroke="#f9d7a3" stroke-width="3"/>';
  }else if(bus){
   body=tyre(114,47)+tyre(114,213)+tyre(478,47)+tyre(478,213)+
    plate(36,39,532,182,22,'url(#vcPaint)')+plate(52,52,498,156,11,'#213139')+
    '<path d="M51 58H74V202H51Z" fill="url(#vcGlass)"/>'+wheel(86,170)+seat(123,170,44,47)+
    plate(92,116,430,27,6,'url(#vcMat)')+each(6,j=>seat(204+j*56,88,37,48)+seat(204+j*56,172,37,48))+
    each(7,j=>'<path d="M'+(154+j*56)+' 47h38m-38 166h38" stroke="#d6e5d7" stroke-width="5"/>')+
    '<path d="M89 62h73v43H89Zm74-4v147" fill="url(#vcBed)"/>'+lamps;
  }else{
   body=(rail?'<path d="M0 66H600M0 194H600" stroke="#7696a2" stroke-width="6"/><path d="M0 66H600M0 194H600" stroke="#d3e2d6" stroke-width="1.5"/>':'')+
    tyre(110,55)+tyre(110,205)+tyre(474,55)+tyre(474,205)+
    plate(25,82,20,96,5,'#96acaa')+plate(555,72,19,116,5,'#94aaa9')+
    '<path d="M35 73Q47 47 159 47H419Q528 47 560 60L564 71V189L560 200Q528 213 419 213H159Q47 213 35 187Q24 130 35 73Z" fill="url(#vcPaint)"/>'+
    '<path d="M80 55H420M80 205H420" stroke="'+light+'" stroke-width="3"/>'+
    mirrors+hood+cabin+glass+(sedan?rear:bed)+lamps+
    '<path d="M199 49H315M199 211H315" stroke="#e1dfc7" stroke-width="3"/>'+
    '<path d="M287 50h14m-14 160h14M558 120v20" stroke="#304751" stroke-width="5"/>';
  }
  if(k==='mattTruck'){
   body+='<g stroke="#91cad5" stroke-width="2.3" stroke-linejoin="round">'+
    '<path d="M5 88L23 64L57 43L68 55L53 79L65 108L42 125L60 148L48 172L81 198L41 219L15 199L28 159L4 141Z" fill="#4187a1" opacity=".8"/>'+
    '<path d="M8 87L31 57L96 39L70 68L67 84L45 75L30 97ZM15 198L22 160L48 165L76 189L59 209Z" fill="#a3d8dc"/>'+
    '<path d="M8 88L39 66L61 80L56 98L30 111ZM30 142L57 134L45 159L29 155ZM35 195L62 188L53 204Z" fill="#e1f4ec"/>'+
    '<path d="M322 24L337 15L372 23L358 35L334 36Z" fill="#457e91" stroke-dasharray="4 4"/></g>';
  }
  if(crushed.has(id)||['m5-357','m5-9000','m10-9001'].includes(id))body+=crushedFront(id==='m4-9007');
  return '<defs>'+
   '<linearGradient id="vcPaint" x1="0" x2="0" y1="0" y2="1"><stop stop-color="'+light+'"/><stop offset=".35" stop-color="'+baseColor+'"/><stop offset=".85" stop-color="'+baseColor+'"/><stop offset="1" stop-color="#33535e"/></linearGradient>'+
   '<linearGradient id="vcGlass" x2=".8" y2="1"><stop stop-color="#466b7b"/><stop offset=".5" stop-color="#8ecdd0"/><stop offset="1" stop-color="#2a5765"/></linearGradient>'+
   '<linearGradient id="vcLeather" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#e4ab73"/><stop offset=".35" stop-color="#c88a59"/><stop offset="1" stop-color="#91583f"/></linearGradient>'+
   '<pattern id="vcMat" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#2a4045"/><path d="M0 6L6 0" stroke="#405759" stroke-width="1.5"/></pattern>'+
   '<pattern id="vcBed" width="10" height="13" patternUnits="userSpaceOnUse"><rect width="10" height="13" fill="#465f62"/><path d="M0 4H10" stroke="#2b4045" stroke-width="4"/><path d="M0 7H10" stroke="#709093" stroke-width="1.5"/></pattern>'+
   '</defs><g '+attrs+'>'+body+'</g>';
 }
 const box=document.createElement('dialog');
 box.id='vehicleCabin';box.setAttribute('aria-labelledby','vcName');
 document.body.appendChild(box);
 let state=null;
 const current=()=>state&&state.r===run();
 const localFind=f=>f.site===state.id&&f.level===state.level;
 const checksKey=z=>state.level+':'+state.id+':vehicle:'+z;
 const doneHere=z=>run().stops.includes(checksKey(z));
 const count=list=>list.reduce((a,f)=>a+f.qty,0);
 const product=f=>gearByTitle.get(normalize(f.title));
 const token=f=>product(f)!==undefined?oddsIcon(product(f)):ico('bag',18);
 const archivedZone=()=>text('Прежняя запись вне схемы','Previous entry outside the plan','Registro anterior fuera del plano');
 const areaName=(z,s=state)=>z&&!s.ids.includes(z)?archivedZone():zoneTitle(z,s.k);
 const findZone=f=>{
  const q=entry(items.get(f.site));if(!q)return '';
  const k=kind(q),known=areas(k).flat().some(([id])=>id===f.zone);
  return f.zone&&!known?archivedZone():zoneTitle(f.zone,k);
 };
 function link(p){
  if(p?.id==='m4-9002')return '<details class="wreckCheck"><summary>'+text('Осмотреть место крушения','Inspect crash site','Examinar el lugar del accidente')+'</summary><p>'+
   text('Осмотрите склон вокруг обломков. Во время северного сияния включите радиоприёмник и проверьте сигнал тайника. Нужны работающий передатчик и дополнение Tales from the Far Territory.',
   'Search the slope around the wreck. During an aurora, use the handheld radio to check for a cache signal. Requires a working transmitter and Tales from the Far Territory.',
   'Revisa la ladera junto a los restos. Durante una aurora, busca la señal del alijo con la radio portátil. Requiere un transmisor activo y Tales from the Far Territory.')+'</p></details>';

  const q=entry(p);if(!q)return '';
  return btn('vehicle:'+p.id,'fit',siteHint(),'accent vcEntry','aria-haspopup="dialog"');
 }
 function associations(s){
  // The atlas has no measured vehicle interior slots. Even the pins
  // with identical coordinates are merely annotations around a site.
  const seen=new Set(),out=[];
  for(const p of callouts.get(s.q.id)||[]){
   // The book and the note are now covered by the cabin search. The nearby
   // cache is a separate outdoor object. Do not lose journal links to it.
   if(s.hints&&((s.id==='l521'&&['m12-37','m12-120'].includes(p.id))||(s.id==='l522'&&p.id==='m12-75')))continue;
   if(p.j===30||p.k!==s.p.k||p.retired||p.unverifiedSite||p.scope!=='near'||p.sheetSite!==s.q.id||seen.has(p.id))continue;
   seen.add(p.id);
   const pin=legendById.get(p.id)||p;
   if(visibleAt(pin,s.level))out.push(pin);
  }
  return out;
 }
 function preceding(){
  const {id,level,r}=state,history=[];
  const set=new Set([r.uid]);
  for(const old of book.runs){
   if(set.has(old.uid))continue;
   set.add(old.uid);
   const list=old.finds.filter(f=>f.level===level&&f.site===id);
   if(!list.length)continue;
   history.push('<section><strong>'+esc(old.title||t('Прохождение','Run')+' '+(book.runs.indexOf(old)+1))+'</strong>'+
    list.map(f=>'<p class="vcReport">'+token(f)+'<span>'+esc(f.title)+' · '+areaName(f.zone)+'</span><b>× '+f.qty+'</b></p>').join('')+'</section>');
  }
  return history.length?'<details class="vcEarlier"><summary>'+text('Другие прохождения','Other runs','Otras partidas')+' · '+history.length+'</summary>'+history.join('')+'</details>':'';
 }
 // A coloured field observation never counts towards the player's log.
 // Level mask: bits 0..4, Pilgrim..Misery. A zero value means unknown.
 // Keep a historical lead separate from per-mode sightings and nearby pins.
 // BPS cabin observations. A bit only means the search spot was visible in
 // this mode. Several alternative items in a slot represent one lead.
 const visorSources=new Set(['m5-9008','m5-168','l525','l526','l521']);
 // Check one physical slot at a time. Search alternatives are deliberately
 // a single tip. A second mode mask never adds a second copy of that slot.
 function pointTips(s,hint,rest){
  const k=s.id,tip=(zone,kind,ru,en,es,bits=31,percent=0)=>
   hint(zone,kind,text(ru,en,es)+(percent?' · ≈'+percent+'%':''),bits);
  const adj=([a,b,c,d,e])=>[a,b,c,d,e][s.level];
  const matt=k==='l395',yard=k==='m6-177',gate=k==='m6-175',trail=k==='m6-9002',bridge=k==='m6-9003';
  const car=gate||trail||bridge;
  tip(1,'battery','Аккумулятор','Battery','Batería',31,adj([60,54,36,6,6]));
  tip(2,'box','Бардачок','Glove box','Guantera');
  if(matt){
   tip(3,'note','Записка со стороны водителя','Note on the driver’s side','Nota del lado del conductor');
   tip(7,'rope','Справа в кузове · трос, одно из двух мест','Right of bed · rope, one of two spots','Caja, derecha · cuerda, uno de dos lugares');
   tip(7,'clean','Слева в кузове · набор для чистки, одно из трёх мест','Left of bed · cleaning kit, one of three spots','Caja, izquierda · kit de limpieza, uno de tres lugares',7);
   tip(8,'metal','На льду со стороны пассажира · металлолом','On the ice by the passenger side · scrap metal','En el hielo del lado del pasajero · chatarra',31,adj([50,45,30,5,5]));
   return;
  }
  rest();
  if(!car){
   tip(2,'gear','Мелкие предметы на панели','Small items on the dash','Objetos pequeños en el panel',31,40);
   if(yard){
    tip(4,'note','Записка со стороны пассажира','Note on the passenger side','Nota del lado del pasajero');
    tip(7,'can','Канистра в кузове','Jerry can in the bed','Bidón en la caja',31,adj([35,32,21,3,3]));
   }
   return;
  }
  tip(6,'box','Багажник','Trunk','Maletero');
  const thirtyFive=gate?35:0;
  tip(2,'gear','У руля · мелкие вещи или еда','By the wheel · small items or food','Junto al volante · objetos o comida',31,thirtyFive);
  tip(2,'gear','Под стеклом · припасы','Supplies by the windshield','Provisiones junto al parabrisas',31,thirtyFive);
  tip(4,'gear','Панель справа · припасы','Right dash · supplies','Panel derecho · provisiones',31,thirtyFive);
  tip(4,'paint',bridge?'Перед пассажиром · два баллончика краски':'Краска у бардачка',bridge?'Two spray cans on the passenger dash':'Spray paint by glove box',bridge?'Dos aerosoles frente al pasajero':'Pintura junto a la guantera',31,gate?10:0);
  tip(4,'flare','Фальшфейер на панели','Flare on the dash','Bengala en el panel',31,gate?20:0);
  tip(3,'gear','Припасы у рычага','Supplies by the gear lever','Provisiones junto a la palanca',31,thirtyFive);
  tip(bridge?5:3,'paint',bridge?'Краска за передними сиденьями':'Краска у консоли',bridge?'Spray paint behind the seats':'Spray paint by the console',bridge?'Pintura detrás de los asientos':'Pintura junto a la consola',31,bridge?20:gate?10:0);
  tip(5,'hat','Одежда сзади','Clothing in the back','Ropa atrás',31,thirtyFive);
  if(gate){
   tip(5,'clean','Набор для чистки · одно из трёх мест','Cleaning kit · one of three spots','Kit de limpieza · uno de tres lugares',7);
   tip(4,'fuse','Сменный предохранитель · с дополнением','Replacement fuse · DLC','Fusible de repuesto · DLC',24);
  }
  if(trail)tip(4,'round','Винтовочный патрон · одно из трёх мест','Rifle cartridge · one of three spots','Cartucho de rifle · uno de tres lugares',7,38);
  if(bridge)tip(5,'tools','Инструменты · простые или качественные','Tools · simple or quality','Herramientas simples o de calidad');
 }
 function passTips(s,hint,rest){
  const k=s.id,north=k==='m24-9000',sedan=s.k==='sedan';
  const power=[60,54,36,6,6][s.level];
  hint(1,'battery',text('Аккумулятор','Battery','Batería')+' · ≈'+power+'%');
  hint(2,'box',text('Бардачок','Glove box','Guantera'));
  if(k!=='m24-9002')rest();
  if(!sedan){
   if(north)hint(2,'gear',text('Справа на панели · лекарства, спички или газировка','Right dashboard · medicine, matches or soda','Panel derecho · medicinas, cerillas o refresco')+' · ≈50%');
   else hint(2,'gear',text('Мелкие предметы на панели','Small items on the dash','Objetos pequeños en el panel')+' · ≈40%');
   if(north)hint(3,'paint',text('Краска на панели у водителя','Spray paint on driver’s dash','Pintura junto al volante')+' · ≈40%');
   return;
  }
  const bend=k==='m24-9006';
  hint(6,'box',text('Багажник','Trunk','Maletero'));
  hint(2,'gear',text('У руля · мелкие вещи','By the wheel · small items','Junto al volante · objetos'));
  hint(2,'gear',text('Под стеклом · припасы','Supplies by the windshield','Provisiones junto al parabrisas'));
  hint(4,'gear',text('Перед пассажиром · мелкие вещи','Small items on the right dash','Objetos en el panel derecho'));
  hint(4,'paint',text('Краска на панели','Spray paint on the dash','Pintura en el panel')+(bend?' · ≈10%':' · ≈1%'));
  hint(4,'flare',text('Средства розжига или фальшфейер','Fire supplies or a flare','Encendido o bengala')+(k==='m24-9001'?' · ≈20%':''));
  hint(3,'gear',text('Припасы у консоли','Supplies by console','Provisiones junto a la consola'));
  hint(5,'hat',text('Одежда сзади','Clothing in the back','Ropa atrás'));
  if(bend)hint(5,'paint',text('Краска за передними сиденьями','Spray paint behind the seats','Pintura detrás de los asientos')+' · ≈10%');
 }
 // A damaged front end changes the illustration and the set of supported
 // hints. Old journal entries retain their original numerical zone codes.
 const crushed=new Set(['m4-9100','m4-9007','m10-9007','m10-422','m10-437','m10-465','m10-456','m10-376','m12-281','eastCrash']);
 function crushedFront(snow){
  return '<g stroke-linejoin="round">'+
   '<path d="M25 82L58 65L74 79L94 72L127 110L79 120L68 158L55 161L45 184L23 168L33 137L22 121L40 102Z" fill="#284855"/>'+
   '<path d="M34 79L68 62L81 80L116 78L79 105L62 99L49 122L57 139L42 173L33 151L39 132L31 119L44 101Z" fill="#608b97"/>'+
   '<path d="M75 77L139 64L97 91L75 103L109 119L65 118L47 143L65 96Z" stroke="#367181" stroke-width="2" fill="#96c7c9"/>'+
   '<path d="M27 89L41 95L31 123L42 133L33 166L27 174L17 171L31 134L19 121Z" fill="#acbdb4"/>'+
   '<path d="M59 73L63 89L48 106L39 94Z" fill="#ffe5ae"/>'+
   '<path d="M160 65L166 90L161 98L172 111L160 123L156 150M183 85L166 90L152 82M184 128L172 111L184 104M160 123L182 148L168 170L177 193M151 115L161 98M161 145L168 170L158 186" stroke="#d8f6f1" stroke-width="1.8" fill="none"/>'+
   (snow?'<path d="M8 123L20 105L19 134L44 140L63 179L94 196L126 194L141 209L93 224L40 220L22 198L14 172Z" fill="#8fbfc7"/>'+
    '<path d="M8 123L19 113L20 135L45 141L64 179L94 196L127 194L137 205L90 210L57 199L43 183L32 157L12 169Z" fill="#e1f4ef" stroke="none"/>':'')+'</g>';
 }
 const valleyProfiles=new Set(['m5-413','m5-205','m5-9008','m5-9010','m5-9009','m5-168','m5-527','m5-182','m5-377','m5-9304','m5-357','m5-312','m5-587','m5-9303','m5-9000','m5-9011']);
 const townProfiles=new Set(['m10-9005', 'm10-9006', 'm10-9007', 'm10-210', 'm10-9008', 'm10-9009', 'm10-9001', 'm10-9010', 'm10-481', 'm10-232', 'm10-9305', 'm10-422', 'm10-437', 'm10-465', 'm10-456', 'm10-474', 'm10-419', 'm10-436', 'm10-376', 'm10-9300', 'm10-9301', 'm10-9302', 'm10-9303', 'm10-9304']);
 const reviewedCabin=id=>Object.hasOwn(inletVehicles,id)||townProfiles.has(id)||Object.hasOwn(railVehicles,id)||valleyProfiles.has(id)||Object.hasOwn(highwayVehicles,id);
 function highwayTips(s,hint,rest){
  const id=s.id;
  const one=text(' · одно из четырёх мест',' · one of four locations',' · uno de cuatro lugares');
  const cartridge=text('На панели · патрон для револьвера','Dashboard · revolver cartridge','Salpicadero · cartucho de revólver');
  const cleaning=text('На консоли · набор для чистки оружия','Console · firearm cleaning kit','Consola · kit de limpieza de armas');
  const sewing=text('Задний ряд · набор для шитья','Back seat · sewing kit','Asiento trasero · kit de costura');
  const magazine=text('На консоли · патроны для револьвера','Console · revolver ammunition','Consola · munición de revólver');
  const revolverBook=text('На консоли · руководство по револьверам','Console · revolver skill book','Consola · manual de revólver');
  const fishing=text('На панели · «Замёрзший рыболов»','Dashboard · The Frozen Angler','Salpicadero · El pescador helado');
  const box=()=>hint(2,'box',text('Бардачок','Glove box','Guantera'));
  const trunk=()=>hint(6,'box',text('Багажник','Trunk','Maletero'));
  const battery=(known=false)=>hint(1,'battery',text('Аккумулятор','Battery','Batería')+(known?' · ≈'+[60,54,36,6,6][s.level]+'%':''));
  const standard=()=>{
   battery(id==='m4-323'||id==='m9-9005'||id==='m10-9006');box();trunk();rest();
   hint(2,'gear',text('Перед рулём · перекус, снасти или патроны','In front of wheel · snack, tackle or ammunition','Frente al volante · comida, aparejos o munición'));
   hint(2,'gear',text('У стекла по центру · припасы или бытовые мелочи','Center dash · supplies or household items','Centro del panel · provisiones o enseres'));
   hint(4,'soda',text('Справа у стекла · напиток, топливо или лекарства','Right windshield · drink, fuel or medicine','Parabrisas derecho · bebida, combustible o medicinas'));
   hint(4,'paint',text('Справа на панели · краска','Right dash · spray paint','Panel derecho · pintura'));
   hint(4,'flare',text('Над бардачком · фальшфейер или морской фальшфейер','Above glove box · flare or marine flare','Sobre la guantera · bengala normal o marina'));
   hint(3,'gear',text('Между сиденьями · припасы','Between seats · supplies','Entre asientos · provisiones'));
   hint(5,'paint',text('За передними сиденьями · краска','Behind front seats · spray paint','Tras los asientos delanteros · pintura'));
   hint(5,'hat',text('Задний ряд · одежда или мелочи','Back seat · clothing or small items','Asiento trasero · ropa u objetos pequeños'));
  };
  if(Object.hasOwn(inletVehicles,id)){
   const found=(zone,kind,ru,en,es,bits=31)=>hint(zone,kind,text(ru,en,es),bits);
   const papers=()=>{
    found(4,'key','Пассажирское сиденье · памятка о ключе','Passenger seat · memento hint','Asiento del copiloto · pista de recuerdo',7);
    found(4,'note','У двери пассажира · записка','Passenger door · note','Puerta del copiloto · nota',7);
   };
   if(id==='m12-281'){
    box();trunk();rest();
    found(2,'snack','Перед рулём · еда или напиток','By the wheel · food or drink','Junto al volante · comida o bebida');
    found(4,'soda','У стекла пассажира · еда или напиток','Passenger window · food or drink','Ventanilla del copiloto · comida o bebida');
    found(5,'hat','За спинками · одежда','Behind the front seats · clothing','Tras los asientos · ropa');
    return;
   }
   if(s.k==='sedan'){
    standard();
    if(id==='m12-9002')found(3,'note','На месте водителя · записка','Driver’s seat · note','Asiento del conductor · nota');
    if(id==='m12-9005')papers();
    return;
   }
   box();rest();battery(true);
   const misc=()=>found(2,'gear','У бардачка · разные вещи','By the glove box · mixed supplies','Junto a la guantera · provisiones');
   switch(id){
    case 'l521':
     misc();
     if(!s.plainTruck){
      papers();
      found(2,'revolver','Центр панели · револьвер лесника · Far Territory, одно из трёх мест','Center dash · Forester’s Revolver · Far Territory, one of three locations','Centro del panel · revólver del guardabosques · Far Territory, uno de tres lugares',7);
     }
     break;
    case 'l522':
     found(2,'manual','У стекла · «Практические советы для оружейников»','By the windshield · Practical Gunsmithing','Junto al parabrisas · Armería práctica');
     found(3,'gear','Центр кабины · разные вещи','Center of cab · mixed supplies','Centro de la cabina · provisiones');
     found(7,'safe','Сразу за водителем · сейф','Behind the driver · safe','Detrás del conductor · caja fuerte');
     found(7,'powder','У правого края заднего борта · серный порошок','Right end of tailgate · sulfur powder','Extremo derecho del portón · azufre en polvo');
     break;
    case 'm12-9008':
     found(2,'glove','На панели · водительские перчатки','Dashboard · driving gloves','Panel · guantes de conducir');
     found(4,'can','У стекла со стороны пассажира · персики','Passenger side windshield · peaches','Parabrisas del copiloto · melocotones');
     found(2,'aid','Справа от бардачка · медикаменты, ткань или газета','Right of glove box · medicine, cloth or newsprint','Derecha de la guantera · medicina, tela o periódico');
     found(3,'logs','Между сиденьями · кедровые дрова','Between the seats · cedar firewood','Entre los asientos · leña de cedro');
     break;
    case 'm12-250':
     misc();
     found(7,'broom','Кузов · метла на древесину','Bed · broom for reclaimed wood','Caja · escoba para obtener madera');
     found(7,'fish','За водителем · две банки сардин','Behind the driver · two tins of sardines','Detrás del conductor · dos latas de sardinas');
     found(7,'fish','Слева у заднего борта · банка сардин','Left end of tailgate · tin of sardines','Izquierda del portón · lata de sardinas');
     break;
    case 'm12-9007':
     misc();
     found(7,'metal','У борта за водителем · металлический контейнер','Behind the driver · metal container','Detrás del conductor · contenedor metálico');
     found(2,'saw','Центр панели · ножовка','Center dash · hacksaw','Centro del panel · sierra para metales',7);
     break;
    default:misc();
   }
   return;
  }
  if((id.startsWith('m10-')&&crushed.has(id))||id==='m10-9009'&&s.damaged){
   rest();box();trunk();
   hint(2,'snack',text('Центр панели · перекус','Center dash · snack','Centro del panel · tentempié'));
   hint(4,'soda',text('Край панели · напиток или розжиг','Edge of dash · drink or kindling','Borde del panel · bebida o yesca'));
   hint(5,'hat',text('За сиденьями · одежда','Behind the seats · clothing','Tras los asientos · ropa'));
   if(id==='m10-9007')hint(2,'round',text('На панели · патроны для револьвера','Dashboard · revolver ammunition','Salpicadero · munición de revólver'),7);
   return;
  }
  if(crushed.has(id)){
   box();trunk();rest();
   hint(2,'snack',text('Перед рулём · перекус','In front of wheel · snack','Frente al volante · comida'));
   hint(4,'soda',text('Справа у стекла · напиток или розжиг','Right windshield · drink or fire supplies','Parabrisas derecho · bebida o encendido'));
   hint(3,'hat',text('Между сиденьями · одежда, ткань или газета','Between seats · clothing, cloth or newspaper','Entre los asientos · ropa, tela o periódico'));
   return;
  }
  if(id==='m5-312'){
   box();rest();battery(true);
   hint(2,'gear',text('У бардачка · мелкие вещи','Small items by glove box','Objetos junto a la guantera'));
   hint(7,'tools',text('Слева в кузове · простые или качественные инструменты','Left of truck bed · simple or quality tools','Izquierda de la caja · herramientas simples o de calidad'));
   hint(1,'pry',text('Спереди со стороны водителя · гвоздодёр','Front on driver’s side · prybar','Delante, lado del conductor · palanca')+one);
   hint(2,'injector',text('У бардачка · экстренный стимулятор, одно из трёх мест','Glove box area · emergency stim, one of three locations','Junto a la guantera · estimulante de emergencia, uno de tres lugares'),24);
   return;
  }
  if(id==='m23-30'){
   box();rest();battery(true);
   hint(2,'gear',text('Слева от бардачка · еда, снаряжение или медикаменты','Left of glove box · food, gear or medicine','A la izquierda de la guantera · comida, equipo o medicinas'));
   hint(7,'box',text('Слева у заднего борта · металлический контейнер','Left side by tailgate · metal container','Izquierda junto al portón · contenedor metálico'));
   return;
  }
  if(id==='m23-9000')hint(2,'note',text('Записка на панели у бардачка','Note on dash by glove box','Nota en el panel junto a la guantera'));
  if(['m5-357','m5-9000'].includes(id)){
   box();rest();hint(2,'gear',text('На панели у бардачка · разные вещи','Dash by glove box · mixed supplies','Panel junto a la guantera · provisiones variadas'));return;
  }
  if(id==='m5-9303')hint(4,'note',text('Записка на переднем пассажирском сиденье','Note on front passenger seat','Nota en el asiento del pasajero'));
  if(id==='m5-9011'){
   hint(5,'manual',text('За передним пассажиром · «Практические советы для оружейников»','Behind passenger · Practical Gunsmithing','Detrás del pasajero · manual de armería'));
   hint(3,'pry',text('На консоли · гвоздодёр','Console · prybar','Consola · palanca'));
   hint(2,'round',text('У бардачка · патроны для винтовки, одно из пяти мест','By glove box · rifle cartridges, one of five locations','Junto a la guantera · cartuchos de rifle, uno de cinco lugares'),7);
  }
  if(id==='m5-9304'){box();rest();battery(false);hint(2,'gear',text('На панели у бардачка · разные вещи','Dash by glove box · mixed supplies','Panel junto a la guantera · provisiones variadas'));hint(2,'round',text('Над бардачком · винтовочный патрон, одно из пяти мест','Above glove box · rifle cartridge, one of five locations','Sobre la guantera · cartucho de rifle, uno de cinco lugares'),7);return;}
  if(id==='m5-377'){hint(3,'manual',text('На консоли · «Дикая кухня»','Console · Wilderness Kitchen','Consola · Cocina en la naturaleza'));}
  if(id==='m5-527'){box();rest();battery(false);hint(2,'gear',text('На панели у бардачка · разные вещи','Dash by glove box · mixed supplies','Panel junto a la guantera · provisiones variadas'));hint(7,'box',text('Справа у заднего борта · металлический контейнер','Right side by tailgate · metal container','Derecha junto al portón · contenedor metálico'));return;}
  if(id==='m5-168'){
   hint(3,'note',text('Записка у водителя','Note by driver','Nota junto al conductor'));
   hint(2,'manual',text('У бардачка · «Не упусти цель»','By glove box · Stay on Target','Junto a la guantera · manual de tiro con arco'));
   hint(2,'round',text('На панели · патроны для револьвера','Dashboard · revolver ammunition','Salpicadero · munición de revólver'),7);
   hint(3,'saw',text('На консоли · ножовка','Console · hacksaw','Consola · sierra para metales'),24);}
  if(id==='m5-9009'){
   hint(5,'manual',text('За пассажиром · «Шитьё для начинающих»','Behind passenger · A Sewing Primer','Detrás del pasajero · manual de costura'));
   hint(3,'round',magazine,7);}
  if(id==='m5-9010'){hint(2,'knife',text('Над бардачком · охотничий нож','Above glove box · hunting knife','Sobre la guantera · cuchillo de caza'),7);}
  if(id==='m5-9008'){
   hint(3,'note',text('Записка на водительском сиденье','Note on driver’s seat','Nota en el asiento del conductor'),7);
   hint(5,'clean',text('За пассажиром · набор для чистки оружия','Behind passenger · firearm cleaning kit','Detrás del pasajero · kit de limpieza de armas'),7);
   hint(6,'round',text('Слева в багажнике · винтовочный патрон','Left side of trunk · rifle cartridge','Izquierda del maletero · cartucho de rifle'),7);}
  if(id==='m5-413'){box();rest();battery(false);hint(2,'gear',text('На панели у бардачка · разные вещи','Dash by glove box · mixed supplies','Panel junto a la guantera · provisiones variadas'));
   hint(2,'round',text('В центре панели · патроны для револьвера','Center dash · revolver ammunition','Centro del panel · munición de revólver'),7);
   hint(2,'fuse',text('Над бардачком · предохранитель, только с дополнением Tales from the Far Territory','Above glove box · fuse, requires Tales from the Far Territory','Sobre la guantera · fusible, requiere Tales from the Far Territory'),24);
return;}
  if(id==='l571'){
   hint(6,'aid',text('Левая скамья · аптечка','Left bench · first aid kit','Banco izquierdo · botiquín'));
   hint(7,'box',text('На кожухе справа · пластиковый контейнер','Right cover · plastic container','Cubierta derecha · recipiente de plástico'));
   hint(8,'pry',text('На ступеньке у сцепки · гвоздодёр','Coupler step · prybar','Escalón del enganche · palanca')+one);
   hint(6,'flare',text('У левой скамьи · фальшфейер','By left bench · flare','Junto al banco izquierdo · bengala'),24);
   hint(7,'wire',text('За правым кожухом · провода · Far Territory','Behind right cover · wires · Far Territory','Tras la cubierta derecha · cables · Far Territory'),24);
   return;
  }
  if(id==='m9-9005'){
   standard();
   hint(5,'revolver',text('За водителем · револьвер','Behind driver · revolver','Detrás del conductor · revólver'),7);
   return;
  }
  if(id==='m9-9000')return;
  if(Object.hasOwn(railVehicles,id)){
   box();rest();battery(true);
   hint(2,'gear',id==='m9-9300'?text('У бардачка · перчатки, дрова или другие вещи','By glove box · gloves, firewood or other supplies','Junto a la guantera · guantes, leña u otros objetos'):text('На панели у бардачка · разные вещи','Dash by glove box · mixed supplies','Panel junto a la guantera · provisiones variadas'));
   if(id==='m9-128'){
    hint(4,'manual',text('Место пассажира · «Практические советы для оружейников»','Passenger seat · Practical Gunsmithing','Asiento del pasajero · armería práctica'));
    hint(7,'fuel',text('Кузов со стороны водителя · канистра с горючим','Driver’s side of bed · jerry can','Caja del lado del conductor · bidón de combustible')+' · ≈'+[40,36,24,4,4][s.level]+'%');
   }
   if(id==='m9-9300'||id==='l578'){
    const lodge=id==='m9-9300',z=lodge?3:4,mask=lodge?31:7;
    const pos=lodge?text('У руля','By steering wheel','Al volante'):text('Спереди на сиденье пассажира','Front of passenger seat','Borde del asiento del pasajero');
    hint(z,'note',pos+text(' · записка',' · note',' · nota'),mask);
    hint(z,'key',pos+text(' · памятка о ключе',' · key reminder',' · recordatorio de llave'),mask);
   }
   if(id==='l578'){
    hint(3,'hat',text('Место водителя · шапка или перчатки','Driver’s seat · hat or gloves','Asiento del conductor · gorro o guantes'));
    hint(7,'box',text('В середине кузова · пластиковый контейнер','Center of bed · plastic container','Centro de la caja · recipiente de plástico'));
    hint(7,'pry',text('Задний борт · гвоздодёр','Tailgate · prybar','Portón trasero · palanca')+one);
   }
   return;
  }
  if(id==='m10-9005'){box();rest();battery(true);hint(2,'gear',text('На панели у бардачка · разные вещи','Dash by glove box · mixed supplies','Panel junto a la guantera · provisiones variadas'));hint(2,'hat',text('У бардачка · куртка','Beside glove box · jacket','Junto a la guantera · chaqueta'));return;}
  if(id==='m10-210'){hint(3,'note',text('Место водителя · записка','Driver’s seat · note','Asiento del conductor · nota'));}
  if(id==='m10-9008'){box();rest();battery(false);hint(2,'gear',text('На панели у бардачка · разные вещи','Dash by glove box · mixed supplies','Panel junto a la guantera · provisiones variadas'));hint(7,'rest',text('За пассажиром в кузове · спальный мешок, одно из трёх мест','Bed behind passenger · bedroll, one of three locations','Caja tras el pasajero · saco de dormir, uno de tres lugares'),24);return;}
  if(id==='m10-9009'){hint(2,'knife',text('Центр панели · охотничий нож','Center dash · hunting knife','Centro del panel · cuchillo de caza'),7);}
  if(id==='m10-9001'){
   rest();box();
   hint(2,'gear',text('Рядом с бардачком · разные вещи','Beside glove box · mixed supplies','Junto a la guantera · provisiones variadas'));
   hint(2,'signal',text('В центре панели · сигнальный пистолет','Center dash · distress pistol','Centro del panel · pistola de bengalas')+one,7);
   hint(4,'round',text('У стекла пассажира · сигнальная ракета','Passenger windshield · flare shell','Parabrisas del pasajero · cartucho de bengala')+one,7);
   return;}
  if(id==='m10-9010'){hint(2,'note',text('Центр панели · открытка','Center dash · postcard','Centro del panel · postal'));}
  if(id==='m10-232'){box();rest();battery(false);hint(2,'gear',text('На панели у бардачка · разные вещи','Dash by glove box · mixed supplies','Panel junto a la guantera · provisiones variadas'));return;}
  if(id==='m10-436'){box();rest();battery(false);hint(2,'gear',text('На панели у бардачка · разные вещи','Dash by glove box · mixed supplies','Panel junto a la guantera · provisiones variadas'));hint(7,'axe',text('Задний борт · топорик','Tailgate · hatchet','Portón · hacha de mano'),7);return;}
  if(id==='m10-9300'){box();rest();battery(false);hint(2,'gear',text('На панели у бардачка · разные вещи','Dash by glove box · mixed supplies','Panel junto a la guantera · provisiones variadas'));hint(4,'knife',text('Со стороны пассажира у бардачка · охотничий нож','Passenger side by glove box · hunting knife','Junto a la guantera · cuchillo de caza'),7);return;}
  if(id==='m10-9301'){box();rest();battery(false);hint(2,'gear',text('На панели у бардачка · разные вещи','Dash by glove box · mixed supplies','Panel junto a la guantera · provisiones variadas'));hint(2,'fuse',text('У стекла над бардачком · предохранитель · Far Territory','Windshield above glove box · fuse · Far Territory','Parabrisas sobre la guantera · fusible · Far Territory'));return;}
  if(id==='m10-9302'){
   hint(2,'revolver',text('У бардачка · револьвер','By glove box · revolver','Junto a la guantera · revólver'),7);
   hint(4,'round',text('Перед пассажиром · два патрона для револьвера','Ahead of passenger · two revolver cartridges','Delante del pasajero · dos cartuchos de revólver'),7);}
  if(id==='m10-9303'){hint(4,'hat',text('У бардачка · шапка пилота · Far Territory','By glove box · aviator cap · Far Territory','Junto a la guantera · gorro de aviador · Far Territory')+one,7);}
  if(id==='m10-9304'){box();rest();battery(false);hint(2,'gear',text('На панели у бардачка · разные вещи','Dash by glove box · mixed supplies','Panel junto a la guantera · provisiones variadas'));
   hint(7,'tools',text('В середине кузова · простые или качественные инструменты','Middle of bed · simple or quality tools','Centro de la caja · herramientas simples o de calidad'));
   hint(7,'mallet',text('У заднего борта · тяжёлый молот','Near tailgate · heavy hammer','Junto al portón · martillo pesado')+(s.level<3?' · ≈'+[30,27,18][s.level]+'%':''),7);return;}
  // MORE
  standard();
  if(id==='l525'){
   hint(3,'note',text('Записка на водительском сиденье','Note on driver’s seat','Nota en el asiento del conductor'));
   hint(5,'note',text('Записка за водителем','Note behind driver','Nota detrás del conductor'));
   hint(4,'manual',text('Руководство по револьверам на сиденье пассажира','Revolver skill book on passenger seat','Manual de revólver en el asiento del pasajero'));
   hint(2,'lens',text('На панели · лупа','Dashboard · magnifying lens','Salpicadero · lupa'),7);
   hint(2,'matches',text('На панели · деревянные спички','Dashboard · wood matches','Salpicadero · cerillas de madera'),24);
  }
  if(id==='m4-9001'){
   hint(4,'manual',text('Перед пассажиром · «Шитьё для начинающих»','Passenger side · A Sewing Primer','Lado del pasajero · manual de costura'));
   hint(2,'sewing',text('На панели · набор для шитья','Dashboard · sewing kit','Salpicadero · kit de costura'));
   hint(5,'pry',text('За пассажиром · гвоздодёр','Behind passenger · prybar','Detrás del pasajero · palanca'));
   hint(2,'clean',text('В центре панели · набор для чистки оружия','Center dash · firearm cleaning kit','Centro del panel · kit de limpieza de armas'),7);
  }
  if(id==='l524'){
   hint(3,'manual',text('На консоли · «Разделка туши в полевых условиях», том 1','Console · Field Dressing Your Kill, Vol. 1','Consola · manual de despiece, vol. 1'));
   hint(2,'round',cartridge,7);
   hint(5,'revolver',text('За пассажиром · револьвер','Behind passenger · revolver','Detrás del pasajero · revólver'),7);
   hint(2,'flare',text('На панели · фальшфейер','Dashboard · flare','Salpicadero · bengala'),24);
   hint(3,'saw',text('На консоли · ножовка','Console · hacksaw','Consola · sierra para metales'),24);
  }
  if(id==='l526'){
   hint(2,'manual',text('На панели · «Стрельба на фронтире»','Dashboard · Frontier Shooting Guide','Salpicadero · Guía de tiro en la frontera'));
   hint(4,'note',text('Записка на сиденье пассажира','Note on passenger seat','Nota en el asiento del pasajero'),7);
   hint(5,'knife',text('Задний ряд · охотничий нож','Back seat · hunting knife','Asiento trasero · cuchillo de caza'),7);
  }

  if(id==='m4-9003'){hint(3,'manual',revolverBook);hint(5,'sewing',sewing+one)}
  if(id==='m4-9004'){hint(2,'manual',fishing);hint(2,'round',cartridge+one,7);hint(3,'round',magazine+one,7)}
  if(id==='m4-9005'){hint(2,'round',cartridge,7);hint(3,'clean',cleaning+one,7)}
 }
 function suggestions(s){
  const out=[],hint=(zone,kind,title,bits=31)=>out.push({zone,kind,title,bits});
  const rest=()=>hint(3,'rest',text('Отдых в кабине','Rest in the cab','Descanso en la cabina'));
  if(reviewedCabin(s.id)){highwayTips(s,hint,rest);return out}
  if(Object.hasOwn(passVehicles,s.id)){passTips(s,hint,rest);return out}
  if(Object.hasOwn(pointVehicles,s.id)){pointTips(s,hint,rest);return out}
  if(s.id==='m5-9302'){
   rest();
   hint(8,'snack',text('Батончик · шоколадный, энергетический или злаковый','Chocolate, energy or granola bar','Barrita de chocolate, energética o de cereales'));
   hint(7,'soda',text('Газировка · один из трёх видов','Soft drink · one of three varieties','Refresco · una de tres variedades'));
   hint(7,'cloth',text('Ткань у правого края панели','Cloth on the right edge of the dash','Tela en el extremo derecho del panel')+' · ≈'+[50,45,30,5,5][s.level]+'%');
   return out;
  }
  if(s.id==='m5-9001'){
   rest();
   hint(7,'tools',text('Простые инструменты · одно из пяти мест','Simple tools · one of five locations','Herramientas simples · uno de cinco lugares'));
   hint(7,'tools',text('Качественные инструменты · одно из пяти мест','Quality tools · one of five locations','Herramientas de calidad · uno de cinco lugares'));
   hint(8,'soda',text('Газировка · один из трёх видов','Soft drink · one of three varieties','Refresco · una de tres variedades'));
   hint(7,'paper',text('Газетный рулон','Newsprint roll','Rollo de periódico')+' · ≈'+[50,45,30,5,5][s.level]+'%',7);
   hint(8,'matches',text('Картонные спички','Cardboard matches','Cerillas de cartón')+' · ≈'+[50,45,30,5,5][s.level]+'%',7);
   hint(8,'flare',text('Фальшфейер · одно из трёх мест','Flare · one of three locations','Bengala · uno de tres lugares'),24);
   return out;
  }
  if(s.id==='l596'){
   hint(9,'key',text('Ключ от фермы · проверьте кабину','Farm key · search the cab','Llave de la granja · revisa la cabina'));
   hint(9,'knife',text('Охотничий нож · у стекла','Hunting knife · by the window','Cuchillo de caza · junto al cristal'),7);
   rest();return out;
  }
  if(!['sedan','truck','railTruck','mattTruck'].includes(s.k))return [];
  const bank=s.id==='m10-469',farm=s.id==='l598',pickup=s.id==='m10-431',dam=s.id==='l520';
  const orca=s.id==='m10-420',woods=s.id==='m10-245';
  const west=s.id==='m4-9101',east=s.id==='m4-9006';
  const reviewed=bank||farm||pickup||dam||orca||woods||west||east,mask=reviewed?31:0;
  if(west){
    hint(2,'gear',text('На панели · мелкие вещи или припасы','Dashboard · small items or supplies','Salpicadero · objetos o provisiones'));
    hint(2,'box',text('Бардачок','Glove box','Guantera'));
   rest();return out;
  }
  const battery=bank||pickup||farm||orca||woods||east?' · ≈'+[60,54,36,6,6][s.level]+'%':'';
  hint(1,'battery',text('Аккумулятор','Battery','Batería')+battery,mask);
  hint(2,'box',text('Бардачок','Glove box','Guantera'),mask);
  if(s.k==='sedan')hint(6,'box',text('Багажник','Trunk','Maletero'),mask);
  if(reviewed&&!east)rest();
  if(east){
    hint(2,'manual',text('На панели · «Стрельба на фронтире»','Dashboard · Frontier Shooting Guide','Salpicadero · Guía de tiro en la frontera'));
    hint(4,'gear',text('Патроны для револьвера над бардачком · одно из четырёх мест','Revolver ammunition above glove box · one of four locations','Munición de revólver sobre la guantera · uno de cuatro lugares'),7);
   hint(2,'gear',text('Панель ближе к пассажиру · разные вещи','Dash near passenger · miscellaneous items','Panel del lado del pasajero · objetos varios'));
  }else if(woods){
   hint(2,'gear',text('На панели · медикаменты, припасы, перчатки, фальшфейер или патрон','Dashboard · first aid, supplies, gloves, flare or cartridge','Panel · botiquín, suministros, guantes, bengala o cartucho'));
  }else if(dam){
   hint(2,'manual',text('На панели · руководство по револьверам','Dashboard · revolver skill book','Salpicadero · manual de revólver'));
   hint(2,'gear',text('На панели · разные вещи','Dashboard · miscellaneous items','Salpicadero · objetos varios'));
   hint(4,'note',text('Записка','Note','Nota'));
  }else if(pickup||farm){
   hint(2,'gear',text('На панели · припасы','Dashboard · supplies','Salpicadero · suministros'));
   if(farm){
    hint(2,'key',text('Ключ от фермы · справа на панели','Farm key · right side of dash','Llave de la granja · derecha del salpicadero'));
    hint(7,'pry',text('Монтировка в кузове','Prybar in the bed','Palanca en la caja'));
    hint(4,'hat',text('Шапка лётчика перед пассажиром · дополнение','Aviator cap in front of passenger · DLC','Gorro de aviador frente al pasajero · DLC'),7);
   }
  }else if(bank||orca){
   if(bank)hint(4,'note',text('Записка на пассажирском сиденье','Note on the passenger seat','Nota en el asiento del pasajero'),7);
   hint(4,'paint',text('Краска на панели перед пассажиром','Spray paint on the passenger side','Pintura frente al pasajero'));
   hint(2,'flare',text('Фальшфейер справа на панели','Flare · right side of dash','Bengala · derecha del salpicadero'));
   hint(2,'gear',text('Под стеклом · еда или мелкие вещи','Below windshield · food or small items','Junto al parabrisas · comida u objetos'));
   hint(2,'gear',text('У рычага · припасы или снасти','By the shifter · supplies or tackle','Junto a la palanca · provisiones o aparejos'));
   hint(2,'gear',text('У правого окна · напитки или медикаменты','Right window · drinks or medicine','Ventana derecha · bebidas o medicinas'));
   hint(5,'paint',text('Краска за пассажирским сиденьем','Spray paint behind passenger','Pintura detrás del pasajero'));
   hint(5,'gear',text('Припасы за водителем','Supplies behind driver','Provisiones detrás del conductor'));
   hint(5,'hat',text('Задний ряд · одежда или мелкие вещи','Rear seat · clothing or small items','Asiento trasero · ropa u objetos'));
  }else if(visorSources.has(s.id)){
   hint(9,'note',text('Проверьте записку под козырьком','Check the visor for a note','Busca una nota bajo el parasol'),0);
  }
  return out;
 }
 const extraSymbols={
  safe:'<rect x="3" y="3" width="18" height="17" rx="2"/><path d="M6 20v2M18 20v2M6 7v9h12V7ZM12 10v3m-2-2h4"/>',
  powder:'<path d="M7 3h10l-2 5c1 2 6 4 6 10l-3 3H6l-3-3c0-6 5-8 6-10ZM8 8h8M9 16l2-2 2 2 2-1"/>',
  glove:'<path d="M7 21l-5-9 2-1 4 3-2-9 2-1 2 6V3h3l1 7 1-6h2v7l2-4h2l-2 10-2 4ZM7 18h10"/>',
  logs:'<path d="M5 13l9-10 5 1 2 5-9 10M8 17l-5 5M5 18l7 1 5 3M5 13l5 1 2 5"/>',
  broom:'<path d="M4 20l5-11 6 5-11 6ZM12 11l8-9 2 2-9 9M6 15l4 2M8 12l5 3"/>',
  fish:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M5 9v6l4-3c3-4 7-3 10 0-3 3-7 4-10 0Z"/>',

  mallet:'<path d="M3 16L13 7l4 4L6 21H3ZM7 6l5-4 10 10-5 4-2-2 1-1L9 6 8 7Z"/>',
  axe:'<path d="M5 22L15 3L18 5L8 22ZM12 5Q8 5 5 4L2 10L11 9ZM14 3L17 2L22 6L20 9L17 7"/>',
  signal:'<path d="M2 5h20v7H11l1 3H8l-1 6H2l3-9H2zM5 7h15M17 5v7"/>',
  fuel:'<path d="M5 9l5-5h10v17H4V10zM3 5l3-3 3 3-3 3zM12 7h5M8 11l8 7m0-7-8 7"/>',
  wire:'<path d="M4 5v8a6 6 0 1 0 12 0V7a3 3 0 1 0-6 0v5a2 2 0 0 0 4 0M2 5h4V2H2zM12 12h4v4h-4z"/>',
  aid:'<rect x="2" y="6" width="20" height="15" rx="3"/><path d="M8 6V3h8v3m-4 3v9m-4-4.5h8"/>',
  injector:'<path d="M5 15L15 5l4 4L9 19zM3 21l4-4M13 3l8 8m-4-4 4-4m-2-2 4 4M8 12l2 2m1-5 2 2"/>',
  lens:'<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M6 10l4-4"/>',
  saw:'<path d="M4 17L6 8Q7 6 9 6H21L19 17H4L2 20M5 14L18 14m-9 0v3m4-3v3"/>',
  revolver:'<path d="M2 7h20v4H11l1 4H8l-1 5H3l2-9H2zM9 6h4v6H9zM3 5l2 2M19 5v2"/>',
  sewing:'<path d="M4 4h9v3H4zm1 3v10m7-10v7m-8 3h7v3H4zm1-7 7-2m-7 5 7-2m-7 5 7-2m0 7 6-14q2-5 4-3t-1 6z"/>',
  rope:'<path d="M9 21C0 20 3 3 11 3S23 18 14 21L8 16C3 9 14 2 16 13Q17 18 11 16L7 21M20 20L16 17"/>',
  clean:'<path d="M3 19L19 3M5 3l16 16M2 14l5 5m-4-7 6 6M5 10l6 6m5-9 3 3m-7 6 3-3 6 6-3 3z"/>',
  metal:'<path d="M2 17l5-8 7 3-6 8zM9 9l2-6 8 3-4 5m0 1 4-2 3 8-11 3 3-6"/>',
  round:'<path d="M8 20h8M9 18V8l1-2V4l2-3 2 3v2l1 2v10zM9 10h6M10 6h4"/>',
  fuse:'<path d="M5 3h14v11H5zM8 14v7m8-7v7M8 10V7l4 4 4-4v3"/>',
  can:'<path d="M6 3h7v4h3V5h4v4l1 1v11H3V7h3zM6 7h7M7 11l10 7m-10 0 10-7"/>',
  soda:'<path d="M7 3h10v2l1 2v12l-2 2H8l-2-2V7l1-2zM7 6h10M6 17h12M6 14l12-5"/>',
  snack:'<path d="M2 14L14 2l1 3 3-1-1 3 4 2-12 12-1-4-3 1 1-3zM6 11l7 6M10 7l7 6"/>',
  cloth:'<path d="M3 9l8-5 10 5-9 5zM3 9v8l9 4 9-5V9M12 14v7M3 13l9 5 9-5"/>',
  paper:'<path d="M4 13L16 3q5 0 5 5L9 20Q2 22 3 15q1-4 5-1t0 4H6M7 10l5 4M13 5l5 5"/>'
 };
 const markArt=k=>extraSymbols[k]?'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+extraSymbols[k]+'</svg>':k==='paint'?'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M7 9h10v12H7zM7 9l2-4h6l2 4M10 5V2h4v3M7 16h10M17 3l5-1m-5 2 4 2"/></svg>':k==='flare'?'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20 9 9l4 2-5 11zM12 7l1-4m2 5 5-4m-3 6 6 1M9 6 6 2"/></svg>':k==='key'?'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1"><circle cx="16" cy="8" r="5.6"/><path d="M12 12 3 21m2-2 2 2m1-5 2 2"/><circle cx="17.5" cy="6.5" r=".65"/></svg>':k==='battery'?'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 7h20v13H2zM5 7V4h3v3m8 0V4h3v3M5 13h5m5 0h5m-2.5-2.5v5"/></svg>':k==='gear'?ico('bag',18):glyph(({tools:101,matches:93,box:42,note:35,rest:25,manual:55,hat:92,pry:87,knife:53})[k],18);
 function detailHints(){
  const s=state;
  if(!s.hints)return '';
  const leads=suggestions(s).filter(q=>!q.bits||q.bits&(1<<s.level));
  const rows=list=>list.map(q=>'<button type="button" class="vcLead" data-lead="'+esc(q.title)+'" data-zone="'+q.zone+'" aria-pressed="'+(s.z===q.zone&&s.lead===q.title)+'">'+markArt(q.kind)+'<span>'+esc(q.title)+'</span>'+ico('next',15)+'</button>').join('');
  const spot=leads.filter(q=>q.bits),search=leads.filter(q=>!q.bits);
  const farm=s.id==='l596'||s.id==='l598';
  const caveat=(reviewedCabin(s.id)||Object.hasOwn(pointVehicles,s.id)||Object.hasOwn(passVehicles,s.id))?'<small>'+text(
   'Источник — TLD Interactive Map. Точки на схеме приблизительные. Находки зависят от прохождения.',
   'Source · TLD Interactive Map. Approximate locations. Contents vary by run.',
   'Fuente · TLD Interactive Map. Ubicaciones aproximadas. El contenido varía según la partida.')+'</small>':s.k==='tractor'&&spot.length?'<small>'+text('По схеме TLD Interactive Map. Точки внутри кабины показаны приблизительно.','Based on TLD Interactive Map. Positions inside the cab are approximate.','Según TLD Interactive Map. Las posiciones en la cabina son aproximadas.')+'</small>':['m10-469','m10-431','l598','m10-420','m10-245','m4-9006'].includes(s.id)?'<small>'+text('Оценка для аккумулятора взята из TLD Interactive Map. Это не статистика журнала.','Battery estimate from TLD Interactive Map. Your journal is counted separately.','Estimación de la batería de TLD Interactive Map. El diario lleva su propia cuenta.')+'</small>':'';
  return caveat+(spot.length?'<h3>'+esc(localized(experience[s.level]))+' · '+spot.length+' · '+text('Точки осмотра','Search points','Puntos de revisión')+'</h3>'+rows(spot)+(farm?'<p>'+text('Ключ может оказаться в кабине трактора, в пикапе или на одном из тел у фермы.','Check the tractor, pickup and bodies near the farm for the key.','Busca la llave en el tractor, la camioneta o los cuerpos de la granja.')+'</p>':''):'')+
   (search.length?'<h3>'+text('Что проверить','Where to look','Dónde buscar')+'</h3>'+rows(search)+'<small>'+text('Это подсказки для поиска. Шансы и различия между режимами неизвестны.','Search tips only. Odds and differences between modes are unknown.','Son pistas de búsqueda. Se desconocen las probabilidades y las diferencias entre modos.')+'</small>':'');
 }
 function diagram(list){
  const {k,z}=state;
  const visible=state.hints?suggestions(state).filter(q=>!q.bits||q.bits&(1<<state.level)):[];
  const chosen=visible.filter(q=>q.zone===z);
  let connectors='',spots='';
  const labels=areas(k).map((cells,row)=>{
   return '<div class="vcKey">'+cells.map(([id,x,y],i)=>{
    const end=600*(i+.5)/cells.length,start=row?260:0,bend=row?238:22;
    const relevant=list.filter(f=>f.zone===id),sel=z===id;
    const color=sel?'#ffd18d':relevant.length?'#62ebce':doneHere(id)?'#9cd9ce':'#b8d2d3';
    const line='M'+end+' '+start+'V'+bend+'L'+x+' '+(bend+(row?-30:30))+'V'+y;
    connectors+='<path d="'+line+'" stroke="#0f2430" stroke-width="5"/><path d="'+line+'" stroke="'+color+'" stroke-width="'+(sel?3.5:2)+'"/><circle cx="'+x+'" cy="'+y+'" r="'+(sel?8:6)+'" fill="'+color+'" stroke="#0c2531" stroke-width="3"/>';
    const name=zoneTitle(id,k),n=count(relevant);
    const leads=visible.filter(q=>q.zone===id).sort((a,b)=>Number(['box','rest'].includes(a.kind))-Number(['box','rest'].includes(b.kind)));
    const tip=leads.find(q=>z===id&&q.title===state.lead)||leads[0];
    const status=n?' · '+n:doneHere(id)?' · '+t('Проверено','Checked'):'';
    spots+='<button type="button" class="vcSpot" data-zone="'+id+'" style="left:'+x/6+'%;top:'+y/2.6+'%" tabindex="-1" aria-hidden="true" title="'+name+status+'">'+(n?token(relevant[0]):tip?markArt(tip.kind)+(leads.length>1?'<b>'+leads.length+'</b>':''):'')+'</button>';
    return '<button type="button" data-zone="'+id+'" aria-pressed="'+sel+'" aria-label="'+name+status+'"><span>'+name+'</span>'+(n?'<b>×'+n+'</b>':doneHere(id)?ico('check',16):'')+'</button>';
   }).join('')+'</div>';
  });
  const selection=chosen.length?'<div class="vcFocus" aria-live="polite"><strong>'+esc(zoneTitle(z,k))+' · '+chosen.length+'</strong>'+
   chosen.map(q=>'<button type="button" data-lead="'+esc(q.title)+'" data-zone="'+z+'" aria-pressed="'+(q.title===state.lead)+'">'+markArt(q.kind)+'<span>'+esc(q.title)+'</span></button>').join('')+'</div>':'';
  return labels[0]+'<div class="vcSilhouette"><svg viewBox="0 0 600 260" aria-hidden="true">'+state.drawing+
   '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+connectors+'</g></svg>'+spots+'</div>'+labels[1]+selection;
 }
 function nearby(){
  const all=associations(state);
  const rows=state.reveal?all:all.filter(p=>!spoilerFree()&&(!active.size||active.has(p.j))&&(!hideDone||!run().done.includes(p.id)));
  const hidden=all.length>rows.length;
  const heading=text('Метки поблизости','Nearby pins','Marcadores cercanos');
  let content='';
  if(rows.length){
   content+='<p>'+text('Точное место неизвестно. Вещи могут быть снаружи.','Exact spots unknown. Items may be outside.','Lugar exacto desconocido. Los objetos pueden estar fuera.')+'</p>';
   for(const p of rows){
    const qty=run().tallies[state.level+':'+p.id];
    const observed=qty===undefined?'':text('Моя проверка','My check','Mi revisión')+' · '+qty;
    const hint=p.j===48?text('С дополнением','With DLC','Con DLC'):'';
    const canJump=visibleHere(p);
    const mapInfo=canJump?'':text('Скрыто сложностью карты','Hidden by map difficulty','Oculto por la dificultad del mapa');
    const info=[hint,observed,mapInfo].filter(Boolean).join(' · ');
    content+='<button class="vcNear" type="button" data-jump="'+p.id+'" '+(canJump?'':'disabled')+'>'+glyph(p.j,20,p.sign)+'<span>'+
      esc(label(p))+(info?'<small>'+esc(info)+'</small>':'')+'</span>'+(canJump?ico('next',16):'')+'</button>';
   }
  }
  if(hidden){
   content+='<button data-cabin="reveal" type="button" class="vcReveal">'+ico('eye',15)+text('Показать скрытые метки здесь','Show hidden pins here','Ver aquí los marcadores ocultos')+'</button>';
  }
  if(!all.length)content+='<p>'+text('Для этой сложности нет связанных меток.','No linked pins on this difficulty.','No hay marcadores vinculados para esta dificultad.')+'</p>';
  return '<h3>'+heading+'</h3>'+content;
 }
 function personal(list){
  let s='';
  for(const f of list){
   const i=run().finds.indexOf(f);
   s+='<div class="vcOwn"><button type="button" data-zone="'+(state.ids.includes(f.zone)?f.zone:0)+'">'+token(f)+'<span>'+esc(f.title)+'<small>'+areaName(f.zone)+'</small></span><b>× '+f.qty+'</b></button>'+
    '<button type="button" data-erase="'+i+'" title="'+t('Удалить','Delete')+'" aria-label="'+esc(t('Удалить','Delete')+' · '+f.title)+'">'+ico('trash',15)+'</button></div>';
  }
  return s||'<p>'+text('Выберите зону на схеме и запишите свою находку.','Choose an area on the plan and log what you found.','Elige una zona en el plano y registra tus hallazgos.')+'</p>';
 }
 function paint(){
  const s=state,list=run().finds.filter(localFind),n=count(list);
  $('vcDiagram').innerHTML=diagram(list);
  const allow=suggestions(s).length;
  $('vcTips').innerHTML=allow?'<button data-cabin="hints" type="button" aria-expanded="'+s.hints+'" class="vcTipsToggle">'+ico('eye',17)+(s.hints?text('Скрыть подсказки','Hide tips','Ocultar pistas'):text('Показать подсказки на схеме','Show tips on the plan','Mostrar pistas en el plano'))+'</button>'+detailHints():'';
  $('vcProgress').textContent=s.ids.filter(doneHere).length+' / '+s.ids.length;
  $('vcSummary').innerHTML='<h3>'+t('Мои находки','My finds')+' · '+n+'</h3>'+personal(list)+preceding()+
   '<div class="vcNearby">'+nearby()+'</div>';
  $('vcSummary').insertAdjacentHTML('beforeend',rollingFoot(s));
  $('vcZones').innerHTML=[...s.ids,0].map(id=>'<option value="'+id+'"'+(id===s.z?' selected':'')+'>'+zoneTitle(id,s.k)+'</option>').join('');
  const b=$('vcMark');
  b.hidden=!s.z;
  if(s.z){
   const checked=doneHere(s.z);
   b.setAttribute('aria-pressed',String(checked));
   b.innerHTML=ico(checked?'check':'eye',16)+text(checked?'Проверено':'Отметить осмотр',checked?'Checked':'Mark checked',checked?'Revisado':'Marcar como revisado');
  }
  $('vcNotify').textContent='';
 }
 function zone(n){
  if(!state.ids.includes(n))n=0;
  state.z=n;
  paint();
  const focus=box.querySelector('.vcKey [data-zone="'+n+'"]')||$('vcZones');
  focus.focus({preventScroll:true});
 }
 function persist(){
  const ok=commit();
  // Refresh indexes underneath the vehicle panel after deletions.
  if($('dialog').open&&$('dialog').querySelector('[data-a^="findSite:"]'))findList();
  paint();
  if(!ok)$('vcNotify').textContent=text('Запись только до закрытия страницы. Экспортируйте журнал.','Session only. Export the journal before closing.','Solo en esta sesión. Exporta el diario antes de cerrar.');
  if(page==='book'||search)list(true);
 }
 function record(e){
  e.preventDefault();
  if(!current())return;
  const title=$('vcItem').value.trim().replace(/\s+/g,' '),qty=+$('vcQty').value;
  if(!title||title.length>80||!Number.isInteger(qty)||qty<1||qty>9999)return;
  const {id:site,level,z:zone,r}=state;
  const known=r.finds.find(f=>localFind(f)&&f.zone===zone&&f.title.toLowerCase()===title.toLowerCase());
  if(known?known.qty+qty>9999:r.finds.length>=6000){
   $('vcNotify').textContent=t('Достигнут лимит журнала или количества','Journal or quantity limit reached');return;
  }
  if(known)known.qty+=qty;
  else r.finds.push({site,level,zone,title,qty});
  $('vcItem').value='';$('vcQty').value='1';
  persist();
 }
 function open(id,zoneId,level){
  const p=items.get(id),q=entry(p);if(!q)return;
  cancelWheel();$('hover').hidden=true;
  const k=kind(q),ids=areas(k).flat().map(x=>x[0]);
  const preset=Number.isInteger(level)&&experience[level]?level:run().level;
  state={id:q.id,p:q.target,q,k,ids,z:ids.includes(zoneId)?zoneId:0,level:preset,r:run(),drawing:vehicleDrawing(k,q.id),hints:false,reveal:false};
  const variant=trailerVehicles.includes(q.id);
  const title=mapPrint.vehicleLabel(q.id)||label(q.target);
  const name=['Авто','Автомобиль','Vehicle','Car','Coche','Vehículo'].includes(title)?category(k):title;
  const blurb=id==='m9-9000'?text(
   'На пролёте за разрывом. Нужен Far Territory. Доступ в кабину и находки не подтверждены. Схема для личных записей.',
   'Beyond the broken span. Requires Far Territory. Cab access and loot are unconfirmed. Use the diagram for your own notes.',
   'Al otro lado del corte. Requiere Far Territory. Acceso y objetos sin confirmar. Usa el esquema para tus notas.'):
   id==='m5-312'?text(
   'Пикап стоит внутри большого амбара, на первом этаже. В кабине можно отдыхать. Находки в проходе отмечайте отдельно.',
   'Inside the big barn on the ground floor. You can rest in the cab. Log items in the aisle separately.',
   'En la planta baja del granero grande. Puedes descansar en la cabina. Registra por separado los objetos del pasillo.'):
   (id==='l573'||id==='l571')?text('Схема условная. Осмотрите лавки и пол у двери. Находки из сюжетного режима здесь не учитываются.','Approximate layout. Check the benches and the floor by the door. Story mode items are excluded.','Esquema orientativo. Revisa los bancos y el suelo junto a la puerta. No se incluyen objetos del modo historia.'):id==='m4-9102'?text(
   'Трактор стоит у занесённой снегом машины. Место указано примерно. Доступ в кабину и находки не подтверждены. На схеме можно делать свои записи.',
   'Look by the snowbound car. The location is approximate. Cab access and loot are unconfirmed. Use the diagram for your own notes.',
   'Busca junto al coche nevado. La ubicación es aproximada. El acceso a la cabina y los objetos no están confirmados. Usa el esquema para tus notas.'):
   k==='mattTruck'?text(
   'Пикап под мостом вмёрз передними колёсами в лёд. В кабину можно войти. Находки рядом с кузовом отмечайте в зоне «Снаружи».',
   'The pickup is nose-down in the ice under the bridge. You can enter the cab. Log finds beside the truck bed under “Outside”.',
   'La camioneta está hundida de frente en el hielo bajo el puente. Puedes entrar. Registra los objetos junto a la caja en «Exterior».'):
   (crushed.has(id)||['m5-357','m5-9000','m10-9001'].includes(id))?text('Передок смят, стёкла треснули. Под капотом нет подтверждённых находок.','Front end crushed, glass cracked. No confirmed finds under the hood.','Frontal dañado y cristales agrietados. No hay hallazgos confirmados bajo el capó.'):
   (reviewedCabin(id)||Object.hasOwn(pointVehicles,id)||Object.hasOwn(passVehicles,id))?text('Расположение зон показано условно.','Search areas are approximate.','Las zonas son aproximadas.'):p.k===5&&k==='tractor'?(
   id==='m5-9300'?
    text('В кабину можно сесть. Положение трактора у малого амбара приблизительное.','You can enter the cab. The location by the small barn is approximate.','Se puede entrar en la cabina. La posición junto al granero pequeño es aproximada.'):
    text('Позиция отмечена по обзорной карте. Точное место и салон в игре 2026 года пока не проверены.','Approximate position based on a map. Location and cab not yet verified in the 2026 game.','Ubicación aproximada según el mapa. No se han verificado el lugar ni la cabina en el juego de 2026.')
  ):text('Схема условная. Доступ и устройство этой машины не проверены в игре.','Illustrative layout. Access and this vehicle’s interior are unverified.','Esquema orientativo. No se ha comprobado el acceso ni la distribución de este vehículo.');
  const unknown=text('Находки не гарантированы.','Finds are not guaranteed.','No se garantizan los hallazgos.');
  box.dataset.type=k;box.dataset.vehicle=q.id;
  box.innerHTML='<div class="vcHead">'+(mapPrint.placeIcon(q.target,54)||'')+'<div><h2 id="vcName">'+esc(name)+'</h2><small>'+esc(nameOf(p.k)+' · '+coords(q.at))+'</small></div>'+
    '<button type="button" autofocus data-cabin="close" aria-label="'+t('Закрыть','Close')+'">'+ico('close',21)+'</button></div>'+
    '<div class="vcScroll">'+(id==='l521'?'<div class="vcVariants"><div><strong>'+text('Стоянка «Эхо 1»','Echo One parking','Aparcamiento de Eco Uno')+'</strong><small>'+
     text('Две схемы стоянки. Порядок машин не подтверждён. Журнал общий.','Two pickup plans share one log. The parking order is unconfirmed.','Dos planos de camionetas comparten registro. Falta confirmar el orden.')+
     '</small></div><div class="segments"><button class="active" aria-pressed="true" data-condition="echoA">'+text('Пикап А','Pickup A','Camioneta A')+'</button><button aria-pressed="false" data-condition="echoB">'+text('Пикап Б','Pickup B','Camioneta B')+'</button></div></div>':'')+(id==='m10-9009'?'<div class="vcVariants"><div><strong>'+text('У разрыва моста','At the gap','Junto al corte')+'</strong><small>'+
     text('Две схемы привязаны к одной точке. Сверьте состояние машины. Журнал общий.','Two layouts share this spot and log. Check the car’s condition.','Dos esquemas comparten este lugar y registro. Comprueba el estado del coche.')+
     '</small></div><div class="segments"><button class="active" aria-pressed="true" data-condition="intact">'+text('Целый','Intact','Entero')+'</button><button aria-pressed="false" data-condition="damaged">'+text('Разбит','Damaged','Dañado')+'</button></div></div>':'')+(variant?'<div class="vcVariants"><div><strong>'+text('У вагончика','Trailer pull-off','Junto al remolque')+'</strong><small>'+
      text('Две схемы для одного места. Выберите машину, которую видите в игре.','Two diagrams for one spot. Choose the vehicle you see in the game.','Dos esquemas para un lugar. Elige el vehículo que ves en el juego.')+
      '</small></div><div class="segments">'+trailerVehicles.map((key,i)=>'<button data-variant="'+key+'" class="'+(key===q.id?'active':'')+'" aria-pressed="'+(key===q.id)+'">'+(i?text('Пикап','Pickup','Camioneta'):text('Седан','Sedan','Sedán'))+'</button>').join('')+'</div></div>':'')+
    '<div class="vcDeck"><div class="vcPlan">'+
     '<div class="vcMeta"><label for="vcLevel">'+t('Сложность','Difficulty')+'</label>'+
     '<select id="vcLevel" aria-describedby="vcLevelHelp">'+experience.map((a,i)=>'<option value="'+i+'"'+(preset===i?' selected':'')+'>'+esc(localized(a))+'</option>').join('')+'</select></div>'+
     '<small id="vcLevelHelp">'+text('Только для этой карточки. В журнале','This panel only. Journal difficulty','Solo esta ficha. Dificultad del diario')+' · '+esc(levelName())+'</small>'+
     '<div class="vcMeta"><strong>'+text('Зоны осмотра','Search areas','Zonas de revisión')+'</strong><span id="vcProgress"></span></div>'+
     '<div id="vcDiagram" role="group" aria-label="'+t('Вид сверху','Top view')+'"></div>'+
     '<div id="vcTips"></div><p class="vcDisclaimer">'+blurb+' '+unknown+'</p></div>'+
    '<div class="vcLog"><div class="vcMeta vcNotes"><strong>'+text('Записать находку','Log a find','Anotar hallazgo')+'</strong></div>'+
     '<form id="vcLog"><div><select id="vcZones" aria-label="'+text('Зона','Area','Zona')+'"></select><button id="vcMark" type="button" data-cabin="mark"></button></div>'+
     '<div><input id="vcItem" list="vcGear" aria-label="'+t('Предмет','Item')+'" placeholder="'+text('Что нашли?','What did you find?','¿Qué encontraste?')+'" autocomplete="off" maxlength="80" required>'+
     '<input type="number" id="vcQty" min="1" max="9999" step="1" inputmode="numeric" value="1" aria-label="'+t('Шт.','Qty')+'" required>'+
     '<button type="submit" class="accent" aria-label="'+t('Добавить','Add')+'">'+ico('plus',18)+'</button></div>'+
     '<datalist id="vcGear">'+gearOptions()+'</datalist></form>'+
     '<p id="vcNotify" role="status" aria-live="polite"></p><div id="vcSummary"></div></div></div></div>'+
     '<div class="vcFoot"><button type="button" data-cabin="map">'+ico('target',16)+text('На карте','View on map','Ver en el mapa')+'</button>'+
     '<button type="button" data-cabin="close" class="secondary">'+t('Закрыть','Close')+'</button></div>';
  paint();
  $('vcLog').onsubmit=record;
  $('vcZones').onchange=e=>{state.z=+e.target.value;state.lead=null;paint()};
  $('vcLevel').onchange=e=>{
   state.level=+e.target.value;state.lead=null;
   $('vcItem').value='';$('vcQty').value='1';
   paint();
  };
  if(!box.open)box.showModal();
  box.querySelector('.vcScroll').scrollTop=0;
 }
 box.addEventListener('keydown',e=>{
  e.stopPropagation();
  if(e.key==='Escape'&&!e.isComposing){e.preventDefault();box.close()}
 });
 box.addEventListener('close',()=>{if(!box.open){state=null;box.replaceChildren()}});
 box.addEventListener('click',e=>{
  if(!current())return;
  const button=e.target.closest('button');
  if(!button||button.disabled)return;
  const a=button.dataset;
  if(a.condition&&(state.id==='m10-9009'||state.id==='l521')){
   if(state.id==='l521')state.plainTruck=a.condition==='echoB';
   else{
    state.damaged=a.condition==='damaged';
    state.drawing=vehicleDrawing('sedan',state.damaged?'eastCrash':state.id);
   }
   state.lead=undefined;state.z=0;
   for(const option of box.querySelectorAll('[data-condition]')){
    option.classList.toggle('active',option===button);
    option.setAttribute('aria-pressed',String(option===button));
   }
   paint();button.focus({preventScroll:true});return;
  }
  if(a.variant&&trailerVehicles.includes(state.id)&&trailerVehicles.includes(a.variant)){
   if(state.id===a.variant)return;
   const {level,hints}=state;
   open(a.variant,0,level);state.hints=hints;paint();
   box.querySelector('[data-variant][aria-pressed="true"]').focus({preventScroll:true});return;
  }
  if(a.zone!==undefined){
   const jump=button.classList.contains('vcLead'),inline=button.closest('.vcFocus');
   state.lead=a.lead;zone(+a.zone);
   if(jump)box.querySelector('.vcSilhouette').scrollIntoView({block:'center'});
   else if(inline)box.querySelector('.vcFocus [aria-pressed=true]')?.focus({preventScroll:true});
   else if(state.hints)box.querySelector('.vcFocus')?.scrollIntoView({block:'nearest'});
   return;
  }
  if(a.jump){
   if(!associations(state).some(p=>p.id===a.jump&&visibleHere(p)))return;
   box.close();$('dialog').close();selectItem(a.jump);return;
  }
  if(a.erase!==undefined){
   const f=run().finds[+a.erase];if(!f||!localFind(f))return;
   const node=button.closest('.vcOwn');
   node.innerHTML='<span>'+esc(f.title)+'</span><button type="button" data-cabin="cancel">'+t('Отмена','Cancel')+'</button><button type="button" data-confirm="'+a.erase+'">'+t('Удалить','Delete')+'</button>';
   node.querySelector('[data-cabin]').focus();return;
  }
  if(a.confirm!==undefined){
   const f=run().finds[+a.confirm];if(!f||!localFind(f))return;
   run().finds.splice(+a.confirm,1);persist();return;
  }
  if(a.cabin==='close'){box.close();return}
  if(a.cabin==='train-info'&&state.id==='l799'&&items.get('m31-1')?.anchor===state.id){
   box.close();$('dialog').close();selectItem('m31-1');return;
  }
  if(a.cabin==='map'){const id=state.id==='m5-312'?'l328':state.id;box.close();$('dialog').close();selectItem(id);return}
  if(a.cabin==='hints'){state.hints=!state.hints;paint();$('vcTips').querySelector('button').focus({preventScroll:true});return}
  if(a.cabin==='reveal'){state.reveal=true;paint();return}
  if(a.cabin==='cancel'){paint();return}
  if(a.cabin==='mark'&&state.z){
   const changes=run().stops;
   if(!doneHere(state.z)&&changes.length>=18000){$('vcNotify').textContent=t('Журнал заполнен','Journal full');return}
   flip(changes,checksKey(state.z));persist();
  }
 });
 window.addEventListener('storage',e=>{if(box.open&&e.key===prefix+'book')box.close()});
 function searchEntries(words,regionKey){
  const groups=new Map();
  for(const f of run().finds){
   if(f.level!==run().level||hideDone&&run().done.includes(f.site))continue;
   const p=items.get(f.site);if(!entry(p))continue;
   const n=product(f),key=normalize(f.title)+' '+(n?itemTerms(n):'');
   if(!words.some(w=>w.length>=2&&key.includes(w)))continue;
   if(!words.every(w=>key.includes(w)||p.terms?.includes(w)||regions[p.k]?.includes(w)))continue;
   if(!groups.has(p))groups.set(p,[]);
   groups.get(p).push(f.title+' × '+f.qty+' · '+findZone(f));
  }
  if(!groups.size)return '';
  const sorted=[...groups.keys()].sort((a,b)=>(b.k===regionKey)-(a.k===regionKey));
  return title(text('В моём транспорте','My vehicle finds','Mis hallazgos en vehículos'),groups.size)+
   searchRows('vcFinds',sorted,p=>row('vehicle:'+p.id,mapPrint.placeIcon(p,30),esc(label(p))+'<small>'+
    esc(nameOf(p.k)+' · '+coords(p)+' · '+groups.get(p).join(', '))+'</small>',ico('next',16),'boxResult'));
 }
 return {has:p=>!!entry(p),open,link,siteHint,findZone,searchEntries};
})();

