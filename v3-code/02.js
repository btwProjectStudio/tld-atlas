
'use strict';
// An original overview and six regional drawings. Units describe the drawing,
// not game coordinates. The port's detailed survey and note space stay intact.
const annaSections=[26,27,28,29,30,31],annaKeys=[19,...annaSections];
const isTrack=k=>k>=26&&k<=31;
const annaWorld=(x,y)=>[30500+x*2,2130+y*2];
const annaGrid=(()=>{
 const ring=[19,30,29,28,27,26];
 // The island and its internal borders share vertices at every seam.
 const rim=[
 [[1320,310],[1480,286],[1580,120],[1725,86],[1790,185],[1750,280],[1860,392],[2020,560],[2150,588],[2190,475],[1980,312],[2010,200],[2150,235],[2280,97],[2470,160],[2550,292],[2640,260],[2700,340]],
 [[2700,340],[2850,278],[2920,330],[2955,545],[3110,566],[3190,670],[3320,570],[3515,640],[3515,824],[3650,913],[3580,1170],[3720,1230],[3720,1370],[3880,1440],[3970,1610],[3830,1660],[3860,1860]],
 [[3860,1860],[3770,1960],[3870,2100],[3740,2180],[3640,2360],[3750,2480],[3710,2610],[3810,2740],[3690,2790],[3630,2860],[3550,2880],[3494,2920],[3496,2965],[3470,2998],[3360,3150],[3340,3330],[3110,3450],[3050,3330],[2870,3450],[2760,3500]],
 [[2760,3500],[2670,3700],[2500,3690],[2410,3860],[2180,3950],[2070,3800],[2150,3630],[2120,3500],[2025,3550],[1960,3730],[1850,3690],[1690,3810],[1520,3760],[1495,3650],[1360,3690],[1240,3510]],
 [[1240,3510],[1010,3460],[940,3300],[790,3250],[675,3400],[550,3380],[620,3220],[434,3130],[510,2920],[422,2840],[382,2640],[215,2560],[165,2350],[310,2200],[184,2100],[120,1930]],
 [[120,1930],[55,1750],[165,1670],[135,1470],[315,1360],[194,1200],[320,1090],[400,960],[580,940],[535,748],[720,670],[880,510],[1030,560],[1140,389],[1320,310]]
 ];
 const seams=[
 [[1320,310],[1430,548],[1358,850],[1430,1010],[1400,1190]],
 [[2700,340],[2600,550],[2610,820],[2530,1180]],
 [[3860,1860],[3700,1870],[3460,1920],[3290,1935],[3140,1880],[2860,2020]],
 [[2760,3500],[2610,3300],[2650,3120],[2590,2930],[2640,2810],[2525,2650]],
 [[1240,3510],[1240,3330],[1320,3120],[1350,2810],[1450,2640]],
 [[120,1930],[380,1900],[570,1930],[800,1890],[1060,1970],[1160,1950]]
 ];
 const core=[
 [[1400,1190],[1610,1120],[1770,1200],[2100,1120],[2390,1205],[2530,1180]],
 [[2530,1180],[2630,1440],[2720,1670],[2820,1830],[2860,2020]],
 [[2860,2020],[2740,2190],[2630,2410],[2525,2650]],
 [[2525,2650],[2260,2570],[1900,2680],[1680,2560],[1450,2640]],
 [[1450,2640],[1380,2410],[1180,2260],[1160,1950]],
 [[1160,1950],[1250,1690],[1160,1480],[1340,1300],[1400,1190]]
 ];
 // Irregular coastline detail is decorative. Internal seams remain exact.
 let seed=127;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function shore(a,b,out){
  const [x,y]=a,[u,v]=b;
  if(Math.hypot(u-x,v-y)<20){out.push(b);return}
  const jitter=(rand()-.5)*.24;
  const mid=[Math.round((x+u)/2+jitter*(v-y)),Math.round((y+v)/2-jitter*(u-x))];
  shore(a,mid,out);shore(mid,b,out);
 }
 const chain=points=>points.map(pair=>pair.join(' ')).join(' ');
 const layers={};
 for(let i=0;i<7;i++){
  const k=ring[i]||31,next=(i+1)%6;
  let outline,coast='';
  if(k===31)outline=core.flatMap(q=>q.slice(0,-1));
  else{
   const edge=[rim[i][0]];
   for(let j=1;j<rim[i].length;j++)shore(rim[i][j-1],rim[i][j],edge);
   coast='M'+chain(edge);
   outline=[...edge,...seams[next].slice(1),...core[i].slice(0,-1).reverse(),...seams[i].slice(1,-1).reverse()];
  }
  const xs=outline.map(q=>q[0]),ys=outline.map(q=>q[1]);
  const x=Math.min(...xs)-30,y=Math.min(...ys)-30;
  const box=[...annaWorld(x,y),2*(Math.max(...xs)+30-x),2*(Math.max(...ys)+30-y)];
  layers[k]={box,shape:'M'+chain(outline)+'Z',coast,points:[],exits:[],water:'',rocks:[],links:[],sidings:'',details:[]};
 }
 return layers;
})();
const annaOutline=[19,30,29,28,27,26].map((k,i)=>i?'L'+annaGrid[k].coast.slice(1):annaGrid[k].coast).join('')+'Z';
const worldBox=k=>k==='anna'?[30500,2130,8000,8000]:annaGrid[k]?.box||atlas.boxes[k];
const annaExitIndex={},annaPoint={},annaProjected={};
(()=>{
 const grid=annaGrid;
 // Stable place keys are appended in one order. Existing 749 records never shift.
 const point=(k,x,y,icon,art,ru,en,angle=0,to=0)=>{
  const label=[ru,en],n=atlas.places.length,key='l'+n;
  const p={key,x,y,icon,art,angle,to};
  atlas.places.push([k,...annaWorld(x,y),label,to?3:2,1]);
  annaPoint[key]=p;
  if(to){annaExitIndex[n]=[to];grid[k].exits.push(p)}
  else grid[k].points.push(p);
 };
 const exit=(k,x,y,to,rope=false)=>{
  const a=to===19?'Порт-Ремнант':'Участок '+(to-25),b=to===19?'Port Remnant':'Section '+(to-25);
  point(k,x,y,'rail',rope?'rope':'gate',a+(rope?' · трос':''),b+(rope?' · rope':''),0,to);
 };
 const titles=[['Два разъезда','Two yards'],['Ремонтное депо','Repair depot'],['Озеро и мыс','Lake and headland'],['Развилка','Junction'],['Водопады','Waterfalls'],['Укрытие поезда','Train shelter']];
 for(const k of annaSections){
  const n=k-25;
  atlas.keys.push(k);
  atlas.boxes[k]=grid[k].box;
  atlas.names[k]=['Участок пути '+n,'Track Section '+n];
  atlas.slugs[k]='anna-track-'+n;
  atlas.alias[k]='Остров Анна Анны Анне участок '+n+' ветка пути '+n+' ж д путевой сектор '+n+' Anna Island Iron Road Track '+n+' Section '+n+' '+titles[n-1].join(' ');
  atlas.hits[k]=[];
  grid[k].title=titles[n-1];
 }
 atlas.alias[19]+=' остров Анна Анны Anna Island';
 atlas.edges.push([19,26,1],[19,30,1],[26,27,1],[27,28,1],[28,29,1],[29,30,1],[29,31,1],[30,31,4]);
 Object.assign(annaExitIndex,{448:[26],449:[30]});
 // Only world rendering reprojects the three port exits.
 for(const [id,x,y] of [[448,1420,848],[449,2555,817],[628,1825,353]])annaProjected['l'+id]=annaWorld(x,y);
 Object.assign(grid[19],{
  center:[2020,710],rail:'M1420 848C1580 842 1610 693 1770 734S1920 950 2180 908S2300 788 2555 817',
  sidings:'M1596.1 772.6Q1670 815 1745 805L1843.9 768.2M2060 911Q2170 963 2304.8 875.4',
  rocks:[[1548,505,98,148,-.38],[2340,492,94,219,.1],[1770,1030,200,58,0],[2440,1030,92,75,.3]],
  details:[['beacon',1810,373],['wharf',1960,592],['depot',1785,682],['depot',1704,860],['hut',2290,667],['bridge',2000,894,.32],['church',1630,968]]
 });
 Object.assign(grid[26],{
  center:[798,1170],rail:'M1306 860C1150 850 1058 833 965 880C863 940 818 1096 740 1216C670 1324 554 1334 541 1510C533 1623 558 1690 570 1870',
  sidings:'M1175 853Q1133 894 1044 903L993 907Q952 914 895 951M541 1510C484 1560 498 1690 560 1755',
  rocks:[[540,1146,152,102,-.7],[959,651,163,66,.08],[1030,1315,75,273,.6],[880,1690,150,81,-.65],[364,1488,57,156,.41],[1220,636,47,146,.49]],
  details:[['car',1105,895,-.08],['wreck',1042,939,.3],['shed',819,863,-.38],['shed',880,824,.17],['car',542,1590,1.52]]
 });
 point(26,1260,856,'cave','arch','Тоннель порта','Port tunnel');
 point(26,1060,890,'rail','yard','Восточный разъезд','Eastern yard');
 point(26,791,924,'cabin','hut','Хижина у путей','Trackside cabin',-.34);
 point(26,787,1134,'bridge','bridge','Железнодорожный мост','Rail bridge',2.08);
 point(26,844,1392,'ruins','ruin','Разрушенный склад','Ruined warehouse',.26);
 point(26,517,1611,'rail','tank','Западный разъезд · топливо','Western yard · fuel');
 point(26,360,1694,'cave','mouth','Пещера у заправки','Refuelling cave');
 exit(26,1306,860,19);exit(26,570,1870,27);
 Object.assign(grid[27],{
  center:[794,2630],rail:'M570 1990C595 2140 800 2160 796 2387C793 2550 653 2590 711 2745C760 2870 1018 2834 1110 2954Q1179 3055 1260 3116',
  sidings:'M725 2186C670 2122 378 2120 425 2309C453 2420 589 2368 603 2290C610 2180 668 2200 720 2228Q795 2258 796 2360M697.7 2658.8C755 2620 799 2556 786.4 2453.4',
  rocks:[[988,2131,83,164,-.2],[432,2550,84,120,-.48],[1120,2682,120,168,.64],[831,3080,231,96,.31],[1027,3244,78,129,-.41],[629,2990,65,136,-.7]],
  details:[['car',768,2263.4,.912],['car',792.8,2323.1,1.398],['shed',615,2440,.3],['wreck',758,2574,-.92]]
 });
 point(27,540,2362,'rail','yard','Разворотная петля','Turnaround loop');
 point(27,674,2344,'depot','depot','Ремонтное депо','Repair depot',-.14);
 point(27,726,2105,'water','tank','Водонапорный бак','Water tank');
 point(27,982,2494,'cave','mouth','Пещера у путей','Trackside cave');
 point(27,780,2616,'rail','switch','Стрелка','Switch');
 point(27,1160,3025,'cave','arch','Железнодорожный тоннель','Rail tunnel',.8);
 point(27,943,3001,'cave','mouth','Восточное укрытие','Eastern shelter');
 exit(27,570,1990,26);exit(27,1260,3116,28);
 Object.assign(grid[28],{
  center:[1963,3110],rail:'M1386 3120C1490 3141 1518 2968 1700 3002S1900 3160 2130 3097C2270 3057 2328 2914 2460 3028Q2518 3095 2590 3120',
  sidings:'M1650 3000C1750 3040 1845 3183 1999 3115M2150 3091Q2200 3100 2250 3070L2340 3025Q2395 3007 2434 3007',
  water:'M1645 2884Q1630 2812 1714 2800C1811 2796 1834 2840 1912 2809C1985 2779 2046 2815 2049 2865Q2022 2945 1965 2923T1836 2956Q1770 2974 1753 2924Q1686 2946 1645 2884Z',
  rocks:[[1523,2791,61,97,-.45],[2188,2869,85,87,.09],[1622,3345,177,71,-.58],[1896,3466,110,66,.7],[2500,3380,70,126,.32],[2249,3488,94,94,-.65],[1651,3574,88,67,.4]],
  details:[['gate',1715,3010,.32],['car',2220,3083,-.24],['car',2285,3051,-.38],['wreck',2357,3100,.4],['shed',1990,3200,.5]]
 });
 point(28,1860,2884,'water','ice','Замёрзшее озеро','Frozen lake');
 point(28,1832,3059,'rail','switch','Стрелка у озера','Lakeside switch');
 point(28,1921,3188,'rail','yard','Центральный разъезд','Central yard');
 point(28,2328,3066,'rail','yard','Вагоны','Rail cars');
 point(28,2219,3357,'cave','mouth','Прибрежный проход','Coastal cave passage');
 point(28,2334,3676,'cabin','hut','Хижина на мысу','Headland cabin',.28);
 point(28,1880,3596,'cave','mouth','Пещера у залива','Inlet cave');
 exit(28,1386,3120,27);exit(28,2590,3120,29);
 Object.assign(grid[29],{
  center:[3225,2600],rail:'M2710 3120C2867 3100 2865 2847 3080 2730C3268 2620 3426 2560 3416 2343Q3408 2201 3460 1975M2690 2427Q2845 2492 3080 2730M3080 2730C3210 2795 3280 2937 3484 2937',
  sidings:'M3180 2673Q3260 2614 3370 2515Q3419 2461 3416 2380',
  water:'M2944 2130C3002 2110 3090 2160 3053 2205Q3010 2243 3040 2290Q2938 2314 2909 2240Q2885 2166 2944 2130Z',
  rocks:[[3190,2188,95,162,.15],[2900,2352,108,44,.25],[3638,2211,63,117,.37],[3550,2700,85,90,.73],[3108,3075,80,138,-.33],[2801,3321,77,66,0]],
  details:[['car',3293.9,2581.8,-.706],['car',3338,2543.5,-.723],['shed',3185,2489,.22],['tent',3574,2258],['falls',2985,2128],['barrier',3406,2930,1.66]]
 });
 point(29,3080,2730,'rail','switch','Развилка к поезду','Train junction');
 point(29,2853,2532,'cave','arch','Тоннель','Rail tunnel',.58);
 point(29,3232,2410,'depot','depot','Ремонтное депо','Repair depot',-.5);
 point(29,3470,2937,'bridge','lift','Подъёмный мост','Lift bridge',.042);
 point(29,3386,3039,'cabin','hut','Будка охраны','Guard hut');
 point(29,3540,2162,'crash','wreck','Лагерь у крушения','Crash camp',.55);
 point(29,2985,2198,'water','reeds','Пруд с рогозом','Cattail pond');
 point(29,3080,2314,'cave','sealed','Закрытая шахта','Sealed mine');
 exit(29,2710,3120,28);exit(29,3460,1975,30);exit(29,2690,2427,31);
 Object.assign(grid[30],{
  // The climb is on foot. Keep it clear of the lower pool and the
  // adjacent ridge. These paths are separate from the travel graph.
  walk:'M3429 1602 C3393 1589 3395 1533 3352 1519 Q3325 1516 3316 1486 C3303 1433 3249 1431 3253 1503 Q3258 1552 3216 1574 C3131 1618 3092 1558 3007 1572 Q2967 1583 2944 1575 C2884 1547 2848 1621 2795 1636',
  center:[3216,1220],rail:'M2670 820C2880 893 3160 750 3290 1100S3428 1439 3460 1860',
  sidings:'M3330 1204C3390 1286 3490 1410 3434 1617M2789.7 842.6Q2840 785 2930 820',
  water:'M2742 998Q2778 975 2803 980Q2811 977 2820 946L2844 946Q2842 978 2836 985Q2854 990 2867 1006Q2893 1052 2963 1052C3026 1108 2952 1180 2865 1143Q2797 1172 2758 1114T2742 998Z M3044 1527Q2994 1481 3058 1440T3158 1436Q3259 1493 3184 1545Q3122 1533 3044 1527Z',
  rocks:[[2800,660,63,116,.38],[3404,920,64,146,-.31],[3075,1232,134,74,-.36],[3654,1550,85,180,.32],[2870,1374,93,76,.56],[3261,1729,89,80,.72]],
  details:[['falls',2829,951],['reeds',2808,1112],['car',3392.1,1382.1,1.270],['wreck',3521,1394,-.12],['shed',3120,642],['switch',3362,1280]]
 });
 point(30,2852,777,'water','tank','Бак с водой','Water tank');
 point(30,3026,965,'cabin','hut','Дом у берега','Waterside house',.25);
 point(30,2796,1090,'water','ice','Озеро с рогозом','Cattail lake');
 point(30,3217,732,'cave','mouth','Пещера у побережья','Coastal cave');
 point(30,3515,1168,'cave','mouth','Пещера у путей','Trackside cave');
 point(30,3296,1344,'rail','tank','Заправка','Refuelling station');
 point(30,3109,1457,'water','cascade','Каскад водопадов','Waterfall cascade');
 point(30,3463,1513,'rail','yard','Восточный разъезд','Eastern yard');
 exit(30,2670,820,19);exit(30,3460,1860,29);exit(30,2770,1640,31,true);
 Object.assign(grid[31],{
  // Schematic upper pools and water below the cliff walk. No implied crossing.
  water:'M1865 1511Q1831 1499 1859 1477T1924 1470Q1946 1483 1935 1507Q1888 1501 1865 1511Z M2082 1491Q2073 1466 2102 1440Q2137 1425 2162 1454Q2173 1491 2134 1481Q2118 1507 2082 1491Z M2163 1470Q2189 1486 2184 1511T2220 1552Q2236 1557 2230 1587Q2218 1613 2272 1640C2333 1661 2334 1732 2392 1804Q2439 1856 2447 1908T2527 2053L2509 2051Q2440 1963 2434 1911T2382 1815C2319 1738 2325 1671 2268 1650Q2204 1629 2221 1582Q2224 1561 2209 1558Q2170 1546 2176 1510Q2179 1479 2157 1478Z',
  // Two approaches, with a gap at the existing timber boards.
  walk:'M2628 1679 C2594 1683 2607 1716 2574 1720 Q2535 1724 2520 1751 M2310 1926 C2283 1964 2235 1932 2205 1955 Q2184 1973 2196 2036',
  center:[2050,1930],rail:'M2575 2372C2414 2280 2407 2127 2196 2036S1997 1775 1652 1738',
  sidings:'M2049.8 1937.7C1976 1802 1955 1724 1720 1690',
  rocks:[[1496,1456,164,92,-.62],[1870,1390,154,100,.21],[1499,2084,125,236,.68],[1797,2320,173,92,-.44],[2154,2353,101,153,.82],[2290,1638,87,234,-.74],[2593,1979,81,164,.57],[1334,1797,58,65,.4]],
  details:[['shed',1485,1732],['shed',1503,1813],['car',1929.7,1762.5,.660],['car',1978.6,1813.5,.940],['board',2474,1764,-.27],['board',2331,1883,-1.12],['car',1804,1767,.25]]
 });
 point(31,1702,1746,'depot','hangar','Укрытие поезда','Train shelter',.16);
 point(31,1874,1782,'rail','engine','Поезд','Prototype train',.42);
 point(31,1647,1589,'office','hut','Домик у поезда','Train office',.12);
 point(31,1742,1910,'sign','bench','Верстак снаружи','Outdoor workbench');
 point(31,2387,1808,'bridge','board','Мостки между скалами','Cliff walkways',-.64);
 point(31,2425,2187,'sign','barrier','Ворота','Rail gate',.85);
 exit(31,2575,2372,29);exit(31,2654,1676,30,true);
})();

// Append only. The ordinal within the section is part of the journal key.
// Coordinates come from the existing diagram. Do not scatter multiple finds
// in the same room or use a drawing position as a measured game position.
const annaPinInfo=new Map();
(()=>{
 function add(n,j,name=null,detail=null,sign=j){
  const [k,x,y,title]=atlas.places[n],id='m'+k+'-'+atlas.hits[k].length;
  atlas.hits[k].push([j,x,y]);
  annaPinInfo.set(id,{anchor:'l'+n,name:name||title,detail,sign});
 }
 const cylinder=(n,num,ru,en)=>add(n,34,['Восковой цилиндр № '+num,'Wax cylinder #'+num],[ru,en],'cylinder');
 // A cave marker does not imply a loading screen, a den or the presence of loot.
 const cave=n=>add(n,39,null,null,'passage');
 const branch=n=>add(n,39,null,null,'switch');
 const tank=n=>add(n,39,null,null,'tank');
 const depot=n=>add(n,14,null,['Здесь можно отремонтировать поезд.','The train can be repaired here.']);
 // 1 • Port approach
 add(749,18);
 branch(750);
 add(751,14);
 cylinder(751,14,'Проверьте открытый шкаф в хижине.','Check the open cupboard inside the cabin.');
 add(752,39,null,null,'bridge');
 add(753,16);
 add(753,52,['Топор · возможная находка','Hatchet · possible find'],['Осмотрите верх склада.','Search the upper part of the warehouse.']);
 tank(754);
 cave(755);
 // 2 • Two independent recordings at the same depot.
 branch(758);
 depot(759);
 cylinder(759,12,'Первый этаж, рабочая зона мастерской.','Ground floor, workshop area.');
 cylinder(759,15,'Верхний этаж, рядом с койками.','Upstairs, near the bunks.');
 add(759,25,['Койки в депо','Depot bunks'],['Спальное помещение наверху.','Sleeping quarters upstairs.']);
 add(759,39,['Обогреватель Маклауда','McLeod’s heater'],['Осмотрите помещения депо. Для обогревателя нужен китовый жир.','Check the depot rooms. The heater runs on whale oil.'],'heater');
 tank(760);
 cave(761);
 branch(762);
 add(763,18);
 cave(764);
 // 3 • The headland cabin is reached via the coastal passage.
 branch(768);
 add(769,26,['Печь на разъезде','Yard stove']);
 add(769,25,['Травяная лежанка','Grass bed']);
 add(770,31);
 add(771,39,null,['Проход через скалы ведёт к хижине на мысу.','Follow the passage through the rocks to the headland cabin.'],'passage');
 add(772,14);
 cylinder(772,13,'Осмотрите полку у камина.','Check the shelf by the fireplace.');
 add(772,26,['Камин','Fireplace']);
 cave(773);
 // 4 • Closed structures are not open-building or traversable tunnel pins.
 branch(776);
 add(777,18);
 depot(778);
 cylinder(778,10,'Осмотрите верхний этаж депо.','Search the upper floor of the depot.');
 add(779,39,['Закрытый подъёмный мост','Closed lift bridge'],['Не планируйте переход по этому мосту.','Do not plan a crossing here.'],'bridge');
 add(780,14);
 cylinder(780,9,'Внутри будки со стороны острова Анна.','Inside the hut on the Anna Island side.');
 add(781,41);
 add(781,53,['Нож · возможная находка','Knife · possible find'],['Проверьте лагерь у обломков.','Search the camp near the wreckage.']);
 add(782,69,atlas.legend[69]);
 add(783,39,null,['Вход закрыт. Сквозного перехода нет.','Sealed entrance. No through route.'],'sealed');
 // 5 • Keep the exit itself interactive. Use the falls as a local approach.
 tank(787);
 add(788,14);
 add(789,69,atlas.legend[69]);
 cave(790);
 cave(791);
 tank(792);
 add(793,23,['Подход к тросу на участок 6','Approach to the Section 6 rope'],['От каскада ищите тропу к тросу. На поезде добирайтесь через участок 4.','Look for the rope trail by the falls. Trains go via Section 4.']);
 branch(794);
 // 6 • The office shares the train shelter. Retain the former journal key.
 cylinder(798,8,'Рабочая зона под навесом у локомотива.','In the covered work area beside the locomotive.');
 add(799,39,null,['Ключ ищите в комнате внутри укрытия поезда.','Look for the key in the room inside the train shelter.'],'train');
 add(800,14);
 add(800,39,['Ключ от локомотива','Locomotive key'],['Проверьте стол в комнате внутри укрытия поезда.','Check the desk in the room inside the train shelter.'],'key');
 add(800,35,['Первый дневник Алисы Маклауд','Alice McLeod’s first journal']);
 cylinder(800,7,'В комнате укрытия поезда, рядом с дневником.','In the train shelter room, by the journal.');
 add(800,25,['Кровать','Bed']);
 add(800,26,['Печь','Stove']);
 add(800,54,['Тяжёлый молот · возможная находка','Heavy hammer · possible find'],['Проверьте кухню в укрытии поезда.','Check the kitchen inside the train shelter.']);
 add(801,28);
 add(802,39,null,['Мостки ведут от троса к путям.','The walkways connect the rope to the tracks.'],'bridge');
 add(803,39,null,null,'gate');
})();

const annaBearings={"l448":270,"l449":90,"l628":0,"l756":180,"l757":270,"l765":270,"l766":90,"l774":270,"l775":90,"l784":0,"l785":90,"l786":63,"l795":270,"l796":90,"l797":180,"l804":90,"l805":270};

