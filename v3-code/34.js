
function doorInlay(g,kind){
 const dark='#091d25',snow='#e2ede0',iron='#789397',brass='#dfae63';
 const draw=(d,c,edge,width=.8)=>{
  const path=new Path2D(d);
  if(c){g.fillStyle=c;g.fill(path)}
  if(edge){g.lineWidth=width;g.strokeStyle=edge;g.stroke(path)}
 };
 const seam=(d,c,w)=>draw(d,null,c,w);
 g.save();g.lineJoin='round';g.lineCap='round';g.setLineDash([]);
 if(kind==='rockfall'){
  // The road approaches from -Y. Keep the rim at +Y clear, and let
  // stones run out over both painted edges of the asphalt.
  draw('M-17 -12L-11 -18L-6 -19L-2 -15L6 -18L15 -13L18 -5L12 3L6 8L-11 5L-18 -4Z','#06161bba');
  // A sliver of overturned blue bodywork and the exposed underframe.
  g.save();g.translate(-1,-3.3);g.rotate(-.16);
  draw('M-14 -4L-11 -7H11L14 -4V2L9 5H-11L-14 3Z','#246388',dark,1.35);
  draw('M-13 -2L-10 -5H11L13 -3L10 -1H-12Z','#4aabca');
  seam('M-10 -5.3H10','#aad7db',1);
  draw('M-12 -1.6H12V3H-12Z','#17313c',dark,1);
  seam('M-10 1H9 M-4 -1V3 M3 -1V3',iron,.8);
  for(const x of [-7,7]){
   g.save();g.translate(x,2.7);
   draw('M-3 -1Q-3 -4 0 -4T3 -1V.5Q3 3.6 0 3.6T-3 .5Z','#07171c',dark);
   draw('M-1.6 0A1.6 1.6 0 1 1 1.6 0A1.6 1.6 0 1 1 -1.6 0Z',iron);
   seam('M0 0h.1',dark,1.25);
   g.restore();
  }
  g.restore();
  // Fractured faces share the colour and lighting of the stone cut.
  for(const [x,y,a,b,r] of [[-13,-5,1.13,1.4,.15],[12,-5,1.17,1.1,-.28],
    [6,-11,1.18,1.17,.23],[-9,-12,1.02,1.05,-.15],[-1,-13,.8,.66,.17],
    [-14,-18,.57,.6,.18],[3,-17,.45,.46,-.25],[12,-15,.64,.59,.27],[-7,-20,.32,.38,.1]]){
   g.save();g.translate(x,y);g.rotate(r);g.scale(x<0?-a:a,b);
   draw('M-5 -2L-2 -5L3 -4L5 0L3 4L-3 3Z','#2e4b54',dark,1.15);
   draw('M-5 -2L-2 -5L3 -4L1 -.5L-3 3Z','#678792');
   draw('M-3 3L1 -.5L5 0L3 4Z','#46636c');
   draw('M-5 -2L-2 -5L3 -4L1.3 -2.2L-1 -3Z',snow);
   g.restore();
  }
 }else if(kind==='ice'){
  const glaze=g.createLinearGradient(-18,8,18,-6);
  glaze.addColorStop(0,'#527fa3');glaze.addColorStop(.48,'#d7f6ec');glaze.addColorStop(.74,'#75c3d6');glaze.addColorStop(1,'#27536a');
  draw('M-20 -6L-18 6 -10 12 -3 10 4 14 14 10 20 3 19 -8 16 -3 13 3 11 0 8 6 6 2 3 9 0 7 -2 0 -5 5 -9 3 -12 -3 -14 2Z',glaze,dark,1);
  seam('M-19 3L-10 10 -6 8 -3 9 4 12 13 9 17 4 M-6 7L-3 3 M8 8L10 4',snow,1.3);
  draw('M-19 -6L-10 -3 -6 -6 -1 -4 5 -7 17 -3 18 -8 8 -10 -5 -8 -9 -10Z','#87c9d6a3');
 }else if(kind==='through'){
  draw('M-17 -5L-14 3 -9 8 0 10 10 7 15 0 16 -5 10 0 3 4 -8 2Z','#314b54',dark,.8);
  seam('M-11 5L-5 7 -2 7 M6 6L11 3','#73999b',1.25);
  draw('M-10 -7L-2 0 4 1 11 -7 4 -5 0 -3Z','#598586a6');
 }else{
  const deep=kind.startsWith('level'),tone=deep?iron:'#b5824f';
  seam('M-16 -9V10 H16V-9 M-20 11H20',dark,5.5);
  seam('M-16 -9V10 H16V-9 M-20 11H20',tone,3.8);
  seam('M-17 -6V7 M15 -7V8 M-19 12H18',deep?'#bdd3cb':'#edd29c',1.08);
  seam('M-18 -5H-14 M14 -5H18 M-18 5H-14 M14 5H18',dark,1.5);
  if(kind==='closed'){
   for(const y of [-6,-1,4]){seam('M-17 '+y+'l34 2',dark,5.8);seam('M-17 '+y+'l34 2','#b0794d',3.9)}
   seam('M-13 9L13 -9',dark,4.2);seam('M-13 9L13 -9','#edbc71',2.3);
  }else if(kind!=='pit'){
   const tint=kind==='gold'?'#f5c260':deep?'#97c3c0':'#d7b583';
   draw('M-6 5H6V14H-6Z',dark,tint,1.1);
   const sign=({coal5:'M2 12H-2V10H1L2 9V7H-2',coal3:'M-2 12H2V7H-2 M0 9.5H2',gold:'M-3 9L0 12 3 9 0 7Z',level1:'M-1 11L0 12V7',level3:'M-3 12V7 M0 12V7 M3 12V7',lower:'M-2.5 11L0 8 2.5 11',upper:'M-2.5 8L0 11 2.5 8'})[kind];
   if(sign)seam(sign,tint,1.4);
   if(deep)seam('M-11 7V-7M-9 7V-7 M-13 2H-7M-13 -2H-7',iron,1.1);
  }
 }
 g.restore();
}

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
 // Crops already use the inverse physical aspect of the viewport.
 if(sheetAspect()!==1)return null;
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
 if(redraw&&(!moving||arrival))frame();
}
function requestCrop(job){
 if(painterDisabled||typeof OffscreenCanvas==='undefined'||typeof Worker==='undefined')return false;
 if(painting)return true;
 try{
  if(!painter){
   const code=[slopeColour,reliefInk,doorInlay,rockRelief,cascade,airfieldFallShape,airfieldEscarpments,windthrow,rockSlide,sheetIce,finishSpans,trackUnit,traceRails,steelTrack,islandSheet,islandLand,islandWater,yardDetails,portRelief,sectionRelief,trailLayer,trailStroke,path,fill,line,circle,font,words,forest,lakeBanks,lakeSpruces,lakeForest,lakeRocks,lakeWater,lakeDam,lakeSpeeder,lakeEngravings,paintLakeSheet,surveyPath,walkedPaths,treeClearance,civilInk,civilDrawing,regionalLand,regionalWater,overviewWater,plateWater,engraveGrove,annaLayer,annaRidges,annaFeature,paintAnnaLand,worldPlate,paintLand,paintInfrastructure,roundedSurvey,buildSurvey,
    shadeCliffs,rng,mountain,coastline,paintOcean,relief,settlement,inFrame,overland,terrainSurface].join('\n');
   const defs=`'use strict';
let ctx,w,h,cx,cy,z,day,lang,small,terrain,plateReview,landforms,infrastructure,islandSurveys,civilPlates,localWays,lakePaths,channelBeds,annaGrid,K,A,byRegion,lakeGrove,regionalSheets;
const spruceCache={};
const surveyedBanks=${JSON.stringify(surveyedBanks)};
const useShading=k=>${JSON.stringify(Object.keys(reliefIndex).map(Number))}.includes(k);
const clamp=${clamp},mobile=()=>small,t=(a,b)=>lang===2?({"P A C I F I C   O C E A N":"O C É A N O   P A C Í F I C O","F A R   T E R R I T O R Y":"T E R R I T O R I O   L E J A N O","Anna Island":"Isla de Anna","Great Bear Island":"Isla del Gran Oso"}[b]||b):lang?b:a;
const viewSize=()=>[w,h],surface=(a,b)=>new OffscreenCanvas(Math.ceil(a),Math.ceil(b));
const geom=new Map(),woods={},ridgesByRegion={},shell={},tinyAreas={},topo={},hamlets={};
const coast=coastline();
self.onmessage=({data})=>{
 if(data.init){
  ({plateReview,landforms,infrastructure,islandSurveys,civilPlates,localWays,lakePaths,channelBeds,annaGrid,K,A,byRegion,lakeGrove,regionalSheets}=data);terrain=buildSurvey();return;
 }
 const {x,y,a,b,resolution,world,k,raster}=data;
 ({day,lang,small}=data);
 spruceCache.tilt=data.sheetTilt;
 const c=terrainSurface(x,y,a,b,resolution,raster);
 if(world){
  paintOcean();
  for(const n of K)if(inFrame(...(annaGrid[n]?.box||A.boxes[n]),100))overland(n);
 }else {paintLand(k);rockRelief(k,data.faces)}
 const image=c.transferToImageBitmap();
 self.postMessage({...data,c:image},[image]);
};`;
   const src=URL.createObjectURL(new Blob([defs,'\n',code],{type:'text/javascript'}));
   try{painter=new Worker(src)}finally{URL.revokeObjectURL(src)}
   painter.onerror=e=>{e.preventDefault();stopPainter()};
   painter.onmessage=({data})=>{
    clearTimeout(painterTimer);painting=false;
    if(data.base){
     if(mode==='detail'&&arrival?.key===data.key&&data.key===terrainKey(false,mobile())&&basemap?.key!==data.key){
      releaseLayer(preparedBase);preparedBase=data;
     }else releaseLayer(data);
     frame();return;
    }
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
    if(!moving||arrival)frame();
   };
   const points=Object.fromEntries(K.map(k=>[k,byRegion[k].map(({x,y,id,j,sheetSite})=>({x,y,id,j,sheetSite}))]));
   const inks=Object.fromEntries(Object.entries(regionalSheets).map(([k,{grove,tone,anchors}])=>[k,{grove,tone,anchors}]));
   painter.postMessage({init:true,K,A:{boxes:A.boxes,hits:A.hits},byRegion:points,plateReview,landforms,infrastructure,islandSurveys,civilPlates,localWays,lakePaths,channelBeds,annaGrid,lakeGrove,regionalSheets:inks});
  }
  painting=true;painterTimer=setTimeout(stopPainter,6000);
  if(!job.world)job.faces=mapPrint.cuts(job.k);
  job.sheetTilt=sheetAxis(job.world?'world':job.k).rad;
  painter.postMessage(job);return true;
 }catch{stopPainter(false);return false} // The caller paints synchronously.
}
function bake(world,bounds,resolution,detail,key,raster=null){
 const [x,y,a,b]=bounds;
 const state=[ctx,w,h,z,cx,cy,turns,spruceCache.tilt];
 spruceCache.tilt=sheetAxis(world?'world':region).rad;
 let c;
 try{
  bakingPlate=true;c=terrainSurface(x,y,a,b,resolution,raster);
  turns=0;angleCache={key:world?'world':region,turns:0,deg:0,c:1,s:0,rad:0};
  if(world){
   paintOcean();
   for(const k of K)if(inFrame(...worldBox(k),100))overland(k);
  }else {paintLand(region);rockRelief(region,mapPrint.cuts(region))}
 }finally{bakingPlate=false;[ctx,w,h,z,cx,cy,turns,spruceCache.tilt]=state;angleCache={}}
 return {key,c,resolution,x,y,a,b,raster};
}
function blitLayer(layer){
 const a=layer.c.width/layer.resolution,b=layer.c.height/layer.resolution;
 if(!layer.raster){ctx.drawImage(layer.c,layer.x,layer.y,a,b);return}
 ctx.save();ctx.translate(layer.x+layer.a/2,layer.y+layer.b/2);ctx.rotate(-layer.raster.rad);
 ctx.drawImage(layer.c,-a/2,-b/2,a,b);ctx.restore();
}
// The image, terrain worker and index of visible landmarks are independent.
// Issue work only for the current region. In-flight bitmaps are validated
// again on arrival. A stale result must never replace a newer sheet.
let arrival=null,preparedBase=null;
function baseRequest(large,s,key){
 const [x,y,a,b]=targetBox(),mx=large?2750:340,my=large?2500:340;
 const width=a+2*mx,height=b+2*my;
 const resolution=Math.min(Math.sqrt((s?2100000:3200000)/(width*height)),(s?2070:2670)/Math.max(width,height),large?.075:.95);
 return {key,k:region,world:large,x:x-mx,y:y-my,a:width,b:height,resolution,day,lang,small:s,base:true};
}
// A visit belongs to one region. Rendering and the reading interval
// run concurrently. No repaint loop while only the interval remains.
const sheetReadMs=2000;
let curtain=null,lastSheet=null;
function hideOpening(){
 const notice=curtain;
 if(!notice)return;
 clearTimeout(notice.timer);cancelAnimationFrame(notice.first);
 curtain=null;$('sheetOpening').hidden=true;canvas.removeAttribute('aria-busy');
}
function settleOpening(notice){
 if(!notice||notice!==curtain||!notice.ready||!notice.until)return;
 if(arrival){notice.timer=0;return}
 if(mode!=='detail'||notice.region!==region)return;
 const left=notice.until-performance.now();
 clearTimeout(notice.timer);
 if(left>0)notice.timer=setTimeout(()=>settleOpening(notice),Math.ceil(left));
 else hideOpening();
}
function beginOpening(k){
 if(curtain){clearTimeout(curtain.timer);cancelAnimationFrame(curtain.first)}
 lastSheet=k;
 const busy=$('sheetOpening');
 busy.querySelector('strong').textContent=nameOf(k);
 busy.querySelector('small').textContent=['Загрузка карты','Loading map','Cargando mapa'][lang];
 busy.hidden=false;canvas.setAttribute('aria-busy','true');
 const notice=curtain={region:k,ready:false,until:0,timer:0,first:0};
 notice.first=requestAnimationFrame(()=>{
  if(curtain!==notice)return;
  notice.until=performance.now()+sheetReadMs;
  settleOpening(notice);
 });
}
function leaveOpening(){
 lastSheet=null;hideOpening();
 if(arrival)clearTimeout(arrival.fallback);
 arrival=null;
 if(preparedBase){releaseLayer(preparedBase);preparedBase=null}
}
function readyForSheet(){
 if(mode==='world'){leaveOpening();return true}
 const small=mobile(),key=terrainKey(false,small);
 if(lastSheet!==region)beginOpening(region);
 if(preparedBase&&preparedBase.key!==key){releaseLayer(preparedBase);preparedBase=null}
 if(basemap?.key===key)return true;
 if(arrival?.key!==key){
  if(arrival)clearTimeout(arrival.fallback);
  hits=[];readyMotion=null;miniLayer=null;
  $('hover').hidden=true;preview.hidden=true;
  if(small){
   if(!lakeLocal())lakePaper=null;
   if(!regionalLocal())regionalPaper=null;
   clearPriorTurn();releaseLayer(sharp);sharp=null;
  }
  const img=lakeLocal()?lakeUnderlay(true):regionalLocal()?regionalUnderlay(true):null;
  const entry=arrival={key,wait:false,layout:false,fallback:0};
  if(img?.decode){
   entry.wait=true;
   const done=()=>{
    if(!entry.wait)return;
    entry.wait=false;clearTimeout(entry.fallback);
    if(arrival===entry)frame();
   };
   entry.fallback=setTimeout(done,2400);
   img.decode().then(done,done);
  }
  frame();return false;
 }
 const cached=!small&&previousSheet?.key===key;
 if(!cached&&!preparedBase&&!painting&&!painterDisabled)requestCrop(baseRequest(false,small,key));
 if(!arrival.layout){
  arrival.layout=true;mapPrint.plan(region);
 }
 // Decode, worker completion and the fallback timers each wake the
 // renderer directly. Slow devices do not poll at the screen refresh rate.
 return !arrival.wait&&!!(cached||preparedBase||!painting);
}
function finishSheet(){
 if(arrival)clearTimeout(arrival.fallback);
 arrival=null;
 if(!curtain||mode!=='detail'||region!==curtain.region||curtain.ready&&curtain.timer)return;
 curtain.ready=true;
 settleOpening(curtain);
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
  const spec=baseRequest(large,s,key);
  const ready=preparedBase?.key===key?preparedBase:null;
  basemap=reuse||ready||bake(large,[spec.x,spec.y,spec.a,spec.b],spec.resolution,false,key);
  if(preparedBase!==basemap)releaseLayer(preparedBase);
  preparedBase=null;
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
  topography.engrave(region);
 }
 blitLayer(layer);
 if(lake||regional)ctx.restore();
 if(large){
  if(!overscan)worldResolution=layer.resolution;
  connections();
 }
 // Footwork belongs below the carriageways on both terrain rasters.
 if(lake||regional)lakeNeatline(region);else graticule();
}
function mini(){
 const hide=mode==='world'||mobile()||w<650||h<645;
 if(preview.hidden!==hide)preview.hidden=hide;
 if(preview.hidden)return;
 const m=preview.getContext('2d'),[x,y,a,b]=targetBox(),[rw,rh]=rotatedSize(a,b);
 const s=Math.min(298/rw,182/rh),angle=orientation().rad;
 if(miniLayer?.region!==region||miniLayer.angle!==angle||(lakeLocal()||regionalLocal())&&miniLayer.day!==day){
  const c=surface(320,202),brush=c.getContext('2d');
  brush.fillStyle='#0f232d';brush.fillRect(0,0,320,202);
  brush.translate(160,101);brush.rotate(angle);brush.scale(s,s*sheetAspect());brush.translate(-a/2,-b/2);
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
  miniLayer={region,c,day,angle};
 }
 // Ignore changes smaller than one pixel of the 320 × 202 backing bitmap.
 const [dx,dy]=rotate(cx-x-a/2,cy-y-b/2),x1=160+dx*s,y1=101+dy*s;
 const width=w*s/z,height=h*s/z;
 const last=miniLayer.view;
 if(moving&&last&&angle===last.angle&&Math.abs(width-last.width)<1&&Math.abs(height-last.height)<1&&
   Math.abs(x1-last.x1)<1&&Math.abs(y1-last.y1)<1)return;
 miniLayer.view={x1,y1,width,height,angle};
 m.drawImage(miniLayer.c,0,0);m.strokeStyle='#ffbb78';m.lineWidth=3;
 m.save();m.beginPath();m.rect(3,3,314,196);m.clip();
 m.translate(x1,y1);m.fillStyle='#8de8d821';
 m.fillRect(-width/2,-height/2,width,height);m.strokeRect(-width/2,-height/2,width,height);m.restore();
}
const cacheTotals={};
function registeredCount(k,lv){
 const counts=cacheTotals[k]??=[];
 return counts[lv]??=legendRecords.get(k).reduce((n,p)=>visibleAt(p,lv)?n+1:n,0);
}
function noFiltersCount(k,lv=mapDifficulty()){
 return registeredCount(k,lv)+run().notes.filter(p=>p.k===k&&p.pinType&&pinAllowedAt(p.pinType,lv)).length;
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

// The region has a physical layer of cuts below all UI and journal records.
// Work in survey units. The positive y axis points inward from the approach.
function rockRelief(k,faces){
 const [X,Y,W,H]=A.boxes[k];
 ctx.save();ctx.translate(X,Y);
 ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip();
 const frames=civilPlates[k]?.survey?.frames;
 if(frames?.length){const regionArea=new Path2D();for(const [u,v,a,b] of frames)regionArea.rect(u,v,a,b);ctx.clip(regionArea)}
 const wet=overviewWater(k);
 if(wet){const dry=new Path2D(wet);dry.rect(-1,-1,W+2,H+2);ctx.clip(dry,'evenodd')}
 const dark=day?'#34464b':'#10252d',slate=day?'#728887':'#3e5a62',bright=day?'#a4b8af':'#759598';
 function shape(d,fill,edge,width=1){
  const p=new Path2D(d);
  if(fill){ctx.fillStyle=fill;ctx.fill(p)}
  if(edge){ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke(p)}
 }
 function pen(d,c,w){shape(d,null,c,w)}
 function tint(a,b,c,d,...stops){
  const g=ctx.createLinearGradient(a,b,c,d);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g;
 }
 function wash(x,y,a,b,color){
  ctx.save();ctx.translate(x,y);ctx.scale(a,b);
  const g=ctx.createRadialGradient(0,0,.03,0,0,1);
  g.addColorStop(0,color);g.addColorStop(1,'#172a3100');ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
 }
 for(const [x,y,angle,size,type,seed,finish] of faces){
  const rail=type==='rail',road=type==='road',mine=type==='mine',arch=rail||road||type==='steam'||type==='rock';
  const big=k===3&&rail;
  const r=rng(seed);
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);
  const s=size/102;
  ctx.scale(s,s);
  ctx.lineJoin='round';ctx.lineCap='round';ctx.setLineDash([]);
  if(type==='cave'||mine){
   // A bedding plane wraps the black recess. The flanks are transparent
   // at their outer tips. Local y grows uphill in this frame.
   const deep=day?'#23393c':'#081e26',sl=day?'#657e80':'#395761';
   const frost=day?'#fffef0':'#c5dcd5',hi=day?'#bbc5b8':'#829f9f';
   wash(0,14,87,46,day?'#4053529a':'#0b2029ba');
   wash(4,22,84,38,day?'#9fb5ad79':'#73929376');
   for(const dir of [-1,1]){
    ctx.save();ctx.scale(dir,1);
    const crest='M8 20 Q20 9 30 12 L42 17 Q55 13 73 19 T106 16';
    pen(crest,tint(10,0,105,0,deep,deep+'7c',deep+'00'),1.8);
    for(let i=6;i>=0;i--){
     const u=16+i*8+r()*4, v=4+(r()-.47)*12+i*.8;
     ctx.save();ctx.translate(u,v);ctx.globalAlpha=.95-i*.147;
     shape('M-3 -9 L3 -13 9 -7 18 2 15 13 11 22 3 19 -3 13Z',tint(2,-11,6,19,deep,sl,dir<0?hi:sl,sl+'00'));
     shape('M-2 -9L3 -13 8 -8 3 -6 -3 9Z',dir===1?'#6c939391':'#041c2788');
     pen('M2 -9L6 -6 7 -2 M3 2 L1 8',dir===1?hi:deep,1.55);
     if(r()>.36)pen('M4 13 L7 12 13 14',frost,1.55);
     ctx.restore();
    }
    ctx.restore();
   }
   if(k!==4){
    ctx.save();ctx.beginPath();ctx.arc(0,0,84,0,2*Math.PI);ctx.clip();
    ctx.scale(1/s,1/s);ctx.rotate(-angle);ctx.translate(-x,-y);
    trailLayer(k);ctx.restore();
   }
   // A small number of different rock profiles, all on the same baseline.
   const j=seed%3;
   ctx.save();ctx.scale(j===0?-1:1,1);
   const lip=['M-27 -9L-23 5 -11 16 -5 14 5 18 17 11 22 7 28 -10','M-25 -9L-20 10 -9 12 -1 19 14 14 24 6 25 -10','M-26 -9L-21 7 -14 10 3 17 16 15 21 5 27 -9'][j];
   wash(0,1,44,23,'#03141cdb');
   shape(lip+'L14 -9 7 -7 -8 -9Z',tint(0,-9,0,14,'#203d46','#010c11','#041821'));
   shape('M-26 -9L-23 6 -14 13 -18 6 -17 2 -22 -8Z',sl);
   if(j===0){
   shape('M-19 9L-10 15 3 19 15 13 23 5 28 -11 19 -8 15 5 8 11 1 11 -8 9Z',tint(0,-8,0,18,sl,deep,sl));
   shape('M-37 16L-30 13 -21 16 -8 13 5 18 20 12 28 5 39 15 25 25 -12 29Z',tint(0,13,0,29,deep,sl,'#63848400'));
   shape('M-33 16L-19 12 -11 14 -3 12 6 16 16 12 23 9 31 13 27 16 23 14 13 19 5 20 -3 17 -12 19 -23 15Z',hi);
   shape('M-26 16L-19 14 -10 16 2 14 10 17 18 14 14 18 6 20 -1 17 -8 19 -19 16Z',frost);
   pen('M-24 8 L-30 3 -29 -3 M26 -6L25 1 30 5 M-11 20L3 23 15 21',hi,1.3);
   pen('M-32 0L-27 4 -27 7 M22 11L27 8',frost,1.35);
   }else if(j===1){
    shape('M-32 10L-12 12 3 19 24 11 31 16 34 22 17 26 -6 22 -21 29 -41 21Z',tint(0,10,0,27,deep,sl,sl+'00'));
    shape('M-12 12L3 20 24 11 29 -9 19 -9 15 5 5 9 -14 7 -24 4Z',tint(10,4,10,17,sl,deep,hi));
    shape('M-39 18L-21 17 -8 19 0 15 16 16 22 12 36 15 27 16 19 20 -4 19 -13 22Z',hi);
    shape('M-16 20L0 16 16 17 23 14 17 19 -2 19 -7 21Z',frost);
    pen('M-35 16L-25 16 -22 14 M-22 -4L-23 4 -14 6 M26 5L31 12 38 14',hi,1.3);
   }else{
    shape('M-36 13L-18 17 4 25 16 19 26 21 41 13 43 23 30 28 -10 32 -33 27Z',tint(0,13,0,31,deep,sl,sl+'00'));
    shape('M-31 6L-19 10 -6 18 2 20 12 17 26 16 29 2 24 -7 21 2 13 10 5 14 -5 11 -16 6 -29 2Z',tint(0,-6,0,20,sl,deep,hi));
    shape('M-26 13L-17 11 -9 15 4 22 10 19 26 18 37 15 23 21 10 22 3 25 -15 16Z',hi);
    shape('M-24 13L-16 14 -4 20 1 24 10 21 2 26 -4 24 -15 16Z',frost);
    pen('M-35 10L-27 12 -23 10 M20 11L27 12 36 8 M24 7L27 2 27 -3',hi,1.5);
   }
   ctx.restore();
   if(mine){
    pen('M-16 -10V12H16V-10 M-19 10H19 M-16 2L-8 11 M16 2L8 11',deep,6);
    pen('M-16 -10V12H16V-10 M-19 10H19 M-16 2L-8 11 M16 2L8 11','#b28d65',3.2);
    pen('M-19 12H18','#d8c29a',1.3);
   }
   if(finish){ctx.save();ctx.scale(-1,1);doorInlay(ctx,finish);ctx.restore()}
   ctx.restore();continue;
  }
  // Fold a broad bank into the adjacent hill, leaving the ballast exposed.
  ctx.save();
  ctx.clip(new Path2D('M-300 -200H-16L-13 0H13L16 -200H300V300H-300Z'));
  wash(0,32,big?220:arch?144:82,big?177:arch?108:68,day?'#435157c7':'#142832e8');
  wash(-44,19,arch?92:58,arch?77:48,'#0c2731b8');
  wash(46,8,arch?84:57,arch?66:44,day?'#a4beb4b5':'#84a39b7e');
  if(big){
   // The south escarpment continues into the neatline. The tunnel aperture
   // faces the track, not the viewer.
   wash(-66,109,270,188,'#213d46da');wash(111,94,189,145,'#67868b99');
   const ridge='M-231 111 L-212 98 -193 101 -154 79 -148 63 -126 60 -109 42 -87 43 -71 30 -61 37 -31 17 -16 20 -1 8 22 17 51 24 68 13 86 23 98 18 115 42 139 44 156 57 184 60 196 70 241 88';
   shape(ridge+'L226 190H-247Z',tint(0,22,0,154,'#122e3be0','#536f79ae','#43596100'));
   pen(ridge,tint(-221,0,219,0,'#1d333800','#1b313c','#849c9d','#162f3c00'),2.1);
   pen('M-161 86L-138 78 -126 65 -103 59 -90 46 -77 48 -66 43 M83 42 L104 38 116 49 136 50 157 69 192 76','#c3d5cc9e',2.2);
  }
  for(const sign of [-1,1]){
   ctx.save();ctx.scale(sign,1);
   const length=big?168:arch?79+r()*35:60+r()*13;
   const base=big?16:6,step=length/base;
   for(let j=base-1;j>=0;j--){
    const t=j/base,lo=16+step*j,yy=-11+8*r()+t*(big?80:30)+7*Math.sin(t*7+seed),b=step*(1+r()*.9),a=15+r()*19;
    ctx.globalAlpha=Math.min(.99,1.35*(1-t));
    ctx.save();ctx.translate(lo,yy);ctx.rotate(-.16+r()*.29);
    const edge='M0 0 L'+(b*.4)+' '+(-a*.37)+' L'+b+' '+(-a*.2);
    shape(edge+' l'+(b*.68)+' '+(a*.98)+' L'+(b*.35)+' '+a+'Z',tint(0,-a*.3,0,a,sign<0?dark:slate,sign<0?slate:bright,'#49677335'));
    shape('M0 0L'+(b*.4)+' '+(-a*.37)+' L'+(b*.54)+' '+(a*.16)+' 2 '+(a*.67)+'Z',sign<0?'#142d37bd':'#d7e7dc6d');
    pen(edge,sign>0?'#c2d8d2ba':'#0e242db3',1.45);
    pen('M0 0L3 6 2 15M8 -2L9 5','#071e2977',.96);
    if(r()>.46)shape('M3 5L8 2 13 5 8 5 6 9Z','#d4e5e0bb');
    ctx.restore();
   }
   ctx.restore();
  }
  ctx.restore();
  if(arch){
   // Recessed bed, asymmetric abutments and the interior vanish into rock.
   shape('M-21 -10 L-19 12Q-15 29 0 29Q15 29 19 12L21 -10Z',tint(0,-9,0,19,'#23393a','#0d2029','#030e14'));
   for(const sign of [-1,1]){
    ctx.save();ctx.scale(sign,1);
    shape('M16 -7 L21 -28 L29 -34 L26 -16 L31 8 L25 17 L14 21 Z',sign<0?'#192d37':'#54676b',dark,1.1);
    shape('M16 -7 L21 -28 L24 -28 L20 -6 L21 10 L15 12 Z',sign<0?'#867c69':'#b4b198',dark,1.1);
    pen('M19 -4 L24 -30 M22 -29 L26 -31',sign>0?'#e1e1ce':'#a0aeac',1.6);
    pen('M21 -22L24 -22M19 -14L22 -14M18 -6L21 -6M17 3L21 3',dark,.8);
    shape('M25 -18 L29 -23 34 -20 36 -11 42 -3 32 5 29 -6 Z',slate);
    shape('M25 -18L31 -20 34 -14 30 -16 28 -12Z M28 -8L34 -5 33 -1Z',bright);
    ctx.restore();
   }
   if(rail){
    const gauge=trackUnit(k)/s;
    const g=Math.min(18,gauge);
    shape('M-12 -6 L-8 22 H8L12 -6Z',tint(0,-7,0,20,'#3b4541','#06151c'));
    for(let i=0;i<6;i++){
     const v=-4+i*4.5,u=g*(.95-i*.064);
     pen('M-'+u+' '+v+'H'+u,'#4e4033',2.32);pen('M-'+u+' '+v+'H'+u,'#ad8050',1.24);
    }
    for(const dir of [-1,1]){
     const d='M'+dir*g*.536+' -8 L'+dir*g*.536+' 0 L'+dir*g*.22+' 21';
     pen(d,'#0e2029',g*.45);pen(d,day?'#fbf8e9':'#e3eee7',g*.186);
    }
   }else if(road){
    shape('M-14 -7L-8 19H8L14 -7Z','#45535a');
    pen('M-13 -7L-6 15 M13 -7L6 15','#c4ceb9',1.45);
    pen('M-16 -10L-12 5 M16 -10L12 5','#e7ac5d',1.7);
    for(const dir of [-1,1])for(let i=0;i<3;i++){
     const x=dir*(18.5-i*.6),y=-9+i*3;
     pen('M'+x+' '+y+'l'+(3*dir)+' 1.5','#f1c577',1.5);
    }
   }
   else if(type==='steam')pen('M-7 -8V16 M0 -8V16 M7 -8V16','#c88144',3);
   shape('M-16 -7H16V22H-16Z',tint(0,-7,0,17,'#06121700','#030f1766','#020c12'));
   shape('M-24 -6L-19 7Q0 24 19 7L24 -6L28 5L22 17L9 24H-7L-21 17L-28 4Z','#182f39',dark,1.4);
   shape('M-24 -6L-20 -8 Q-17 10 0 11 Q17 10 20 -8 L24 -6 Q20 16 0 17 Q-20 16 -24 -6Z',tint(-22,0,24,0,'#708181','#c6bd9f','#92a9a7'),dark,1.3);
   pen('M-20 1L-24 2M-16 7L-19 10M-9 10L-11 15M-1 11V16M8 10L10 15M15 7L19 10M19 1L23 2',dark,1);
   shape('M-44 27 L-29 12 -23 15 -13 14 2 19 16 15 23 12 33 14 48 28 36 39 -25 39Z',tint(0,12,0,38,'#1d3440',slate,'#47636a00'));
   pen('M-32 19L-22 16 -12 19 -8 19 -1 22 M11 20L22 15 31 16 37 22','#99b0a9',1.7);
   if(road&&finish)doorInlay(ctx,finish);
  }
  ctx.restore();
 }
 ctx.restore();
}

