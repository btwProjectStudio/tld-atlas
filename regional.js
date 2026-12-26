'use strict';
// A single decoded relief image for the open desktop sheet. Keep this layer
// out of the crop worker: only the transparent vector ink needs re-rasterizing.
const regionalLocal=()=>mode==='detail'&&!mobile()&&!!regionalSheets[region];
let regionalPaper=null,regionalPrinted=[],regionalDrawn=[],regionalPanel=[];
function regionalUnderlay(){
 const [x,y,a,b]=A.boxes[region],sheet=regionalSheets[region];
 if(regionalPaper?.region!==region||regionalPaper.day!==day){
  const img=new Image();
  regionalPaper={img,region,day};
  img.onload=()=>{
   if(regionalPaper.img!==img||region!==regionalPaper.region||!regionalLocal())return;
   if(miniLayer?.region===region)miniLayer=null;
   readyMotion=null;
   if(!moving)frame();
  };
  img.src=sheet.images[+day];
 }
 const img=regionalPaper.img;
 if(img.complete&&img.naturalWidth)ctx.drawImage(img,x,y,a,b);
 else{
  ctx.fillStyle=day?'#cddccd':'#325650';ctx.fillRect(x,y,a,b);
  const cliffs=ridgesByRegion[region][3];
  if(cliffs){ctx.save();ctx.translate(x,y);fill(cliffs,day?'#8aaba4':'#506774');ctx.restore()}
 }
}
function engraveGrove(k){
 const {grove,tone}=regionalSheets[k],sheet=lakeSpruces(),s=atob(grove);
 const [x0,y0]=A.boxes[k],[vw,vh]=viewSize();
 const dx=vw/(2*z)+54,dy=vh/(2*z)+54,mx=cx-x0,my=cy-y0;
 ctx.save();ctx.globalAlpha=day?.88:.95;
 const reed=tone==='marsh',burnt=k===13||k===17;
 const dry=new Path2D(),snow=new Path2D();
 for(let i=0;i<s.length;i+=6){
  const v=s.charCodeAt(i+2)+(s.charCodeAt(i+3)<<8);
  if(v<my-dy)continue;
  if(v>my+dy)break;
  const u=s.charCodeAt(i)+(s.charCodeAt(i+1)<<8);
  if(Math.abs(u-mx)>dx)continue;
  const h=s.charCodeAt(i+4),f=h/124,t=s.charCodeAt(i+5);
  if(reed&&t<7){
   for(let q=-1;q<=1;q++){
    dry.moveTo(u+q*2,v);dry.lineTo(u+q*h*.33,v-h*(q?.38:.5));
    snow.moveTo(u+q*h*.33,v-h*(q?.38:.5));snow.lineTo(u+q*h*.27,v-h*(q?.27:.37));
   }
  }else if(burnt&&t<8){
   dry.moveTo(u,v);dry.lineTo(u-2,v-h);
   for(let q=-1;q<=1;q+=2){
    dry.moveTo(u-1,v-h*(.42+.14*q));dry.lineTo(u+q*h*.24,v-h*(.60+.14*q));
    dry.moveTo(u-1,v-.75*h);dry.lineTo(u+q*h*.14,v-.88*h);
   }
   snow.moveTo(u-2,v-h);snow.lineTo(u-1,v-h*.62);
  }else{
   ctx.drawImage(sheet,t%6*144,Math.floor(t/6)*160,144,160,u-46*f,v-132*f,144*f,160*f);
  }
 }
 if(reed||burnt){
  line(dry,day?'#504d3c':'#081f28',2.45);line(snow,reed?'#e1ba7a':'#a0b7ad',1.45);
 }
 ctx.restore();
}
// The survey closes the sea at the crop of the old source sheet. Carry
// that closing edge outside the neatline. Retain all measured inlets and
// islands. There is no new coastline, road or navigation in the margin.
function plateWater(k,water){
 if(channelBeds[k])return roundedSurvey(channelBeds[k],.17);
 if(![6,12,19,23].includes(k))return water;
 let body=landforms[k][1];
 // The processing yard has a land approach from the west.
 if(k===6){
  const island=body.split('M').find(d=>d.startsWith('2017 125 '));
  if(island){
   const around=island.split('Z')[0].split('1824 568 1839 595 1824 622');
   if(around.length===2)body=body.replace('M'+island,'')
    .replace('1641 640 1644 559 1666 532','1641 640 1699 626 1773 641 1824 655'+around[1]+' '+around[0]+'1824 509 1744 516 1693 505 1666 532')
    .replace(/M1693 548 [^Z]*Z/,'');
  }
 }
 const open={
  6:['2017 -2 2227 1 2227 1621 1 1624 1 1321','2017 -2 2049 -128 2380 -180 2540 1960 -248 1900 -135 1331 1 1321'],
  12:['3267 3184 33 3185 7 3179 6 1859','3267 3184 3252 3450 -300 3530 -220 2010 6 1859'],
  19:['7 11 33 5 1100 5 1113 11 1119 55 1133 70 1166 47 1173 11 1188 5 2662 5 2677 11 2679 22 2679 396','-186 12 -226 -320 1080 -280 1100 -110 1113 11 1119 55 1133 70 1166 47 1173 11 1190 -126 1290 -260 2930 -260 2850 368 2679 396'],
  23:['1822 901 1822 1063 1 1066 -2 847','1822 901 1960 882 2050 1320 -260 1330 -154 860 -2 847']
 }[k];
 return roundedSurvey(body.replace(...open));
}
function regionalWater(k){
 const [,,a,b]=A.boxes[k],[,lakes,,,,dry]=terrain[k];
 const water=plateWater(k,lakes);if(!water)return;
 const tone=regionalSheets[k].tone,marsh=tone==='marsh',sea=tone==='coast';
 ctx.save();ctx.clip(dry,'evenodd');
 const wash=ctx.createLinearGradient(0,0,a*.33,b);
 const colors=marsh?(day?['#8abfba','#86b6ae','#629fa0']:['#396d70','#32605d','#1b484e']):sea?
 (day?['#8fced5','#68acc8','#337aa3']:['#28758b','#175774','#113750']):
 (day?['#9acee0','#74bacc','#438eb1']:['#26738a','#20667c','#174865']);
 colors.forEach((v,i)=>wash.addColorStop(i*.5,v));
 line(water,day?'#43584949':'#0a1c2889',12);line(water,day?'#485d62':'#092736',6);
 fill(water,wash);ctx.save();ctx.clip(water,'evenodd');
 if(k===17){
  ctx.fillStyle=day?'#b86239':'#994733';
  ctx.fillRect(1475,1079,202,223);
 }
 if(ridgesByRegion[k][2])fill(ridgesByRegion[k][2],day?'#11528432':'#0c28485c');
 for(const [d,c] of [[152,'#85f3fa0e'],[88,'#74f4ff11'],[44,'#88f9f921'],[19,'#9bfcfa37'],[9,'#b3fffd4a']])line(water,c,marsh?d*.49:d);
 const r=rng(k*97),frost=new Path2D(),dark=new Path2D(),chips=new Path2D();
 for(let j=0;j<a*b/6500;j++){
  const u=a*r(),v=b*r(),len=5+r()*34,p=j%4?frost:dark;
  p.moveTo(u,v);p.lineTo(u+len,v-2);
  if(j%5===0){p.moveTo(u+len*.6,v+5);p.lineTo(u+len*1.65,v+3)}
  if(sea&&j%10===0){
   chips.moveTo(u-3,v-8);chips.lineTo(u+len*.6,v-13);chips.lineTo(u+len,v-9);
   chips.lineTo(u+len*.87,v+1);chips.lineTo(u+5,v+4);chips.closePath();
  }
 }
 if(sea){fill(chips,day?'#ecfffe35':'#cce8f02d');line(chips,'#eaffff54',1.3)}
 line(frost,day?'#f5fff675':'#cff7ff3b',1.95);line(dark,'#0c34453b',2);
 ctx.restore();line(water,day?'#3a7380':'#94d9de',clamp(.87/z,1.8,3.8));
 if(k===17){
  ctx.save();ctx.beginPath();ctx.rect(1475,1079,202,223);ctx.clip();
  line(water,day?'#843b1a':'#ffc37f',clamp(1.25/z,2.4,5.6));ctx.restore();
 }
 ctx.restore();
}
function regionalLand(k){
 const [x,y,w,h]=A.boxes[k],rect=new Path2D();rect.rect(0,0,w,h);
 ctx.save();ctx.translate(x,y);ctx.clip(rect);
 if(k>=26){
  // The six island plates share coast seams with the world view.
  const ocean=new Path2D(terrain[k][0]);ocean.rect(0,0,w,h);
  fill(ocean,day?'#75abb9':'#103243');
  ctx.save();ctx.clip(ocean,'evenodd');
  for(const [d,c] of [[350,'#75d9e617'],[196,'#75d9e61d'],[104,'#75d9e62b'],[44,'#9bfcfa38'],[15,'#cbfff968']])line(terrain[k][0],c,d);
  ctx.restore();
  ctx.save();ctx.clip(terrain[k][0],'evenodd');engraveGrove(k);ctx.restore();
  ctx.restore();paintAnnaLand(k,false,true);return;
 }
 if(ridgesByRegion[k][3])lakeRocks(k);
 engraveGrove(k);regionalWater(k);
 civilDrawing(k);
 ctx.restore();
}
// Special rail and gorge engravings, drawn once at 4x.
const smallPrints=new Map();
function localEngraving(type){
 if(smallPrints.has(type))return smallPrints.get(type);
 const c=surface(360,268),g=c.getContext('2d');
 g.scale(4,4);g.lineCap=g.lineJoin='round';
 const ink='#102631',snow='#f4f4e3',brass='#d69756',iron='#48646b';
 const d=(shape,co,width=1.5,col=ink)=>{
  const p=new Path2D(shape);
  if(co){g.fillStyle=co;g.fill(p)}
  if(width){g.lineWidth=width;g.strokeStyle=col;g.stroke(p)}
 };
 if(type==='heli'){
  // Grounded helicopter. The damaged tail and blades sit behind the
  // fuselage so the cockpit stays legible at the smallest scale.
  d('M3 47Q19 37 52 42L86 39Q68 57 16 60L5 56Z','#0a202b85',0);
  d('M46 35L69 27 76 12 82 9 81 30 88 34 85 37 76 33 49 43Z','#cc5a38');
  d('M54 33L69 27 74 21 73 28 54 37Z',snow,.4);
  d('M71 17L85 30M84 17L72 29',null,2.4);
  d('M77 21L80 23 78 26 75 24Z',brass,1);
  d('M19 48L19 54M45 47L48 53M7 54Q10 58 16 57L54 53',null,3.8);
  d('M9 55L18 56 52 52',null,1.3,'#9badaa');
  d('M27 29L30 20 48 18 55 27 52 33Z',iron);
  d('M18 29L47 24 56 32 54 45 45 50 17 54 6 50 5 44 12 34Z','#df5f37',2.1);
  d('M7 44L16 43 48 39 55 36 54 41 16 48 6 48Z',snow,.7);
  d('M8 41L15 33 24 30 23 40Z M27 30L34 29 35 39 27 40Z M39 29L48 28 50 37 40 38Z','#286078',1.8);
  d('M11 40L16 34 21 33M30 32L32 31M41 32L46 31',null,1.6,'#a6e2e1');
  d('M25 42V51M38 40L39 49M43 43H47',null,1.1);
  d('M15 31L23 24 28 23 31 19 46 17 54 24 28 29Z',snow,1.4);
  d('M37 19L37 12M4 20L12 21 38 12 70 4M19 5L37 12 58 20',null,3.4);
  d('M4 19L12 20 36 12 66 5',null,1.05,'#b4d2cc');
  d('M32 13L35 9 40 9 43 12 38 15Z',iron,1.1);
  d('M14 56L23 51 35 53 50 49 60 51 55 54 26 57Z',snow,.8);
 }else if(type==='steelBridge'||type==='span'||type==='gap'){
  const broken=type==='gap',rail=type==='steelBridge';
  const base=rail?'#b76843':'#ae8759';
  d('M3 52L22 43 41 51 24 61ZM46 41L67 31 88 38 66 49Z','#0a202b85',0);
  for(const [x,y] of [[15,29],[59,15]]){
   const H=rail?27:18;
   g.save();g.translate(x,y);
   d('M-3 '+H+'L0 0 11 -3 14 '+(H-2)+' 10 '+H+' 6 6 2 '+(H+2)+'Z',base);
   d('M0 5L11 '+(H-4)+'M11 1L0 '+H,null,4.6);
   d('M0 5L11 '+(H-4)+'M11 1L0 '+H,null,1.9,brass);
   g.restore();
  }
  if(broken){
   d('M2 28L24 21 29 24 36 24 31 28 34 31 12 38 3 35ZM52 15L76 7 87 13 85 20 57 29 62 22 51 23 55 18Z',base);
   d('M2 28L24 21 29 24 36 24 32 27 12 34ZM52 15L76 7 87 13 60 22Z',snow);
   d('M28 34L43 44 38 46 23 36Z',base);
  }else{
   d('M2 28L76 5 88 12 87 20 12 42 3 37Z',base);
   d('M2 28L76 5 88 12 12 36Z',snow);
   d('M12 38L87 14',null,2.1,iron);
   for(let j=0;j<11;j++)d('M'+(6+6.6*j)+' '+(27-j*2.08)+'l10 7',null,1.6,iron);
   if(rail)d('M5 31L79 8M12 34L85 11',null,1.7,ink);
   else d('M12 35L12 25 86 2 86 13M30 19L30 30M49 13L49 25M68 8L68 18',null,2,ink);
  }
 }else if(type==='pipe'){
  for(let i=0;i<2;i++){
   g.save();g.translate(1+i*14,1+i*14);
   d('M8 21L53 5Q64 2 69 14L74 21 59 26 56 21 15 38Z',iron);
   d('M7 20L53 3Q66 0 70 11L66 13 55 11 15 26Z',snow);
   d('M22 16L29 32M42 8L50 25',null,3.8,brass);
   d('M8 20Q-2 23 6 36Q10 45 18 37Q22 32 16 24Q12 19 8 20Z',ink,2,'#83a0a5');
   g.restore();
  }
 }else if(type==='gear'){
  d('M21 5L40 3 53 24 49 34 63 44 46 53 32 34Z',iron);
  d('M22 11L39 7 41 12 27 18ZM31 28L46 22 50 28 36 35Z',snow);
  d('M31 38L66 23 73 32 43 51Z',brass);
  for(const [x,y] of [[66,28],[35,43]]){
   for(const [radius,col]of [[15,ink],[10,iron],[5,snow],[2,brass]]){
    g.beginPath();g.ellipse(x,y,radius*.84,radius,-.42,0,Math.PI*2);g.fillStyle=col;g.fill();
   }
   d('M'+(x-10)+' '+(y-8)+'q4 -7 13 -5',null,2,snow);
  }
 }else if(type==='whale'){
  d('M2 51L63 30 88 40 22 63Z','#1329318c',0);
  for(const side of [-1,1]){
   g.save();g.translate(44,0);g.scale(side,1);
   d('M-2 51Q-6 15 35 4Q13 19 9 53L3 59Z','#eee5c6',2);
   d('M6 48Q9 28 20 17',null,1.9,'#a9875c');
   d('M3 58L11 48 22 49 29 54 20 58Z',iron);
   g.restore();
  }
  d('M37 33L52 33 51 46 38 46Z','#a14733');
  d('M37 33L43 26 51 30 55 34Z',snow);
 }else if(type==='bus'){
  d('M2 37L67 20 88 36 26 58Z','#0a202b85',0);
  d('M3 16L61 5 80 13 87 34 73 42 68 33 25 55 5 45Z','#b5804e');
  d('M4 17L25 25 26 53 6 45Z','#825338');
  d('M4 17L10 12 61 4 81 13 70 16 49 15 26 26Z',snow);
  d('M8 21L20 26 20 36 7 31ZM29 26L74 14 78 24 29 37Z','#48717a');
  for(let x=36;x<74;x+=7)d('M'+x+' '+(24-(x-36)*.26)+'l1 11',null,2,ink);
  d('M3 38L23 45 25 51 5 45Z',iron);d('M29 40L80 26',null,3,ink);
  for(const [x,y] of [[36,47],[70,37]]){g.beginPath();g.arc(x,y,7,0,Math.PI*2);g.fillStyle=ink;g.fill();g.beginPath();g.arc(x,y,3,0,Math.PI*2);g.fillStyle=iron;g.fill()}
 }else if(type==='tail'){
  d('M4 54L38 30 88 40 56 60Z','#0a202b85',0);
  d('M7 25L14 17 40 31 64 23 84 26 78 35 48 52 21 58 7 52 14 43Z','#719599');
  d('M6 38L17 29 48 24 61 19 73 25 52 36 42 46 21 54 7 51 9 44Z','#bed9d5');
  d('M42 25L54 9 72 3 68 27 44 38 38 37Z','#c84d38');
  d('M50 15L71 9 70 14 46 21Z',snow,.5);
  d('M43 32L74 28 88 34 71 40 45 38Z',snow);
  d('M71 29L80 30 87 34 76 37Z','#d1643a',1);
  d('M13 44L40 32M21 36L31 31',null,2.4,'#c95738');
  d('M6 39L13 34 23 38 25 51 20 57 7 55 10 50 5 47Z',ink);
  d('M13 39L20 42 19 48 10 51 12 47 7 44Z',iron);
  d('M5 38L15 31 43 23 39 28 22 32 17 36Z',snow,1);
 }else if(type==='nose'){
  d('M7 48L42 25 82 35 64 53 24 61Z','#0a202b85',0);
  d('M6 39Q14 15 46 14L74 6 69 14 79 16 72 22 78 29 72 40 38 56Q2 61 6 39Z','#abc9c8');
  d('M6 42Q22 52 38 44L74 30 71 41 34 56Q7 60 6 42Z',iron);
  d('M12 30L23 21 39 20 45 26 18 35Z',ink);
  d('M17 29L24 23 28 29 21 32ZM28 22L37 22 40 25 32 28Z','#71b4be',.6);
  d('M18 42L67 26',null,3.8,'#be4d3a');
  d('M24 18L41 12 71 6 67 11 39 18Z',snow);
  d('M14 37L24 34M52 22L57 20M62 19L65 18',null,2.3,ink);
  d('M74 14L67 16 69 26 66 34 76 37 78 31 74 25 79 19Z',ink);
 }else if(type==='airfield'){
  // An apron attached to the hangar symbol. Not a surveyed runway.
  d('M3 42L46 27 87 44 45 64Z','#546568');
  d('M8 42L45 59 81 44M27 33L60 48 71 43',null,1.3,snow);
  d('M15 42L40 54 52 49',null,1.9,brass);
  for(let i=0;i<5;i++)d('M'+(54+3*i)+' '+(55-1.42*i)+'l4 2',null,1.7,snow);
  g.drawImage(mountainArt('hangar'),14,0,65,50);
 }else if(type==='cabins'){
  g.drawImage(lakeMiniature('woodland'),39,0,48,44);
  g.drawImage(lakeMiniature('lone'),1,13,57,51);
  d('M49 56L75 46M49 53L49 61M62 48L62 56M75 43L75 51',null,2.8,ink);
  d('M49 55L75 45',null,1.7,snow);
 }else if(type==='locomotive'){
  d('M4 48L58 34 88 43 34 62Z','#0a202b85',0);
  d('M7 32L64 22 80 38 25 51Z','#876044');
  d('M8 16L26 11 46 20 24 26Z',snow);
  d('M8 17L24 25 24 43 8 36Z',iron);
  d('M24 25L45 19 45 37 24 44Z','#be7444');
  d('M11 21L21 26 21 32 11 28ZM27 27L37 24 37 30 27 33Z','#ffde93');
  d('M28 34L64 23 78 28 78 42 28 55Z','#395360');
  d('M29 33L66 22 78 27 41 39Z',snow);
  d('M42 40L42 52M48 38L48 49M54 36L54 47M60 34L60 46',null,2,ink);
  d('M67 37L74 35 74 40 67 42Z',brass);
  d('M23 51L78 37 84 44 24 61Z',ink);
  d('M26 50L79 36',null,2.4,brass);
  for(const x of [30,39,62,71]){g.beginPath();g.arc(x,64-x*.255,3.45,0,Math.PI*2);g.fillStyle=iron;g.fill();g.strokeStyle=ink;g.lineWidth=1.4;g.stroke()}
 }else if(type==='arch'){
  d('M2 57L9 39 15 34 18 17 42 9 61 14 67 24 77 30 84 54 68 59 58 54 54 36 42 31 33 37 31 50 21 58Z',iron);
  d('M2 57L14 38 21 35 25 20 38 13 40 26 29 31 21 58Z','#819799');
  d('M84 55L71 50 66 32 58 30 61 15 69 22 77 30Z','#283d4b');
  d('M13 25L17 14 42 6 62 12 70 25 55 18 47 20 36 17 23 24Z',snow);
  d('M6 52L23 49 32 55 16 60 2 58ZM59 51L74 48 86 55 65 58Z','#b5cdc7');
 }else if(type==='falls'){
  d('M8 50L16 25 25 11 56 8 70 23 81 49 62 56 39 55Z',iron);
  d('M13 28L24 8 44 10 54 5 66 13 76 31 57 20 40 23 23 20Z',snow);
  d('M28 18L57 15 60 33 69 46 50 58 17 55 25 38Z','#56b3cb');
  d('M29 18Q34 25 24 48M39 18L35 45M51 17Q48 29 55 46',null,3.5,'#dcf7f6');
  d('M10 55Q13 42 28 48Q40 43 48 49Q56 42 63 47L75 53 62 58 20 60Z','#cbf4f3');
  d('M17 53L40 55M51 52L63 52',null,2,'#4395af');
 }else throw Error('Unsupported engraving '+type);
 smallPrints.set(type,c);return c;
}

// The destination of a printed building name is its door, not the
// floating type position. Preserve original coordinates in indexXY.
if(!mobile())for(const k of K.slice(1)){
 const sheet=regionalSheets[k];if(!sheet)continue;
 for(const [id,pos] of new Map([...sheet.names,...sheet.anchors])){
  if(id!==pos&&id[0]==='l')anchorSymbol(id,undefined,pos);
 }
}
const regionalLayouts={};
function localName(id){return mapCaption(id,items.get(id).name)}
function regionalLayout(k){
 const stamp=lang+'/'+atlasLocale(),old=regionalLayouts[k];
 if(old?.stamp===stamp)return old;
 const sheet=regionalSheets[k],[x,y]=A.boxes[k];
 const clean=str=>str.replace(/\*$/,'');
 const rows=sheet.names.map(([id,pos])=>{
  const node=items.get(pos),n=localName(id);
  const wet=/\b(?:falls|waterfall|river|creek|lake|delta|pond|marsh|cove|bay)\b/i.test(items.get(id).name[1]);
  return [+id.slice(1),node.x-x,node.y-y,clean(n[0]),clean(n[1]),wet];
 });
 const ids=new Set([...sheet.names,...sheet.anchors].flatMap(a=>a.slice(0,2)));
 // Secondary cartographic names are only added where the scale permits.
 const extra=[];
 for(const n of [317,341,334,343,344,349,668,669,118,122,658,154,633,215,665,666,667,246,250,253,80,30,40,543,7,11,18,20,547,257,254,535,542,453,456,457,387,392,354,588,328,333]){
  const id='l'+n,node=items.get(id);
  if(!node||node.k!==k||rows.some(r=>r[0]===n)||node.aliasOf||node.rank===3)continue;
  const nms=localName(id);
  extra.push([n,node.x-x,node.y-y,clean(nms[0]),clean(nms[1]),/falls|creek|river/i.test(nms[1])]);
 }
 return regionalLayouts[k]={stamp,ids,rows,close:rows.concat(extra),extra};

}
function regionalImage(t){

 if(['heli','gear','steelBridge','whale','span','gap','bus','pipe','tail','nose','airfield','cabins','falls','arch','locomotive'].includes(t))return localEngraving(t);
 return coastArt(t)||mountainArt(t)||lakeMiniature(t);
}
const printWidths={
 heli:47,steelBridge:46,span:36,pipe:36,gap:35,whale:34,bus:44,gear:26,tail:49,nose:43,airfield:72,cabins:44,headframe:50,ship:64,fishPlant:65,cannery:65,prison:65,hangar:57,plane:51,lighthouse:43,
 mill:48,comms:34,airport:38,lodge:46,garage:46,church:41,redBarn:40,farm:48,radar:46,
 tent:24,cottage:21,ice:19,ashes:25,blind:24,falls:24,cave:24,wing:31,engine:27,truck:31,tower:31,
 wagons:42,trailer:34,locomotive:46,arch:31,tank:23,office:36,pier:36,chapelRuin:38
};
function regionalArchitecture(){
 const panel=[],sheet=regionalSheets[region],zoom=z/fit;
 const [X,Y,W,H]=A.boxes[region],{c,s}=orientation(),C=Math.abs(c),S=Math.abs(s);
 const base=clamp(Math.min(w/1366,h/810)**.55,.72,1.21);
 // Fit the symbols to the available paper when an oblique heading shrinks
 // the map. A nearly horizontal narrow corridor keeps the same zoom curve.
 const printable=Math.sqrt(W*H)*fit;
 const room=clamp(printable/(615*base),.59,1);
 const scale=clamp(zoom**.69,.55,4.7)*base*clamp(room+(zoom-1)*.27,.59,1);
 for(const [id,pos,type] of sheet.anchors){
  const at=items.get(pos),[x,y]=screen(at.x,at.y);
  if(x<-154-overscan||x>w+154+overscan||y<-154-overscan||y>h+154+overscan)continue;
  const img=regionalObjectSymbol(id,regionalImage(type)),ratio=img.height/img.width;
  let a=Math.min(220,144/ratio,(id==='l793'?39:(printWidths[type]||38))*scale);
  const rx=Math.min(at.x-X,X+W-at.x)*z,ry=Math.min(at.y-Y,Y+H-at.y)*z;
  a=Math.min(a,Math.max(10,Math.min((2*rx-3)/(C+ratio*S),(2*ry-3)/(S+ratio*C))));
  let b=a*ratio;
  // Share the available separation without nudging a landmark off its bank.
  // Show smaller neighbouring structures as the view opens up.
  for(const q of panel){
   // Once the symbol no longer fits, a further 0/0 or 0*Infinity
   // would poison the collision list for the following labels.
   if(a<8||b<5)break;
   const dx=Math.abs(q.x-x),dy=Math.abs(q.y-y);
   if(dx>(a+q.a)*.48||dy>(b+q.b)*.48)continue;
   const reduce=Math.max((dx*2.15-q.a)/a,(dy*2.15-q.b)/b);
   a*=Math.max(0,reduce);b=a*ratio;
  }
  if(!(a>=8&&b>=5&&Number.isFinite(a+b)))continue;
  panel.push({x,y,a,b,id,pos,type,img});
 }
 panel.sort((p,q)=>p.y-q.y);
 ctx.save();ctx.imageSmoothingEnabled=true;if(!moving)ctx.imageSmoothingQuality='high';
 for(const {x,y,a,b,id,img} of panel){
  ctx.beginPath();ctx.ellipse(x+a*.04,y+b*.31,a*.49,b*.173,0,0,Math.PI*2);
  ctx.fillStyle=day?'#1a383b51':'#03172192';ctx.fill();
  ctx.drawImage(img,x-a*.5,y-b*.5,a,b);
  occupied.push([x,y,a+1,b+1,'roof']);
  if(id[0]==='l'&&!isTrack(region))hits.push([x,y,Math.max(4,a*.44),Math.max(4,b*.44),items.get(id)]);
 }
 ctx.restore();regionalPanel=panel;
 if(!overscan)regionalDrawn=panel;
}
function regionalLegend(){
 const types=new Set(),out=[];
 for(const [id,,type] of regionalSheets[region].anchors){
  if(id[0]!=='l'||types.has(type))continue;
  types.add(type);
  out.push(row('select:'+id,'<canvas class="lakeKey" width="120" height="96" data-drawing="'+type+'" data-landmark="'+id+'" aria-hidden="true"></canvas>',esc(localName(id)[lang?1:0]),ico('next')));
 }
 return title(nameOf(region)+' · '+t('Рисунки на карте','Map drawings'))+
 note(t('Выберите рисунок, чтобы найти ориентир. Размер построек условный. Подписи местности остаются при скрытии меток. Рельеф и лес схематичны.','Choose a drawing to find a landmark. Buildings are drawn out of scale. Place names stay when pins are hidden. Relief and forest cover are schematic.'))+out.join('');
}

// Find separate space for an exit tag after the printed names have been set.
// Never mask a roof or item with an invisible hit area. If the full name
// cannot fit above a dense group, a visible compact arrow is still clickable.
function regionalExits(){
 const fs=clamp(12+z*2,12,16);
 font(fs);
 for(const p of byRegion[region]){
  if(p.kind!=='place'||p.rank!==3||!p.show)continue;
  const [x,y]=screen(p.x,p.y);
  if(x < -overscan||y < -overscan||x>w+overscan||y>h+overscan)continue;
  const name=label(p),b=fs+9;
  let tag;
  for(const a of [Math.min(ctx.measureText(name).width,207)+29,b]){
   for(let r=0;r<=96&&!tag;r+=7){
    const steps=r?Math.ceil(r*.53)+4:1;
    for(let i=0;i<steps;i++){
     const deg=i*2*Math.PI/steps;
     const u=clamp(x+r*Math.sin(deg),a*.5+4-overscan,w-a*.5-4+overscan);
     const v=clamp(y+r*Math.cos(deg),b*.5+4-overscan,h-b*.5-4+overscan);
     if(fits(u,v,a,b)){tag={a,u,v};break}
    }
   }
   if(tag)break;
  }
  if(!tag)continue;
  const {a,u,v}=tag;
  box(u-a/2,v-b/2,a,b,5,'#eea361','#ffd7a4');
  words(a===b?'↗':'↗  '+name,u,v+1,'#172a30',null,a-5);
  hits.push([u,v,a/2,b/2,p]);occupied.push([u,v,a,b]);
 }
}
