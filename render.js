'use strict';
// A single bounded terrain sheet plus a sharp crop when zoomed in.
// UI, routes, filters, bearings and hit testing remain live while panning.
let basemap=null,sharp=null,miniLayer=null;
const surface=(a,b)=>{
 const c=document.createElement('canvas');
 c.width=Math.ceil(a);c.height=Math.ceil(b);return c;
};
function releaseLayer(layer){if(layer?.c)layer.c.width=layer.c.height=1}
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
function landscape(){
 const large=mode==='world',s=mobile();
 const key=[large?'o'+lang:region,day,s].join(':');
 if(!basemap||key!==basemap.key){
  releaseLayer(basemap);releaseLayer(sharp);sharp=null;
  const [x,y,a,b]=targetBox(),mx=large?2750:340,my=large?2500:340;
  const rect=[x-mx,y-my,a+2*mx,b+2*my];
  const mult=Math.min(Math.sqrt((s?2100000:3200000)/(rect[2]*rect[3])),(s?2070:2670)/Math.max(rect[2],rect[3]),large?.075:.95);
  basemap=bake(large,rect,mult,false,key);
 }
 const ratio=z*px/basemap.resolution;
 const [vw,vh]=viewSize();
 const scale=Math.min(z*px,3300*z/Math.max(vw,vh),Math.sqrt(3000000/(vw*vh))*z);
 const inside=sharp&&sharp.key===key&&Math.abs(cx-sharp.x-sharp.a/2)+vw*.5/z<=sharp.a/2&&Math.abs(cy-sharp.y-sharp.b/2)+vh*.5/z<=sharp.b/2;
 if(ratio>1.17&&!moving&&(!inside||scale/sharp.resolution>1.22||scale/sharp.resolution<.7)){
  releaseLayer(sharp);
  const a=vw*1.16/z,b=vh*1.16/z;
  sharp=bake(large,[cx-a/2,cy-b/2,a,b],scale,true,key);
 }
 function drawLayer(layer){ctx.drawImage(layer.c,layer.x,layer.y,layer.c.width/layer.resolution,layer.c.height/layer.resolution)}
 if(large){
  ctx.fillStyle=day?'#76aebc':'#143a4b';
  ctx.fillRect(cx-vw/(2*z)-5,cy-vh/(2*z)-5,vw/z+10,vh/z+10);
 }
 if(ratio<=1.17||!sharp||!inside&&moving)drawLayer(basemap);
 if(ratio>1.17&&sharp&&(!moving||scale/sharp.resolution>.63||inside))drawLayer(sharp);
 if(large){
  connections();
  if(z>.15)for(const k of K)if(inFrame(...A.boxes[k]))siteIndex(k,...A.boxes[k].slice(0,2));
 }else siteIndex(region,...A.boxes[region].slice(0,2));
 graticule();
}
function mini(){
 preview.hidden=mode==='world'||mobile()||w<650||h<645;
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
