'use strict';
// Additional hand-drawn vignettes on the same 90 × 67 plate as localEngraving.
// These pigments work on both papers. Shadows are applied by the caller.
const objectPrints=new Map();
function regionalObjectArt(type){
 // Reuse existing prints where possible.

 if(type==='truck'||type==='cave'||type==='tent'||type==='ashes')return regionalImage(type);
 if(objectPrints.has(type))return objectPrints.get(type);
 const c=surface(360,268),g=c.getContext('2d');
 g.scale(4,4);g.lineCap=g.lineJoin='round';
 const ink='#102631',snow='#f4f4e3',ice='#bad4ce',gold='#ffd686',iron='#48646b',
  red='#bd553b',dark='#803b32',steel='#769094',glass='#355d6a';
 function d(path,col=null,size=1.6,line=ink){
  const p=new Path2D(path);
  if(col){g.fillStyle=col;g.fill(p)}
  if(size){g.strokeStyle=line;g.lineWidth=size;g.stroke(p)}
 }
 function wheel(x,y,r,hub){
  g.save();g.translate(x,y);g.rotate(.15);
  for(const [f,color] of [[1,ink],[.63,hub],[.34,iron],[.15,snow]]){
   g.beginPath();g.ellipse(0,0,r*.86*f,r*f,0,0,Math.PI*2);g.fillStyle=color;g.fill();
  }
  g.restore();
 }
 if(type==='sedan'){
  // Snow collects along the scuttle, leaving a band of exposed glass.
  d('M4 47L54 26 88 34 85 43 27 62Z','#0a202b85',0);
  wheel(13,44,7,steel);
  d('M4 35L20 30 31 16 53 10 69 17 74 23 84 25 86 39 27 57 5 48Z','#ad6b42');
  d('M5 36L25 44 27 55 5 47Z',iron);
  d('M25 42L39 35 48 20 68 16 74 23 85 25 85 38 26 56Z','#c78b4b');
  d('M19 30L30 16 49 22 40 36Z',glass);
  d('M44 34L51 22 57 20 58 30ZM61 19L67 18 73 25 62 29Z',glass,1.3);
  d('M25 28L31 19 36 21 29 30ZM53 23L55 22 51 30Z','#94c4c6',0);
  d('M28 16L35 11 53 8 70 15 64 18 56 18 48 23Z',snow);
  d('M4 35L21 28 40 35 33 39 28 39 25 43 10 39Z',snow);
  d('M73 24L81 23 86 25 79 29 73 28Z',ice,1.1);
  d('M29 44L83 28',null,2.4,dark);
  d('M29 43L83 27',null,1,snow);
  d('M59 30L60 43 50 46M54 35L57 34M65 32L68 31',null,1.25);
  wheel(38,50,9,ice);wheel(74,39,9,ice);
  d('M4 37L10 39 10 43 4 41ZM18 42L24 44 24 48 18 46Z',gold,1.3);
  d('M3 44L27 52 30 51 30 55 27 57 3 49Z',steel);
  d('M11 45L17 47M83 29L84 33',null,1.7);
 }else if(type==='tractor'){
  d('M3 47L54 31 88 43 32 63Z','#0a202b85',0);
  wheel(19,38,13,gold);wheel(64,31,16,gold);
  d('M6 38L39 29 61 19 83 26 82 40 26 56 6 49Z',dark);
  d('M41 14L64 6 76 12 77 30 52 38 40 30Z',red);
  d('M43 15L52 20 52 32 42 27ZM56 19L74 14 74 25 56 30Z',glass);
  d('M39 13L62 4 81 11 55 21Z',snow);
  d('M62 19L62 27M45 18L48 25',null,2,ice);
  d('M5 35L37 25 53 32 54 46 22 55 5 48Z',red);
  d('M4 34L38 24 53 31 41 35 36 34 22 41Z',snow);
  d('M6 36L21 42 21 52 6 47Z',iron);
  d('M10 40V47M14 42V49M18 43V50',null,1.4);
  d('M31 30L31 12 27 10',null,5);
  d('M32 29L32 14',null,1.6,steel);
  wheel(67,40,19,'#e1a658');wheel(30,52,10,'#e1a658');
  d('M48 33Q59 13 81 23L86 29 79 28Q63 20 51 37Z',red);
  d('M52 29Q63 17 80 24',null,2.8,snow);
  d('M5 36L9 38 9 42 5 40ZM18 41L22 42 22 46 18 45Z',gold,1.2);
 }else if(type==='portal'){
  d('M3 54L11 31 25 12 52 4 73 14 87 49 62 54 28 60Z',iron);
  d('M49 10L73 15 78 35 86 49 65 52Z','#29444d');
  d('M6 54L14 17 54 10 67 15 74 48 60 51 17 59Z',steel);
  d('M14 18L55 11 61 52 17 59Z','#9aa8a0');
  d('M23 56L23 38C23 15 53 13 53 34L55 52Z','#081c27',2.4);
  d('M19 56L19 37C19 12 56 10 57 33L59 52',null,3,iron);
  d('M20 30L24 32M25 21L29 25M36 17L37 21M48 18L45 22M55 25L51 27M57 37L53 38',null,1.25);
  d('M10 16L25 8 54 3 72 12 67 16 54 12 41 15 32 14 17 21Z',snow);
  d('M16 59L39 46 49 45 38 62Z',iron,0);
  d('M7 48L19 49 23 55 11 59 3 56ZM56 48L69 43 79 46 86 52 63 55Z',snow);
 }else if(type==='post'){
  d('M6 51L47 36 84 46 38 63Z','#0a202b85',0);
  d('M12 19L41 10 61 19 61 46 33 57 13 49Z',dark);
  d('M33 26L61 18 61 46 33 57Z',red);
  d('M40 28L53 24 53 49 40 54Z',iron);
  d('M16 23L29 28 29 38 16 33ZM42 30L51 27 51 36 42 39Z',gold);
  d('M22 26L22 35M46 29V37M16 41L29 46M43 44L45 43',null,1.4);
  d('M7 16L37 5 66 14 66 19 33 30 7 21Z',iron);
  d('M6 16L39 4 68 14 62 18 51 19 34 26Z',snow);
  d('M41 55L53 50 61 53 47 59Z',ice);
  d('M61 54V34L66 32 68 53ZM81 47L80 28 84 27 86 46Z',iron);
  d('M50 41L86 28 87 35 51 48Z',snow);
  d('M53 41L58 39 63 44 58 46ZM66 36L71 34 76 39 71 41ZM79 32L84 30 86 34 83 36Z',red,0);
 }else if(type==='bivouac'){
  // Open camp. A cold hearth and wooden tripod, with no tent or supplies.
  d('M3 47L36 30 82 32 87 45 53 62 22 60Z','#0a202b85',0);
  d('M11 45L33 33 63 31 82 43 75 54 46 61 19 56Z',ice);
  d('M19 46L34 36 58 34 74 43 57 53 34 54Z','#263941');
  d('M47 13L43 34',null,5);
  d('M47 13L43 34',null,1.8,'#9b7955');
  for(const [x,y] of [[24,40],[36,35],[54,34],[69,37],[74,47],[17,49],[29,55],[46,57],[63,53]]){
   g.save();g.translate(x,y);
   d('M-8 2L-5 -4 3 -5 8 -1 6 4 -3 5Z',iron);
   d('M-6 0L-4 -4 3 -5 7 -2 1 -2Z',snow,.7);
   g.restore();
  }
  d('M34 40L56 47M35 49L55 39',null,6);
  d('M34 39L57 46M35 48L55 38',null,2.4,'#a27146');
  d('M17 51L52 4M73 46L40 4',null,6);
  d('M17 51L52 4M73 46L40 4',null,2.8,'#cf985b');
  d('M41 11L51 9M40 14L52 12',null,2.5);
  d('M46 15V26L49 27 47 30 44 29',null,2.3);
 }else throw Error('Unsupported object '+type);
 objectPrints.set(type,c);
 return c;
}

// Detail ink for desktop sheets. No new positions, search entries, routes,
// draws in the worker, or changes to the immutable architectural roster.
const objectPosts=new Set(['l549','l550','l551','l552','l780']);
function regionalObjectSymbol(id,img){
 if(id==='l793'&&items.get(id)?.k===30){
  if(!objectPrints.has('cascade')){
   const canvas=surface(360,272),g=canvas.getContext('2d');
   g.drawImage(img,96,0,168,139);
   g.drawImage(img,0,114,186,154);g.drawImage(img,174,116,186,154);
   objectPrints.set('cascade',canvas);
  }
  return objectPrints.get('cascade');
 }
 return objectPosts.has(id)?regionalObjectArt('post'):img;
}
// One entry per site. The original drawing already includes every named
// waterfall, lookout, rail car, tower and the island tunnel mouths.
// Some captions are offset from a matching item. Omit those duplicate
// captions or pins instead of displaying both, even at maximum zoom.
const objectRosters=new Map();
function regionalObjectRoster(k){
 if(objectRosters.has(k))return objectRosters.get(k);
 const result=[],sheet=regionalSheets[k];
 if(!sheet||k===20||k<4||k>31||isTrack(k))return result;
 const seen=new Set(sheet.anchors.flatMap(([id,at])=>[id,at]));
 function add(p,type){
  if(!p||p.k!==k||seen.has(p.id)||p.sheetSite)return;
  seen.add(p.id);result.push({p,type});
 }
 // Standalone car captions without a vehicle pin. The others are printed
 // at the vehicle index rather than at an offset text anchor.
 for(const n of [517,518,519,522,524,525,526]){
  const p=items.get('l'+n);
  if(p?.name[1]==='Car')add(p,'sedan');
 }
 for(const [id,title,type] of [['l596','Tractor','tractor'],
  ['l249','Steam Tunnels','portal']]){
  const p=items.get(id);if(p?.name[1]===title)add(p,type);
 }
 for(const p of byRegion[k]){
  if(p.j===18)add(p,'portal');
  // The truck below the bridge already has a named drawing at l395.
  if(p.j===30&&p.id!=='m6-176')
   add(p,p.id==='m6-124'||p.id==='m23-30'?'truck':'sedan');
 }
 // Audited item indices without a matching printed feature. Check the
 // category again before drawing. Never infer a structure from its contents.
 const detail={
  4:{ruin:[304]},
  5:{cave:[100,112,461],ruin:[221,246,247,263,264,265,337,355,425,441,559,560]},
  6:{camp:[79]},
  7:{cave:[93,128,223]},
  8:{cave:[215,238,247],ruin:[182],shelter:[317,320,322],camp:[272,359]},
  9:{cave:[114],ruin:[74],camp:[27,47,75,118]},
  10:{cave:[49,95,108],ruin:[204,337,382,389,400,458,473,487],camp:[22,29,72]},
  11:{cave:[25,26,66],camp:[292,346,385]},
  12:{ruin:[190,227,266,268],camp:[243,280]},
  13:{cave:[46,205,248,267,334],ruin:[5,114,314]},
  14:{cave:[34,210]},
  16:{cave:[31,85],ruin:[196],shelter:[440,524],camp:[256,294,356]},
  17:{cave:[21],ruin:[173,180,214,386],shelter:[493],camp:[217,265,277,365]},
  18:{cave:[227,256,316,349,488,490,493],ruin:[180,181,195,271],camp:[198,244,252,261,267,318,336]},
  19:{cave:[8,13],ruin:[20,105,121],camp:[55]},
  21:{cave:[44]},22:{camp:[2]},23:{ruin:[6,25]},24:{camp:[62]},
  25:{cave:[2,18]}
 }[k]||{};
 for(const [group,type,categories] of [['cave','cave',[11,12]],['shelter','tent',[40]],
  ['ruin','ashes',[16]],['camp','bivouac',[41]]]){
  for(const n of detail[group]||[]){
   const p=items.get('m'+k+'-'+n);
   if(p&&categories.includes(p.j))add(p,type);
  }
 }
 if(k===16)add(get('l63'),'bivouac');
 objectRosters.set(k,result);
 return result;
}
// Run after landmarkLabels(), before drawOrigin(). All original roofs,
// captions, pin clusters, controls, exits and notes have first choice of space.
// Only shrink or omit a detail. No displacement from its index coordinate.
let regionalObjectDrawn=[];
function regionalObjectDetails(){
 if(!overscan)regionalObjectDrawn=[];
 if(!regionalLocal()||isTrack(region))return;
 const [X,Y,W,H]=A.boxes[region],{c,s}=orientation(),C=Math.abs(c),S=Math.abs(s);
 const base=clamp(Math.min(w/1366,h/810)**.55,.72,1.21),zoom=z/fit;
 const scale=base*clamp(zoom**.64,.6,3.8)*clamp(Math.sqrt(W*H)*fit/(610*base)+(zoom-1)*.26,.66,1);
 const widths={sedan:23,tractor:29,portal:26,truck:26,cave:20,ashes:18,tent:19,bivouac:16};
 const busy=[];
 for(const point of [origin(),get(selected)]){
  if(point&&point.k===region)busy.push(screen(point.x,point.y));
 }
 const pins=!spoilerFree();
 ctx.save();ctx.imageSmoothingEnabled=true;if(!moving)ctx.imageSmoothingQuality='high';
 for(const {p,type} of regionalObjectRoster(region)){
  if(p.j&&pins&&(!active.size||active.has(p.j)))continue;
  const [x,y]=screen(p.x,p.y);
  if(x<-64-overscan||y<-64-overscan||x>w+64+overscan||y>h+64+overscan)continue;
  const img=regionalObjectArt(type),ratio=img.height/img.width;
  const rx=Math.min(p.x-X,X+W-p.x)*z,ry=Math.min(p.y-Y,Y+H-p.y)*z;
  let a=Math.min(widths[type]*scale,96,82/ratio,(2*rx-3)/(C+ratio*S),(2*ry-3)/(S+ratio*C));
  // Uniform reduction keeps an icon upright on a rotated map.
  for(const [u,v] of busy)a=Math.min(a,Math.max(2*Math.abs(u-x)-49,(2*Math.abs(v-y)-49)/ratio));
  for(let i=occupied.length-1;i>=0&&a>=11;i--){
   const [u,v,du,dv]=occupied[i],dx=2*Math.abs(u-x)-du-5;
   if(dx>=a)continue;
   a=Math.min(a,Math.max(dx,(2*Math.abs(v-y)-dv-5)/ratio));
  }
  const b=a*ratio;
  if(a<11||b<8)continue;
  ctx.beginPath();ctx.ellipse(x,y+b*.31,a*.49,b*.17,0,0,Math.PI*2);
  ctx.fillStyle=day?'#19313750':'#03172192';ctx.fill();
  ctx.drawImage(img,x-a/2,y-b/2,a,b);
  occupied.push([x,y,a,b,'detail']);
  if(p.kind==='place')hits.push([x,y,a*.44,b*.44,p]);
  if(!overscan)regionalObjectDrawn.push({id:p.id,type,x,y,a,b});
 }
 ctx.restore();
}
