'use strict';
// Print symbols for the PC regional sheet. Each entry names an existing
// anchor, not a new pin. Width is the drawing size, never a measured footprint.
// Trailer yards are single pictograms. They do not claim individual door XY.
const lakeWorks=[
 // Landscape ID, symbol, size at ordinary fit, optional physical pin.
 ['l192','homestead',43],['l584','barn',30],
 ['l186','lone',37],['l181','office',51],
 ['l177','woodland',33,'m3-269'],
 ['l167','camp',63],['l172','pair',41],
 ['l565','ashes',26,'m3-245'],['l566','ashes',29,'m3-157'],
 ['l174','tower',36],['l173','wreck',36],
 ['l166','power',49],['l602','blind',24],['l603','blind',23],
 ['l498','ice',19,'m3-287'],['l499','ice',19,'m3-288'],
 ['l500','ice',19,'m3-285'],['l501','ice',19,'m3-286'],
 // Two areas of cabins. The old callouts denote groups, not extra houses.
 ['m3-21','cottage',19],['m3-414','cottage',19],['m3-27','cottage',19],
 ['m3-300','cottage',19],['m3-383','cottage',19],['m3-80','cottage',19]
];
const lakeWorksIds=new Set(lakeWorks.map(row=>row[0]));
const lakeWorksPins=new Set(lakeWorks.map(([id,,,point])=>point||id));
const lakeArt=new Map();
let lakeDrawn=[],lakePanel=[];
// Construction details are drawn once in a small oblique projection. This
// makes stairs, open walls, the roof and the facade legible from far away.
function lakeMiniature(type){
 if(lakeArt.has(type))return lakeArt.get(type);
 const edge='#102631',iron='#28434a',snow='#fcf5dd',frost='#c0dfdb',blue='#71a6ac',
  fir='#245654',wood='#a36541',woodDark='#603e32',pine='#d69451',glow='#ffd36d';
 const fig=[],outline=[];
 let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
 function pushPath(pts,co,stroke=edge,width=1.2){
  const shape=new Path2D();
  for(let i=0;i<pts.length;i++){
   const [x,y,z=0]=pts[i],u=.87*x+.64*y,v=.36*x-.51*y-z;
   left=Math.min(u,left);right=Math.max(u,right);
   top=Math.min(v,top);bottom=Math.max(v,bottom);
   if(!i)shape.moveTo(u,v);else shape.lineTo(u,v);
  }
  if(co)shape.closePath();
  fig.push([shape,co,stroke,width]);
  if(co)outline.push(shape);
 }
 const seg=(points,color=edge,w=1.35)=>pushPath(points,null,color,w);
 function lid(x,y,z,a,b,c,s=edge,l=.95){
  pushPath([[x,y,z],[x+a,y,z],[x+a,y+b,z],[x,y+b,z]],c,s,l);
 }
 function front(x,y,z,a,h,col,s=edge,line=1){
  pushPath([[x,y,z],[x+a,y,z],[x+a,y,z+h],[x,y,z+h]],col,s,line);
 }
 function side(x,y,z,b,h,col,s=edge,line=1){
  pushPath([[x,y,z],[x,y+b,z],[x,y+b,z+h],[x,y,z+h]],col,s,line);
 }
 function block(x,y,z,a,b,h,w1,w2,roof){
  front(x,y,z,a,h,w1);side(x+a,y,z,b,h,w2);lid(x,y,z+h,a,b,roof);
 }
 function glass(x,y,z,w=8,h=8,col=glow){
  front(x,y,z,w,h,col,edge,1.9);
  seg([[x+w/2,y,z],[x+w/2,y,z+h]],woodDark,.8);
  seg([[x,y,z+h*.5],[x+w,y,z+h*.5]],woodDark,.7);
  seg([[x-.6,y,z],[x+w+.6,y,z]],snow,1.2);
 }
 function stairs(x,y,z,width,count){
  for(let i=0;i<count;i++){
   const h=z*(count-i)/count;
   block(x,y-(i+1)*2.65,0,width,2.7,h,woodDark,iron,i%2?pine:frost);
  }
 }
 function chimney(x,y,z,h){
  block(x,y,z,4,4,h,woodDark,edge,iron);
  block(x-.6,y-.6,z+h,5.2,5.2,1.8,iron,edge,frost);
 }
 function gable(x,y,z,a,b,h,tone,trim,tail=2){
  const m=y+b/2,R=x+a,lo=y-tail,hi=y+b+tail;
  pushPath([[R,y,z],[R,m,z+h],[R,y+b,z]],tone);
  pushPath([[x-2,m,z+h+.8],[R+2,m,z+h+.8],[R+2,hi,z-1],[x-2,hi,z-1]],blue,edge,1.35);
  pushPath([[x-2,lo,z-1.6],[R+2,lo,z-1.6],[R+2,m,z+h+1],[x-2,m,z+h+1]],snow,edge,1.5);
  pushPath([[x-2,lo,z-1.6],[R+2,lo,z-1.6],[R+2,lo+1,z+.8],[R-7,lo+2,z+2],[R-14,lo+1,z+1],[x+5,lo+2,z+2],[x-2,lo+1,z+.8]],frost,null);
  seg([[x-2,lo,z-2],[R+2,lo,z-2],[R+2,m,z+h],[R+2,hi,z-2]],trim,2.2);
  seg([[x-2,m,z+h+1],[R+2,m,z+h+1],[R+2,hi,z]],snow,1.4);
  seg([[x+.5,lo,z-1],[x+.5,lo,z-3.3]],frost,1);
 }
 function cabin(kind){
  const home=kind==='homestead',office=kind==='office',fishing=kind==='ice',tiny=kind==='cottage';
  const w=office?74:home?53:fishing?23:38,d=office?38:home?29:25;
  const h=office?37:fishing?17:22,base=home?5:office?4:2;
  const face=home?'#477369':office?'#ad5339':fishing?'#bb6d43':kind==='woodland'?'#988158':kind==='lone'?'#9b5039':'#a96243';
  const sideColor=home?'#284442':office?'#713930':fishing?'#664335':'#694333';
  const trim=home?'#356c63':office?'#803931':fishing?'#753e27':'#62443d';
  block(-1,-1,0,w+2,d+2,base,iron,edge,wood);
  block(0,0,base,w,d,h,face,sideColor,woodDark);
  for(let n=base+3;n<base+h;n+=3){
   seg([[0,0,n],[w,0,n]],'#271e284f',.82);
   seg([[w,0,n],[w,d,n]],'#1a243263',.9);
  }
  for(const x of [1,w-1])seg([[x,0,base],[x,0,base+h]],pine,1.6);
  if(!fishing){
   side(w,d*.53,base+6,7,8,glow,edge,1.5);
   seg([[w,d*.53+3.5,base+6],[w,d*.53+3.5,base+14]],iron,1);
  }
  if(office){
   seg([[0,0,21],[w,0,21],[w,d,21]],frost,1.7);
   for(const a of [6,23,42,59])glass(a,0,26,10,9);
   for(const a of [6,19,49,61])glass(a,0,10,8,8);
   side(w,12,25,14,9,glow,edge,2);
   front(32,0,base,11,15,iron);front(34,0,11,7,6,glow);
   seg([[0,-1,20],[w,-1,20]],woodDark,2.5);
   gable(0,0,base+h,w,d,16,sideColor,trim);
   chimney(8,15,56,9);
   // Front gallery with timber posts, steps and the short gable at the door.
   block(3,-9,0,68,9,4,woodDark,iron,pine);
   for(const x of [5,28,47,69])seg([[x,-8,4],[x,-8,21]],woodDark,2);
   for(const x of [5,47]){
    for(let i=0;i<5;i++)seg([[x+5*i,-9,4],[x+5*i,-9,9]],woodDark,1.2);
    seg([[x,-9,10],[x+21,-9,10]],snow,1.6);
   }
   pushPath([[1,0,23],[w-1,0,23],[w-1,-11,19],[1,-11,19]],frost);
   seg([[1,-11,19],[w-1,-11,19]],snow,1.8);
   stairs(30,-9,4,15,3);
  }else{
   if(fishing){
    front(3,0,base,9,14,'#17333b');glass(14,0,9,6,6);
    block(-2,-3,0,w+4,3,1.8,edge,iron,frost);
   }else{
    const door=home?31:21;
    glass(5,0,base+7,home?10:9,8);
    if(home)glass(18,0,base+7,8,8);
    front(door,0,base,9,16,iron,edge,1.6);front(door+1.6,0,base+9,5.8,5,glow);
    seg([[door+7,0,base+6],[door+7.5,0,base+6]],pine,1.6);
    block(door-4,-6,0,17,6,base,woodDark,edge,wood);
    stairs(door-2,-6,base,12,home?4:2);
    if(home||kind==='lone'){
     for(const a of [door-3,door+11])seg([[a,-5,base],[a,-5,base+17]],woodDark,1.8);
     pushPath([[door-5,0,base+20],[door+13,0,base+20],[door+13,-8,base+17],[door-5,-8,base+17]],snow);
    }
   }
   gable(0,0,base+h,w,d,home?19:fishing?7:13,sideColor,trim);
   if(home)side(w,d/2-2,base+h+3,4,4,glow);
   if(!tiny)chimney(home?6:w-7,d/2-4,base+h+(home?13:fishing?3:8),fishing?9:13);
   if(home){
    for(let i=0;i<4;i++)block(2,-5,i*1.6,17,5,1.75,i%2?wood:pine,woodDark,i===3?snow:wood);
    // Split-rail fence along the front of the clearing.
    for(const x of [-7,6,19])seg([[x,-11,0],[x,-11,9]],woodDark,2.1);
    for(const z of [3,7])seg([[-7,-11,z],[19,-11,z]],z===7?pine:wood,1.7);
   }
  }
 }
 function trailer(x,y){
  block(x+3,y+1,0,36,14,3,edge,edge,iron);
  block(x,y,3,42,17,15,'#2d80a0','#1b475d',blue);
  for(let i=1;i<42;i+=3)seg([[x+i,y,3],[x+i,y,17]],'#9ac4b646',.7);
  front(x+24,y,3,7,13,iron);front(x+25,y,10,5,4,glow);
  for(const u of [4,14,34])glass(x+u,y,9,5.4,5.4,'#c8eceb');
  front(x,y,16,42,1.6,woodDark,woodDark,.5);
  block(x-1,y-1,18,44,19,2.8,snow,frost,snow);
  stairs(x+23,y,3,9,2);
 }
 function scaffold(type){
  const full=type==='tower',roof=full?42:16,s=full?28:20;
  const legs=[[0,s],[s,s],[0,0],[s,0]];
  for(const [x,y] of legs){
   const f=[x+(x?3:-3),y+(y?3:-3),0],t=[x,y,roof];
   seg([f,t],edge,5.5);seg([f,t],pine,2.4);
  }
  for(const z of (full?[0,21]:[0])){
   const top=z+roof/(full?2:1);
   for(const [x,y] of [[0,0],[s,s]]){
    const l=[[x,y,z],[s,0,top]],r=[[x,y,top],[s,0,z]];
    seg(l,edge,3.8);seg(r,edge,3.8);seg(l,wood,1.7);seg(r,pine,1.7);
   }
  }
  block(-4,-5,roof,s+8,s+9,3,wood,woodDark,frost);
  if(full){
   block(1,1,roof+3,26,26,17,'#af5036','#713d33',woodDark);
   for(let x=3;x<25;x+=8)glass(x,1,roof+9,6.6,8);
   side(27,4,roof+9,18,8,'#94d4d1',edge,1.5);
   seg([[27,13,roof+9],[27,13,roof+17]],iron);
   gable(1,1,roof+20,26,26,9,woodDark,'#853b30');
   chimney(3,12,roof+26,7);
   for(let k=0;k<6;k++)seg([[-4+k*7,-5,roof+3],[-4+k*7,-5,roof+10]],iron,1.6);
   seg([[-4,-5,roof+10],[32,-5,roof+10],[32,30,roof+10]],snow,1.6);
   for(let k=0;k<12;k++){
    const x=-12+k*3,z=4+k*3.4;
    lid(x,-12,z,3.2,7,k%2?pine:frost);
   }
   seg([[-13,-12,8],[23,-12,50]],wood,1.5);
  }else{
   for(const p of legs)seg([[...p,roof+3],[...p,roof+21]],woodDark,2);
   front(0,0,roof+3,s,9,'#a47750');side(s,0,roof+3,s,10,woodDark);
   front(0,s,roof+3,s,16,iron);lid(-2,-2,roof+21,s+4,s+4,snow);
   seg([[2,-5,0],[2,-5,roof+4]],wood,2);seg([[11,-5,0],[11,-5,roof+4]],wood,2);
   for(let i=3;i<roof+4;i+=4)seg([[1,-5,i],[12,-5,i]],pine,1.4);
  }
 }
 function timberShell(tilted){
  block(0,0,0,43,27,3,iron,edge,frost);
  front(0,27,3,43,12,woodDark);side(0,0,3,27,15,wood);
  for(const [x,y,z]of [[0,0,24],[0,26,21],[14,0,8],[42,0,17],[42,26,15]]){
   seg([[x,y,3],[x,y,z]],edge,4);seg([[x,y,3],[x,y,z]],pine,1.9);
  }
  for(const z of [4,7,10])side(43,0,z,17+z*.5,2.4,wood);
  for(let n=0;n<3;n++)block(4+n*4,2+n*5,3,24,3,2,woodDark,iron,wood);
  if(tilted){
   for(const y of [0,19]){
    const a=[[0,y,16],[22,y,41],[54,y,14],[32,y,0],[0,y,16]];
    seg(a,edge,5.5);seg(a,pine,2.4);
    seg([[0,y,16],[54,y,14]],wood,3);
    seg([[22,y,41],[32,y,0]],wood,3);
   }
   pushPath([[21,-2,42],[56,-2,12],[56,20,12],[21,20,42]],'#9a563e');
   for(let i=0;i<5;i++)seg([[25+i*6,-2,38-i*5],[25+i*6,20,38-i*5]],woodDark);
   pushPath([[21,-2,42],[35,-2,30],[43,8,23],[30,20,34],[21,20,42]],snow);
  }else{
   chimney(2,18,5,21);
   for(const [a,y,z]of [[-3,-4,9],[7,2,6],[12,-5,2]])seg([[a,y,z],[31,y-3,1]],woodDark,3.8);
   seg([[30,26,21],[42,26,16],[42,0,17]],pine,2.3);
   seg([[4,8,2],[13,1,16],[19,4,0]],edge,2);
  }
 }
 if(['homestead','woodland','office','lone','ice','cottage'].includes(type))cabin(type);
 else if(type==='barn'){
  block(1,1,0,42,26,2,iron,woodDark,frost);
  front(0,26,0,44,21,woodDark);side(0,0,0,26,19,wood);
  for(const x of [0,16,42]){
   seg([[x,0,0],[x,0,22],[x,13,35],[x,26,22]],edge,4);
   seg([[x,0,0],[x,0,22],[x,13,35],[x,26,22]],pine,1.9);
  }
  block(2,8,1,12,11,7,pine,wood,wood);
  for(let n=0;n<5;n++)side(43,0,1+n*3,26,2.3,wood);
  seg([[0,0,22],[42,0,22]],woodDark,3.2);
  pushPath([[-2,-1,22],[16,-1,22],[20,5,28],[12,8,31],[17,13,36],[-2,13,36]],snow);
  pushPath([[-2,13,36],[44,13,36],[44,27,21],[-2,27,21]],blue);
  seg([[-2,13,36],[44,13,36]],snow,2.3);
 }else if(type==='power'){
  block(0,3,0,49,32,28,'#a8755a','#5a4541',frost);
  block(3,5,28,44,27,4,iron,edge,snow);
  for(const x of [4,14,24,34])glass(x,3,9,7,15,'#96c4c6');
  block(32,-9,0,25,18,14,'#91604b',woodDark,snow);
  front(39,-9,0,11,11,iron);front(40,-9,6,9,4,glow);
  block(49,12,0,16,22,34,'#566972',iron,frost);
  block(48,11,34,18,24,3,snow,blue,snow);
  for(const y of [14,21,28])side(65,y,21,4,9,blue);
  for(const x of [10,23,36])block(x,18,32,7,8,4,iron,edge,frost);
  for(const y of [0,10,20]){
   seg([[68,y,0],[68,y,24]],iron,2.3);seg([[65,y,21],[71,y,21]],pine,1.8);
  }
 }else if(type==='tower'||type==='blind')scaffold(type);
 else if(type==='camp'||type==='pair'){
  trailer(18,30);
  if(type==='camp'){
   for(let i=0;i<2;i++)block(65+9*i,29,0,7,8,13,blue,iron,snow);
   trailer(57,-3);
  }
  trailer(0,0);
 }else if(type==='ashes'||type==='wreck')timberShell(type==='wreck');
 else throw Error('Unknown building drawing '+type);
 // Rasterize the original pen paths once. Reuse the same illustration in
 // the key and at every zoom, irrespective of the selected language.
 const pad=4.5,m=4,canvas=surface((right-left+2*pad)*m,(bottom-top+2*pad)*m),g=canvas.getContext('2d');
 g.scale(m,m);g.translate(pad-left,pad-top);g.lineCap='round';g.lineJoin='round';
 g.strokeStyle='#0a2328';g.lineWidth=4;
 for(const d of outline)g.stroke(d);
 for(const [d,c,s,w] of fig){
  if(c){g.fillStyle=c;g.fill(d)}
  if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(d)}
 }
 lakeArt.set(type,canvas);return canvas;
}

// Some old record positions marked a caption or an equipment panel. A
// location with its own building sign uses the sign, retaining the source
// position in indexXY and every original bookmark and interior key.
for(const [id,,,point] of lakeWorks)if(point)anchorSymbol(id,undefined,point);
// Upper Dam is the interior of the station. Its old callout was in the water.
anchorSymbol('l165',undefined,'l166');
// The yard and the trailers have different cards but share the same drawing.
anchorSymbol('l168',undefined,'l167');
for(const [id,ru,en] of [
 [168,'Лесозаготовительная стоянка','Logging Camp'],
 [167,'Вагончики лесозаготовителей','Logging Camp Trailers'],
 [172,'Вагончики у ГЭС','Dam Trailers'],
 [186,'Одинокий дом у озера','Lone Lake Cabin'],
 [177,'Лесная хижина','Woodland Cabin'],
 [192,'Дом зверолова','Trapper’s Homestead'],
 [164,'Наблюдательный пункт','Lookout Point'],
 [174,'Лесная вышка','Forestry Lookout'],
 [173,'Разрушенная вышка','Destroyed Lookout']
]){
 const o=items.get('l'+id);o.name=[ru,en];o.terms+=' '+normalize(ru+' '+en);
}
for(const [id,,,ru,en] of lakeType){
 const o=items.get('l'+id);o.terms+=' '+normalize(ru+' '+en);
}
items.get('l168').terms+=' лесозаготовительный лагерь стоянка лесорубов';
const lakeInkIds=new Set([...lakeWorksIds,'l165','l168','l188','l189','l195','l197']);
const lakeExtraNames=['l177','l584','l565','l566','l602','l603','l172'];
function lakeArchitecture(){
 const panel=[],seen=[];
 const scale=Math.min(4.3,Math.max(.7,(z/.239)**.70));
 for(const [id,type,size] of lakeWorks){
  const at=items.get(id),[x,y]=screen(at.x,at.y);
  if(x<-136-overscan||x>w+136+overscan||y<-136-overscan||y>h+136+overscan)continue;
  const img=lakeMiniature(type);
  // Individual cabins have very little room between entrances. Keep the
  // two groups of three distinguishable instead of drifting the symbols.
  const a=type==='cottage'?Math.min(96,z*52):Math.min(type==='camp'?240:184,size*scale);
  const b=img.height*a/img.width;
  const target=type==='cottage'?items.get(['m3-21','m3-414','m3-27'].includes(id)?'l189':'l197'):at;
  panel.push({x,y,a,b,id,type,target,img});
 }
 panel.sort((p,q)=>p.y-q.y);
 ctx.save();ctx.imageSmoothingEnabled=true;
 if(!moving)ctx.imageSmoothingQuality='high';
 for(const {x,y,a,b,id,type,target,img} of panel){
  ctx.beginPath();ctx.ellipse(x+a*.04,y+b*.31,a*.49,b*.173,0,0,Math.PI*2);
  ctx.fillStyle=day?'#1a383b51':'#03172192';ctx.fill();
  ctx.drawImage(img,x-a*.5,y-b*.5,a,b);
  occupied.push([x,y,a*.91,b*.90,'roof']);
  hits.push([x,y,Math.max(3,a*.445),Math.max(3,b*.44),target]);
  seen.push({x,y,a,b,id,type});
 }
 ctx.restore();
 lakePanel=seen;
 if(!overscan)lakeDrawn=seen;
}
function lakeSupplement(){
 // Legends on close-up are opt-in. The ink itself is always visible.
 if(!namesOn||z<.32)return;
 ctx.save();font(clamp(10+z*2.7,11,15));
 for(const id of lakeExtraNames){
  const o=items.get(id),[x,y]=screen(o.x,o.y);
  if(x< -100-overscan||x>w+100+overscan||y< -90-overscan||y>h+90+overscan)continue;
  const labelText=label(o),bw=ctx.measureText(labelText).width+8;
  const roof=occupied.find(r=>r[4]==='roof'&&r[0]===x&&r[1]===y);
  if(!roof)continue;
  for(const sign of [1,-1]){
   const cy=y+sign*(roof[3]/2+15);
   if(!fits(x,cy,bw,18))continue;
   words(labelText,x,cy,day?'#173438':'#e2efe9',day?'#e7ebd8':'#132d32');
   occupied.push([x,cy,bw,18]);hits.push([x,cy,bw/2,10,o]);break;
  }
 }
 ctx.restore();
}
function lakeWorksLegend(){
 const key=[
  ['l168','camp','Лесозаготовительная стоянка','Logging Camp'],
  ['l192','homestead','Дом зверолова','Trapper’s Homestead'],
  ['l584','barn','Амбар у дома зверолова','Barn at the homestead'],
  ['l186','lone','Одинокий дом у озера','Lone Lake Cabin'],
  ['l181','office','Администрация турбазы','Camp Office'],
  ['l174','tower','Лесная вышка','Forestry Lookout'],
  ['l173','wreck','Разрушенная вышка','Destroyed Lookout'],
  ['l177','woodland','Лесная хижина','Woodland Cabin'],
  ['l189','cottage','Домики на берегу','Lake Cabins'],
  ['l188','ice','Рыбацкие домики на льду','Ice Fishing Huts'],
  ['l602','blind','Засидка охотника','Hunter’s Blind'],
  ['l565','ashes','Остатки сгоревшей хижины','Burned Cabin'],
  ['l166','power','ГЭС «Картер»','Carter Hydro Dam'],
  ['l172','pair','Вагончики у ГЭС','Dam Trailers']
 ];
 return title(nameOf(3)+' · '+t('Строения','Buildings'))+
 note(t('Нажмите на рисунок, чтобы найти постройку. Размеры условные. Вагончики показаны группами. У некоторых домиков вход может быть закрыт.','Choose a drawing to locate a building. Sizes are symbolic. Trailers are shown in groups. Some cabins may be inaccessible.'))+
 key.map(([id,type,ru,en])=>row('select:'+id,'<canvas class="lakeKey" width="120" height="96" data-drawing="'+type+'" aria-hidden="true"></canvas>',esc(t(ru,en)),ico('next'))).join('');
}
function lakeKeyIcons(){
 for(const swatch of $('dialog').querySelectorAll('canvas[data-drawing]')){
  const img=regionalObjectSymbol(swatch.dataset.landmark,regionalImage(swatch.dataset.drawing)),ratio=Math.min(118/img.width,94/img.height);
  const a=img.width*ratio,b=img.height*ratio;
  swatch.getContext('2d').drawImage(img,(120-a)/2,(96-b)/2,a,b);
 }
}
