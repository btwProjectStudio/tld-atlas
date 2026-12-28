
'use strict';
// Vehicle marks share the projection and paper colours of the buildings.
// Use the registered plate type. Individual IDs below are named in the atlas.
function fleetKind(type,id){
 if(type==='truck'&&id==='l395')return 'mattTruck';
 if(type==='truck'&&(id==='l520'||id==='m9-208'||id==='m9-9000'||id==='m9-128'||id==='m14-9000'||id==='m14-288'))return 'railTruck';
 if(type==='car')return 'sedan';
 if(type==='sedan'||type==='truck'||type==='tractor'||type==='bus'||type==='railTruck')return type;
 return null;
}
function fleetArt(type,id){
 const kind=fleetKind(type,id);
 if(!kind)return null;
 const cache=fleetArt.cache??=new Map();
 const ice=kind==='mattTruck',pass=id==='m24-9000',key=id==='m9-208'?'workTruck':id==='m9-9300'?'lodgeTruck':['m5-357','m5-9000','m10-9001'].includes(id)?'wreckedPickup':id==='m5-9303'?'collisionSedan':['m4-9100','m10-9007','m10-422','m10-437','m10-465','m10-456','m10-376','m12-281'].includes(id)?'crumpledSedan':id==='m4-9007'?'snowboundSedan':pass?'passTruck':id==='m6-9003'?'bridgeSedan':kind;
 if(cache.has(key))return cache.get(key);
 const ink='#0b202b',iron='#263f4c',rim='#658492',frost='#bcdeda',snow='#fff5db',
  glass='#284e61',light='#89c6d0',gold='#ffd77b',rust='#c85a38',shade='#833b32';
 const layers=[];
 let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
 function draw(points,fill,edge=ink,weight=1.1){
  const d=new Path2D();
  for(let i=0;i<points.length;i++){
   const [x,y,z]=points[i];
   // Pitch the pickup down on its own axle. Ice is horizontal in the sheet.
   const a=ice?(x-40)*.94+z*.342:x,h=ice?z*.94-(x-40)*.342:z;
   const u=a*.87+y*.64,v=a*.36-y*.51-h;
   left=Math.min(left,u);right=Math.max(right,u);top=Math.min(top,v);bottom=Math.max(bottom,v);
   if(i)d.lineTo(u,v);else d.moveTo(u,v);
  }
  if(fill)d.closePath();
  layers.push([d,fill,edge,weight]);
 }
 function line(points,c=ink,w=1.1){draw(points,null,c,w)}
 function side(x,y,z,a,h,c,edge=ink,w=1.1){
  draw([[x,y,z],[x+a,y,z],[x+a,y,z+h],[x,y,z+h]],c,edge,w);
 }
 function end(x,y,z,b,h,c,edge=ink,w=1.1){
  draw([[x,y,z],[x,y+b,z],[x,y+b,z+h],[x,y,z+h]],c,edge,w);
 }
 function lid(x,y,z,a,b,c,edge=ink,w=1.1){
  draw([[x,y,z],[x+a,y,z],[x+a,y+b,z],[x,y+b,z]],c,edge,w);
 }
 function box(x,y,z,a,b,h,c,d,r){
  side(x,y,z,a,h,c);end(x+a,y,z,b,h,d);lid(x,y,z+h,a,b,r);
 }
 // Tire, sidewall, steel rim and hub are concentric in the wheel plane.
 function wheel(x,y,r,colour=light,knobby=false){
  const point=(angle,f)=>[x+r*f*Math.cos(angle),y,r+r*f*Math.sin(angle)];
  const disc=(f,c,s=ink,w=1)=>draw(Array.from({length:28},(_,i)=>point(Math.PI*i/14,f)),c,s,w);
  // Give the tire a visible thickness below the near sill.
  draw(Array.from({length:24},(_,i)=>{
   const [u,v,z]=point(Math.PI*i/12,.98);return [u,v+3.4,z];
  }),iron,ink,1.4);
  disc(1,ink,ink,1.4);
  if(knobby)for(let i=0;i<14;i++){
   const a=i*Math.PI/7;
   line([point(a,.88),point(a+.12,1.02)],iron,r*.19);
  }
  disc(.64,colour,iron,1.3);disc(.38,iron);
  disc(.18,frost,null);
 }
 function arch(x,y,r,c){
  const arc=[];
  for(let i=0;i<=12;i++){
   const a=i*Math.PI/12;arc.push([x+(r+1.6)*Math.cos(a),y,r+(r+1.6)*Math.sin(a)]);
  }
  line(arc,ink,3.8);line(arc,c,1.8);
 }
 function grille(x,w,h,body){
  end(x,0,h,w,7,body);
  end(x,5,h+.5,w-10,6,ink);
  for(const z of [1.7,3.5,5.3])line([[x,6,h+z],[x,w-6,h+z]],rim,.8);
  for(const y of [.5,w-5])end(x,y,h+1,4.5,5,gold);
  box(x-1,-1,h-3,3,w+2,3,rim,iron,frost);
  end(x+2,w/2-3,h-2.7,6,2,frost);
 }
 function windscreen(a,b,w,base,roof){
  draw([[a,0,base],[a,w,base],[b,w-1,roof],[b,1,roof]],iron);
  draw([[a-1,1.5,base+1],[a-1,w-1.5,base+1],[b+1,w-2,roof-1],[b+1,2,roof-1]],glass,ink,1.3);
  draw([[a-2,3,base+2],[a-2,8,base+2],[b+2,11,roof-2],[b+2,6,roof-2]],light,null);
  line([[a-1,w-5,base+1.5],[a-2,w-12,base+3]],rim,1);
 }
 function sedan(){
  const paint=key==='collisionSedan'?'#ad5938':'#43859a',shadow=key==='collisionSedan'?'#773f33':'#255864';
  wheel(53,21,6.8);
  box(1,0,4,62,24,5,iron,ink,iron);
  box(0,0,7,64,24,9,paint,shadow,frost);
  side(0,0,10,64,1.8,iron,null);
  side(0,0,11.8,64,.95,frost,null);
  side(0,0,12,4,3,rust);
  // A low four-door body, short rear deck and a longer bonnet.
  draw([[9,0,16],[18,1,27],[39,1,27],[48,0,16]],paint);
  draw([[12,0,17],[19,1,25],[27,1,25],[27,0,17]],glass);
  draw([[29,0,17],[29,1,25],[38,1,25],[45,0,17]],glass);
  line([[17,0,18],[21,1,24]],light,2);
  line([[32,0,18],[36,1,24]],light,2.1);
  line([[28,0,16],[28,0,6],[42,0,6],[45,0,16]],ink,1);
  for(const x of [18,31])line([[x,0,14],[x+3,0,14]],frost,1.4);
  windscreen(48,39,24,16,27);
  box(17,.5,26,23,23,2,shadow,iron,snow);
  draw([[47,.4,16],[56,.4,16],[55,4,16],[62,9,16],[61,22,16],[48,23,16]],snow,null);
  grille(64,24,8,shadow);
  for(const x of [12,53]){arch(x,-1,6.8,shadow);wheel(x,-1,6.8)}
 }
 function pickup(onRails){
  // The atlas's rail-truck IDs use the same pickup outline. No extra
  // rail geometry, maintenance equipment or route is inferred here.
  const body=id==='m9-208'?'#ddd7be':pass?'#628896':onRails?'#c88740':rust,dark=id==='m9-208'?'#777872':pass?'#355363':onRails?'#79442f':shade;
  wheel(60,23,8);
  box(1,0,5,69,26,5,iron,ink,rim);
  box(0,0,8,29,26,11,body,dark,frost);
  lid(2,2,19,25,22,iron);
  draw([[3,2,19],[15,2,19],[21,6,19],[23,16,19],[8,12,19],[3,15,19]],frost,null);
  line([[0,0,19],[28,0,19]],snow,1.5);
  side(0,0,12,3,6,gold);
  // Single cab with a steep windscreen and a visible open bed.
  box(30,0,7,41,26,12,body,dark,frost);
  draw([[30,0,19],[31,1,33],[46,1,33],[54,0,19]],body);
  draw([[32,0,20],[33,1,31],[45,1,31],[51,0,20]],glass);
  line([[36,0,21],[41,1,30]],light,2.3);
  line([[30,0,19],[30,0,8],[50,0,8],[52,0,19]],ink,1);
  line([[33,0,16],[38,0,16]],snow,1.5);
  windscreen(54,46,26,19,33);
  box(30,0,32,17,26,2,body,dark,snow);
  draw([[54,1,19],[68,1,19],[65,8,19],[68,20,19],[58,25,19],[54,25,19]],snow,null);
  line([[1,0,13],[27,0,13]],dark,1.5);
  line([[32,0,13],[70,0,13]],dark,1.5);
  // Folded mirror projecting a little beyond the door.
  line([[50,0,21],[50,-4,23]],ink,1.8);
  side(48,-4,21,4,3,rim);
  grille(71,26,10,dark);
  for(const x of [13,60]){arch(x,-1,8,dark);wheel(x,-1,8,frost)}
 }
 function tractor(){
  const green='#59936b',deep='#245545',amber='#eaaa54';
  wheel(50,20,7.3,amber,true);wheel(13,22,13,amber,true);
  box(3,0,7,47,24,7,iron,ink,rim);
  box(2,0,13,28,24,12,green,deep,green);
  draw([[2,0,24],[6,1,43],[24,1,43],[30,0,24]],green);
  draw([[4,0,25],[7,1,41],[13,1,41],[13,0,25]],glass);
  draw([[15,0,25],[15,1,41],[23,1,41],[28,0,25]],glass);
  line([[7,0,28],[11,1,40]],light,2);
  windscreen(30,24,24,24,43);
  box(4,-1,42,22,26,2,green,deep,snow);
  box(30,3,10,24,18,12,green,deep,snow);
  side(31,3,11,15,6,iron);
  for(const x of [33,36,39,42])line([[x,3,12],[x,3,16]],rim,.95);
  end(54,4,11,16,10,ink);
  for(const y of [6,9,12,15,18])line([[54,y,12],[54,y,19]],rim,1.1);
  for(const y of [3,17])end(54,y,18,4,4,gold);
  // Vertical exhaust and contrasting deep-tread drive wheels.
  const exhaust=[[42,8,22],[42,8,40],[44,8,42]];
  line(exhaust,ink,4.2);line(exhaust,rim,1.55);
  line([[42,8,26],[42,8,35]],iron,3);
  wheel(50,.5,7.3,amber,true);arch(50,.5,7.3,frost);
  wheel(13,-3,13,amber,true);
  line([[0,-3,21],[5,-3,27],[20,-3,27],[28,-3,20]],ink,5);
  line([[0,-3,21],[5,-3,27],[20,-3,27],[28,-3,20]],green,3.2);
  line([[2,-3,24],[5,-3,27],[20,-3,27],[24,-3,23]],snow,1.65);
 }
 function prisonBus(){
  const blue='#617f98',blueShade='#394e6a';
  wheel(85,24,8.5);
  box(1,0,6,92,27,6,iron,ink,rim);
  box(0,0,9,83,27,28,blue,blueShade,iron);
  side(1,0,14,3,4,rust);
  for(const z of [12,19])line([[1,0,z],[83,0,z]],iron,2);
  side(3,0,20,61,15,iron);
  for(let i=0;i<6;i++){
   const x=4+i*10;
   side(x,0,21,9,13,i===4?glass:light);
   if(i===4)draw([[x,0,33],[x+3,0,28],[x+7,0,30],[x+9,0,24],[x+9,0,34],[x,0,34]],frost,null);
   else line([[x+2,0,22],[x+5,0,33]],frost,1.6);
   line([[x,0,27],[x+9,0,27]],iron,1.1);
  }
  // Passenger door, prison grilles and a vertically divided front screen.
  side(66,0,9,14,26,iron);
  for(const x of [67,73.5])side(x,0,12,5.5,21,glass);
  end(83,1,21,25,14,glass,ink,1.7);
  for(const y of [3,16])line([[83,y,23],[83,y+5,34]],light,2.4);
  line([[83,13.5,21],[83,13.5,35]],blue,2);
  box(82,1,9,14,25,11,blue,blueShade,frost);
  grille(96,27,11,blueShade);
  box(-1,-1,37,85,29,2.5,blueShade,iron,snow);
  draw([[0,4,39.5],[8,2,39.5],[30,3,39.5],[52,1,39.5],[75,2,39.5],[80,0,39.5],[0,0,39.5]],frost,null);
  for(const y of [1,22])end(84,y,35,4,3,rust);
  for(const x of [16,85]){arch(x,-1,8.5,blueShade);wheel(x,-1,8.5,rim)}
 }
 if(kind==='sedan')sedan();
 else if(kind==='tractor')tractor();
 else if(kind==='bus')prisonBus();
 else pickup(kind==='railTruck');
 if(['m4-9100','m10-9007','m10-422','m10-437','m10-465','m10-456','m10-376','m12-281'].includes(id)||id==='m4-9007' ){
  draw([[48,0,16],[50,4,20],[56,7,17],[60,14,20],[64,17,14],[64,0,13],[58,0,16],[53,0,14]],iron);
  draw([[48,0,16],[50,4,20],[56,7,17],[60,14,20],[64,17,14],[56,11,15],[53,5,17]],frost,null);
  line([[62,1,7],[59,9,10],[66,20,5],[65,24,7]],rim,2);
  line([[41,8,24],[44,12,21],[46,7,18]],snow,.8);
  line([[42,16,23],[44,12,21],[47,17,17]],frost,.8);
 }
 if(['m5-357','m5-9000','m10-9001'].includes(id)){
  draw([[55,1,20],[59,6,23],[66,10,19],[70,16,20],[70,8,12],[66,0,14],[61,1,16]],shade);
  draw([[56,1,20],[59,6,23],[66,10,19],[70,16,20],[65,12,16],[60,8,19]],frost,null);
  line([[49,7,28],[51,13,24],[53,10,21]],snow,.9);
  line([[50,17,26],[51,13,24],[53,17,20]],frost,.9);
 }
 if(id==='m4-9007'){
  // A drift curls up around the front tyre and the buried bumper.
  draw([[11,-4,1],[29,-3,6],[41,-2,7],[51,-1,12],[64,0,14],[64,18,11],[69,22,6],[74,17,0],[69,0,0],[53,-8,0],[34,-6,0]],'#9bc4ce',iron,.85);
  draw([[11,-4,1],[29,-3,6],[41,-2,7],[51,-1,12],[64,0,14],[64,18,11],[69,22,6],[67,13,7],[64,6,9],[60,0,10],[55,-4,8],[39,-5,4],[32,-5,4]],'#e4f6ed',null);
  line([[37,-2,7],[44,-2,8],[52,-1,13],[60,-1,14],[64,1,14],[64,14,12]],snow,1.5);
 }
 if(id==='m9-208'){
  for(const y of [0,25]){
   const rack=[[2,y,17],[2,y,37],[34,y,37],[34,y,17]];
   line(rack,ink,3.8);line(rack,rim,1.8);
  }
  for(const x of [2,34]){line([[x,0,37],[x,25,37]],ink,3.8);line([[x,0,37],[x,25,37]],rim,1.8)}
 }
 if(ice){
  // The grille and front tyre are below the crust. The rear bed stays open.
  function floe(pts,fill,outline,weight){
   const path=new Path2D();
   pts.forEach(([u,v],i)=>{
    left=Math.min(left,u);right=Math.max(right,u);bottom=Math.max(bottom,v);
    if(i)path.lineTo(u,v);else path.moveTo(u,v);
   });
   if(fill)path.closePath();
   layers.push([path,fill,outline,weight]);
  }
  floe([[0,9],[15,5],[19,7],[28,4],[33,5],[43,2],[50,5],[47,12],[37,18],[17,19],[7,15]],'#5998af','#27566a',1.2);
  floe([[0,9],[15,5],[19,7],[28,4],[33,5],[43,2],[50,5],[35,9],[22,10],[14,13]],'#9bcfda',null);
  floe([[0,9],[15,5],[19,7],[28,4],[33,5],[43,2],[50,5]],null,'#e1faf5',1.6);
  floe([[13,7],[18,1],[27,6],[19,9]],frost,iron,.8);
  floe([[25,6],[37,2],[42,6],[33,9]],snow,iron,.9);
  floe([[8,14],[16,12],[23,14],[40,11]],null,'#bcf5fc',1.3);
  floe([[27,17],[36,14],[41,14]],null,'#80c4d6',1.2);
  // Crop the buried geometry, including the part behind the crushed lip.
  bottom=19;
 }
 const pad=3,scale=4,c=surface(Math.ceil((right-left+2*pad)*scale),Math.ceil((bottom-top+2*pad)*scale));
 const g=c.getContext('2d');
 if(key==='lodgeTruck'||key==='bridgeSedan'||key==='collisionSedan'){g.translate(c.width,0);g.scale(-1,1)}
 g.scale(scale,scale);g.translate(pad-left,pad-top);g.lineJoin=g.lineCap='round';
 g.strokeStyle=ink;g.lineWidth=4;
 for(const [d,fill] of layers)if(fill)g.stroke(d);
 for(const [d,fill,edge,width] of layers){
  if(fill){g.fillStyle=fill;g.fill(d)}
  if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke(d)}
 }
 cache.set(key,c);
 return c;
}

