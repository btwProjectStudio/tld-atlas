'use strict';
// Print layer for the PC Mystery Lake sheet, in local map units. These are
// illustrations of mapped trails, never directions or edges in the route graph.
const lakePaths=[
 ['logging-road','M2997 972 C2972 932 2946 859 2895 831 L2804 787 Q2750 754 2675 762 C2566 767 2527 687 2418 679 Q2313 670 2207 760 L2191 769 2090 768 Q2010 766 1939 781 L1830 774 Q1734 784 1652 790 C1593 798 1534 855 1485 868 Q1443 890 1403 937 C1335 1008 1302 1068 1220 1071 L1140 1080 Q1065 1102 980 1090',1],
 ['logging-spur','M2132 768 C2131 825 2144 869 2130 906 L2131 948 2150 962',1],
 ['old-tower','M980 1090 Q983 1120 956 1155 L931 1192 904 1233 896 1266 Q900 1308 913 1344 L917 1445 924 1491 Q941 1557 992 1585 C1014 1594 1082 1589 1099 1550 L1126 1514 1137 1441 Q1145 1411 1178 1410 C1221 1401 1260 1421 1311 1408 L1359 1397',1],
 ['lookout','M337 306 C406 355 404 408 504 469 L624 531 Q713 597 746 681 L821 783 Q869 869 868 944 L980 1090',0],
 ['west-fork','M624 531 C574 561 594 639 533 675 Q498 686 465 738 L360 788 290 830 268 907 L181 943',0],
 ['lakeside','M2087 2521 Q2175 2517 2236 2531 L2342 2537 2372 2571 C2367 2625 2343 2672 2375 2728 Q2387 2755 2364 2797 C2355 2854 2328 2890 2347 2952 Q2372 3031 2481 3068 C2565 3100 2561 3138 2659 3157 Q2731 3178 2782 3222 C2829 3268 2876 3309 2921 3354 L2962 3446 Q2991 3522 3110 3554 L3246 3574 Q3310 3571 3370 3502 Q3412 3470 3489 3445 Q3558 3431 3604 3335 L3658 3312 3717 3257',1],
 ['cabins','M3658 3312 Q3702 3307 3726 3280',0],
 ['clearing','M2596 3134 Q2626 3190 2541 3261 L2466 3316 2413 3336 2380 3359 2310 3372 2255 3397',0],
 ['forestry','M1485 868 Q1536 970 1590 1062 C1621 1115 1606 1197 1631 1246 L1654 1318 1636 1355 Q1681 1396 1685 1428 L1694 1475 1736 1510 Q1777 1532 1804 1536 L1891 1543 Q1920 1548 1917 1507 L1881 1427 1902 1407',0],
 ['creek-fork','M1636 1355 Q1571 1392 1576 1464 L1568 1528 Q1535 1565 1481 1581 Q1424 1614 1419 1652 Q1414 1695 1362 1762',0],
 ['pond-rim','M865 1987 L932 1969 983 1922 Q1006 1890 1041 1877 L1151 1847 1214 1845 1260 1828 1321 1770',0],
 ['creek-crossing','M590 2183 Q675 2239 763 2150 L824 2084 921 2023 1005 1978 Q1079 1961 1140 1963 Q1196 1981 1254 1938 L1276 1902 1362 1809 Q1426 1836 1490 1850 L1539 1925 Q1560 1950 1638 1943 Q1782 1967 1871 2016 L1960 2037 Q2026 2054 2017 2144 Q2079 2176 2119 2114 L2181 2060',0],
 ['hunter-west','M356 1565 C336 1656 365 1727 354 1804 L332 1892 Q321 2025 370 2077 L417 2126 517 2136 590 2183',0],
 ['snare-field','M590 2183 Q591 2251 550 2313 L508 2408 Q481 2471 563 2546 L639 2594 774 2621 C917 2636 1035 2667 1111 2721 Q1281 2787 1362 2856 Q1435 2808 1523 2841 L1644 2902 C1751 2913 1914 2963 2016 2997',0],
 ['homestead','M774 2621 Q718 2713 615 2822 L508 2934 Q470 3009 511 3066 L557 3197 530 3276 551 3445',0],
 ['tunnel','M551 3445 Q512 3440 483 3381 L460 3329 Q368 3298 302 3419 Q260 3490 334 3559 L431 3623 523 3652 Q579 3643 621 3696 C741 3778 876 3709 964 3723 L1125 3735 Q1205 3754 1357 3687 L1450 3649 C1536 3636 1567 3561 1677 3569 Q1779 3546 1804 3610 L1884 3641',0],
 ['dam-access','M3682 647 Q3764 702 3774 778 L3768 842 3795 914',0],
 ['alan','M3660 896 Q3646 982 3562 1067 L3515 1128 Q3462 1220 3508 1344 Q3543 1438 3536 1546 L3540 1641 Q3558 1718 3642 1775 L3620 1793 Q3543 1774 3532 1888 C3505 1983 3510 2066 3440 2102 L3362 2226',0]
];
function lakeTrailwork(){
 ctx.save();
 const [x,y,a,b]=A.boxes[3];
 ctx.translate(x,y);
 const sheet=new Path2D();sheet.rect(0,0,a,b);ctx.clip(sheet);ctx.clip(terrain[3][5],'evenodd');
 ctx.lineCap='round';
 for(const [id,d,major] of lakePaths){
  const stroke=clamp(major?1.87:1.26,.94,z*3.2+1.04)/z;
  const length=major?clamp(z*19,4.1,14):clamp(z*13,2.4,9),interval=major?length*.82:length*1.12;
  const dash=[length/z,interval/z];
  line(d,day?'#f7f3ddbb':'#0b2429cb',stroke+1.75/z,dash);
  line(d,major?(day?'#754421':'#f9c788'):(day?'#76624a':'#d9d4ac'),stroke,dash);
 }
 ctx.restore();
}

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
const lakeCaptionIds=new Set([...lakeType.map(row=>'l'+row[0]),'l197','l195']);
const lakeTextMetrics=new Map();
let lakePrinted=[];
function lakeLandmarkIcons(){
 // Only the interactive badge belongs to the eye. Do not double-print the
 // same place under its shorter menu name.
 for(const id of lakeCaptionIds){
  if(lakeInkIds.has(id))continue;
  const p=items.get(id);if(!p?.show)continue;
  const [x,y]=screen(p.x,p.y);
  if(x<-15-overscan||x>w+15+overscan||y<-15-overscan||y>h+15+overscan||!fits(x,y,18,18))continue;
  const special=picture(p)||'flag';
  const sw=under(p)?'#a8d7fc':profiles[p.id]?'#ffbb77':special==='water'?'#86def7':'#98ebd3';
  drawLandmark(x,y,special,sw);
  hits.push([x,y,11,11,p]);occupied.push([x,y,21,21]);
 }
}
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
   if(measure(token).width>limit)chunks.push(...atlasBreaks(token,locale,'grapheme'));
   else chunks.push(token);
  }
  const lines=[];
  let line='';
  // Balance short names by ink width. A long word can exceed the target
  // width for two lines without exceeding the actual column width.
  const goal=Math.min(limit,Math.max(width/Math.max(2,Math.ceil(width/limit)),
    ...chunks.map(t=>measure(t).width)));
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

// For a horizontal scan line, intersect the screen with the two pairs of
// parallel sheet edges, inset by the projection of the complete text box.
// The remaining free intervals give the closest X without a radial search.
function lakeLettering(k=3,rows=lakeType,preview=false){
 const [x0,y0,sw,sh]=A.boxes[k],W=sw*z,H=sh*z;
 const {c,s}=orientation(),C=Math.abs(c),S=Math.abs(s);
 const [mx,my]=screen(x0+sw/2,y0+sh/2);
 const size=Math.round(clamp(8.45+W*.0087,11,23)*2)/2;
 const locale=atlasLocale(),limit=Math.max(32,Math.floor(Math.min(size*17,w-14,W*.72+H*.12)/8)*8);
 const panel=k===3?lakePanel:regionalPanel;
 const core=new Set(k===3?lakeType.map(r=>r[0]):regionalSheets[k].names.map(r=>+r[0].slice(1)));
 const used=new Set(),pending=[],placed=[];
 const left=3-overscan,right=w-3+overscan,top=3-overscan,bottom=h-3+overscan;
 ctx.save();ctx.font='italic 700 '+size+'px Georgia, "Liberation Serif", "Times New Roman", serif';
 ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.lineCap=ctx.lineJoin='round';
 for(const [id,u,v,ru,en,water] of rows){
  if(used.has(id))continue;
  const main=core.has(id),key='l'+id;
  const roof=panel.find(r=>r.id===(k===3&&id===168?'l167':key));
  let [tx,ty]=screen(x0+u,y0+v);
  if(k===3&&main){
   // Fade from the engraved fit position to the actual landmark. In a
   // close-up the historical lettering anchor may be off screen entirely.
   const node=items.get(key),t=clamp((z/fit-1)/.95,0,1);
   if(node&&t){
    const [x,y]=roof?[roof.x,roof.y]:screen(node.x,node.y);
    tx+=(x-tx)*t;ty+=(y-ty)*t;
   }
  }
  const padX=roof?roof.a/2:2,padY=roof?roof.b/2:2;
  if(tx+padX<left||tx-padX>right||ty+padY<top||ty-padY>bottom)continue;
  const raw=k===3&&main?mapCaption(key,[ru,en])[lang?1:0]:k!==3?(lang?en:ru):t(ru,en);
  if(!raw?.trim())continue;
  const forms=atlasCaptionPlan(raw,size,limit,locale);
  const edge=Math.min(u,sw-u,v,sh-v)*z;
  pending.push({id,tx,ty,water,forms,main,roof,edge});
  used.add(id);
 }
 // Treat different sites with identical names as distinct. Place the
 // constrained edge labels first, followed by optional close-up captions.
 pending.sort((a,b)=>b.main-a.main||a.edge-b.edge);
 const blocks=occupied.map(q=>{
  const roof=q[4]==='roof';
  return {x:q[0],y:q[1],a:q[2]*(roof&&k===3?1/.91:1),b:q[3]*(roof&&k===3?1/.90:1),roof};
 });
 // A soft reserve keeps names clear of small details whose ink comes last.
 // Unlike a roof, it yields immediately if a core name has no other spot.
 if(k!==3&&!isTrack(k)&&spoilerFree()&&z/fit>=1.82){
  const keep=clamp(16*(z/fit)**.56,20,66);
  for(const {p} of regionalObjectRoster(k)){
   const [x,y]=screen(p.x,p.y);
   if(x<left-keep||x>right+keep||y<top-keep||y>bottom+keep)continue;
   blocks.push({x,y,a:keep+6,b:keep*.79+6,roof:false});
  }
 }
 blocks.sort((a,b)=>(a.x-a.a/2)-(b.x-b.a/2));
 for(const {id,tx,ty,water,forms,main,roof} of pending){
  const reach=Math.min(112,Math.max(52,size*4.4))+(roof?Math.max(roof.a,roof.b)*.5:0);
  const nearby=blocks.filter(q=>Math.abs(q.x-tx)<reach+(limit+q.a)/2+8&&
    Math.abs(q.y-ty)<reach+(forms[0].b+q.b)/2+size*2+8);
  let cost=Infinity,cell;
  function place(form,scale,range,protect){
   const {lines}=form,a=form.a*scale,b=form.b*scale;
   const ex=(W-C*a-S*b)/2-3,ey=(H-S*a-C*b)/2-3;
   const lo=left+a/2,hi=right-a/2;
   if(ex<0||ey<0||lo>hi)return;
   const low=Math.max(top+b/2,my-S*ex-C*ey),high=Math.min(bottom-b/2,my+S*ex+C*ey);
   if(low>high)return;
   const lineCost=(lines.length-1)*(size*.85)**2;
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
    let found=Infinity;
    for(let i=0;i<nearby.length;i++){
     const q=nearby[i];
     if(!protect&&!q.roof||Math.abs(q.y-y)>=(q.b+b)*.5+1)continue;
     const radiusX=(q.a+a)*.5+1,first=q.x-radiusX,last=q.x+radiusX;
     if(first>=end)break;
     if(last<=x)continue;
     if(first>x){
      if(tx<=first){found=Math.max(tx,x);break}
      found=first;
     }
     x=last;
     if(x>end)break;
    }
    if(x<=end){
     const x1=clamp(tx,x,end);
     if(Math.abs(x1-tx)<Math.abs(found-tx))found=x1;
    }
    const distance=(found-tx)**2+dy*dy;
    if(distance>radius||distance+lineCost>=cost)return;
    cost=distance+lineCost;
    cell={id,x:found,y,tx,ty,a,b,lines,water,scale,form};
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
  for(const form of forms)place(form,1,reach,true);
  // A dense pin overlay can occupy every available slot. Keep core place
  // names on the sheet without letting pins move them to another village.
  if(!cell&&main&&!spoilerFree()){
   // Give a two-line name a little more room before allowing it to
   // cover the pin that the reader is trying to use.
   for(const factor of [1,.92,.84]){
    const radius=reach*1.35;
    if(factor===1){
     nearby.length=0;
     nearby.push(...blocks.filter(q=>Math.abs(q.x-tx)<radius+(limit+q.a)/2+8&&
      Math.abs(q.y-ty)<radius+(size*4+q.b)/2+8));
    }
    for(const form of forms)place(form,factor,radius,true);
    if(cell)break;
   }
  }
  if(!cell&&main){
   for(const form of forms)place(form,1,reach,false);
   if(!cell){
    nearby.length=0;nearby.push(...blocks.filter(q=>q.roof));
    for(const scale of [.9,.8,.7,.6,.5,.4,.3,.2,.1]){
     for(const form of forms)place(form,scale,reach*1.35,false);
     if(cell)break;
    }
   }
  }
  if(!cell)continue;
  placed.push(cell);
  const {x,y,a,b}=cell;
  const at=blocks.findIndex(q=>q.x-q.a/2>x-a/2);
  blocks.splice(at<0?blocks.length:at,0,{x,y,a,b,roof:true});
 }
 if(preview){ctx.restore();return placed}
 ctx.lineWidth=Math.max(3.1,size*.26);ctx.strokeStyle=day?'#f2f4dff5':'#0a222af5';
 for(const rec of placed){
  const {x,y,a,b,lines,water,scale,form}=rec;
  ctx.direction=form.direction;
  ctx.fillStyle=day?(water?'#12485d':'#19342e'):(water?'#c5eff5':'#fff1d2');
  if(scale!==1){ctx.save();ctx.translate(x,y);ctx.scale(scale,scale)}
  for(let i=0;i<lines.length;i++){
   const [dx,dy]=form.offsets[i],X=dx+(scale===1?x:0),Y=dy+(scale===1?y:0);
   ctx.strokeText(lines[i],X,Y);ctx.fillText(lines[i],X,Y);
  }
  if(scale!==1)ctx.restore();
  occupied.push([x,y,a,b]);
  const key='l'+rec.id;
  if((k!==3||lakeInkIds.has(key))&&!hits.some(([u,v,r,s,p])=>(p?.pack||p?.j)&&Math.abs(u-x)<r+a/2&&Math.abs(v-y)<s+b/2)){
   hits.push([x,y,a/2,b/2,items.get(key)]);
  }
 }
 if(!overscan){if(k===3)lakePrinted=placed;else regionalPrinted=placed}
 ctx.restore();
}
