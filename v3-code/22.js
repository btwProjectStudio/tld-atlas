
'use strict';
// Print layer for the PC Mystery Lake sheet, in local map units. These are
// illustrations of mapped trails, never directions or edges in the route graph.
const lakePaths=[
 ["logging-road","M2977 893 Q2933.3 838.2 2902.7 817.2 L2797.8 766.6 Q2771.6 758.2 2688.5 758.2 Q2596.7 741.4 2557.4 754 L2456.8 766.6 L2343.2 766.6 L2260.1 766.6 L2137.7 770.8 Q2037.2 770.8 1989.1 783.5 L1932.2 775.1 L1879.8 770.8 L1761.7 779.3 C1661.2 791.9 1543.2 859.3 1499.5 897.2 L1363.9 1010.9 Q1315.8 1061.5 1263.4 1065.7 L1180.3 1069.9 L1123.5 1078.3 Q1009.8 1099.4 966.1 1074.1",1],
 ["logging-spur","M2137.7 770.8 Q2133.3 834 2137.7 863.5 L2129 909.8 L2129 943.5 L2146.4 960.4",1],
 ["old-tower","M966.1 1074.1 Q961.7 1095.2 922.4 1128.9 C878.7 1166.8 904.9 1213.1 852.5 1230 Q795.6 1251 878.7 1272.1 Q830.6 1356.3 835 1419.5 L852.5 1495.4 Q865.6 1554.3 909.3 1588 Q931.1 1613.3 970.5 1609.1 C970.5 1579.6 939.9 1524.8 961.7 1482.7 Q1001.1 1406.9 1031.7 1415.3 C1057.9 1423.7 1040.4 1486.9 1088.5 1499.6 C1141 1520.6 1171.6 1495.4 1197.8 1449",1],
 ["lookout","M288.5 252.7 Q292.9 294.9 362.8 324.3 L402.2 379.1 Q419.7 396 445.9 404.4 Q480.9 421.2 502.7 450.7 L537.7 497 Q555.2 518.1 612 522.3 Q668.9 526.5 695.1 568.7 L743.2 623.4 Q830.6 711.9 835 766.6 L839.3 876.1 Q839.3 918.3 883.1 964.6 L966.1 1074.1",0],
 ["blind-west","M835 1419.5 Q795.6 1440.6 738.8 1419.5 L651.4 1406.9 Q633.9 1402.7 633.9 1428 Q625.1 1453.2 507.1 1457.4 C424 1457.4 415.3 1512.2 362.8 1541.7 L358.5 1613.3 Q401.6 1693.6 397.7 1736.1 L399 1767.4 Q397.7 1781.2 413.3 1799.9 Q428.8 1831.2 404.2 1867.5 Q388.6 1892.5 392.5 1922.5 Q404.2 1968.8 399 2002.6",0],
 ["blind-south","M399 2002.6 Q371.7 2006.3 383.4 2032.6 L410.7 2051.3 Q432.7 2078.8 453.5 2097.6 L508.1 2131.4 Q539.3 2156.4 591.3 2181.4",0],
 ["forestry","M1499.5 897.2 C1538.8 930.9 1525.7 943.5 1556.3 998.3 L1600 1074.1 Q1617.5 1107.8 1613.1 1158.4 L1613.1 1267.9 L1604.4 1331.1 Q1661.2 1423.7 1648.1 1478.5 L1635 1554.3 L1630.9 1578.5 L1697.2 1586 L1751.8 1583.5 L1777.8 1577.3 L1742.7 1494.7 L1745.3 1449.7 L1772.6 1408.4 L1799.9 1389.7 L1820.7 1390.9 L1809 1407.2 L1822 1444.7 L1835 1463.5 L1875.2 1482.2 L1901.2 1488.5 L1901.2 1511",0],
 ["hill-spur","M1635 1554.3 Q1630.6 1596.4 1604.4 1600.7 L1569.4 1604.9",0],
 ["creek-fork","M1648.1 1478.5 C1608.7 1436.4 1521.3 1524.8 1447 1567 Q1403.3 1600.7 1394.5 1663.8 Q1348.9 1759.9 1356.7 1796.2 L1341.1 1819.9",0],
 ["creek-bank","M1341.1 1819.9 Q1302.1 1862.5 1235.9 1866.2 L1181.3 1871.2 L1151.4 1871.2 L1111.1 1872.5 L1065.6 1878.7 C985.1 1882.5 947.4 1903.7 885 1973.8",0],
 ["creek-crossing","M1341.1 1819.9 Q1404.8 1858.7 1441.2 1893.7 L1477.6 1930 Q1498.4 1948.8 1530.9 1947.5 L1627 1947.5 Q1757.4 1950.3 1814.2 1979.8 L1888.5 2009.2 Q1914.8 2013.5 1967.2 2080.9 Q2019.7 2135.6 2080.9 2123 C2111.5 2123 2120.2 2068.2 2155.2 2051.4 L2218 2008",0],
 ["pond-south","M591.3 2181.4 Q644.6 2198.9 683.6 2172.7 L745.9 2122.6 Q813.5 2068.8 844.7 2018.8 L885 1973.8",0],
 ["snare-field","M591.3 2181.4 L586.1 2223.9 Q552.3 2281.5 553.6 2309 L552.3 2349 Q554.9 2377.8 530.2 2417.8 Q502.9 2461.6 527.6 2486.6 L577 2560.4 Q604.3 2600.4 678.4 2612.9 L760.7 2636.9 Q948.6 2657.9 983.6 2683.2 L1084.2 2716.9 C1149.7 2746.4 1241.5 2851.7 1311.5 2898 L1447 2944.4 Q1534.4 2906.5 1691.8 2927.5 Q1853.6 2978.1 1888.5 2965.4 Q1958.5 2965.4 2019.7 3003.3",0],
 ["homestead","M760.7 2636.9 L695.1 2725.3 L629.5 2796.9 L529 2902.2 Q480.9 2944.4 494 2973.9 L533.3 3083.4 L555.2 3138.1 L524.6 3201.3 L524.6 3386.7",0],
 ["south-ridge","M524.6 3386.7 L413.8 3386.4 Q345.9 3367.4 317.5 3386.4 L271.5 3428.5 Q267.1 3464.4 295.6 3502.3 L385.3 3584.5 L431.3 3607.7 Q508 3601 520 3681 Q555 3660 593.3 3670.9 C639.3 3677.2 720.3 3757.3 779.4 3744.6 Q867 3710.9 1009.3 3729.9 C1066.2 3755.2 1142.9 3757.3 1186.6 3736.2 L1300.5 3694.1 Q1357.4 3666.7 1462.5 3654 C1515.1 3641.4 1519.4 3603.4 1574.2 3592.9 L1679.3 3578.2 Q1740.6 3567.6 1782.2 3611.9 Q1820 3657 1839 3715 L1858 3712",0],
 ["lakeside","M2112 2535 L2200.3 2537.2 L2309.8 2551.9 L2366.7 2566.7 C2377.7 2592 2349.2 2657.3 2373.3 2707.9 L2408.3 2775.3 Q2423.6 2802.7 2399.6 2836.4 L2382 2882.8 Q2364.5 2929.1 2384.2 3000.8 L2395.2 3045 Q2406.1 3089.3 2445.5 3101.9 L2498.1 3118.8 L2557.2 3158.8 Q2598.8 3198.9 2631.6 3207.3 L2778.3 3251.5 Q2815.5 3262.1 2868.1 3314.8 L3014.8 3460.2 Q3080.5 3531.8 3122.1 3540.2 L3191 3579 Q3240 3592 3299 3589 L3359 3547 Q3434 3540 3475 3532 Q3511 3527 3554 3484 L3586 3450 Q3600 3434 3611 3385 L3652 3351 L3685 3324",1],
 ["clearing","M2601 3192.5 Q2596.6 3310.5 2533.1 3337.9 L2491.5 3363.2 L2329.5 3426.4 Q2304 3436 2288 3439",0],
 ["dave-spur","M2329.5 3426.4 Q2432.4 3491.8 2410.5 3595",0],
 ["cabin-spur","M3191 3579 Q3171 3593 3149 3613 L3122 3634 Q3099 3652 3077 3661 Q3029 3672 3013 3690 Q2998 3715 2967 3745",0],
 ["east-shore","M3685 3324 L3695 3298 Q3718 3257 3726 3236 L3733 3207 Q3736 3194 3726 3181 L3722 3166 L3707 3152 L3689 3137 Q3674 3127 3684 3090 L3686 3065 L3715 2997 Q3734 2974 3740 2947 Q3747 2907 3779 2888",0],
 ["dam-access","M3788 677 C3765 736 3759 781 3763 840 L3769 941",0],
 ["alan","M3666 901 L3673 948 Q3680.9 1019.4 3580.3 1107.8 L3514.8 1171 Q3497.3 1267.9 3545.4 1385.8 Q3580.3 1436.4 3576 1520.6 L3576 1588 Q3578 1697 3618 1722 L3672 1764 L3703 1782",0],
 ["alan-south","M3672 1764 Q3614 1812 3588 1855 Q3551 1914 3548 1999 L3502 2104 Q3476 2137 3411 2185 L3320 2254 L3238 2292",0]
];
// Trail ink is rendered before the rail, in paintLakeSheet.

// Printed type remains part of the sheet regardless of spoiler state or the
// eye. Local anchors refer to open space for lettering, not to the hit index.
// A vertical bar is an optional typographic break on a smaller sheet.
const lakeType=[
 [164,431,247,'Наблюдательный|пункт','Lookout|Point'],
 [168,2312,579,'Лесозаготовительная|стоянка','Logging|Camp'],
 [171,932,914,'Лесосека','Clearcut'],
 [173,1188,1401,'Заброшенный|наблюдательный пункт','Destroyed|Lookout'],
 [174,1896,1434,'Дом|лесника','Forestry|Lookout'],
 [170,2911,998,'Грузовая железнодорожная|платформа','Train Loading|Area'],
 [166,3650,444,'ГЭС|«Картер»','Carter|Hydro Dam'],
 [175,3262,1251,'Река|(северный берег)','River|(North Bank)',1],
 [178,3465,1773,'Пещера|Алана',"Alan’s|Cave"],
 [176,2390,1734,'Вагоны, сошедшие|с рельсов','Derailment'],
 [179,1312,1742,'Замёрзший|ручей','Frozen|Creek',1],
 [180,674,2068,'Безымянный|пруд','Unnamed|Pond',1],
 [182,2959,2170,'Вид|на озеро','Lake|Overlook'],
 [183,3230,2480,'Река|(южный берег)','River|(South Bank)',1],
 [181,2523,2530,'Администрация|турбазы','Camp|Office'],
 [185,2346,2751,'Тропа|у озера','Lake Trail'],
 [186,3630,3010,'Одинокий дом|у озера','Lone Lake Cabin'],
 [188,3270,3005,'Рыбацкий|барак','Ice Fishing|Huts'],
 [189,3451,3636,'Домики|у озера','Lake|Cabins'],
 [191,2294,3461,'Тихая поляна|Дейва',"Dave’s Quiet|Clearing"],
 [193,1835,3770,'Железнодорожный|туннель','Rail Tunnel'],
 [198,957,3558,'Последняя|стоянка Макса',"Max’s|Last Stand"],
 [192,401,3284,'Дом|зверолова',"Trapper’s|Homestead"],
 [187,1426,2983,'Зона|ловушек','Deadfall Area']
];
const lakeTextMetrics=new Map();
let lakePrinted=[];
// Plan with the same font and paragraph direction used for the final paint.
// Cache glyph measurements, never screen coordinates or visibility decisions.
const atlasBreakers=new Map();
function atlasBreaks(text,locale,granularity){
 if(typeof Intl.Segmenter!=='function')return granularity==='grapheme'?Array.from(text):[text];
 const key=locale+'/'+granularity;
 let splitter=atlasBreakers.get(key);
 if(!splitter){
  try{splitter=new Intl.Segmenter(locale,{granularity})}
  catch{splitter=new Intl.Segmenter(undefined,{granularity})}
  atlasBreakers.set(key,splitter);
 }
 return Array.from(splitter.segment(text),s=>s.segment);
}
function atlasCaptionPlan(raw,size,limit,locale){
 const key=locale+'/'+size+'/'+limit+'/'+raw;
 if(lakeTextMetrics.has(key))return lakeTextMetrics.get(key);
 const text=raw.replaceAll('|',' ').trim();
 const first=text.match(/[\p{L}\u200e\u200f]/u)?.[0]||'';
 const direction=/[\u0590-\u08ff\u200f\ufb1d-\ufdff\ufe70-\ufefc\u{10800}-\u{10fff}\u{1e800}-\u{1eeff}]/u.test(first)?'rtl':'ltr';
 ctx.direction=direction;
 const measured=new Map(),forms=[];
 const measure=str=>{
  let m=measured.get(str);
  if(!m){
   const t=ctx.measureText(str),l=t.actualBoundingBoxLeft??t.width/2,r=t.actualBoundingBoxRight??t.width/2;
   m={width:Math.max(t.width,l+r),shift:(l-r)/2,
    top:Math.max(.66*size,t.actualBoundingBoxAscent??size*.8),
    bottom:Math.max(.13*size,t.actualBoundingBoxDescent??size*.24)};
   measured.set(str,m);
  }
  return m;
 };
 const halo=Math.max(3.1,size*.26),gap=Math.max(2,halo*.82);
 function add(lines){
  const marks=lines.map(measure);
  const a=Math.ceil(Math.max(...marks.map(m=>m.width))+halo+3);
  const b=Math.ceil(marks.reduce((h,m)=>h+m.top+m.bottom+gap,0)-gap+halo+2);
  if(forms.some(q=>q.a<=a&&q.b<=b))return;
  let y=-(b-halo-2)/2;
  const offsets=marks.map(m=>{
   const offset=[m.shift,y+m.top];y+=m.top+m.bottom+gap;return offset;
  });
  forms.push({lines,a,b,offsets,direction});
 }
 const width=measure(text).width;
 if(width<=limit)add([text]);
 if(raw.includes('|')){
  const lines=raw.split('|').map(s=>s.trim()).filter(Boolean);
  if(lines.length&&lines.every(s=>measure(s).width<=limit))add(lines);
 }
 // Prefer complete words. Within one oversized word, break only between
 // graphemes, preserving combining signs, surrogate pairs and emoji ligatures.
 if(!forms.length||width>size*5.5){
  const chunks=[];
  for(const token of atlasBreaks(text,locale,'word')){
   if(measure(token).width>limit&&measure(token).width>size*16)chunks.push(...atlasBreaks(token,locale,'grapheme'));
   else chunks.push(token);
  }
  const lines=[];
  let line='';
  // Balance short names by ink width. A long word can exceed the target
  // width for two lines without exceeding the actual column width.
  const goal=Math.max(Math.min(size*16,Math.max(...chunks.map(t=>measure(t).width))),Math.min(limit,Math.max(width/Math.max(2,Math.ceil(width/limit)),
    ...chunks.map(t=>measure(t).width))));
  for(const token of chunks){
   const next=line+token;
   if(line&&token.trim()&&measure(next).width>goal&&
      (measure(next).width>limit||measure(line).width>=goal*.78)&&
      !/^[\p{Pe}\p{Pf}.,;:!?。、，]/u.test(token)&&!/[\p{Ps}\p{Pi}]$/u.test(line)){
    lines.push(line.trimEnd());line=token;
   }else line=next.trimStart();
  }
  if(line)lines.push(line.trimEnd());
  if(lines.length)add(lines);
 }
 if(lakeTextMetrics.size>=4096)lakeTextMetrics.clear();
 lakeTextMetrics.set(key,forms);
 return forms;
}

// A small, sheet-space cost map keeps type away from rails and junctions.
// The virtual sheet scale is fixed for the whole plan, regardless of zoom.
// A prefix sum permits constant-time rectangle queries even on long names.
function routeInk(layout){
 const {k,c,s,unit,W,H}=layout,C=Math.abs(c),S=Math.abs(s);
 const ox=Math.ceil((W*C+H*S)/2)+3,oy=Math.ceil((W*S+H*C)/2)+3;
 const w=2*ox,h=2*oy,paper=surface(w,h);
 const g=paper.getContext('2d',{willReadFrequently:true});
 g.translate(ox,oy);g.transform(c,s,-s,c,0,0);g.translate(-W/2,-H/2);g.scale(unit,unit);
 const ways=civilInk(k),walk=walkedPaths(k);
 function draw(d,width,weight){
  if(!d)return;
  g.globalAlpha=weight;g.lineWidth=width/unit;g.stroke(d);
 }
 draw(walk.fine,2,.12);draw(walk.wide,2,.24);
 draw(ways?.access,4,.55);draw(ways?.lane||(!ways&&terrain[k][3]),5,.73);
 draw(ways?.rail||(!ways&&terrain[k][2]),5,.95);
 for(const [,d] of ways?.span||[])draw(d,8,1);
 if(!ways)for(const {d} of terrain[k][4])draw(d,8,1);
 const pixels=g.getImageData(0,0,w,h).data,stride=w+1,acc=new Uint32Array(stride*(h+1));
 paper.width=paper.height=1;
 for(let y=1,i=3;y<=h;y++){
  let sum=0;
  for(let x=1,j=y*stride+1;x<=w;x++,j++,i+=4){
   sum+=pixels[i];acc[j]=sum+acc[j-stride];
  }
 }
 return (x,y,a,b)=>{
  const left=clamp(Math.floor(ox+x-a/2),0,w),right=clamp(Math.ceil(ox+x+a/2),0,w);
  const top=clamp(Math.floor(oy+y-b/2),0,h)*stride,bottom=clamp(Math.ceil(oy+y+b/2),0,h)*stride;
  const ink=(acc[bottom+right]-acc[bottom+left]-acc[top+right]+acc[top+left])/255;
  return Math.min(2700,ink*11.4);
 };
}

// For a horizontal scan line, intersect the screen with the two pairs of
// parallel sheet edges, inset by the projection of the complete text box.
// The remaining free intervals give the closest X without a radial search.
function sheetLettering(layout,core,extra){
 const {k,c,s,W,H,artRows,fixed,index,project}=layout,C=Math.abs(c),S=Math.abs(s);
 const mx=0,my=0,left=-Infinity,top=-Infinity,right=Infinity,bottom=Infinity;
 const [x0,y0]=A.boxes[k],locale=atlasLocale(),pending=[],placed=[],used=new Set();
 const cover=routeInk(layout);
 // Include the actual river breaks, even where no named landmark exists.
 const breaks=plateReview[k].falls.map(([u,v])=>({...project({x:x0+u,y:y0+v}),a:layout.unit*38,b:layout.unit*36}));
 const blocks=artRows.concat(fixed,breaks).slice().sort((a,b)=>(a.x-a.a/2)-(b.x-b.a/2));
 ctx.save();ctx.textAlign='center';ctx.textBaseline='alphabetic';
 for(const [rows,main] of [[core,true],[extra,false]]){
  const size=civilPlates[k]?.survey?.registered?(main?11.2:9.55):k===7?(main?12.4:10.1):k===6?(main?12.4:10.1):k===5?(main?11.2:9.6):main?13.4:10.9,limit=Math.min(size*(main?13.9:12.4),W*.64+H*.08);
  ctx.font='italic 700 '+size+'px Georgia, "Liberation Serif", "Times New Roman", serif';
  for(const [id,u,v,ru,en,water] of rows){
   const key='l'+id;
   if(used.has(id)||items.get(key)?.retired)continue;
   const roof=artRows.find(r=>r.id===key||r.source===index.get(key));
   const p=roof?.at||(k===3&&id>0?get(key):{x:x0+u,y:y0+v});
   // Reserve a margin next to the two railway mouths. Typesetting
   // offsets are sheet coordinates. Do not move the POI or its hit box.
   const bias=plateReview[k].pos[key]?null:k===11?({150:[0,28],148:[0,-15],142:[12,12]})[id]:k===9?({96:[43,-10],95:[-19,-4]})[id]:k===8?({591:[-26,-9],105:[0,-17]})[id]:k===7?({267:[15,-16],268:[-5,20],288:[3,27],287:[-13,-8],283:[-12,-19],290:[0,23]})[id]:k===6?({393:[39,16],390:[8,48],387:[0,-22],392:[-40,5],388:[-5,-23],398:[35,5],384:[-28,-17]})[id]:k===5?({338:[11,-19],344:[-42,-3],343:[-37,11],342:[22,8],329:[14,21]})[id]:k===19&&id===405?[-51,17]:k===3?({193:[-84,-22],168:[8,-32],173:[-11,37],174:[8,35],170:[60,14],181:[-5,-35],176:[47,1],192:[-15,-31],179:[-27,-9],180:[-2,-30],603:[-5,32]})[id]:null;
   const anchor=plateReview[k].pos[key];
   const pin=project(anchor?{x:x0+anchor[0],y:y0+anchor[1]}:p);
   const tx=pin.x+(bias?c*bias[0]-s*bias[1]:0),ty=pin.y+(bias?s*bias[0]+c*bias[1]:0);
   const raw=k===3&&id===172?['Вагончики у ГЭС','Dam trailers','Remolques de la presa'][lang]:k===3&&id>0?mapCaption(key,[ru,en])[lang?1:0]:lang?en:ru;
   if(!raw?.trim())continue;
   const forms=atlasCaptionPlan(raw,size,limit,locale);
   const edge=Math.min(W/2-Math.abs(tx*c+ty*s),H/2-Math.abs(ty*c-tx*s));
   pending.push({id,tx,ty,water,forms,main,edge,size,roof});used.add(id);
  }
 }
 pending.sort((a,b)=>b.main-a.main||Number(!!b.roof)-Number(!!a.roof)||a.edge-b.edge);
 for(const {id,tx,ty,water,forms,main,size,roof} of pending){
  const reach=size*(id<0?5:4)+(roof?Math.max(roof.a,roof.b)*.5:0);
  const nearby=blocks;
  let cost=Infinity,cell;
  function place(form,scale,range){
   const {lines}=form,a=form.a*scale,b=form.b*scale;
   const ex=(W-C*a-S*b)/2-3,ey=(H-S*a-C*b)/2-3;
   const lo=left+a/2,hi=right-a/2;
   if(ex<0||ey<0||lo>hi)return;
   const low=Math.max(top+b/2,my-S*ex-C*ey),high=Math.min(bottom-b/2,my+S*ex+C*ey);
   if(low>high)return;
   const lineCost=(lines.length-1)*(size*.9)**2+((1-scale)*111)**2;
   if(lineCost>=cost)return;
   const x0=tx-mx,y0=ty-my;
   const u=clamp(c*x0+s*y0,-ex,ex),v=clamp(c*y0-s*x0,-ey,ey);
   const closestY=clamp(my+s*u+c*v,low,high);
   const radius=range*range,dx1=C>1e-8?ex/C:Infinity,dx2=S>1e-8?ey/S:Infinity;
   function scan(y){
    const dy=y-ty,base=dy*dy+lineCost;
    if(base>=cost||dy*dy>radius)return;
    const r=y-my,xc=C>1e-8?mx-r*s/c:mx,xs=S>1e-8?mx+r*c/s:mx;
    let x=Math.max(lo,xc-dx1,xs-dx2);
    const end=Math.min(hi,xc+dx1,xs+dx2);
    if(x>end)return;
    // Try the closest point of each free span and slide horizontally only
    // while it helps to keep the route readable. Never cross other lettering.
    function span(start,finish){
     if(start>finish)return;
     const near=clamp(tx,start,finish);
     function tryX(found){
      const offset=(found-tx)**2+dy*dy;
      if(offset>radius||offset+lineCost>=cost)return false;
      const penalty=cover(found,y,a,b);
      const score=offset+lineCost+penalty;
      if(score<cost){
       cost=score;
       cell={id,x:found,y,tx,ty,a,b,lines,water,scale,form,size,main};
      }
      return penalty>0;
     }
     if(!tryX(near))return;
     for(let dx=4;dx<=range;dx+=4)if(!tryX(Math.max(start,near-dx))||near-dx<=start)break;
     for(let dx=4;dx<=range;dx+=4)if(!tryX(Math.min(finish,near+dx))||near+dx>=finish)break;
    }
    for(let i=0;i<nearby.length;i++){
     const q=nearby[i];
     if(Math.abs(q.y-y)>=(q.b+b)*.5+1)continue;
     const radiusX=(q.a+a)*.5+1,first=q.x-radiusX,last=q.x+radiusX;
     if(first>=end)break;
     if(last<=x)continue;
     if(first>x)span(x,first);
     x=last;
     if(x>end)break;
    }
    if(x<=end)span(x,end);
   }
   scan(closestY);
   if(cost<=lineCost+1)return;
   const initial=clamp(ty,low,high),step=scale<1?2:3;
   if(initial!==closestY)scan(initial);
   for(let d=step;d<=range&&d*d+lineCost<cost;d+=step){
    if(initial-d>=low)scan(initial-d);
    if(initial+d<=high)scan(initial+d);
    if(initial-d<low&&initial+d>high)break;
   }
  }
  for(const factor of main?[1,.94,.87,.8,.73,.66,.59]:[1,.9,.8]){
   for(const form of forms)place(form,factor,reach*(factor<1?1.32:1));
   if(cell&&(cost<32**2||factor<=.8))break;
  }
  if(!cell&&(main||id<0)){
   for(const form of forms)place(form,.65,reach*2.35);
  }
  if(!cell)continue;
  placed.push(cell);
  const {x,y,a,b}=cell;
  const at=blocks.findIndex(q=>q.x-q.a/2>x-a/2);
  blocks.splice(at<0?blocks.length:at,0,{x,y,a,b});
 }
 ctx.restore();return placed;
}

