'use strict';
// A single bounded terrain sheet plus a sharp crop when zoomed in.
// UI, routes, filters, bearings and hit testing remain live while panning.
let worldResolution=0;
let previousSheet=null,basemap=null,sharp=null,miniLayer=null;
// Keep at most one previous orientation on desktop. A layer contains only terrain.
// The 4.1 MP ceiling adds at most 15.7 MiB of RGBA pixels, excluding GPU overhead.
let priorTurn=null;
function clearPriorTurn(){
 releaseLayer(priorTurn);priorTurn=null;
}
function canKeepTurn(layer){
 return !mobile()&&!window.matchMedia('(pointer: coarse)').matches&&
        (navigator.deviceMemory??4)>=4&&layer.c.width*layer.c.height<=4100000;
}
function acceptCrop(next){
 if(sharp&&sharp.key===next.key&&sharp.degrees!==next.degrees){
  clearPriorTurn();
  if(canKeepTurn(sharp)){
   priorTurn=sharp;sharp=null;
  }
 }
 releaseLayer(sharp);sharp=next;
}
const terrainKey=(large,small)=>[large?'o'+lang:region,day,small].join(':');
const cropScale=(vw,vh)=>Math.min(z*px,3300*z/Math.max(vw,vh),Math.sqrt(3000000/(vw*vh))*z);
const cropExtra=.16;
// Keep the original map bounds for culling. At oblique angles rasterize only
// the viewport plus the entire allowed pan range projected onto screen axes.
function rasterForView(vw,vh,scale){
 const {rad,c,s}=orientation(),u=Math.abs(c),v=Math.abs(s);
 const width=Math.ceil((w+cropExtra*(u*vw+v*vh))*scale/z)+4;
 const height=Math.ceil((h+cropExtra*(v*vw+u*vh))*scale/z)+4;
 const original=vw*vh*((1+cropExtra)*scale/z)**2;
 if(width*height>=original*.95||Math.max(width,height)>3300*(1+cropExtra))return null;
 return {rad,c,s,width,height};
}
function coversView(layer,key,vw,vh){
 if(!layer||layer.key!==key)return false;
 const dx=cx-layer.x-layer.a/2,dy=cy-layer.y-layer.b/2;
 if(Math.abs(dx)+vw*.5/z>layer.a/2||Math.abs(dy)+vh*.5/z>layer.b/2)return false;
 const r=layer.raster;
 if(!r)return true;
 // A different bearing can fit the map bounds but cross a trimmed corner.
 const angle=orientation().rad-r.rad,u=Math.abs(Math.cos(angle)),v=Math.abs(Math.sin(angle));
 const a=w+overscan*2,b=h+overscan*2;
 return (2*Math.abs(r.c*dx-r.s*dy)+(a*u+b*v)/z)*layer.resolution<=r.width-2&&
        (2*Math.abs(r.s*dx+r.c*dy)+(a*v+b*u)/z)*layer.resolution<=r.height-2;
}
function usableScale(layer,scale){
 return scale>=.7*layer.resolution&&scale<=1.22*layer.resolution;
}
const surface=(a,b)=>{
 const c=document.createElement('canvas');
 c.width=Math.ceil(a);c.height=Math.ceil(b);return c;
};
function releaseLayer(layer){
 if(layer?.c?.close)layer.c.close();
 else if(layer?.c)layer.c.width=layer.c.height=1;
}
// Shared by the worker and synchronous fallback. Keep world visibility tests
// on the old axis-aligned box and apply the rotation only to the bitmap.
function terrainSurface(x,y,a,b,resolution,raster){
 z=resolution;cx=x+a/2;cy=y+b/2;w=Math.ceil(a*z);h=Math.ceil(b*z);
 const c=raster?surface(raster.width,raster.height):surface(w,h);
 ctx=c.getContext('2d');ctx.lineJoin='round';ctx.lineCap='round';
 if(raster){
  ctx.translate(c.width/2,c.height/2);ctx.rotate(raster.rad);
  ctx.scale(z,z);ctx.translate(-cx,-cy);
 }else ctx.setTransform(z,0,0,z,-x*z,-y*z);
 return c;
}
// Reuse the same geography and drawing routines in both builds. A worker
// receives only the public map geometry. It never has the journal or DOM.
let painter=null,painterDisabled=false,painting=false,painterTimer=0;
function stopPainter(redraw=true){
 clearTimeout(painterTimer);painter?.terminate();painter=null;
 painterDisabled=true;painting=false;
 if(redraw&&!moving)frame();
}
function requestCrop(job){
 if(painterDisabled||typeof OffscreenCanvas==='undefined'||typeof Worker==='undefined')return false;
 if(painting)return true;
 try{
  if(!painter){
   const code=[path,fill,line,circle,font,words,forest,lakeBanks,lakeSpruces,lakeForest,lakeRocks,lakeWater,lakeDam,lakeEngravings,paintLakeSheet,civilInk,civilDrawing,regionalLand,regionalWater,overviewWater,plateWater,engraveGrove,annaLayer,annaRidges,annaFeature,paintAnnaLand,paintLand,paintInfrastructure,roundedSurvey,buildSurvey,
    shadeCliffs,rng,mountain,coastline,paintOcean,relief,settlement,inFrame,overland,terrainSurface].join('\n');
   const defs=`'use strict';
let ctx,w,h,cx,cy,z,day,lang,small,terrain,landforms,infrastructure,civilPlates,channelBeds,annaGrid,K,A,byRegion,lakeGrove,regionalSheets;
const spruceCache={};
const clamp=${clamp},mobile=()=>small,t=(a,b)=>lang===2?({"P A C I F I C   O C E A N":"O C É A N O   P A C Í F I C O","F A R   T E R R I T O R Y":"T E R R I T O R I O   L E J A N O","Anna Island":"Isla de Anna","Great Bear Island":"Isla del Gran Oso"}[b]||b):lang?b:a;
const viewSize=()=>[w,h],surface=(a,b)=>new OffscreenCanvas(Math.ceil(a),Math.ceil(b));
const geom=new Map(),woods={},ridgesByRegion={},shell={},tinyAreas={},topo={},hamlets={};
const coast=coastline();
self.onmessage=({data})=>{
 if(data.init){
  ({landforms,infrastructure,civilPlates,channelBeds,annaGrid,K,A,byRegion,lakeGrove,regionalSheets}=data);terrain=buildSurvey();return;
 }
 const {x,y,a,b,resolution,world,k,raster}=data;
 ({day,lang,small}=data);
 const c=terrainSurface(x,y,a,b,resolution,raster);
 if(world){
  paintOcean();
  for(const n of K)if(inFrame(...(annaGrid[n]?.box||A.boxes[n]),100))overland(n);
 }else paintLand(k);
 const image=c.transferToImageBitmap();
 self.postMessage({...data,c:image},[image]);
};`;
   const src=URL.createObjectURL(new Blob([defs,'\n',code],{type:'text/javascript'}));
   try{painter=new Worker(src)}finally{URL.revokeObjectURL(src)}
   painter.onerror=e=>{e.preventDefault();stopPainter()};
   painter.onmessage=({data})=>{
    clearTimeout(painterTimer);painting=false;
    const [vw,vh]=viewSize(),scale=cropScale(vw,vh);
    const current=data.key===basemap?.key&&data.key===terrainKey(mode==='world',mobile());
    const fitsNow=layer=>coversView(layer,data.key,vw,vh)&&usableScale(layer,scale);
    if(current&&fitsNow(data)&&!fitsNow(sharp)){
     acceptCrop(data);
    }else if(current&&!priorTurn&&sharp&&sharp.degrees!==data.degrees&&canKeepTurn(data)){
     // Turned back before this crop finished. Never evict either useful layer.
     priorTurn=data;
    }else releaseLayer(data);
    // The gesture already has a pending frame or a settle timer. A worker
    // reply must not restart that timer and postpone the full detail view.
    if(!moving)frame();
   };
   const points=Object.fromEntries(K.map(k=>[k,byRegion[k].map(({x,y,id,j,sheetSite})=>({x,y,id,j,sheetSite}))]));
   const inks=Object.fromEntries(Object.entries(regionalSheets).map(([k,{grove,tone,anchors}])=>[k,{grove,tone,anchors}]));
   painter.postMessage({init:true,K,A:{boxes:A.boxes,hits:A.hits},byRegion:points,landforms,infrastructure,civilPlates,channelBeds,annaGrid,lakeGrove,regionalSheets:inks});
  }
  painting=true;painterTimer=setTimeout(stopPainter,6000);
  painter.postMessage(job);return true;
 }catch{stopPainter(false);return false} // The caller paints synchronously.
}
function bake(world,bounds,resolution,detail,key,raster=null){
 const [x,y,a,b]=bounds;
 const state=[ctx,w,h,z,cx,cy,turns];
 let c;
 try{
  c=terrainSurface(x,y,a,b,resolution,raster);
  turns=0;angleCache={key:world?'world':region,turns:0,deg:0,c:1,s:0,rad:0};
  if(world){
   paintOcean();
   for(const k of K)if(inFrame(...worldBox(k),100))overland(k);
  }else paintLand(region);
 }finally{[ctx,w,h,z,cx,cy,turns]=state;angleCache={}}
 return {key,c,resolution,x,y,a,b,raster};
}
function blitLayer(layer){
 const a=layer.c.width/layer.resolution,b=layer.c.height/layer.resolution;
 if(!layer.raster){ctx.drawImage(layer.c,layer.x,layer.y,a,b);return}
 ctx.save();ctx.translate(layer.x+layer.a/2,layer.y+layer.b/2);ctx.rotate(-layer.raster.rad);
 ctx.drawImage(layer.c,-a/2,-b/2,a,b);ctx.restore();
}
function landscape(){
 const large=mode==='world',s=mobile();
 const key=terrainKey(large,s);
 if(!basemap||key!==basemap.key){
  clearPriorTurn();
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
 const scale=cropScale(vw,vh);
 // At oblique angles the crop pixel budget can make a new raster less
 // detailed than the existing regional map. Keep the higher resolution
 // and retain the previous crop for a return turn or a deeper zoom.
 const needsCrop=ratio>1.17&&(large||scale>basemap.resolution);
 let inside=coversView(sharp,key,vw,vh);
 if(needsCrop&&!moving&&(!inside||!usableScale(sharp,scale))){
  if(coversView(priorTurn,key,vw,vh)&&usableScale(priorTurn,scale)){
   [sharp,priorTurn]=[priorTurn,sharp];inside=true;
   if(!canKeepTurn(priorTurn))clearPriorTurn();
  }else if(!painting){
   const a=vw*(1+cropExtra)/z,b=vh*(1+cropExtra)/z,degrees=orientation().deg;
   const raster=rasterForView(vw,vh,scale);
   if(sharp&&sharp.degrees!==degrees)clearPriorTurn();
   if(!requestCrop({key,k:region,world:large,x:cx-a/2,y:cy-b/2,a,b,resolution:scale,day,lang,small:s,degrees,raster})){
    acceptCrop({...bake(large,[cx-a/2,cy-b/2,a,b],scale,true,key,raster),degrees});
    inside=true;
   }
  }
 }

 if(large){
  // Extend the same ocean gradient beyond the raster when the world turns.
  const ocean=ctx.createLinearGradient(0,0,0,15200);
  ocean.addColorStop(0,day?'#98c6ce':'#102e3e');ocean.addColorStop(1,day?'#76aebc':'#143a4b');
  ctx.fillStyle=ocean;ctx.fillRect(cx-vw/(2*z)-5,cy-vh/(2*z)-5,vw/z+10,vh/z+10);
 }
 const layer=needsCrop&&sharp&&(inside&&scale/sharp.resolution>.6||!moving&&!painting)?sharp:basemap;
 const lake=lakeLocal(),regional=regionalLocal();
 if(lake||regional){
  ctx.save();
  if(!moving&&z*px<.32)ctx.imageSmoothingQuality='high';
  if(lake)lakeUnderlay();else regionalUnderlay();
 }
 blitLayer(layer);
 if(lake||regional)ctx.restore();
 if(large){
  if(!overscan)worldResolution=layer.resolution;
  connections();
 }else siteIndex(region);
 if(lake)lakeTrailwork();else if(regional)civilTrails(region);
 if(lake||regional)lakeNeatline(region);else graticule();
}
function mini(){
 const hide=mode==='world'||mobile()||w<650||h<645;
 if(preview.hidden!==hide)preview.hidden=hide;
 if(preview.hidden)return;
 const m=preview.getContext('2d'),[x,y,a,b]=targetBox(),s=Math.min(298/a,182/b),x0=160-a*s/2,y0=101-b*s/2;
 if(miniLayer?.region!==region||(lakeLocal()||regionalLocal())&&miniLayer.day!==day){
  const c=surface(320,202),brush=c.getContext('2d');
  brush.fillStyle='#0f232d';brush.fillRect(0,0,320,202);
  brush.setTransform(s,0,0,s,x0,y0);
  if(lakeLocal()||regionalLocal()){
   const img=(lakeLocal()?lakePaper:regionalPaper).img;
   if(img.complete&&img.naturalWidth)brush.drawImage(img,0,0,a,b);
   else{brush.fillStyle='#426058';brush.fillRect(0,0,a,b)}
   const layer=basemap;
   brush.drawImage(layer.c,layer.x-x,layer.y-y,layer.c.width/layer.resolution,layer.c.height/layer.resolution);
  }else{
   const src=terrain[region];
   for(let i=0;i<2;i++)if(src[i]){brush.fillStyle=i?'#3e94a6':'#517469';brush.fill(src[i],'evenodd')}
   const cliff=ridgesByRegion[region][3];
   if(cliff){brush.fillStyle='#31464e';brush.fill(cliff,'evenodd')}
   brush.save();brush.clip(src[5],'evenodd');
   brush.lineJoin='round';
   for(let i=2;i<=3;i++)if(src[i]){brush.strokeStyle=i===2?'#f9bd88':'#b6cabe';brush.lineWidth=1.6/s;brush.stroke(src[i])}
   brush.restore();
  }
  miniLayer={region,c,day};
 }
 // Ignore changes smaller than one pixel of the 320 × 202 backing bitmap.
 const x1=x0+(cx-x)*s,y1=y0+(cy-y)*s,angle=orientation().rad;
 const width=w*s/z,height=h*s/z;
 const last=miniLayer.view;
 if(moving&&last&&angle===last.angle&&Math.abs(width-last.width)<1&&Math.abs(height-last.height)<1&&
   Math.abs(x1-last.x1)<1&&Math.abs(y1-last.y1)<1)return;
 miniLayer.view={x1,y1,width,height,angle};
 m.drawImage(miniLayer.c,0,0);m.strokeStyle='#ffbb78';m.lineWidth=3;
 m.save();m.beginPath();m.rect(3,3,314,196);m.clip();
 m.translate(x1,y1);m.rotate(-angle);m.fillStyle='#8de8d821';
 m.fillRect(-width/2,-height/2,width,height);m.strokeRect(-width/2,-height/2,width,height);m.restore();
}
const cacheTotals={};
function noFiltersCount(k){
 const lv=run().level,counts=cacheTotals[k]??=[];
 return counts[lv]??=byRegion[k].reduce((n,p)=>p.j&&pinAllowedAt(p.j,lv)?n+1:n,0);
}


// Blend map sheet boundaries into the surrounding Pacific. Keep all survey
// coordinates intact, including the shoreline all the way to the sheet edge.
function overland(k){
 if(annaGrid[k]){paintAnnaLand(k,true);return}
 if(![4,6,12,23].includes(k)){paintLand(k,true);return}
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
