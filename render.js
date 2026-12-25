'use strict';
// A single bounded terrain sheet plus a sharp crop when zoomed in.
// UI, routes, filters, bearings and hit testing remain live while panning.
let previousSheet=null,basemap=null,sharp=null,miniLayer=null;
const surface=(a,b)=>{
 const c=document.createElement('canvas');
 c.width=Math.ceil(a);c.height=Math.ceil(b);return c;
};
function releaseLayer(layer){
 if(layer?.c?.close)layer.c.close();
 else if(layer?.c)layer.c.width=layer.c.height=1;
}
// Reuse the same geography and drawing routines in both builds. A worker
// receives only the public map geometry. It never has the journal or DOM.
let painter=null,painterDisabled=false,painting=false,painterTimer=0;
function stopPainter(){
 clearTimeout(painterTimer);painter?.terminate();painter=null;
 painterDisabled=true;painting=false;frame();
}
function requestCrop(job){
 if(painterDisabled||typeof OffscreenCanvas==='undefined'||typeof Worker==='undefined')return false;
 if(painting)return true;
 try{
  if(!painter){
   const code=[path,fill,line,circle,font,words,forest,paintLand,roundedSurvey,buildSurvey,
    shadeCliffs,rng,mountain,coastline,paintOcean,relief,settlement,inFrame,overland].join('\n');
   const defs=`'use strict';
let ctx,w,h,cx,cy,z,day,lang,small,terrain,landforms,survey,K,A,byRegion;
const clamp=${clamp},mobile=()=>small,t=(a,b)=>lang?b:a;
const viewSize=()=>[w,h],surface=(a,b)=>new OffscreenCanvas(Math.ceil(a),Math.ceil(b));
const geom=new Map(),woods={},ridgesByRegion={},shell={},tinyAreas={},topo={},hamlets={};
const coast=coastline();
self.onmessage=({data})=>{
 if(data.init){
  ({landforms,survey,K,A,byRegion}=data);terrain=buildSurvey();return;
 }
 const {x,y,a,b,resolution,world,k}=data;
 ({day,lang,small}=data);z=resolution;
 const c=surface(a*z,b*z);w=c.width;h=c.height;cx=x+a/2;cy=y+b/2;
 ctx=c.getContext('2d');ctx.lineJoin='round';ctx.lineCap='round';
 ctx.setTransform(z,0,0,z,-x*z,-y*z);
 if(world){
  paintOcean();
  for(const n of K)if(inFrame(...A.boxes[n],100))overland(n);
 }else paintLand(k);
 const image=c.transferToImageBitmap();
 self.postMessage({...data,c:image},[image]);
};`;
   const src=URL.createObjectURL(new Blob([defs,'\n',code],{type:'text/javascript'}));
   try{painter=new Worker(src)}finally{URL.revokeObjectURL(src)}
   painter.onerror=e=>{e.preventDefault();stopPainter()};
   painter.onmessage=({data})=>{
    clearTimeout(painterTimer);painting=false;
    if(data.key===basemap?.key){
     releaseLayer(sharp);sharp=data;
    }else releaseLayer(data);
    frame();
   };
   const points=Object.fromEntries(K.map(k=>[k,byRegion[k].map(({x,y,id,j})=>({x,y,id,j}))]));
   painter.postMessage({init:true,K,A:{boxes:A.boxes,hits:A.hits},byRegion:points,landforms,survey});
  }
  painting=true;painterTimer=setTimeout(stopPainter,6000);
  painter.postMessage(job);return true;
 }catch{stopPainter();return false}
}
function bake(world,bounds,resolution,detail,key){
 const [x,y,a,b]=bounds;
 const c=surface(a*resolution,b*resolution);
 const state=[ctx,w,h,z,cx,cy,turns];
 try{
  ctx=c.getContext('2d');ctx.lineJoin='round';ctx.lineCap='round';
  ctx.setTransform(resolution,0,0,resolution,-x*resolution,-y*resolution);
  w=c.width;h=c.height;z=resolution;cx=x+a/2;cy=y+b/2;turns=0;angleCache={key:world?'world':region,turns:0,deg:0,c:1,s:0,rad:0};
  if(world){
   paintOcean();
   for(const k of K)if(inFrame(...A.boxes[k],100))overland(k);
  }else paintLand(region);
 }finally{[ctx,w,h,z,cx,cy,turns]=state;angleCache={}}
 return {key,c,resolution,x,y,a,b};
}
// Once the scale settles, scrolling a rotated sheet needs just a blit.
// Never resample a previous frame. Draw the original sheet at each refill.
let panBuffer=null,lastRasterZ=0,steadyFrames=0;
function blitLayer(layer){
 const ww=layer.c.width/layer.resolution,hh=layer.c.height/layer.resolution;
 const {rad,s}=orientation();
 if(!moving||mobile()||Math.abs(s)<.01||w*h<1050000){
  if(panBuffer){releaseLayer(panBuffer);panBuffer=null}
  steadyFrames=0;lastRasterZ=z;
  ctx.drawImage(layer.c,layer.x,layer.y,ww,hh);return;
 }
 if(z!==lastRasterZ){lastRasterZ=z;steadyFrames=0}
 if(++steadyFrames<3){ctx.drawImage(layer.c,layer.x,layer.y,ww,hh);return}
 const a=Math.round(w*px),b=Math.round(h*px),pad=165;
 const [x,y]=panBuffer?rotate((panBuffer.cx-cx)*z*px,(panBuffer.cy-cy)*z*px):[0,0];
 if(!panBuffer||panBuffer.src!==layer.c||panBuffer.rad!==rad||panBuffer.z!==z||panBuffer.px!==px||
   panBuffer.a!==a||panBuffer.b!==b||Math.abs(x)>pad-1||Math.abs(y)>pad-1){
  const c=panBuffer?.c||surface(a+pad*2,b+pad*2);
  if(c.width!==a+pad*2||c.height!==b+pad*2){c.width=a+pad*2;c.height=b+pad*2}
  const g=c.getContext('2d');
  g.resetTransform();g.clearRect(0,0,c.width,c.height);g.translate(w*px/2+pad,h*px/2+pad);
  g.rotate(rad);g.scale(px*z,px*z);g.translate(-cx,-cy);g.drawImage(layer.c,layer.x,layer.y,ww,hh);
  panBuffer={src:layer.c,rad,z,px,a,b,cx,cy,c};
 }
 const [dx,dy]=rotate((panBuffer.cx-cx)*z*px,(panBuffer.cy-cy)*z*px);
 ctx.save();ctx.resetTransform();ctx.drawImage(panBuffer.c,Math.round(dx)-pad,Math.round(dy)-pad);ctx.restore();
}
function landscape(){
 const large=mode==='world',s=mobile();
 const key=[large?'o'+lang:region,day,s].join(':');
 if(!basemap||key!==basemap.key){
  releaseLayer(sharp);sharp=null;
  const reuse=!s&&previousSheet?.key===key?previousSheet:null;
  if(!reuse)releaseLayer(previousSheet);
  previousSheet=s?null:basemap;
  if(s)releaseLayer(basemap);
  const [x,y,a,b]=targetBox(),mx=large?2750:340,my=large?2500:340;
  const rect=[x-mx,y-my,a+2*mx,b+2*my];
  const mult=Math.min(Math.sqrt((s?2100000:3200000)/(rect[2]*rect[3])),(s?2070:2670)/Math.max(rect[2],rect[3]),large?.075:.95);
  basemap=reuse||bake(large,rect,mult,false,key);
 }
 const ratio=z*px/basemap.resolution;
 const [vw,vh]=viewSize();
 const scale=Math.min(z*px,3300*z/Math.max(vw,vh),Math.sqrt(3000000/(vw*vh))*z);
 const inside=sharp&&sharp.key===key&&Math.abs(cx-sharp.x-sharp.a/2)+vw*.5/z<=sharp.a/2&&Math.abs(cy-sharp.y-sharp.b/2)+vh*.5/z<=sharp.b/2;
 if(ratio>1.17&&!moving&&(!inside||scale/sharp.resolution>1.22||scale/sharp.resolution<.7)){
  const a=vw*1.16/z,b=vh*1.16/z;
  if(!requestCrop({key,k:region,world:large,x:cx-a/2,y:cy-b/2,a,b,resolution:scale,day,lang,small:s})){
   releaseLayer(sharp);
   sharp=bake(large,[cx-a/2,cy-b/2,a,b],scale,true,key);
  }
 }

 if(large){
  ctx.fillStyle=day?'#76aebc':'#143a4b';
  ctx.fillRect(cx-vw/(2*z)-5,cy-vh/(2*z)-5,vw/z+10,vh/z+10);
 }
 if(ratio>1.17&&sharp&&(inside&&scale/sharp.resolution>.6||!moving&&!painting))blitLayer(sharp);
 else blitLayer(basemap);
 if(large){
  connections();
  if(z>.15)for(const k of K)if(inFrame(...A.boxes[k]))siteIndex(k);
 }else siteIndex(region);
 graticule();
}
function mini(){
 preview.hidden=!!footpath||mode==='world'||mobile()||w<650||h<645;
 if(preview.hidden)return;
 const m=preview.getContext('2d'),[x,y,a,b]=targetBox(),s=Math.min(298/a,182/b),x0=160-a*s/2,y0=101-b*s/2;
 if(miniLayer?.region!==region){
  const c=surface(320,202),brush=c.getContext('2d');
  brush.fillStyle='#0f232d';brush.fillRect(0,0,320,202);
  brush.setTransform(s,0,0,s,x0,y0);
  const src=terrain[region];
  for(let i=0;i<2;i++)if(src[i]){brush.fillStyle=i?'#3e94a6':'#517469';brush.fill(src[i],'evenodd')}
  for(let i=2;i<5;i++)if(src[i]){brush.strokeStyle=['','','#4ba9ac','#f9bd88','#dfede3'][i];brush.lineWidth=1.6/s;brush.stroke(src[i])}
  miniLayer={region,c};
 }
 m.setTransform(1,0,0,1,0,0);m.drawImage(miniLayer.c,0,0);m.strokeStyle='#ffbb78';m.lineWidth=3;
 m.save();m.beginPath();m.rect(3,3,314,196);m.clip();m.beginPath();
 for(const [u,v] of [[0,0],[w,0],[w,h],[0,h]]){
  const [a,b]=pointAt(u,v);m.lineTo(x0+(a-x)*s,y0+(b-y)*s);
 }
 m.closePath();m.fillStyle='#8de8d821';m.fill();m.stroke();m.restore();
}
const cacheTotals={};
function noFiltersCount(k){
 const lv=run().level>=3?1:0;
 const num=cacheTotals[k]??=byRegion[k].reduce(([total,hard],p)=>p.j?[total+1,hard+(hardExclusions.has(p.j)?0:1)]:[total,hard],[0,0]);
 return num[lv];
}


// Blend map sheet boundaries into the surrounding Pacific. Keep all survey
// coordinates intact, including the shoreline all the way to the sheet edge.
function overland(k){
 if(![4,6,12,19,23].includes(k)){paintLand(k,true);return}
 const [x,y,a,b]=A.boxes[k];
 const scale=Math.min(z,1800/Math.max(a,b)),layer=surface(a*scale+2,b*scale+2),base=ctx;
 try{
  ctx=layer.getContext('2d');ctx.lineJoin='round';ctx.lineCap='round';
  ctx.setTransform(scale,0,0,scale,1-x*scale,1-y*scale);
  paintLand(k,true);
  ctx.resetTransform();ctx.globalCompositeOperation='destination-in';
  for(const [u,v] of [[layer.width,0],[0,layer.height]]){
   const fade=ctx.createLinearGradient(0,0,u,v);
   fade.addColorStop(0,'#0000');fade.addColorStop(.08,'black');
   fade.addColorStop(.92,'black');fade.addColorStop(1,'#0000');
   ctx.fillStyle=fade;ctx.fillRect(0,0,layer.width,layer.height);
  }
  base.drawImage(layer,x-1/scale,y-1/scale,layer.width/scale,layer.height/scale);
 }finally{ctx=base;layer.width=layer.height=1}
}
