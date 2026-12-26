'use strict';
// An editorial island sheet. All coordinates here are layout units, never game
// positions. The port retains its own regional sheet, keys and personal pins.
const annaAreas=[
 {label:[622,108],box:[28,0,1192,900],name:['Порт-Ремнант','Port Remnant']},
 {label:[290,220],box:[72,40,480,368],name:['Два разъезда','Two yards']},
 {label:[218,560],box:[12,348,488,424],name:['Ремонтное депо','Repair depot']},
 {label:[574,765],box:[274,551,590,345],name:['Замёрзший пруд','Frozen pond']},
 {label:[961,618],box:[710,385,490,456],name:['Развилка','Rail junction']},
 {label:[982,221],box:[746,59,455,397],name:['Водопад','Waterfall']},
 {label:[643,419],box:[395,233,538,386],name:['Поезд и домик','Train and hut']}
];
const annaBoxes=i=>annaAreas[i].box;
const annaCaption=i=>annaAreas[i].name[lang];
const railMode=(i,j)=>ropeLink(i,j)?t('Пешком по тросу','Rope climb'):t('По рельсам','By rail');
function annaEntry(i,context='',action=i?'rail:'+i:'region:19'){
 const text=context||(i?annaCaption(i):pinCountText(regionTotal(19)));
 return row(action,i?'<em>'+i+'</em>':landmarkSymbol('rail',20),'<b>'+trackLabel(i)+'</b><small>'+text+'</small>',ico('next',16),'annaRow'+(i&&onAnna()&&annaSheet===i?' current':''));
}
function annaDirectory(query=''){
 const match=railSection(query);
 if(match)return annaEntry(match);
 const all=annaAreas.map((_,i)=>i).slice(1).filter(i=>!query||railMatch(query)||normalize(annaAreas[i].name.join(' ')).includes(query));
 return all.length?title(railTitle(),all.length)+all.map(i=>annaEntry(i)).join(''):'';
}
function annaPanel(){
 const n=annaSheet;
 if(!n)return '<div class="annaIndex">'+title(t('Регионы острова','Island regions'),'07')+
  annaAreas.map((_,i)=>annaEntry(i)).join('')+'</div>'+
  note(t('Выберите участок на карте. Цветом обозначены условные границы.','Select a section on the map. Shaded boundaries are approximate.'))+
  btn('annaRoute','route',t('Проложить маршрут','Plan a route'),'secondary')+
  '<details class="annaGuide"><summary>'+t('Порт и рейс «Фулмара»','Port and Fulmar crossing')+'</summary>'+trackInfo(0).slice(1).map((text,i)=>i%2?'<h4>'+text+'</h4>':note(text)).join('')+fulmarSupplies()+'</details>';
 const [name,summary,a,first,b,second]=trackInfo(n);
 return '<div class="annaInfo">'+title(name)+note(summary)+
  title(t('Переходы','Connections'),trackLinks[n].length)+
  trackLinks[n].map(i=>annaEntry(i,railMode(i,n))).join('')+
  btn('annaRoute','route',t('Маршрут отсюда','Plan from here'),'secondary')+
  '<details class="annaGuide"><summary>'+t('Ориентиры и находки','Landmarks and loot')+'</summary><small>'+levelName()+'</small><h4>'+a+'</h4>'+note(first)+'<h4>'+b+'</h4>'+note(second)+'</details>'+
  note(t('Показаны связи между участками. Берег и границы условные.','Connections between sections. Shoreline and boundaries are schematic.'))+'</div>';
}
let annaPlan=null;
function annaPath(a,b,climb){
 const queue=[[a]],seen=new Set([a]);
 for(const path of queue){
  const u=path.at(-1);if(u===b)return path;
  for(const v of trackLinks[u]){
   if(seen.has(v)||!climb&&ropeLink(u,v))continue;
   seen.add(v);queue.push([...path,v]);
  }
 }
 return [];
}
function annaRoutePanel(){
 const {a,b,climb}=annaPlan;
 const choose=(id,s,v)=>'<label class="field">'+s+'<select id="'+id+'">'+annaAreas.map((_,k)=>'<option value="'+k+'" '+(v===k?'selected':'')+'>'+trackLabel(k)+'</option>').join('')+'</select></label>';
 const path=annaPath(a,b,climb);
 return title(railTitle())+choose('annaFrom',t('Откуда','From'),a)+choose('annaTo',t('Куда','To'),b)+
  btn('annaSwap','switch',t('Поменять местами','Swap endpoints'),'link')+
  '<div class="segments annaWays">'+chips('annaVia:0',t('Только рельсы','Rail only'),!climb)+chips('annaVia:1',t('Можно по тросу','Allow rope'),climb)+'</div>'+
  (a===b?note(t('Выберите другой конечный участок.','Choose a different destination.')):
  title(t('Переходы','Connections'),path.length-1)+path.map((k,i)=>annaEntry(k,i?railMode(path[i-1],k):t('Начало пути','Start'))).join(''))+
  btn('rail:0','back',t('Ко всем участкам','All sections'),'secondary');
}
function openAnna(n,plan=null){
 if(!Number.isInteger(n)||n<0||n>6)return;
 if(mobile()){railway(n);return}
 cancelWheel();worldFocus.clear();clearAnnaHover();
 $('dialog').close();$('popup').hidden=$('hover').hidden=true;
 annaSheet=n;annaPlan=plan;region=19;mode='detail';page=plan?'route':'map';
 originPin=selected=viewing=revealedRegion=position=popupReturn=null;
 turns=0;search='';active.clear();openGroup=-1;route=[];meridian=19;
 mobileOpen=placing=false;collapsed=false;namesOn=true;
 render();measure();resetCamera();
}
function editAnnaRoute(patch){
 if(!onAnna()||!annaPlan)return;
 const next={...annaPlan,...patch};
 if(!trackLinks[next.a]||!trackLinks[next.b])return;
 annaPlan=next;
 const target=document.activeElement?.id,actionKey=document.activeElement?.dataset?.a;
 list(true);syncURL();frame();
 if(target==='annaFrom'||target==='annaTo')$(target).focus({preventScroll:true});
 else if(actionKey?.startsWith('anna'))$('list').querySelector('[data-a="'+actionKey+'"]')?.focus({preventScroll:true});
}
function startAnnaRoute(){
 const a=annaSheet||0;
 openAnna(0,{a,b:a===6?0:6,climb:false});
}
function annaToolbar(){
 const back=annaSheet?btn('rail:0','back',railTitle()):btn('rail:0','layers',railTitle(),'active');
 const tog=btn('mode:world','world',t('Карта мира','World map'));
 return '<div class="maptop">'+tip('collapse',collapsed?'next':'back',t('Боковая панель','Side panel'),'float sidebtn')+
  '<div class="segments float">'+back+tog+'</div></div>';
}
function annaLegend(){
 return '<span>'+swatch(1)+t('Рельсы','Track')+'</span><span><svg width="37" height="14" aria-hidden="true"><path d="M2 7H36" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 4" stroke-linecap="round"/></svg>'+t('Трос','Rope')+'</span>';
}

// Sectors share their borders. Only the shoreline and radial seams carry an
// illustrative contour. The connections below use the rail graph in rail.js.
const annaArt=(()=>{
 const probe=document.createElement('canvas').getContext('2d');
 function trace(points,noise){
  const r=rng(317);
  const pts=[];
  function edge(a,b){
   const [x,y]=a,[u,v]=b;
   if(Math.hypot(u-x,v-y)<8){pts.push(a);return}
   const k=(r()-.5)*noise;
   const c=[(x+u)/2+(y-v)*k,(y+v)/2+(u-x)*k];
   edge(a,c);edge(c,b);
  }
  for(let i=1;i<points.length;i++)edge(points[i-1],points[i]);
  pts.push(points.at(-1));return pts;
 }
 const toPath=(p,close=false)=>new Path2D('M'+p.map(v=>v.join(' ')).join('L')+(close?'Z':''));
 const shore=toPath(trace([[564,23],[597,62],[636,46],[676,13],[740,32],[770,70],[832,58],[875,95],[946,69],[992,95],[1045,163],[1101,196],[1120,269],[1186,333],[1165,396],[1127,419],[1161,458],[1152,514],[1183,524],[1131,613],[1099,615],[1072,689],[1011,764],[943,785],[889,763],[840,797],[757,804],[716,844],[658,824],[589,869],[533,862],[484,834],[455,844],[376,796],[310,791],[286,756],[213,737],[171,682],[125,663],[73,565],[110,526],[65,480],[114,441],[77,373],[132,337],[120,300],[169,225],[252,177],[226,146],[310,107],[344,128],[395,113],[444,56],[496,79],[564,23]],.195),true);
 const inner=[[476,297],[755,266],[888,436],[766,598],[448,590],[383,408]];
 const outer=[[409,-40],[803,-40],[1270,416],[881,948],[314,941],[-60,392]];
 const corners=[[],[[1270,-40]],[[1270,948]],[],[[-60,948]],[[-60,-40]]];
 const rims=[[[474,156]],[[717,136]],[[987,453]],[[863,714]],[[310,679]],[[225,364]]];
 const seams=inner.map((q,i)=>trace([q,...rims[i],outer[i]],.10));
 const cores=inner.map((q,i)=>trace([q,inner[(i+1)%6]],.18));
 const ids=[0,5,4,3,2,1],zones=[],borders=[];
 ids.forEach((id,i)=>{
  const j=(i+1)%6;
  zones[id]=toPath([...seams[i],...corners[i],...seams[j].slice().reverse(),...cores[i].slice().reverse()],true);
  borders.push(toPath(cores[i]),toPath(seams[i]));
 });
 zones[6]=toPath(cores.flat(),true);
 const links=[
  [0,1,'M610 164C562 135 536 199 471 179S383 221 308 275'],
  [1,2,'M308 275C262 315 217 287 203 354S121 415 166 480Q173 497 206 509'],
  [2,3,'M206 509C300 549 235 648 331 680S431 764 491 731Q523 706 565 709'],
  [3,4,'M565 709C639 687 679 773 752 717S872 762 953 680Q993 651 1016 566'],
  [4,5,'M1016 566C1048 520 1117 478 1074 393S1046 317 988 279'],
  [5,0,'M988 279C907 227 890 151 819 178S775 237 705 196Q645 152 610 164'],
  [4,6,'M1016 566C924 540 892 569 829 527S754 525 703 496Q666 470 629 478'],
  [5,6,'M988 279C941 310 884 336 840 336S741 371 724 416Q710 465 629 478']
 ].map(([a,b,d])=>({a,b,path:new Path2D(d)}));
 const nodes=[[610,164],[308,275],[206,509],[565,709],[1016,566],[988,279],[629,478]];
 const pick=(u,v)=>{
  if(!probe.isPointInPath(shore,u,v))return null;
  for(const id of [6,...ids])if(probe.isPointInPath(zones[id],u,v))return id;
  return null;
 };
 return {shore,links,zones,borders,nodes,pick};
})();
const annaTargets=annaAreas.map((_,n)=>({sector:n}));
let annaHover=null;
function annaHighlight(n){
 if(annaHover===n)return;
 annaHover=n;
 if(onAnna())frame();
}
function clearAnnaHover(){annaHighlight(null)}
function annaPick(x,y){
 const id=annaArt.pick(...pointAt(x,y));
 return id===null?null:annaTargets[id];
}
function paintAnna(){
 const {shore,zones,links,borders,nodes}=annaArt;
 const sea=day?'#92becc':'#103243';
 const [a,b]=viewSize();
 ctx.fillStyle=sea;ctx.fillRect(cx-a/z,cy-b/z,2*a/z,2*b/z);
 const watercolor=day?'#457e9040':'#72bfc333';
 for(const width of [144,103,71,46,26,12]){
  line(shore,watercolor,width+1.25/z);line(shore,sea,width);
 }
 const rand=rng(526);
 for(let i=0;i<130;i++){
  const x=rand()*1820-300,y=rand()*1300-200;
  ctx.save();ctx.translate(x,y);line('M-12 0q3-3 6 0t6 0t6 0t6 0M-6 4q3-3 6 0t6 0',watercolor,1/z);ctx.restore();
 }
 fill(shore,day?'#a1beab':'#21434a');
 ctx.save();ctx.clip(shore);
 const wash=day?['#c4cdaa','#c2d7bf','#b2cdaf','#c8cfb2','#bbd3cb','#b4cabb','#9abcb1']:
 ['#405859','#335956','#2b4d50','#345352','#304f54','#355753','#224449'];
 const routeNodes=annaPlan?annaPath(annaPlan.a,annaPlan.b,annaPlan.climb):[];
 for(let i=0;i<7;i++){
  fill(zones[i],wash[i]);
  if(routeNodes.includes(i))fill(zones[i],'#fba95335');
  if(i===annaSheet&&i)fill(zones[i],day?'#effede6e':'#55e7c137');
  else if(annaSheet&&!routeNodes.length)fill(zones[i],day?'#39596834':'#0a1f2c56');
 }
 for(const width of [94,65,41,20,8])line(shore,day?'#3a555718':'#0b1c2440',width);
 // Contour bands and small ridge vignettes are illustrative, as on the
 // world map. They are never exposed to the marker or journal indexes.
 for(const [x,y,scale,theta] of [[504,411,.97,-.6],[629,329,.82,.16],[355,381,.84,.16],[474,627,.85,.4],[893,630,.53,-.42],[789,285,.58,-.35],[362,176,.4,-.54],[166,452,.37,.31]]){
  ctx.save();ctx.translate(x,y);ctx.rotate(theta);ctx.scale(scale,scale);
  const c='M-81 19Q-111-21-46-35T52-22Q119-26 94 6T-10 55Q-60 61-81 19Z';
  for(let i=0;i<5;i++){
   ctx.save();ctx.scale(1.34-i*.16,1.44-i*.18);fill(c,day?'#46645212':'#071c2516');line(c,day?'#314e472d':'#94c4bb23',1/z);ctx.restore();
  }
  ctx.rotate(-theta);
  for(const [u,v,r] of [[-53,27,42],[45,20,49],[0,28,69]])mountain(u,v,r);
  ctx.restore();
 }
 for(const [x,y] of [[323,324],[451,236],[638,240],[861,222],[984,353],[762,421],[450,490],[593,544],[779,576],[1007,491],[825,730],[625,798],[392,732],[310,623],[256,435],[912,390],[553,311],[331,522]]){
  for(let i=0;i<18;i++){
   ctx.save();ctx.translate(x+(rand()-.5)*95,y+(rand()-.5)*67);
   const r=.62+rand()*.82;ctx.scale(r,r);
   fill('M0-12L4-5H2L6 0H-6L-2-5H-4Z',day?'#345e4d72':'#0c282f9c');
   line('M-5-1L-2-5H-3L0-12',day?'#e7e4c08a':'#83bdb869',.7/z);
   ctx.restore();
  }
 }
 for(const seam of borders){
  line(seam,day?'#60847590':'#112b36aa',2.4/z);
  line(seam,day?'#f6ffdfb8':'#a7d8c986',.95/z);
 }
 for(const id of [annaSheet||null,moving?null:annaHover]){
  if(id===null)continue;
  const over=id===annaHover;
  if(over)fill(zones[id],'#83ffe325');
  line(zones[id],day?'#38564c':'#0e3338',5/z);
  line(zones[id],day?'#007761':over?'#acfbe3':'#61deb8',2.15/z);
 }
 ctx.restore();
 line(shore,day?'#447476':'#83aaa7',1.45/z);
 graticule();
 const scale=clamp(.65+z*.55,.85,1.65)/z;
 for(const {a,b,path} of links){
  const on=routeNodes.some((n,i)=>i>0&&((n===a&&routeNodes[i-1]===b)||(n===b&&routeNodes[i-1]===a)));
  if(on)line(path,day?'#e8952a99':'#ffd1705c',14*scale);
  if(ropeLink(a,b)){
   line(path,'#10323b',5*scale);
   line(path,on?'#ffc76e':'#7df6db',2.6*scale,[4*scale,5*scale]);
  }else{
   line(path,'#10252e',6.9*scale);
   ctx.lineCap='butt';
   line(path,on?'#ffde8c':'#da975a',9*scale,[1.3*scale,4.7*scale]);
   line(path,on?'#fff5b4':'#ffd599',4.4*scale);
   line(path,'#48382e',2.1*scale);
   ctx.lineCap='round';
  }
 }
 for(let i=0;i<7;i++){
  const [x,y]=nodes[i];
  circle(x,y,5*scale,'#173040','#ffe6a9',1.8*scale);
  circle(x,y,2*scale,'#ffd688');
 }
}
function annaLabels(){
 const order=annaAreas.map((_,i)=>i);
 if(annaSheet)order.unshift(...order.splice(annaSheet,1));
 const plan=annaPlan?annaPath(annaPlan.a,annaPlan.b,annaPlan.climb):[];
 const compact=w<665||h<518||z<.42;
 const coords=[];
 for(const id of order){
  const [x0,y0]=screen(...annaAreas[id].label),[ax,ay]=screen(...annaArt.nodes[id]);
  if((x0<0||x0>w||y0<0||y0>h)&&(ax<0||ax>w||ay<0||ay>h))continue;
  const tag=trackLabel(id),sub=id?annaCaption(id):pinCountText(regionTotal(19)),fs=compact?11:w>1080?14:13;
  font(fs);let bw=Math.ceil(ctx.measureText(tag).width)+22;
  const detail=!compact||annaSheet===id&&id;
  font(11,false);if(detail)bw=Math.max(bw,Math.ceil(ctx.measureText(sub).width)+22);
  const bh=detail?43:29;
  let winner;
  for(let r=0;r<=169&&!winner;r+=8){
   const count=r?16:1;
   for(let i=0;i<count;i++){
    const u=r*Math.cos(2*Math.PI*i/count),v=r*Math.sin(2*Math.PI*i/count);
    const x=clamp(x0+u,bw/2+7,w-bw/2-7),y=clamp(y0+v,bh/2+8,h-bh/2-8);
    if(!fits(x,y,bw,bh))continue;
    winner={x,y};break;
   }
  }
  if(!winner)continue;
  const {x,y}=winner;
  occupied.push([x,y,bw,bh]);
  coords.push({x,y,ax,ay,bw,bh,id,tag,sub,fs,detail});
  if(Math.abs(x-ax)>bw/2||Math.abs(y-ay)>bh/2){
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(ax,ay);
   ctx.strokeStyle='#102734';ctx.lineWidth=2.8;ctx.stroke();
   ctx.strokeStyle='#e7e4cb';ctx.lineWidth=1;ctx.stroke();
  }
 }
 // Keep the adjacent sectors accessible when the view is fitted to one
 // section. Anchor each exit on the shared boundary, never to a place pin.
 if(annaSheet){
  const gates=[[0,1,472,179],[1,2,200,365],[2,3,319,675],[3,4,861,711],[4,5,1087,434],[5,0,737,213],[4,6,828,527],[5,6,818,339]];
  for(const [a,b,u,v] of gates){
   if(a!==annaSheet&&b!==annaSheet)continue;
   const dest=a===annaSheet?b:a;
   if(coords.some(q=>q.id===dest))continue;
   const [px,py]=screen(u,v);
   if(px< -66||px>w+66||py< -66||py>h+66)continue;
   const rope=ropeLink(a,b);
   const name='↗ '+trackLabel(dest)+(rope?t(' · Трос',' · Rope'):'');
   font(12);const bw=Math.ceil(ctx.measureText(name).width)+19,bh=27;
   const x=clamp(px,bw/2+12,w-bw/2-12);
   for(const dy of [0,-36,36,-72,72]){
    const y=clamp(py+dy,24,h-24);
    if(!fits(x,y,bw,bh))continue;
    occupied.push([x,y,bw,bh]);
    box(x-bw/2,y-bh/2,bw,bh,7,annaHover===dest?'#f7ffec':rope?'#81e4cc':'#ffbf7e','#102933');
    words(name,x,y,'#122b35');
    hits.push([x,y,bw/2,bh/2,annaTargets[dest]]);
    break;
   }
  }
 }
 for(const {x,y,bw,bh,id,tag,sub,fs,detail} of coords){
  const current=annaSheet===id&&id>0,hover=!moving&&annaHover===id,active=plan.includes(id)||current;
  const edge=hover?'#a0ffdd':active?'#e9fff0':'#91b6b6';
  box(x-bw/2,y-bh/2+2,bw,bh,7,'#081b2475');
  box(x-bw/2,y-bh/2,bw,bh,7,current?'#76e5c4':active?'#ffd18d':hover?'#234550':'#0c232ef7',edge);
  font(fs);words(tag,x,y-(detail?7:0),active?'#0c2d34':'#f6fcf9');
  if(detail){font(11,false);words(sub,x,y+9,active?'#12333a':'#9ae3ce')}
  hits.push([x,y,bw/2,bh/2,annaTargets[id]]);
 }
}
