
'use strict';
// The same map art is used at overview, detail and worker resolutions.
// Stroke widths are drawing units. Only labels and hit areas use CSS pixels.
function annaLayer(k){
 const a=annaGrid[k],[x,y]=a.box;
 const matrix=new DOMMatrix().translate(30500-x,2130-y).scale(2);
 const local=v=>{if(!v)return null;const p=new Path2D();p.addPath(new Path2D(v),matrix);return p};
 const outer=local(a.shape),water=local(a.water),rail=local(a.rail+a.sidings);
 const free=new Path2D();free.rect(-80,-80,a.box[2]+160,a.box[3]+160);
 // Internal section seams are index boundaries, never shorelines.
 const outline=[19,30,29,28,27,26].map((n,i)=>i?'L'+annaGrid[n].coast.slice(1):annaGrid[n].coast).join('')+'Z';
 return [outer,water,rail,null,[],free,local(a.walk),local(outline)];
}
function annaFeature(kind,x,y,angle=0){
 ctx.save();ctx.translate(x,y);
 const upright=['hut','shed','church','hangar','depot','tent','tank','ruin','beacon','reeds','bench'].includes(kind);
 ctx.rotate(upright?-(spruceCache.tilt||0):angle);
 const edge=day?'#344d52':'#0b212a',timber=day?'#967558':'#a07754',snow=day?'#eaf1e4':'#c3d6c6';
 const stroke=(d,c,w)=>line(d,c,w);
 const area=(d,c,w=2.5)=>{fill(d,c);if(w)line(d,edge,w)};
 const rect=(x,y,w,h,c,b=0)=>{
  ctx.fillStyle=c;ctx.fillRect(x,y,w,h);
  if(b){ctx.strokeStyle=edge;ctx.lineWidth=b;ctx.strokeRect(x,y,w,h)}
 };
 function roof(u,v,width,height,rust=false){
  const x=u-width/2,y=v-height/2;
  rect(x+7,y+11,width+4,height+2,'#061b2875');
  rect(x+2,y+7,width-4,height,timber,2);
  rect(x,y,width,height,rust?'#b6704d':'#8caca9',2.8);
  rect(x+2,y+1,width-4,height/2,rust?'#e19d6b':snow);
  rect(x,y+height/2-1,width,2,'#496061');
  rect(x+width*.73,y+height*.14,7,9,'#69432f',1.8);
  for(let px=x+6;px<x+width-10;px+=14)rect(px,y+height+1,7,4,'#ffdea2',1);
  rect(x+width*.46,y+height,8,7,'#40352d');
 }
 function bents(lift){
  rect(-63,-14,126,37,'#0d202689');
  rect(-63,-19,126,38,timber,3);
  for(let i=-60;i<=58;i+=7)rect(i,-18,3,36,'#dbc19b');
  for(const a of [-1,1]){
   rect(-66,a*16-3,132,5,lift?'#b34a36':'#764832',1.6);
   for(let i=-60;i<=60;i+=24)rect(i-3,a*17-4,6,9,lift?'#ee8f5d':'#efc892',1.5);
  }
  if(lift)for(const x of [-47,47]){
   rect(x-5,-24,10,48,'#df8d55',2);
   stroke('M'+(x-2)+' -22v44',edge,2);
  }
 }
 switch(kind){
 case 'hut':roof(0,0,66,43);roof(-15,25,26,16,true);break;
 case 'church':roof(0,0,70,37);roof(18,-21,23,26);stroke('M18 -17v-34m-8 9h16',edge,4);break;
 case 'shed':roof(0,0,36,23,true);break;
 case 'depot':roof(0,0,105,54,true);roof(-25,29,53,24);rect(14,32,28,18,timber,2);break;
 case 'hangar':roof(0,-16,130,38,true);rect(-64,1,128,29,'#253337',3);rect(-60,28,129,8,timber,2);break;
 case 'ruin':
  stroke('M-42 26V-26H24M42 -17V26H4M-14 26H-42M-36 19L-5 -18M8 16L26 -5',edge,10);
  stroke('M-42 26V-26H24M42 -17V26H4M-14 26H-42M-36 19L-5 -18M8 16L26 -5','#c6966b',5);break;
 case 'tank':
  rect(-18,-16,38,47,'#12283265');
  for(const x of [-14,12])rect(x,-15,5,45,timber,2);
  area('M-21 -10V12Q0 24 21 12V-10Z','#9a5e3a');
  area('M-22 -10C-22 -34 22 -34 22 -10C22 8 -22 8 -22 -10Z',snow);
  stroke('M-20 1Q0 12 20 1M-20 7Q0 18 20 7',edge,2);break;
 case 'engine':
 case 'car':
 case 'wreck':{
  const c=kind==='car'?'#ad523d':kind==='wreck'?'#936553':'#26363a';
  rect(-25,-8,55,26,'#0b192c80');rect(-27,-11,54,22,c,2.4);
  rect(-23,-8,46,5,kind==='engine'?'#7b8b89':'#da9363');
  if(kind==='engine'){
   rect(-32,-14,22,28,'#b04432',2);rect(23,-10,8,20,'#ce8644',1);
   circle(11,0,6,'#262d32',snow,2);
  }else if(kind==='wreck')stroke('M-21 -9L-4 9L4 -9L19 9',edge,4);
  else for(const i of [-17,0,17])rect(i,-11,2,22,'#674537');
  break;
 }
 case 'yard':rect(-34,-3,68,10,timber,2);for(let i=-31;i<34;i+=6)rect(i,-2,2,8,'#dfb483');break;
 case 'bridge':bents(false);break;
 case 'lift':bents(true);break;
 case 'board':
  rect(-45,-8,90,19,'#13212796');
  for(const u of [-7,6])rect(-49,u,99,4,timber,2);
  for(let i=-47;i<=47;i+=7)rect(i,-10,5.5,20,'#e2bd82',.9);
  break;
 case 'wharf':rect(-16,-32,45,75,timber,2);rect(-47,22,76,15,'#c7a775',2);break;
 case 'arch':
 case 'sealed':
 case 'mouth':
  area('M-33 12L-32 -5 -21 -24 -2 -32 21 -20 31 1 32 12Z',day?'#697c79':'#52646b');
  area('M-21 11Q-21 -17 0 -18Q21 -18 21 11Z','#0a1c24',2);
  stroke('M-32 0L-19 -22 -2 -28 16 -20 30 -1',snow,3.8);
  if(kind!=='mouth')stroke('M-22 16V-12H22V16M-28 -13H28',timber,6);
  if(kind==='sealed')stroke('M-22 12L21 -11M20 12L-21 -12','#d7a47c',4);
  break;
 case 'gate':case 'switch':case 'barrier':
  rect(-21,-3,41,7,kind==='barrier'?'#d36d47':'#edd29b',1.4);
  for(const x of [-21,16])rect(x,-12,6,25,'#e0cba3',1.4);
  break;
 case 'rope':
  stroke('M-26 13L-18 -9 0 -15 12 1 27 -3','#172c31',9);
  stroke('M-26 13L-18 -9 0 -15 12 1 27 -3','#e09858',5);break;
 case 'tent':area('M-26 13L-8 -17H14L26 13Z','#cd9552');area('M-26 13L-8 -17 3 13Z',snow);break;
 case 'bench':rect(-22,-7,44,15,timber,2.3);rect(-13,-12,7,13,snow,1.3);rect(-19,8,6,6,edge);rect(14,8,6,6,edge);break;
 case 'beacon':circle(0,0,23,snow,edge,2);circle(0,0,16,'#a14839',edge,2);circle(0,0,8,'#fee39a',edge,2);break;
 case 'cascade':case 'falls':
  for(const [u,v] of kind==='cascade'?[[0,-46],[-30,0],[30,3]]:[[0,0]]){
   ctx.save();ctx.translate(u,v);
   stroke('M-35 -19Q0 -32 35 -19','#132731',13);
   area('M-21 -20Q0 -27 21 -20L28 21Q0 14 -28 21Z','#4daac1',1.6);
   for(const i of [-16,-7,4,13])stroke('M'+i+' -19l3 36','#a7edeb',3);
   stroke('M-29 17Q-21 9 -14 17T1 17T16 17T31 17','#d0f9f8',6);
   ctx.restore();
  }break;
 case 'ice':stroke('M-24 -4l13 6 12 -5 9 10 14 -2','#bce3d6',2);break;
 case 'reeds':for(let i=-23;i<24;i+=4)stroke('M'+i+' 11l-2 -'+(14+Math.abs(i)%10),'#c4ab70',2.3);break;
 }
 ctx.restore();
}
function annaRidges(k,rand=rng(k*871+9)){
 const a=annaGrid[k];
 const heights=[];
 for(const [u,v,l,b,ang] of a.rocks){
  const ridge=new Path2D();
  for(let i=0;i<42;i++){
   const t=i*Math.PI/21,r=1+.101*Math.sin(5*t)+rand()*.16;
   const h=Math.cos(t)*l*r,j=Math.sin(t)*b*r;
   const U=u+h*Math.cos(ang)-j*Math.sin(ang),V=v+j*Math.cos(ang)+h*Math.sin(ang);
   if(i)ridge.lineTo(U,V);else ridge.moveTo(U,V);
  }
  ridge.closePath();heights.push(ridge);
 }
 return heights;
}
function paintAnnaLand(k,overview,plate=false){
 const a=annaGrid[k],rand=rng(k*871+9),scale=z*2,px=1/scale;
 const hill=day?'#8aa29a':'#263f45',rim=day?'#728c85':'#648684';
 const land=path(a.shape),lake=path(a.water),rails=path(a.rail+a.sidings);
 const named=a.points.concat(a.exits);
 ctx.save();ctx.translate(30500,2130);ctx.scale(2,2);
 const [gx,gy,gw,gh]=a.box,x=(gx-30500)/2,y=(gy-2130)/2;
 const bw=gw/2,bh=gh/2;
 if(a.coast&&!plate){
  const seaLine=path(a.coast);
  const c=day?'#8fbeba':'#163b47';
  for(const s of overview?[56,24]:[235,178,132,88,50,24]){
   line(seaLine,day?'#527f896b':'#64929969',s+px*1.25);
   line(seaLine,c,s);
  }
 }
 const grad=ctx.createLinearGradient(x,y,x+bw*.48,y+bh);
 grad.addColorStop(0,day?'#e4f0dc':'#3e6260');grad.addColorStop(.58,day?'#d2e7d4':'#305352');grad.addColorStop(1,day?'#e6f0dd':'#29494c');
 if(!plate){
  fill(land,grad);
  // A soft keyline prevents raster cracks without drawing political borders.
  line(land,overview?grad:rim,(overview?.89:1.3)*px);
 }
 ctx.save();ctx.clip(land);
 if(!plate)for(const d of [92,52,21]){
  const coast=overview?a.coast:land;
  if(coast)line(coast,day?'#5c79751f':'#0d253224',d);
 }
 if(!plate&&!overview)line(land,day?'#5c79754d':'#97b6aa51',38,[px*.8,px*5.5]);
 // Separate bands of rock with hachures. Decorative elements stop at water,
 // railway clearances and entrances. There is no footpath generator.
 const heights=annaRidges(k,rand);
 const wipe=new Path2D();wipe.rect(x,y,bw,bh);wipe.addPath(lake);
 ctx.save();ctx.clip(wipe,'evenodd');
 for(const [index,d] of heights.entries()){
  if(overview){
   // Directional shading follows the island's own coastal rock outlines.
   const [u,v,l,b,ang]=a.rocks[index];
   const r=Math.min(l,b),offset=Math.max(9,r*.23);
   ctx.save();ctx.translate(offset*.7,offset);
   fill(d,day?'#47575249':'#0c202a8a');ctx.restore();
   const slope=ctx.createLinearGradient(u-l*.56,v-b*.78,u+l*.5,v+b*.85);
   const colors=day?['#ecf2df','#b3c2b9','#95a7a5','#829997']:['#748b88','#577676','#345058','#253d46'];
   colors.forEach((v,i)=>slope.addColorStop(i/3,v));
   fill(d,slope);line(d,day?'#607674':'#223d43',4);
   ctx.save();ctx.clip(d);
   line(d,day?'#283e4833':'#0f233e55',r*.62);
   line(d,day?'#f4f4dc86':'#b4d7cd66',r*.32,[2.7,6.6]);
   ctx.translate(0,-offset*.45);line(d,day?'#667b7c':'#2e5054',r*.12);
   ctx.translate(0,-offset*.38);line(d,day?'#eef4db':'#86aba7',r*.057);
   ctx.restore();continue;
  }
  if(plate){
   // Directional shading is engraved into the paper. Keep that relief
   // visible through the broken crest and the cool shadow on its foot.
   ctx.save();ctx.clip(d);
   line(d,day?'#3854622c':'#0e242f4a',25);
   line(d,day?'#f8ffed77':'#a0bbbf61',14,[.8,5.1]);
   ctx.restore();continue;
  }
  line(d,day?'#9bb49c60':'#142b3566',88);
  line(d,day?'#bacbb3':'#395355',62);line(d,day?'#99afa0':'#627b76',43);
  line(d,day?'#afbfad':'#273f44',40);
  fill(d,hill);
  line(d,day?'#748482':'#132631',18);
  if(!overview||scale>.29)line(d,day?'#51655f':'#738486',22,[3.2,6]);
  line(d,day?'#667d7b':'#6d8382',2);
 }
 ctx.restore();
 // Build stand silhouettes in a single batch. Coordinates are stable across
 // zoom levels. Canopy positions are symbolic and contain no resource pins.
 if(!plate){
  const probe=surface(2,2).getContext('2d');
  probe.lineWidth=106;probe.lineJoin='round';probe.lineCap='round';
  const shadow=new Path2D(),pines=new Path2D(),tops=new Path2D();
  const tilt=spruceCache.tilt||0,co=Math.cos(tilt),si=Math.sin(tilt);
  const trees=Math.round(bw*bh/1270);
  for(let j=0;j<trees;j++){
   const u=x+rand()*bw,v=y+rand()*bh,s=(6+rand()*7)*(overview?1.38:1);
   if(Math.cos(u/77+v/132)+Math.sin(v/94-u/237)+.52*Math.cos(v/39)<-.41)continue;
   if(!probe.isPointInPath(land,u,v)||probe.isPointInPath(lake,u,v)||probe.isPointInStroke(rails,u,v))continue;
   if(heights.some(p=>probe.isPointInPath(p,u,v))||named.some(p=>(p.x-u)**2+(p.y-v)**2<2700))continue;
   if(a.details.some(([,px,py])=>(px-u)**2+(py-v)**2<2300))continue;
   const U=u*co-v*si,V=u*si+v*co;
   shadow.moveTo(U-s,V+3);shadow.lineTo(U+s*1.48,V+6);shadow.lineTo(U+s*.43,V-s);shadow.closePath();
   pines.moveTo(U-s,V);pines.lineTo(U-s*.44,V-s);pines.lineTo(U-s*.78,V-s*.88);
   pines.lineTo(U,V-s*2.15);pines.lineTo(U+s*.77,V-s*.88);pines.lineTo(U+s*.46,V-s);pines.lineTo(U+s,V);pines.closePath();
   tops.moveTo(U-s*.73,V-s*.94);tops.lineTo(U,V-s*2.15);tops.lineTo(U+s*.4,V-s*1.5);tops.lineTo(U,V-s*1.68);tops.closePath();
  }
  ctx.save();ctx.rotate(-tilt);
  ctx.fillStyle='#061d2338';ctx.fill(shadow);
  ctx.fillStyle=day?'#5a886f':'#183638';ctx.fill(pines);
  ctx.fillStyle=day?'#93b7a3':'#7a9e91';ctx.fill(tops);ctx.restore();
 }
 if(a.water){
  fill(lake,overview?(day?'#96c9d6':'#4291a7'):(day?'#85c3d2':'#207d96'));
  ctx.save();ctx.clip(lake,'evenodd');line(lake,'#71d9ea48',44);line(lake,'#b8f5ff52',17);ctx.restore();
  line(lake,day?'#487b99':'#8fdbdf',Math.max(1.7,px));
 }
 if(!plate&&(!overview||scale>.17)){
  for(const [u,v,l,b] of a.rocks){
   if(Math.max(l,b)>123)mountain(u,v+20,Math.min(l,b)*1.4);
  }
 }
 ctx.lineCap='butt';
 const s=overview?clamp(6.75,.97*px,8*px):clamp(7.5,2.1*px,12*px);
 line(rails,day?'#81918a':'#192e33',s*2.6);
 line(rails,day?'#485859':'#c19d71',s*2.34,[s*.33,s*1.18]);
 line(rails,'#20343d',s*1.42);line(rails,day?'#ab713b':'#f3c284',s*.98);line(rails,'#20343d',s*.46);
 ctx.lineCap='round';
 if(!overview||scale>.105){
  for(const art of a.details)annaFeature(...art);
  for(const p of named)if(!["l754","l753","l769","l770","l800","m31-2"].includes(p.key)&&p.art!=='lift'&&(!plate||!regionalSheets[k].anchors.some(row=>row[0]===p.key)))annaFeature(p.art,p.x,p.y,p.angle);
 }
 ctx.restore();
 if(a.coast)line(a.coast,day?'#507e74':'#82a39b',Math.max(1.1,1.15*px));
 // The closed lift bridge projects a short way beyond the shoreline.
 for(const p of a.points)if(p.art==='lift'&&(!overview||scale>.105))annaFeature(p.art,p.x,p.y,p.angle);
 ctx.restore();
}

