'use strict';
// Dedicated drawing for the local sheet. No marker or navigation coordinates
// come from these illustrations. The world still uses the shared survey.
function lakeBanks(){
 // Slightly broken ink on the lakeshore. The deviation is ornament only.
 // Never warp a marker or a point at the channel junction.
 let seed=414;
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function shore(shape,x,y,a,b,gain=1){
  const length=Math.hypot(a-x,b-y);
  if(length<9){shape.lineTo(a,b);return}
  const jitter=gain*(random()-.5)*Math.min(.31,26/length);
  const u=(x+a)/2+jitter*(b-y),v=(y+b)/2-jitter*(a-x);
  shore(shape,x,y,u,v,gain);shore(shape,u,v,a,b,gain);
 }
 const rings=landforms[3][1].split('M').slice(1);
 if(rings.length!==9)return roundedSurvey(landforms[3][1]);
 // The regional sketch shows the reservoir at the edge, water below the dam
 // and the outflow passing under the railway. Keep the two lake islands.
 const basin='M3671 -5 L3673 27 Q3665 40 3667 59 L3670 106 Q3651 160 3654 197 L3660 213 3654 229 Q3645 242 3651 254 L3643 275 3640 308 3652 330 3649 371 Q3630 410 3635 442 L3623 476 3628 498 Q3598 543 3597 564 L3583 592 3585 618 3629 634 Q3638 614 3657 592 L3699 564 3717 542 3735 503 Q3760 470 3761 456 L3774 435 3795 418 Q3803 396 3800 374 L3810 350 3815 315 Q3841 276 3843 253 L3840 233 3850 198 Q3858 185 3855 166 L3874 111 3873 89 3880 77 3883 38 3879 -5Z';
 const river=rings[1];
 // On this regional print the hydrology is continuous. The isolated
 // slivers in the small overview are not used to invent extra ponds.
 const w=new Path2D();
 for(const index of [7,8]){
  const coast=rings[index].split('Z')[0].trim().split(' ').map(Number);
  w.moveTo(coast[0],coast[1]);
  for(let i=0;i<coast.length;i+=2){
   shore(w,coast[i],coast[i+1],coast[(i+2)%coast.length],coast[(i+3)%coast.length]);
  }
  w.closePath();
 }
 // Nameless Pond with its narrow northern inlet, joined as a single shore.
 const pond=[507,1985,538,1964,576,1965,601,1948,639,1936,679,1914,713,1918,745,1936,766,1970,795,1980,813,2003,845,2006,890,1989,957,1953,988,1933,1014,1917,1037,1903,1090,1885,1128,1878,1168,1867,1214,1864,1255,1854,1291,1827,1326,1799,1358,1785,1333,1808,1303,1839,1261,1866,1216,1872,1171,1876,1136,1888,1094,1891,1063,1910,1031,1916,984,1953,967,1953,886,2004,858,2015,828,2046,807,2049,780,2077,756,2081,753,2118,739,2142,706,2144,688,2115,650,2104,633,2069,594,2057,572,2017,523,2026,502,2014];
 w.moveTo(pond[0],pond[1]);
 // The inlet is narrower than the normal ink jitter. Keep the anchors.
 for(let i=0;i<pond.length;i+=2){
  const narrow=pond[i]===1128||pond[i]===1171;
  shore(w,pond[i],pond[i+1],pond[(i+2)%pond.length],pond[(i+3)%pond.length],narrow?.35:1);
 }
 w.closePath();
 w.addPath(new Path2D(basin));
 const first=river.indexOf('3231 1375'),last=river.indexOf('3193 1320');
 if(first<0||last<=first||!river.includes('3119 2233'))return roundedSurvey(landforms[3][1]);
 const meander=river.slice(first,last+'3193 1320'.length);
 // Keep the winding part as quadratic arcs and replace only the two junctions.
 const join=rings[6].split('Z')[0].trim().split(' ').map(Number);
 const route=meander.split(' ').map(Number);
 const bed=new Path2D('M3586 628 Q3568 650 3562 665 C3539 688 3502 686 3486 702 Q3470 707 3458 733 C3432 757 3367 754 3332 791 Q3291 819 3291 861 L3287 885 Q3286 905 3291 917 Q3294 935 3314 951 C3347 994 3325 1033 3278 1068 L3212 1095 Q3150 1144 3179 1222 L3193 1320');
 // Follow the west bank downstream, then return up the east bank.
 for(let i=route.length-2;i>0;i-=2){
  const u=route[i],v=route[i+1],a=route[i-2],b=route[i-1];
  if(u===3119&&v===2233){
   bed.quadraticCurveTo(3111,2250,3125,2289);
   let west=3125,south=2289;
   for(let j=join.length-2;j>=2;j-=2){
    shore(bed,west,south,join[j],join[j+1]);
    west=join[j];south=join[j+1];
   }
   bed.quadraticCurveTo(3136,2258,3145,2233);
   i-=4;continue;
  }
  bed.quadraticCurveTo(u,v,(u+a)/2,(v+b)/2);
 }
 bed.lineTo(3228,1365);bed.quadraticCurveTo(3218,1298,3226,1224);
 bed.bezierCurveTo(3245,1156,3370,1117,3384,1064);
 bed.bezierCurveTo(3416,1007,3399,951,3365,925);
 bed.quadraticCurveTo(3314,901,3323,864);bed.bezierCurveTo(3329,804,3382,808,3438,787);
 bed.quadraticCurveTo(3474,782,3499,743);bed.quadraticCurveTo(3507,729,3550,720);
 bed.bezierCurveTo(3592,704,3609,668,3628,648);bed.closePath();
 w.addPath(bed);
 return w;
}

// Runtime. The following painting routines are shared with the crop worker.
// Stamp a small atlas of pen-and-ink spruce silhouettes, rather than doing
// thousands of individual fills and path allocations on the main thread.
const spruceCache={};
function lakeSpruces(){
 if(spruceCache.atlas&&spruceCache.day===day)return spruceCache.atlas;
 const sheet=surface(6*144,2*160),g=sheet.getContext('2d');
 const r=rng(3919);
 for(let i=0;i<12;i++){
  const ox=i%6*144+46,oy=Math.floor(i/6)*160+132;
  g.setTransform(1,0,0,1,ox,oy);
  const height=124;
  const wide=[.83,.72,.91,.64,.78,.85][i%6];
  g.scale(wide,1);
  function paint(d,tone){g.fillStyle=tone;g.fill(new Path2D(d))}
  paint('M-29 -8 L24 -11 43 -5 33 -4 68 2 55 4 95 14 67 11 76 17 42 13 48 18 2 9Z',day?'#233d4852':'#051e28a8');
  const dark=day?'#325951':'#0a242d',base=day?'#578477':i<6?'#19443f':'#14393a';
  const lit=day?'#a1c0a3':i<6?'#517f68':'#3e6e60',snow=day?'#f5fcec':'#92b9a2';
  paint('M-5 0 L-1 -114 5 -1 0 3Z',dark);
  for(let j=0;j<4;j++){
   const y=-15-j*24;
   const top=j===3?-height:y-57;
   const w=(46-j*8)*(.92+.16*r()),bend=2*r()-1;
   g.save();g.translate(bend*3,0);
   paint('M0 '+top+' L'+(-.66*w)+' '+(y-19)+' L'+(-.44*w)+' '+(y-22)+' L'+(-w)+' '+y+' L-8 '+(y-6)+' L0 '+(y-2)+' L'+w+' '+(y+1)+' L'+(.55*w)+' '+(y-20)+' L'+(.68*w)+' '+(y-17)+'Z',dark);
   paint('M0 '+top+' L'+(-w*.86)+' '+(y-4)+' L-5 '+(y-15)+' L'+(w*.68)+' '+(y-9)+'Z',base);
   paint('M0 '+top+' L'+(-w*.8)+' '+(y-8)+' L'+(-w*.4)+' '+(y-18)+' L-5 '+(y-14)+'Z',lit);
   if(j===3||r()<.21)paint('M0 '+top+' L'+(-w*.77)+' '+(y-11)+' L-3 '+(y-22)+' L'+(.53*w)+' '+(y-17)+'Z',snow);
   g.restore();
  }
 }
 spruceCache.day=day;spruceCache.atlas=sheet;
 return sheet;
}
function lakeForest(x,y){
 const sheet=lakeSpruces(),s=spruceCache.positions||(spruceCache.positions=atob(lakeGrove));
 const [vw,vh]=viewSize(),dx=vw/(2*z)+50,dy=vh/(2*z)+55,mx=cx-x,my=cy-y;
 ctx.save();ctx.globalAlpha=day?.82:.94;
 for(let i=0;i<s.length;i+=5){
  const packed=s.charCodeAt(i+1),v=((packed&15)<<8)|s.charCodeAt(i+2);
  if(v<my-dy)continue;
  if(v>my+dy)break;
  const u=(s.charCodeAt(i)<<4)+(packed>>4);
  if(Math.abs(u-mx)>dx)continue;
  const scale=s.charCodeAt(i+3)/124,t=s.charCodeAt(i+4)%12;
  ctx.drawImage(sheet,t%6*144,Math.floor(t/6)*160,144,160,u-46*scale,v-132*scale,144*scale,160*scale);
 }
 ctx.restore();
}
function lakeRocks(k=3){
 if(spruceCache.rocks?.k!==k){
  const lit=new Path2D(),shade=new Path2D(),crest=new Path2D(),cracks=new Path2D(),random=rng(59279);
  // Fine, broken hachures follow only existing cliffs. A continuous heavy
  // edge would look like another route, especially when zoomed out.
  for(const d of landforms[k][5].split('M').slice(1)){
   const a=d.split('Z')[0].trim().split(' ').map(Number),m=a.length;
   let area=0;
   for(let j=0;j<m;j+=2)area+=a[j]*a[(j+3)%m]-a[j+1]*a[(j+2)%m];
   for(let j=0;j<m;j+=2){
    const x=a[j],y=a[j+1],dx=a[(j+2)%m]-x,dy=a[(j+3)%m]-y;
    const length=Math.hypot(dx,dy);if(length<8)continue;
    const nx=-dy*Math.sign(area)/length,ny=dx*Math.sign(area)/length;
    const sunny=nx*.66+ny*.75>.12,n=Math.ceil(length/10);
    for(let i=0;i<n;i++){
     if(random()<.18)continue;
     const t=(i+random()*.34)/n,depth=7+random()*25;
     const u=x+t*dx,v=y+t*dy,kx=u+nx*depth,ky=v+ny*depth;
     const stroke=sunny?lit:shade;
     stroke.moveTo(kx,ky);stroke.lineTo(u+dx*.7/n,v+dy*.7/n);
     stroke.lineTo(u+dx*.22/n,v+dy*.22/n);stroke.closePath();
     if(sunny&&random()>.52){crest.moveTo(kx,ky);crest.lineTo(kx+dx*.88/n,ky+dy*.88/n)}
     cracks.moveTo(u,v);cracks.lineTo(kx+dx*.17/n,ky+dy*.17/n);
    }
   }
  }
  spruceCache.rocks={k,lit,shade,crest,cracks};
 }
 const {lit,shade,crest,cracks}=spruceCache.rocks;
 ctx.save();ctx.clip(ridgesByRegion[k][3],'evenodd');
 ctx.fillStyle=day?'#fffef47a':'#d6eee938';ctx.fill(lit);
 ctx.fillStyle=day?'#3e595f68':'#061c297d';ctx.fill(shade);
 line(cracks,day?'#1e404746':'#071e3075',1.45);
 line(crest,day?'#fffffdb0':'#d3edea55',1.9);
 ctx.restore();
}
function lakeWater(water){
 ctx.save();
 ctx.clip(terrain[3][5],'evenodd');
 const thin=1/z;
 const grad=ctx.createLinearGradient(2370,720,3600,3310);
 for(const [u,col] of (day?[[0,'#83c6d6'],[.76,'#85c5d6'],[1,'#519bbd']]:[[0,'#287695'],[.43,'#1c617c'],[.8,'#226e86'],[1,'#145575']]))grad.addColorStop(u,col);
 line(water,day?'#425b5847':'#081e2f90',16);
 line(water,day?'#33585d':'#0b2e3b',7);
 fill(water,grad);
 ctx.save();ctx.clip(water,'evenodd');
 for(const [thick,col] of [[171,'#7ad8d80d'],[104,'#7ad8d810'],[59,'#85eceb1e'],[28,'#96fbf633'],[11,'#bcfffa40']])line(water,col,thick);
 // Wind on the frozen surface. These short marks cannot form routes.
 if(!spruceCache.ice){
  const gleam=new Path2D(),blue=new Path2D(),r=rng(780);
  for(const [x,y,a,b,n] of [[2480,2400,1260,1100,490],[2950,0,950,2400,365],[495,1900,380,245,40]]){
   for(let k=0;k<n;k++){
    const u=x+r()*a,v=y+r()*b,len=6+r()*32;
    const d=k%4?gleam:blue;
    d.moveTo(u,v);d.lineTo(u+len,v-2);
    if(k%5===0){d.moveTo(u+len*.6,v+5);d.lineTo(u+len*1.5,v+4)}
   }
  }
  spruceCache.ice={gleam,blue};
 }
 line(spruceCache.ice.gleam,day?'#edffff68':'#bdf2fd3b',2.2);
 line(spruceCache.ice.blue,'#123c4e36',1.9);
 ctx.restore();
 line(water,day?'#468698':'#9adee6',clamp(.91*thin,1.8,3.6));
 ctx.restore();
}
function lakeDam(){
 // Illustration across the mouth, with the original landmark left untouched.
 ctx.save();ctx.translate(3604,631);ctx.rotate(.31);
 const wall='M-81 -9 L-62 -15 -19 -12 31 -15 76 -19 78 13 31 16 -14 18 -78 19 Z';
 ctx.translate(5,9);fill(wall,'#0518278a');ctx.translate(-5,-9);
 fill(wall,day?'#665e57':'#35444a');line(wall,'#132b33',3);
 line('M-76 -7 Q-5 1 77 -11',day?'#e7d8b8':'#e1c795',6);
 for(let i=-49;i<=50;i+=17){
  ctx.fillStyle=day?'#b8ab97':'#94a6a4';ctx.fillRect(i,-7,7,23);
  ctx.fillStyle='#192e36';ctx.fillRect(i+7,2,5,14);
 }
 ctx.fillStyle='#213233';ctx.fillRect(59,-27,34,41);
 ctx.fillStyle=day?'#ad8760':'#cea77b';ctx.fillRect(62,-24,28,34);
 ctx.fillStyle='#586469';ctx.fillRect(67,-19,18,24);
 ctx.restore();
}
function lakeEngravings(){
 // Printed details, in ground coordinates. These have no hit boxes, no
 // inventory and no count associated with the number of pen marks.
 ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 const dark=day?'#4b4539':'#12262a',grain=day?'#98704e':'#ac825b',
       light=day?'#f4dda9':'#e5bf86',snow=day?'#fffde8':'#d6e4d9';
 // Loading platform parallel to the adjacent straight, offset from the bed.
 ctx.save();ctx.translate(3054,988);ctx.rotate(-.625);
 ctx.fillStyle='#061d27a0';ctx.fillRect(-53,-8,114,27);
 ctx.fillStyle=dark;ctx.fillRect(-55,-13,110,25);
 ctx.fillStyle=grain;ctx.fillRect(-53,-11,106,21);
 for(let i=-51;i<=51;i+=5)line('M'+i+' -9v17',light,1.65);
 line('M-51 -10H51 M-51 8H51',dark,2);
 for(let i=-49;i<=49;i+=24){ctx.fillStyle=dark;ctx.fillRect(i,7,5,7)}
 line('M-53 -12H53',snow,2.4);ctx.restore();
 const piles=[
  [755,851,1.31],[799,881,1.29],[870,771,1.42],[945,796,-.33],
  [999,862,1.25],[1011,712,1.32],[1097,782,-.43],[1133,878,-1.05],
  [1090,930,-.25],[763,994,.72],[830,1020,1.22],[1168,1020,.08],
  [1610,717,-.14],[1685,654,1.98],[1824,690,.15],[1895,715,.26],
  [2009,689,-.36],[2060,710,.02],[2036,877,-.82],[2069,910,-.83],
  [2181,919,1.27],[2274,608,-.43],[2671,624,.61],[2778,679,1.38],
  [2852,1030,-.8],[2813,1090,-.74],[2886,1068,-.81],[3013,1057,-.82]
 ];
 const r=rng(617);
 for(const [x,y,a] of piles){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  for(let i=0;i<3;i++){
   const l=17+r()*11,v=(i-1)*7;
   ctx.fillStyle=dark;ctx.fillRect(-l-1,v-4,l*2+5,9);
   ctx.fillStyle=grain;ctx.fillRect(-l,v-2.7,l*2,4.7);
   ctx.fillStyle=light;ctx.fillRect(-l,v-2.7,l*1.73,1.5);
   circle(l,v,3.8,light,dark,1.2);
  }
  ctx.restore();
 }
 for(const [x,y] of [[864,913],[1031,929],[811,797],[922,841],[1752,709],[1885,660],[2141,715],[2532,622],[1162,864],[1064,813],[2187,870]]){
  circle(x+3,y+5,7,dark);circle(x,y,6,light,dark,2);circle(x,y,2,grain);
 }
 // Deadfall, open timber and rock chips on exposed banks.
 for(const [x,y,a] of [
  [692,326,1.41],[735,309,-1.4],[821,305,1.03],[303,751,.35],
  [191,1288,.57],[264,1462,-.12],[495,1433,-.48],[560,1651,1.2],
  [678,2069,-1.31],[452,1990,-.34],[956,2054,-.17],[493,2235,.68],
  [992,2540,-.81],[712,2622,.48],[1392,2620,-1.21],[1655,2741,1.32],
  [560,3151,1.22],[385,3149,-.74],[821,3496,.77],[929,3622,.39],
  [553,3565,.59],[655,3361,-.28],[1283,2880,-.94],[1367,2997,-.26],
  [1130,2882,.46],[1541,2971,-.73],[1873,2957,.6],[2270,3343,-.73],
  [2261,2418,.16],[2393,2997,.72],[2743,3216,.55],[3057,3590,.98]
 ]){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  const size=.63+r()*.72;ctx.scale(size,size);
  const branches='M-38 0 L23 -2 39 0 M-26 0 L-31 -8 M-20 1 L-22 8 M-15 -1 L-29 -14 M-9 0 L-21 12 M-3 -1 L-16 -19 M2 0 L-4 9 M12 -1 L4 -13 M17 -1 L10 11 M23 -1 L19 -8 M-39 -8 L-38 6';
  line(branches,dark,4.5);line('M-37 -2L19 -3 32 -1',day?'#b09576':'#baab8a',2.4);
  ctx.restore();
 }
 for(const [x,y,a] of [[1114,1591,-.45],[1427,1418,-.91],[1616,1584,-1.2],[1799,1215,.54],[2943,2202,-1.1],[2831,2012,.5],[3120,1378,1.32],[822,2223,-.34],[2664,3047,.28],[676,2936,-1.1],[2971,3634,.56],[3509,3560,-.35]]){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  for(let k=0;k<8;k++){
   ctx.save();ctx.translate(k*13-39,r()*21-12);
   const s=.26+r()*.82;ctx.scale(s,s);
   fill('M-10 5 L-5 -6 3 -8 12 1 13 7 3 10Z',day?'#697779':'#182f39');
   fill('M-10 4 L-5 -6 3 -8 0 1Z',day?'#ffffed':'#9dbbb5');
   fill('M3 -8 L11 0 10 5 0 1Z',day?'#aab4ae':'#507877');
   ctx.restore();
  }
  ctx.restore();
 }
 // Wreck beside the rail bend, clear of the track. Only the existing
 // interactive landmark opens information about the derailment.
 for(const [x,y,a] of [[2232,1576,-1.16],[2188,1622,-.28],[2224,1670,-1.46]]){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  ctx.fillStyle='#061d2275';ctx.fillRect(-23,-7,63,29);
  ctx.fillStyle=dark;ctx.fillRect(-34,-13,68,26);
  ctx.fillStyle=day?'#845a39':'#99624b';ctx.fillRect(-30,-10,60,21);
  for(let u=-27;u<31;u+=10){
   ctx.fillStyle='#563f31';ctx.fillRect(u,-10,2,21);
   ctx.fillStyle='#e2ab76';ctx.fillRect(u+2,-9,1.6,16);
  }
  ctx.fillStyle=snow;ctx.fillRect(-30,-10,60,3);
  ctx.restore();
 }
 ctx.restore();
}
function paintLakeSheet(){
 const [x,y,a,b]=A.boxes[3],land=new Path2D();
 land.rect(0,0,a,b);
 const water=spruceCache.water||(spruceCache.water=lakeBanks());
 ctx.save();ctx.translate(x,y);ctx.clip(land);
 lakeRocks();lakeForest(x,y);lakeWater(water);lakeDam();
 paintInfrastructure(3,false);
 settlement(3,x,y,land,water);
 lakeEngravings();
 // Illustrated portal at the existing southern rail endpoint.
 ctx.save();ctx.translate(1881,3652);ctx.rotate(.185);
 fill('M-54 32 -49 5 -33 -14 -29 -9 -18 -21 19 -18 44 -9 58 16 42 37 22 29 -21 37Z','#162c36a0');
 fill('M-42 19 -43 1 -32 -11 -17 -20 20 -20 40 -7 42 18Z',day?'#796d5c':'#819394');
 fill('M-35 18 -34 -3 -20 -12 22 -12 34 -4 35 18Z','#0a1a23');
 line('M-36 11 L-36 -4 -21 -14 22 -14 36 -4 36 11',day?'#eee5ca':'#d7c597',4);
 line('M-19 2H19 M-17 9H17','#635441',4);
 line('M-5 -14V14 M5 -14V14','#e2b77f',2.4);
 ctx.restore();
 ctx.restore();
}

// Shading is baked separately from the interactive vector sheet. The latter
// remains transparent, including the sharper crop requested after zooming.
const lakeLocal=()=>mode==='detail'&&region===3&&!mobile();
let lakePaper=null;
function lakeUnderlay(){
 const [x,y,a,b]=A.boxes[3];
 if(!lakePaper||lakePaper.day!==day){
  const img=new Image();
  lakePaper={day,img};
  img.onload=()=>{
   if(img!==lakePaper?.img||!lakeLocal())return;
   if(miniLayer?.region===3)miniLayer=null;
   readyMotion=null;
   if(!moving)frame();
  };
  img.src=day?'assets/mystery-day.webp':'assets/mystery-night.webp';
 }
 const img=lakePaper.img;
 if(img.complete&&img.naturalWidth)ctx.drawImage(img,x,y,a,b);
 else{
  // Tonal separation remains available while the paper is loading.
  ctx.fillStyle=day?'#cfdecd':'#325650';ctx.fillRect(x,y,a,b);
  ctx.save();ctx.translate(x,y);fill(ridgesByRegion[3][3],day?'#aabbb3':'#536871');ctx.restore();
 }
}
function lakeNeatline(k=3){
 const [x,y,a,b]=A.boxes[k],W=a*z,H=b*z;
 ctx.save();ctx.translate(x,y);ctx.scale(1/z,1/z);
 const light=day?'#405e61':'#a7c7bb',accent=day?'#775a30':'#e5c597',trim=day?'#ebf2e4':'#122c33';
 const major=z>=.74?100:z<.105?1000:500,minor=major/5;
 ctx.lineWidth=.85;ctx.strokeStyle=day?'#28454e26':'#d7f6f31f';
 ctx.beginPath();
 for(let i=major;i<a;i+=major){ctx.moveTo(i*z,0);ctx.lineTo(i*z,H)}
 for(let i=major;i<b;i+=major){ctx.moveTo(0,i*z);ctx.lineTo(W,i*z)}
 ctx.stroke();
 ctx.strokeStyle=trim;ctx.lineWidth=7;ctx.strokeRect(-3,-3,W+6,H+6);
 ctx.lineWidth=1;ctx.strokeStyle=light;ctx.strokeRect(-1,-1,W+2,H+2);
 ctx.strokeStyle=day?'#547476':'#63827a';ctx.strokeRect(-6,-6,W+12,H+12);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 10px ui-monospace,monospace';
 ctx.lineCap='butt';
 for(let i=0;i<4;i++){
  const side=i%2?H:W,sideLen=i%2?b:a;
  const dir=i<2?1:-1;
  ctx.save();ctx.translate(i===1||i===2?W:0,i>=2?H:0);
  ctx.rotate(i*Math.PI/2);
  ctx.fillStyle=accent;
  ctx.fillRect(-6,-6,19,2);ctx.fillRect(-6,-6,2,19);
  for(let f=minor;f<sideLen;f+=minor){
   const u=dir===1?f*z:side-f*z;
   const labelled=f%major===0;
   if(u<13||u>side-13)continue;
   ctx.fillStyle=labelled?accent:light;
   ctx.fillRect(u-.55,-6,1.1,labelled?-5:-2);
   if(!labelled||Math.min(u,side-u)<18)continue;
   ctx.save();ctx.translate(u,-21);ctx.rotate(-i*Math.PI/2-orientation().rad);
   ctx.lineWidth=3;ctx.strokeStyle=trim;ctx.strokeText(String(f),0,0);
   ctx.fillStyle=light;ctx.fillText(String(f),0,0);ctx.restore();
  }
  ctx.restore();
 }
 ctx.restore();
}
