
'use strict';
const canvas=$('map'),preview=$('mini');
let ctx=canvas.getContext('2d',{alpha:false});
let w=0,h=0,px=1,z=1,cx=0,cy=0,fit=1,dirty=0,hits=[],moving=false,stopTimer,texture;
const geom=new Map();
function path(d){if(d instanceof Path2D)return d;if(!geom.has(d))geom.set(d,new Path2D(d));return geom.get(d)}
let turns=0,position=null,holdTimer=null;
const temporaryAngles=new Map();
// Normalize clockwise angles, including negative sheet offsets.
function compassAngle(value){
 const n=Number(value);
 return Number.isFinite(n)?Number((((n%360)+360)%360).toFixed(9))%360:0;
}
function storeAngle(key,value){
 temporaryAngles.set(key,value);angleCache={};
}
function mapOffset(k=region){
 const key=mode==='world'?'world':k;
 if(temporaryAngles.has(key))return temporaryAngles.get(key);
 // Newly opened sheets are north-up. Old per-sheet angles in storage
 // never override this default. Keep the plot coordinates unchanged.
 return compassAngle(-northBase(key));
}
let angleCache={};
function resetBearing(){
 temporaryAngles.clear();turns=0;angleCache={};
}
// A plan uses the original sheet axes. Only the camera changes with the dial.
const sheetAxes=[{deg:0,c:1,s:0,rad:0},{deg:270,c:0,s:-1,rad:-Math.PI/2}];
sheetAxes.push({deg:180,c:-1,s:0,rad:Math.PI},{deg:90,c:0,s:1,rad:Math.PI/2});
const sheetAxis=k=>sheetAxes[northBase(k)/90];
let paperView=null;
function orientation(){
 if(paperView)return paperView.axes;
 const key=mode==='world'?'world':region;
 if(angleCache.key!==key||angleCache.turns!==turns){
  const deg=mapOffset(),rad=deg*Math.PI/180;
  angleCache={key,turns,deg,rad,c:Math.cos(rad),s:Math.sin(rad)};
 }
 return angleCache;
}
// Paper units are historical BPS coordinates. Correct their aspect before
// the compass rotation. Markers, the camera and local journal keys stay in
// the same coordinate system irrespective of the selected bearing.
const useShading=k=>!!reliefIndex[k];
const mapAspect=k=>reliefIndex[k]?.aspect||1;
const sheetAspect=()=>mode==='detail'?mapAspect(region):1;
const rotate=(x,y)=>{const {c,s}=orientation();y*=sheetAspect();return [x*c-y*s,x*s+y*c]};
const unrotate=(x,y)=>{const {c,s}=orientation();return [x*c+y*s,(y*c-x*s)/sheetAspect()]};
const rotatedSize=(x,y)=>{const {c,s}=orientation();y*=sheetAspect();return [x*Math.abs(c)+y*Math.abs(s),x*Math.abs(s)+y*Math.abs(c)]};
const screen=(x,y)=>{const [u,v]=rotate((x-cx)*z,(y-cy)*z);return [u+w/2,v+h/2]};
const pointAt=(x,y)=>{const [u,v]=unrotate((x-w/2)/z,(y-h/2)/z);return [cx+u,cy+v]};
let overscan=0;
let bakingPlate=false;
const viewSize=()=>{
 if(bakingPlate)return [w,h];
 const {c,s}=orientation(),x=w+overscan*2,y=h+overscan*2;
 return [x*Math.abs(c)+y*Math.abs(s),(x*Math.abs(s)+y*Math.abs(c))/sheetAspect()];
};
function targetBox(){return mode==='world'?[0,0,40100,14400]:A.boxes[region]}
function frame(){
 if(!dirty)dirty=requestAnimationFrame(()=>{
  dirty=0;
  if(!readyForSheet())return;
  try{paint()}finally{finishSheet()}
 });
}
function baseScale(){
 const [a,b]=rotatedSize(...targetBox().slice(2)),compact=mobile(),world=mode==='world';
 const side=world?(compact?32:w<700?62:93):(compact?(w<600?70:98):118);
 const v=world?(compact?(h<415?112:207):160):(compact?(h<415?104:222):136);
 if(!world&&!compact&&region===3){
  // Leave room for the instrument strip and printed coordinates at fit.
  let pad=136;
  // Diagonal sheets need the vertical margin. Free it gradually on short
  // desktops so the cabin names can stay beside the shore when rotated.
  const need=clamp((b*.119+pad-h)/95,0,1);
  pad-=(pad-100)*need*clamp((b-4000)/640,0,1);
  return Math.max(.002,Math.min((w-118)/a,Math.max(85,h-pad)/b));
 }
 const diagonal=!world&&!compact?Math.abs(orientation().c*orientation().s)*2:0;
 const pad=v-(collapsed?64:38)*diagonal;
 return Math.max(.002,Math.min((w-side)/a,Math.max(85,h-pad)/b));
}
function constrain(){
 const [x,y,a,b]=targetBox(),[vw,vh]=viewSize();
 const dx=Math.min(a*.5,vw*.18/z),dy=Math.min(b*.5,vh*.18/z);
 cx=clamp(cx,x+dx,x+a-dx);cy=clamp(cy,y+dy,y+b-dy);
}
// Fit the sheet between the left edge and the controls on the right.
function sheetCenter(){
 const [x,y,a,b]=targetBox();
 const [u,v]=mode==='world'?[0,0]:unrotate(mobile()?(w<600?17:24):31,!mobile()&&region===3?0:mobile()?-6:2);
 return [x+a/2+u/fit,y+b/2+v/fit];
}
function sheetFitted(){
 if(z!==fit||selected)return false;
 const [x,y]=sheetCenter();
 return Math.abs(x-cx)+Math.abs(y-cy)<.01;
}
function resetCamera(){
 cancelWheel();moving=false;clearTimeout(stopTimer);
 fit=baseScale();z=fit;[cx,cy]=sheetCenter();
 position=null;$('hover').hidden=true;frame();
}
// Keep the event surface at a stable size and resolution throughout a gesture.
let restingDpr=1;
function matchSurface(){
 px=restingDpr;
 const a=Math.round(w*px),b=Math.round(h*px);
 if(canvas.width!==a)canvas.width=a;
 if(canvas.height!==b)canvas.height=b;
}
function measure(){
 gestureBox=null;
 const box=canvas.getBoundingClientRect();
 const first=!w,ratio=z/fit,fitted=!first&&sheetFitted();
 w=Math.max(100,box.width);h=Math.max(110,box.height);
 restingDpr=Math.min(window.devicePixelRatio||1,2.25,Math.sqrt(10000000/(w*h)));
 matchSurface();
 if(first)resetCamera(true);
 else{
  fit=baseScale();z=clamp(ratio*fit,fit*.72,mode==='world'?.45:8);
  if(fitted)[cx,cy]=sheetCenter();else constrain();
  if(selected)revealSelection();frame();
 }
}
function zoom(f,x=w/2,y=h/2,repositioned=false){
 const next=clamp(z*f,.72*fit,mode==='world'?.45:8);
 // A wheel or button at the limit need not switch to the motion sheet.
 // A pinch or a cluster tap may have already moved the centre.
 if(next===z&&!repositioned){
  const u=cx,v=cy;
  constrain();
  if(cx!==u||cy!==v)duringMove();
  return;
 }
 const [a,b]=pointAt(x,y);
 z=next;
 const [dx,dy]=unrotate(x-w/2,y-h/2);cx=a-dx/z;cy=b-dy/z;
 constrain();duringMove();
}
function duringMove(){
 if(!moving)worldFocus.hide();
 moving=true;clearTimeout(stopTimer);frame();
}
function finishGesture(){
 if(scrollFrame||dirty){stopTimer=setTimeout(finishGesture,32);return}
 moving=false;frame();
}
function fill(d,color){ctx.fillStyle=color;ctx.fill(path(d),'evenodd')}
function line(d,color,width,dash=[]){ctx.lineWidth=width;ctx.strokeStyle=color;ctx.setLineDash(dash);ctx.stroke(path(d));ctx.setLineDash([])}
function circle(x,y,r,co,border,weight=1){
 ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
 if(co){ctx.fillStyle=co;ctx.fill()}
 if(border){ctx.lineWidth=weight;ctx.strokeStyle=border;ctx.stroke()}
}
function box(x,y,a,b,r,color,border){
 ctx.beginPath();ctx.roundRect(x,y,a,b,r);
 if(color){ctx.fillStyle=color;ctx.fill()}
 if(border){ctx.lineWidth=1;ctx.strokeStyle=border;ctx.stroke()}
}
function font(size,bold=true,f='Inter'){ctx.font=(bold?'700 ':'400 ')+size+'px '+f+',sans-serif'}
function words(text,x,y,col,halo,max=280){
 ctx.textAlign='center';ctx.textBaseline='middle';
 if(halo){ctx.lineWidth=3.5;ctx.strokeStyle=halo;ctx.strokeText(text,x,y,max)}
 ctx.fillStyle=col;ctx.fillText(text,x,y,max);
}
// Cache one repeat only for tested ratios. Other ratios keep the
// original pattern so there is no phase drift or visible tile boundary.
let nativeTile=null,tileRatio=0;
function grain(){
 const side=160*px;
 if((px!==1.25&&px!==1.5&&px!==1.75)||typeof DOMMatrix==='undefined'||!texture.setTransform)return texture;
 if(!nativeTile||tileRatio!==px){
  const tile=document.createElement('canvas');
  tile.width=tile.height=side;
  const brush=tile.getContext('2d');
  brush.scale(px,px);brush.fillStyle=texture;brush.fillRect(0,0,160,160);
  nativeTile=ctx.createPattern(tile,'repeat');
  nativeTile.setTransform(new DOMMatrix().scale(1/px));
  tileRatio=px;
 }
 return nativeTile;
}
function background(){
 if(!texture){
  const c=document.createElement('canvas');c.width=c.height=160;
  const brush=c.getContext('2d'),img=brush.createImageData(160,160);
  let seed=911;
  for(let i=0;i<img.data.length;i+=4){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const shade=seed>2147483648?255:0;
   img.data.set([shade,shade,shade,seed%14],i);
  }
  brush.putImageData(img,0,0);texture=ctx.createPattern(c,'repeat');
 }
 const grad=ctx.createRadialGradient(w*.5,h*.52,0,w*.5,h*.52,Math.hypot(w,h)*.6);
 grad.addColorStop(0,day?'#c3d6c6':'#182e36');grad.addColorStop(1,day?'#adc5bb':'#0e2029');
 ctx.fillStyle=grad;ctx.fillRect(-overscan,-overscan,w+2*overscan,h+2*overscan);
}
// Small ornamental tree prints mark broad woodland clusters, not individual trees.
// Built once at regional resolution. Clip against the outline before drawing water.
const woods={};
function forest(k,x,y,land){
 const tilt=spruceCache.tilt||0;
 if(woods.bearing!==tilt){for(const id in woods)delete woods[id];woods.bearing=tilt}
 if(!woods[k]){
  const shade=new Path2D(),canopy=new Path2D(),tip=new Path2D();
  const pine=new Path2D('M0-29L9-13H5L14-1 0-5-14-1-5-13H-9Z');
  const snow=new Path2D('M0-29 9-13 0-18-8-13Z');
  const shadow=new Path2D('M0-3L34 11 22 14-14-1Z');
  const seen=[];
  let seed=k*43;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  for(const [j,gx,gy] of A.hits[k]){
   if(![70,71,72,78].includes(j))continue;
   const a=gx-x,b=gy-y;
   if(seen.some(([u,v])=>(a-u)**2+(b-v)**2<190*190))continue;
   seen.push([a,b]);
   const spread=120+rand()*120;
   for(let q=0;q<16;q++){
    const angle=rand()*6.283,r=rand()*spread;
    const transform=new DOMMatrix().translate(a+Math.cos(angle)*r,b+Math.sin(angle)*r*.62).rotate(-tilt*180/Math.PI).scale(.9+rand()*1.25);
    shade.addPath(shadow,transform);canopy.addPath(pine,transform);tip.addPath(snow,transform);
   }
  }
  woods[k]=[shade,canopy,tip];
 }
 ctx.save();ctx.clip(land,'evenodd');
 const colors=day?['#58796022','#78ad9063','#5d988e70']:['#0b202b47','#142e32a6','#91c9b155'];
 ctx.globalAlpha=clamp(1.3-z*.23,.43,.95);
 woods[k].forEach((art,i)=>{ctx.fillStyle=colors[i];ctx.fill(art)});
 ctx.restore();
}
// A survey is chosen by region, never by the screen size of a pond.
function overviewWater(k){
 if(islandSurveys[k])return terrain[k][1];
 const key=k===3?'water':'banks'+k;
 if(surveyedBanks[k])return spruceCache[key]??=new Path2D(surveyedBanks[k]);
 return spruceCache[key]??=(k===3?lakeBanks():plateWater(k,terrain[k][1]));
}

// World engraving. Keep the same survey coordinates as the local sheets.
// All strokes describe existing cuts and relative slopes, never measured heights.
// Shared by the base raster and the zoom worker. Anna has a separate projection.
function worldPlate(k){
 const [X,Y,W,H]=A.boxes[k],src=terrain[k];
 const [ground,,tracks,road,,free]=src;
 const [shelf,rise,deep,rock]=ridgesByRegion[k],water=overviewWater(k);
 const ink=civilInk(k),rail=ink?.rail||(!ink&&tracks),lane=ink?.lane||(!ink&&road);
 const spec=plateReview[k],survey=civilPlates[k]?.survey;
 const key='worldArt'+k,px=1/z,close=z>.105;
 if(!spruceCache[key]){
  const contours=new Path2D((spec?.paths||[]).join(' '));
  const bluff=new Path2D(survey?.rims||'');
  // Select existing crowns on the registered desktop sheet, one per small
  // cell. Coordinates are never jittered or moved to the cell centre.
  const grove=atob(k===3?lakeGrove:regionalSheets[k]?.grove||'');
  const broad=new Set(),narrow=new Set(),groves=[0,1].map(()=>[new Path2D(),new Path2D(),new Path2D()]);
  const marsh=regionalSheets[k]?.tone==='marsh',burnt=k===13||k===17;
  for(let i=0;i<grove.length;i+=k===3?5:6){
   const b=grove.charCodeAt(i+1);
   const x=k===3?(grove.charCodeAt(i)<<4)+(b>>4):grove.charCodeAt(i)+(b<<8);
   const y=k===3?((b&15)<<8)|grove.charCodeAt(i+2):grove.charCodeAt(i+2)+(grove.charCodeAt(i+3)<<8);
   const kind=grove.charCodeAt(i+(k===3?4:5)),h=grove.charCodeAt(i+(k===3?3:4));
   if((marsh&&kind<7)||(burnt&&kind<8))continue;
   for(let j=0;j<2;j++){
    const grid=j?42:81,cells=j?narrow:broad,cell=(x/grid|0)+512*(y/grid|0);
    if(cells.has(cell))continue;
    cells.add(cell);
    const tall=clamp(h*1.6,41,69)*(j?1.01:1.75),r=tall*.34;
    const [shade,needles,snow]=groves[j];
    shade.moveTo(x-r,y);shade.lineTo(x+r*.75,y-r*.46);shade.lineTo(x+2*r,y+r*.42);shade.closePath();
    needles.moveTo(x,y-tall);needles.lineTo(x+r*.76,y-tall*.39);needles.lineTo(x+r*.39,y-tall*.48);
    needles.lineTo(x+r,y);needles.lineTo(x,y-r*.32);needles.lineTo(x-r,y);
    needles.lineTo(x-r*.39,y-tall*.48);needles.lineTo(x-r*.76,y-tall*.39);needles.closePath();
    snow.moveTo(x,y-tall);snow.lineTo(x+r*.53,y-tall*.57);snow.lineTo(x-r*.1,y-tall*.72);
    snow.lineTo(x-r*.62,y-tall*.51);snow.closePath();
   }
  }
  spruceCache[key]={contours,bluff,groves};
 }
 const {contours,bluff,groves}=spruceCache[key];
 ctx.save();ctx.translate(X,Y);
 const rect=new Path2D();rect.rect(0,0,W,H);ctx.clip(rect);
 const gradient=(colours)=>{
  const wash=ctx.createLinearGradient(W*.12,0,W*.68,H);
  colours.forEach((v,i)=>wash.addColorStop(i/(colours.length-1),v));return wash;
 };
 const tone=regionalSheets[k]?.tone;
 const low=day?['#f1f3dc','#c4d7b6','#a8c9b4']:tone==='alpine'||tone==='canyon'?['#5e8982','#42665f','#2a494d']:tone==='marsh'?['#74977a','#547359','#344e4b']:['#638e7b','#436e5e','#2f5551'];
 const earth=gradient(low),base=shell[k]||ground;
 ctx.lineJoin=ctx.lineCap='round';
 // Fill the registered outer ring first so its internal cuts read as rock.
 line(base,day?'#4a64596a':'#0a1f2c99',clamp(2.1*px,4,43));
 fill(base,earth);fill(ground,earth);
 if(rock){
  ctx.save();ctx.globalAlpha=.6;fill(rock,day?'#adbbaf':'#577982');ctx.restore();
 }
 ctx.save();ctx.clip(base,'evenodd');
 for(const [w,c] of [[112,'24'],[62,'24'],[20,'3d']])line(base,(day?'#42645a':'#061c28')+c,w);
 for(const [mask,c] of [[shelf,day?'#acc9a5':'#577f67'],[rise,day?'#93b7a3':'#70928a']]){
  if(mask){fill(mask,c);line(mask,day?'#5c735760':'#122e3780',10)}
 }
 if(rock){
  const high=gradient(day?['#f1efdf','#b3c5b7','#8da4a0']:['#95b0ac','#66818a','#3e5863']);
  ctx.save();ctx.translate(20,29);fill(rock,day?'#59716387':'#061f2bc7');ctx.restore();
  fill(rock,high);
  ctx.save();ctx.clip(rock,'evenodd');
  for(const [n,c] of [[65,'31'],[37,'30'],[17,'4d']])line(rock,(day?'#536758':'#112b36')+c,n);
  ctx.translate(9,14);line(rock,day?'#fffadab0':'#c3daceaa',14);
  ctx.restore();
 }
 for(const [shape,width] of [[contours,1],[bluff,1.3]]){
  line(shape,day?'#4864532d':'#081f2a4d',52*width);
  line(shape,day?'#6c715974':'#142c36a6',15*width);
  ctx.save();ctx.translate(-9,-12);line(shape,day?'#fffde69a':'#e2efe884',8*width);ctx.restore();
 }
 ctx.restore();
 line(ground,day?'#5b74656b':'#95bca485',clamp(.65*px,2.4,12));
 ctx.save();ctx.clip(ground,'evenodd');ctx.clip(free,'evenodd');
 const [shadows,branches,crowns]=groves[+close];
 ctx.fillStyle=day?'#30544b50':'#09202980';ctx.fill(shadows);
 ctx.fillStyle=day?'#497961':'#0e3836';ctx.fill(branches);
 ctx.fillStyle=day?'#f7faec':'#b8e4d3';ctx.fill(crowns);
 ctx.restore();
 if(water){
  ctx.save();ctx.clip(free,'evenodd');
  const coastal=[4,6,12,23].includes(k);
  const ice=coastal?ctx.createLinearGradient(0,0,0,H):gradient(day?['#bde6e7','#87c9d6','#5bafc8']:['#73c3d1','#439db6','#206886']);
  if(coastal){
   ice.addColorStop(0,day?'#acdbe7':'#4da3b0');
   ice.addColorStop(.45,day?'#6daaba':'#28768c');
   ice.addColorStop(.82,day?'#82b2be':'#164658');
   ice.addColorStop(1,day?'#82b2be':'#143a4b');
  }
  line(water,day?'#375f70ab':'#0c3045c7',clamp(2.7*px,7,30));
  fill(water,ice);ctx.save();ctx.clip(water,'evenodd');
  if(deep)fill(deep,day?'#5aa5bb':'#185777');
  line(water,'#dafff739',43);line(water,'#d0fff88a',13);
  ctx.restore();line(water,day?'#488a9a':'#a3ebeb',clamp(.66*px,2,12));ctx.restore();
 }
 if(survey?.runway){
  const strip=new Path2D(survey.runway);
  fill(strip,day?'#969d8e':'#445962');line(strip,day?'#766744':'#c4c6a9',8);
 }
 ctx.save();
 const width=clamp(1.45*px,10,26);
 ctx.lineCap='butt';
 if(lane||ink?.access){
  ctx.save();
  if(water){const dry=new Path2D(water);dry.rect(-5,-5,W+10,H+10);ctx.clip(dry,'evenodd')}
  if(lane){line(lane,day?'#686050':'#152b36',width*1.92);line(lane,day?'#fff7dd':'#e6d1a6',width)}
  if(close&&ink?.access){line(ink.access,day?'#745237':'#293537',width);line(ink.access,day?'#e7ce9f':'#c6ad81',width*.65)}
  ctx.restore();
  for(const [type,span] of ink?.span||[])if(type==='bridge'){
   line(span,day?'#725437':'#26262c',width*2);line(span,day?'#b88963':'#e4b47d',width*1.2);
  }
 }
 if(rail){
  const g=clamp(1.8*px,11,38);
  line(rail,day?'#685344':'#061b23',g*2.08);
  line(rail,day?'#fcf2d4':'#e9b579',g*1.18);
  if(close){
   line(rail,day?'#7a5131':'#d1985f',g*2.45,[g*.44,g*.94]);
   line(rail,day?'#7a5131':'#ffe0ae',g*1.27);
  }
  line(rail,day?'#fff8df':'#143037',g*.51);
 }
 ctx.restore();ctx.restore();
}

function paintLand(k,overview=false){
 if(k===3&&!overview){paintLakeSheet();return}
 if(!overview&&regionalSheets[k]){regionalLand(k);return}
 if(k>=26){paintAnnaLand(k,overview);return}
 if(overview&&!islandSurveys[k]){worldPlate(k);return}
 const [x,y,a,b]=A.boxes[k],[,,,,,free]=terrain[k];
 const [land,waterPath]=overview&&z<.07?tinyAreas[k]:terrain[k];
 const detailed=overview&&!mobile();
 const sea=detailed?overviewWater(k):waterPath;
 ctx.save();ctx.translate(x,y);
 const thin=1/z, ink=day?'#55736f':'#729994';
 if(!overview){
  ctx.save();
  const outside=new Path2D(shell[k]);outside.rect(-390,-390,a+780,b+780);
  ctx.clip(outside,'evenodd');
  for(const d of [640,473,332,230,154,96,55,26]){
   line(shell[k],day?'#738c7b5c':'#69959456',d);
   line(shell[k],day?'#b9cfbf':'#142b34',Math.max(1,d-1.6*thin));
  }
  ctx.restore();
 }
 const grad=ctx.createLinearGradient(0,0,a*.6,b);
 grad.addColorStop(0,day?'#f6f7e9':'#426260');grad.addColorStop(.58,day?'#dfeddd':'#2e5050');grad.addColorStop(1,day?'#f7f3e7':'#243f45');
 fill(land,grad);
 ctx.save();ctx.clip(land,'evenodd');
 if(!overview){
  for(const d of [105,59,25])line(land,day?'#7b9d9233':'#15273236',d);
  line(land,day?'#66817640':'#94b9a836',49,[thin*.7,thin*6]);
  line(land,day?'#d7e3d3':'#294547',31);
 }
 ctx.restore();line(land,ink,Math.max(2,(overview?.8:1.05)*thin));
 shadeCliffs(k,overview);if(!overview||z>.048)forest(k,x,y,land);
 relief(k,land,overview);
 if(sea){
  ctx.save();ctx.clip(free,'evenodd');
  if(detailed){ctx.beginPath();ctx.rect(0,0,a,b);ctx.clip()}
  const water=ctx.createLinearGradient(0,0,a*.6,b);
  water.addColorStop(0,day?'#a1dfeb':'#41999e');water.addColorStop(1,day?'#6eb6ce':'#14627e');
  fill(sea,water);
  ctx.save();ctx.clip(sea,'evenodd');
  if(ridgesByRegion[k][2])fill(ridgesByRegion[k][2],day?'#67afc5':'#145573');
  if(!overview){
   line(sea,'#9bffff28',45);line(sea,'#b4faff32',17);
   line(sea,'#b4faff1c',96,[thin*.7,thin*6]);
  }
  ctx.restore();
  line(sea,day?'#43879b':'#74cbda',detailed?clamp(.85*thin,1.6,10):Math.max(2,1.05*thin));
  ctx.restore();
 }
 if(!overview)settlement(k,x,y,land,sea);
 if(detailed&&civilPlates[k]){if(z>.055)civilDrawing(k,true)}
 else paintInfrastructure(k,overview);
 ctx.restore();
}
function graticule(){
 const step=z<.032?2000:z<.105?1000:z<.38?500:z<1?200:100;
 const [vw,vh]=viewSize(),x0=cx-vw/2/z,x1=cx+vw/2/z,y0=cy-vh/2/z,y1=cy+vh/2/z;
 ctx.beginPath();
 for(let x=Math.floor(x0/step)*step;x<x1;x+=step){ctx.moveTo(x,y0);ctx.lineTo(x,y1)}
 for(let y=Math.floor(y0/step)*step;y<y1;y+=step){ctx.moveTo(x0,y);ctx.lineTo(x1,y)}
 ctx.strokeStyle=day?'#28454e1e':'#d7f6f31d';ctx.lineWidth=.8/z;ctx.stroke();
}
function inFrame(x,y,a=0,b=0,margin=3){
 const [vw,vh]=viewSize();
 return Math.abs(x+a/2-cx)*z<=vw/2+a*z/2+margin&&Math.abs(y+b/2-cy)*z<=vh/2+b*z/2+margin;
}
function connections(){
 // Unselected connections first, then the active itinerary.
 for(const lit of (route.length?[false,true]:[false]))for(const edge of worldPassages){
  if(route.length&&activePassage(edge)!==lit)continue;
  const {kind,d,oneWay,control}=edge;
  const [x,y]=worldEnd(edge.start),[u,v]=worldEnd(edge.end);
  if(!lit&&kind===4&&z<.036)continue;
  line(d,day?'#f4f3e3':'#142d33',(lit?6:3)/z);
  if(kind===1){
   line(d,lit?'#ffbf57':day?'#846437':passColor(1),(lit?8:5)/z,[1.15/z,4.35/z]);
   line(d,lit?'#ffbf57':day?'#916623':passColor(1),(lit?4.7:3.3)/z);
   line(d,day?'#ecefd8':'#172a32',(lit?2.3:1.55)/z);
  }else line(d,lit?'#ffcc6f':passColor(kind),(lit?3.5:1.6)/z,passDash(kind).map(v=>v/z));
  if(oneWay&&Math.hypot(u-x,v-y)*z>20){
   const mx=(x+2*control[0]+u)/4,my=(y+2*control[1]+v)/4;
   ctx.save();ctx.translate(mx,my);ctx.rotate(Math.atan2(v-y,u-x));ctx.scale(1/z,1/z);
   const arrow='M-4 -4L4 0L-4 4Z';
   line(arrow,'#102632',2);fill(arrow,lit?'#ffcc6f':passColor(kind));ctx.restore();
  }
  for(const [a1,b1] of [[x,y],[u,v]])circle(a1,b1,(lit?4:2.6)/z,lit?'#ffcc6f':passColor(kind),'#102632',1/z);
 }
}
let occupied=[];
function controlBounds(){
 const result=[];
 const base=canvas.getBoundingClientRect();
 for(const el of document.querySelectorAll('.maptop, .rail, .corner,.bp-return,.bp-world, #instruments, #mini:not([hidden]), #coords, #stamp, #popup:not([hidden])')){
  const b=el.getBoundingClientRect();
  if(b.width&&b.height)result.push([b.x-base.x+b.width/2,b.y-base.y+b.height/2,b.width+6,b.height+6]);
 }
 return result;
}
function reserveControls(){occupied.push(...controlBounds())}
// A direct link and a tap must leave the selected symbol outside the card.
// Read layout only on selection/resize/rotation, never on a pointer move.
function revealSelection(){
 const p=get(selected);if(!p||mode==='world'||p.k!==region||$('popup').hidden)return;
 const [x,y]=screen(p.x,p.y),controls=controlBounds();
 const clear=(u,v)=>u>=24&&v>=30&&u<=w-24&&v<=h-24&&!controls.some(([a,b,c,d])=>Math.abs(u-a)<c/2+24&&Math.abs(v-b)<d/2+26);
 if(clear(x,y))return;
 let best=Infinity,dx=0,dy=0;
 const xs=[w/2,clamp(x,26,w-26)],ys=[h/2,clamp(y,32,h-26)];
 for(const [a,b,c,d] of controls){xs.push(a-c/2-30,a+c/2+30);ys.push(b-d/2-32,b+d/2+32)}
 for(const u of xs)for(const v of ys){
  const score=(u-w/2)**2+(v-h/2)**2;
  if(score<best&&clear(u,v)){best=score;[dx,dy]=unrotate((u-x)/z,(v-y)/z)}
 }
 if(best<Infinity){cx-=dx;cy-=dy;frame()}
}
function focusPack(pack){
 $('dialog').close();cancelWheel();closePopup();
 let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
 for(const p of pack){
  const [u,v]=rotate(p.x,p.y);
  x0=Math.min(x0,u);x1=Math.max(x1,u);y0=Math.min(y0,v);y1=Math.max(y1,v);
 }
 [cx,cy]=unrotate((x0+x1)/2,(y0+y1)/2);
 z=clamp(Math.min((w-136)/Math.max(x1-x0,1),(h-168)/Math.max(y1-y0,1)),z,Math.min(z*4,8));
 constrain();duringMove();
}
function fits(x,y,a,b){
 const xPad=a/2+3,yPad=b/2+3;
 for(let i=occupied.length-1;i>=0;i--){
  const q=occupied[i];
  if(Math.abs(q[1]-y)<q[3]/2+yPad&&Math.abs(q[0]-x)<q[2]/2+xPad)return false;
 }
 return true;
}
function drawPin(x,y,pack,palette,progress,small=false){
 const p=pack[0],n=pack.length,checked=n===1&&progress.has(p.id);
 const showStamp=(o,x,y,s)=>{
  ctx.drawImage(signStamp(o.j,o.sign),x-s/2,y-s/2,s,s);
  if(o.reviewBank&&o.j===69){
   box(x-11,y-13,11,12,3,'#f5c984','#0d252f');
   font(10);words('?',x-5.5,y-6,'#0b212b');
  }
 };
 if(small||palette||p.reviewBank){
  // Mixed and uniform groups both display the number of records.
  showStamp(p,x-(n>1?2:0),y-(n>1?2:0),small?24:29);
  if(n>1||checked){
   const count=checked?'✓':String(n);
   const tw=count.length*5.45+5,tx=x+13-tw/2,ty=y+8;
   box(tx-tw/2,ty-6,tw,12,3,checked?'#75f4c8':'#0a1e27',checked?'#0c2e33':pinColor(p.j));
   font(9.5);words(count,tx,ty+.45,checked?'#12373a':'#fff5dc');
  }
  const span=small?25:31,r=small?14:17;
  occupied.push([x,y,span,span]);hits.push([x,y,r,r,n>1?{pack}:p]);
  return;
 }
 {
  const long=p.j>=46&&p.j<=51;
  const badge=checked||n>1;
  showStamp(p,x-(badge?2:0),y+(badge?2:0),badge?long?30:28:long?35:32);
  if(n>1||checked){
   // The top right corner contains the muzzle or the arrow head.
   const b=n>99?23:n>9?18:14,tx=long?x-15+b/2:x+15-b/2;
   const ink=checked?'#75f4c8':pinColor(p.j);
   box(tx-b/2-1,y-16,b+2,15,4,'#0a1f29');
   box(tx-b/2,y-15,b,13,3,ink);
   if(checked){
    ctx.beginPath();ctx.moveTo(tx-3.5,y-9);ctx.lineTo(tx-1,y-6);ctx.lineTo(tx+4,y-11);
    ctx.strokeStyle='#082f31';ctx.lineWidth=2;ctx.stroke();
   }else{
    font(10);words(String(n),tx,y-8,'#0b232c');
   }
  }
 }
 occupied.push([x,y,31,31]);hits.push([x,y,17,17,n>1?{pack}:p]);
}
// Draw into either the live map or the form preview. A player's colour
// frames the atlas symbol, without changing its own artwork or meaning.
function personalMarker(g,tint,pinType,bookmark=false){
 const typed=pinType!=null,ink='#0a1c24';
 const shape=bookmark?(typed?'M-12 -14H12V14L0 9L-12 14Z':'M-6 -7H6V7L0 3L-6 7Z'):
  (typed?'M0 0C-4 -6 -16 -12 -16 -22A16 16 0 1 1 16 -22C16 -12 4 -6 0 0Z':'M0 0C-2-4-12-11-12-19A12 12 0 1 1 12-19C12-11 3-4 0 0Z');
 g.fillStyle=personalColors[tint];g.fill(path(shape));
 if(bookmark||typed){
  g.lineJoin='round';g.lineWidth=1.8;g.strokeStyle=ink;g.stroke(path(shape));
 }
 if(!bookmark||typed){
  const y=bookmark?-2.5:typed?-22:-19,r=bookmark?10:typed?13:5;
  g.fillStyle='#132932';g.beginPath();g.arc(0,y,r,0,Math.PI*2);g.fill();
  if(typed)g.drawImage(signStamp(pinType),-r,y-r,2*r,2*r);
 }
}
function drawNotes(panel,printed){
 const obstacles=panel.concat(printed);
 for(const p of run().notes){
  if(p.k!==region||!inFrame(p.x,p.y,0,0,24)||hideDone&&run().done.includes(p.id))continue;
  const typed=p.pinType!=null;
  if(selected!==p.id&&(spoilerFree()||typed&&(!pinAllowed(p.pinType)||active.size&&!active.has(p.pinType))))continue;
  const [x,y]=screen(p.x,p.y);
  // A note on a roof or a name is a bookmark of that location. Keep
  // its coordinates intact and place the tab just outside the artwork.
  const obstacle=obstacles.find(q=>Math.abs(x-q.x)<q.a/2+(typed?17:13)&&Math.abs(y-(typed?19:15)-q.y)<q.b/2+(typed?20:16));
  if(obstacle){
   const q=obstacle;
   let placed=false;
   for(const a of typed?[30,16]:[16]){
    const slack=a/2+4;
    const sides=[[q.x+q.a/2+slack,q.y],[q.x-q.a/2-slack,q.y],[q.x,q.y-q.b/2-slack],[q.x,q.y+q.b/2+slack]];
    const spot=sides.sort(([u,v],[i,j])=>Math.hypot(u-x,v-y)-Math.hypot(i-x,j-y)).find(([u,v])=>fits(u,v,a,a));
    if(!spot)continue;
    const [u,v]=spot;
    ctx.save();ctx.translate(u,v);
    if(typed&&a<30)ctx.scale(a/30,a/30);
    personalMarker(ctx,p.tint,p.pinType,true);ctx.restore();
    hits.push([u,v,a/2,a/2,p]);occupied.push([u,v,a,a,'note']);
    placed=true;break;
   }
   if(placed)continue;
  }
  ctx.save();ctx.translate(x,y);
  personalMarker(ctx,p.tint,p.pinType);ctx.restore();
  hits.push([x,y-(typed?19:15),typed?17:15,typed?21:19,p]);occupied.push([x,y-(typed?19:14),typed?36:32,typed?42:40]);
 }
}
// Draw labels, structures and marker groups in the same north-up layout,
 // then project their centres to the display. The glyphs, gaps, fixed offsets
 // and hit rectangles turn together. No resampling of previously drawn frames.
function placeInk(draw,world=false){
 const degrees=screenNorth();
 if(!degrees)return draw();
 const axes=sheetAxis(world?'world':region);
 const rad=degrees*Math.PI/180,c=Math.cos(rad),s=Math.sin(rad);
 const originalZoom=z,originalFit=fit,first=hits.length,oldX=cx,oldY=cy;
 const mx=w/2,my=h/2;
 const fitted=sheetFitted();
 paperView={axes,c,s,scale:1};
 ctx.save();
 try{
  // At fit, the whole page may shrink to fit its rotated corners. Layout
  // is computed at the north-up scale and the result is uniformly scaled.
  if(fitted){fit=baseScale();z=fit;[cx,cy]=sheetCenter()}
  const scale=paperView.scale=originalZoom/z;
  const dx=(cx-oldX)*originalZoom,dy=(cy-oldY)*originalZoom*sheetAspect();
  const co=Math.cos(rad+axes.rad),si=Math.sin(rad+axes.rad);
  const ax=mx+dx*co-dy*si,ay=my+dx*si+dy*co;
  paperView.ax=ax;paperView.ay=ay;paperView.fitted=fitted;
  ctx.translate(ax,ay);ctx.rotate(rad);ctx.scale(scale,scale);ctx.translate(-mx,-my);
  draw();
  const project=(x,y)=>[ax+scale*(c*(x-mx)-s*(y-my)),ay+scale*(s*(x-mx)+c*(y-my))];
  for(let i=first;i<hits.length;i++){
   const h=hits[i];[h[0],h[1]]=project(h[0],h[1]);
   h[2]*=scale;h[3]*=scale;h[6]=c;h[7]=s;
  }
  if(overscan)return;
  if(world){
   for(const name of areaNames){
    [name.x,name.y]=project(name.x,name.y);
    for(const g of name.chars){
     [g.x,g.y]=project(g.x,g.y);g.dx*=scale;g.dy*=scale;
     g.c=c;g.s=s;
    }
   }
  }else{
   const entries=region===3?[lakeDrawn,lakePrinted]:[regionalDrawn,regionalPrinted];
   for(const rows of entries)for(const o of rows){
    [o.x,o.y]=project(o.x,o.y);
    o.inkWidth=o.a*scale;o.inkHeight=o.b*scale;o.inkCos=c;o.inkSin=s;
    o.a=Math.abs(c)*o.inkWidth+Math.abs(s)*o.inkHeight;
    o.b=Math.abs(s)*o.inkWidth+Math.abs(c)*o.inkHeight;
   }
  }
 }finally{ctx.restore();paperView=null;z=originalZoom;fit=originalFit;cx=oldX;cy=oldY}
}
function paintScene(){
 hits=[];occupied=[];if(mode!=='world'&&document.body.classList.contains('compactWorld'))document.body.classList.remove('compactWorld');
 // Canvas dimensions are integers. Use the actual ratio on each axis for
 // both the resting sheet and its overscanned drag surface.
 const rx=ctx.canvas.width/(w+2*overscan),ry=ctx.canvas.height/(h+2*overscan);
 ctx.setTransform(rx,0,0,ry,overscan*rx,overscan*ry);ctx.lineJoin='round';ctx.lineCap='round';
 background();ctx.save();ctx.translate(w/2,h/2);ctx.rotate(orientation().rad);ctx.scale(z,z*sheetAspect());ctx.translate(-cx,-cy);
 landscape();
 ctx.restore();
 if(!moving){ctx.save();ctx.globalAlpha=mode==='detail'?.28:1;ctx.fillStyle=grain();ctx.fillRect(0,0,w,h);ctx.restore()}
 reserveControls();
 if(mode==='world')placeInk(worldLabels,true);
 else {mapPrint.draw();fieldPoints.paint();sourceGuide.paint();topography.mark()}
}
// Bake labels, hit targets, tracks and terrain together. Reproject from this
// original scene during input, never resample the preceding video frame.
const motionSheet=document.createElement('canvas');
motionSheet.setAttribute('aria-hidden','true');
motionSheet.style.cssText='position:absolute;pointer-events:none;transform-origin:0 0;will-change:transform;display:none;contain:strict';
canvas.after(motionSheet);
let motion=null,readyMotion=null,preparation=0;
// Prepare the first panning surface during a spare idle slice. No idle
// loop: a new preparation is scheduled only after a settled view changes.
function primeMotion(){
 if(!window.requestIdleCallback||document.hidden||painting||$('dialog').open||originPin&&!selected)return;
 if(preparation)cancelIdleCallback(preparation);
 preparation=requestIdleCallback(slot=>{
  preparation=0;
  if(slot.timeRemaining()<11||document.hidden||moving||dirty||painting||$('dialog').open||!w||!h)return;
  const previousHits=hits,previousOccupied=occupied;
  try{
   moving=true;panScene(true);readyMotion=motion;
  }finally{
   hits=previousHits;occupied=previousOccupied;motion=null;moving=false;
  }
 });
}
function panScene(prime=false){
 const current=run(),key=[mode,region,islandFocus,w,h,day,lang,orientation().deg,allPinsShown(),spoilerFree(),pinTopic?.key,selected,originPin,
  route.join(','),[...active].join(','),hideDone,book.current,mapDifficulty(),current.level,current.done.length,topography.state(),fieldPoints.version(),sourceGuide.version()].join('/');
 const pad=clamp(Math.round(Math.max(w,h)*.19),144,272),a=w+pad*2,b=h+pad*2;
 if(!prime&&!motion&&readyMotion){
  motion=readyMotion;readyMotion=null;
  motionSheet.style.display='block';
 }
 if(motion&&motion.key===key&&(!originPin||selected)){
  const scale=z/motion.z;
  const [dx,dy]=rotate((motion.cx-cx)*z,(motion.cy-cy)*z);
  const x=a/2*(1-scale)+dx,y=b/2*(1-scale)+dy;
  if(scale>=.825&&scale<=1.22&&Math.abs(dx)<(a*scale-w)/2-2&&Math.abs(dy)<(b*scale-h)/2-2){
   motionSheet.style.transform=`translate3d(${x}px,${y}px,0) scale(${scale*motion.mx},${scale*motion.my})`;
   hits=motion.projected;
   for(let i=0;i<hits.length;i++){
    const src=motion.targets[i],target=hits[i];
    target[0]=(src[0]-w/2)*scale+w/2+dx;target[1]=(src[1]-h/2)*scale+h/2+dy;
    target[2]=src[2]*scale;target[3]=src[3]*scale;
   }
   return;
  }
 }
 const saved=ctx;
 try{
  overscan=pad;
  px=Math.min(restingDpr,mobile()?1.45:1,Math.sqrt(1340000/(a*b)));
  const width=Math.round(a*px),height=Math.round(b*px);
  if(motionSheet.width!==width)motionSheet.width=width;
  if(motionSheet.height!==height)motionSheet.height=height;
  ctx=motionSheet.getContext('2d',{alpha:false});
  paintScene();
  const mx=a/width,my=b/height;
  motion={key,cx,cy,z,targets:hits,projected:hits.map(q=>q.slice()),mx,my};
  Object.assign(motionSheet.style,{left:-pad+'px',top:-pad+'px',width:width+'px',height:height+'px',transform:`translate3d(0,0,0) scale(${mx},${my})`,display:prime?'none':'block'});
 }finally{ctx=saved;px=restingDpr;overscan=0}
}
function paint(){
 if(!w||!h)return;
 if(moving){
  panScene();
  // Start the idle timeout only once the requested frame has been painted.
  clearTimeout(stopTimer);stopTimer=setTimeout(finishGesture,120);
 }
 else{
  if(motion){
   motionSheet.style.display='none';motion=null;
  }
  readyMotion=null;
  paintScene();worldFocus.refresh();primeMotion();
 }
 // Keep the overview clickable in the narrow margin of a fitted sheet.
 if(mode==='detail'&&!mobile()&&w>=650&&h>=645){
  const [width,height]=rotatedSize(...targetBox().slice(2));
  preview.classList.toggle('marginMini',z<=fit*1.001&&w-width*z<324&&h-height*z<340);
 }
 mini();
 const zoomLabel=$('zoom'),zoomText=(z/fit).toFixed(1)+'×';if(zoomLabel&&zoomLabel.textContent!==zoomText)zoomLabel.textContent=zoomText;

 updateCoords();
}
let originPin=null;
function origin(){
 const p=get(originPin);
 return mode!=='world'&&p?.k===region?p:null;
}
// Pleasant Valley is drawn a quarter turn clockwise from the north-up
// reference. The view and compass share that correction. Only an explicit
// turn in the open region may override north-up.
function northBase(k=mode==='world'?'world':region){return [5,9].includes(k)?90:({"18":180,"24":180,"25":270}[k]||0)}
function screenNorth(){return compassAngle(orientation().deg+northBase())}
function headingBetween(o,u,v,k=o.k){
 if(Math.hypot(u-o.x,v-o.y)<.01)return null;
 return (Math.round(Math.atan2(u-o.x,(o.y-v)*mapAspect(k))*180/Math.PI)-northBase(k)+720)%360;
}
function azimuth(angle){
 const dir=lang===2?['N','NE','E','SE','S','SO','O','NO']:lang?['N','NE','E','SE','S','SW','W','NW']:['С','СВ','В','ЮВ','Ю','ЮЗ','З','СЗ'];
 return angle===null?'':String(angle).padStart(3,'0')+'° '+dir[Math.round(angle/45)%8];
}
function bearingTo(p){
 const o=origin();
 return o?azimuth(headingBetween(o,p.x,p.y)):'';
}
function drawOrigin(){
 const o=origin();if(!o)return;
 const [x,y]=screen(o.x,o.y);
 circle(x,y,16,'#103b4666','#64fff1',2);circle(x,y,5,'#64fff1','#102126',1.8);
}
// Use the very same local outlines as the worker, even after rotation.
// Do not classify unreviewed waters or display inferred safety zones.
function waterReadout(k,x,y){
 const measured=civilPlates[k]?.survey?.ice;
 if(!measured&&k!==3&&k!==4&&k!==5&&k!==6&&k!==7)return '';
 const [,,width,height]=A.boxes[k];
 if(x<0||y<0||x>width||y>height)return '';
 const g=spruceCache.probeSurface??=surface(1,1).getContext('2d');
 const within=path=>path&&g.isPointInPath(path,x,y,'evenodd');
 if(k===16||k===24||k===30){
  for(const [u,v,rot,halfW,halfH,,lean] of plateReview[k].falls){
   const dx=x-u,dy=y-v;
   if(Math.abs(dx)>36||Math.abs(dy)>36)continue;
   const c=Math.cos(rot),s=Math.sin(rot);
   const p=spruceCache.airfall??=new Path2D(airfieldFallShape().face);
   if(g.isPointInPath(p,(dx*c+dy*s)*lean*14/halfW,(dy*c-dx*s)*19/halfH))return t('Водопад','Waterfall');
  }
 }
 const poison=civilPlates[k]?.survey?.toxic;
 if(poison&&within(spruceCache['toxic'+k]??=new Path2D(poison)))return t('Токсичная вода','Toxic water');
 if(!within(overviewWater(k)))return '';
 if(k===17){
  g.lineWidth=34;
  if(civilInk(k).span.some(([type,path])=>type==='grade'&&g.isPointInStroke(path,x,y)))return '';
 }
 if(k===8){g.lineWidth=66;if(g.isPointInStroke(civilInk(k).rail,x,y))return ''}
 if(measured||k===4||k===6){
  if(within(walkedPaths(k).sea))return t('Открытая вода','Open water');
  const thin=measured?walkedPaths(k).thin:spruceCache['coastWeak'+k]??=surveyPath(k,localWays[k][4]);
  if(within(thin))return t('Слабый лёд','Weak ice');
 }
 return t('Лёд','Frozen surface');
}
function updateCoords(){
 if(mode==='detail')topography.readout();
 if(mode==='detail'&&isTrack(region)){
  const [X,Y]=A.boxes[region],[px,py]=position?pointAt(...position):[cx,cy];
  const value=waterReadout(region,px-X,py-Y)||t('Схема без масштаба','Diagram not to scale');
  if($('coords').textContent!==value)$('coords').textContent=value;
  return;
 }
 const [x0,y0]=targetBox(),start=origin(),goal=start&&get(selected);
 const [u,v]=goal?[goal.x,goal.y]:position?pointAt(...position):[cx,cy];
 const kind=!goal&&mode==='detail'&&position?waterReadout(region,u-x0,v-y0):'';
 const head=kind||(goal?t('Цель','Target'):position?t('Курсор','Cursor'):t('Центр','Center'));
 const yaw=headingBetween(start||{x:cx,y:cy},u,v);
 const pointer=document.querySelector('#tools .aim');
 if(pointer){
  const opacity=yaw===null?'0':'1';if(pointer.getAttribute('opacity')!==opacity)pointer.setAttribute('opacity',opacity);
  if(yaw!==null)pointer.setAttribute('transform','rotate('+(yaw+screenNorth())+')');
 }
 const value=`${head}   X ${Math.round(u-x0)}   Y ${Math.round(v-y0)}${yaw===null?'':'  ·  '+azimuth(yaw)}`;
 if($('coords').textContent!==value)$('coords').textContent=value;
}
// A mixed cluster should not suggest that every pin is the same item.
// Preview distinct silhouettes on hover and keep the full list one click away.
let hoverPack=null,hoverLang;
function groupPreview(pack){
 const breakdown=new Map();
 for(const p of pack){
  const key=p.sign||p.j;
  if(!breakdown.has(key))breakdown.set(key,{p,n:0});
  breakdown.get(key).n++;
 }
 const icons=[...breakdown.values()].sort((a,b)=>b.n-a.n);
 const anchor=pack[0].anchor;
 const name=anchor&&pack.every(p=>p.anchor===anchor)?esc(label(get(anchor))):'';
 return (name?'<strong>'+name+'</strong>':'')+'<div class="hoverSigns">'+
   icons.slice(0,5).map(({p,n})=>'<span>'+glyph(p.j,20,p.sign)+(n>1?n:'')+'</span>').join('')+
   (icons.length>5?'…':'')+'</div>'+pinCountText(pack.length)+t(' · открыть список',' · view list');
}
function hoverAt(e,x,y,o){
 const tt=$('hover');
 if(e.pointerType==='touch'||placing||!o||hands.size){tt.hidden=true;return}
 if(hoverSite(tt,x,y,o))return;
 clearPeek(tt);
 if(o.pack){
  if(hoverPack!==o.pack||hoverLang!==lang||!tt.firstElementChild){
   tt.innerHTML=groupPreview(o.pack);hoverPack=o.pack;hoverLang=lang;
  }
 }else{
  hoverPack=null;
  const text=(o.to?nameOf(o.to):label(o))+(o.reviewBank?t(' · место требует сверки',' · location needs verification'):'');
  if(tt.textContent!==text||tt.firstElementChild)tt.textContent=text;
 }
 tt.hidden=false;
 const width=tt.offsetWidth,height=tt.offsetHeight;
 tt.style.left=clamp(x-width/2,4,w-width-5)+'px';
 tt.style.top=(y<height+25?y+24:y-height-21)+'px';
}
function quickPin(x,y){
 if(mode==='world'){const k=hit(x,y)?.to;if(k){changeRegion(k)}else toast(t('Сначала откройте регион','Open a region first'));return}
 const [u,v]=pointAt(x,y).map(Math.round);
 if(!inside(region,u,v))return toast(t('Выберите место внутри региона','Choose a spot in this region'));
 $('hover').hidden=true;editNote(null,u,v);
}
canvas.oncontextmenu=e=>{e.preventDefault();if(e.pointerType!=='touch'&&!hands.size)quickPin(...pointer(e))};
canvas.onpointerleave=()=>{position=null;worldFocus.clear();$('hover').hidden=true;updateCoords()};
function hit(x,y){
 let nearest=null,best=Infinity;
 for(let i=hits.length-1;i>=0;i--){
  const [sx,sy,rx,ry,target,,c=1,s=0]=hits[i];
  const dx=(x-sx)*c+(y-sy)*s,dy=(y-sy)*c-(x-sx)*s;
  if(Math.abs(dx)>rx||Math.abs(dy)>ry)continue;
  if(hits[i][5]==='paper'||!target?.pack&&!target?.j)return nearest||target;
  const distance=dx*dx+dy*dy;
  if((distance<=rx*rx||target?.pack&&Math.abs(dx)<=15&&Math.abs(dy)<=15)&&distance<best){nearest=target;best=distance;if(!distance)break}
 }
 return nearest;
}
const hands=new Map();
let moved=false,startPos,prevTap;
let gestureBox=null;
const pointer=e=>{
 const r=gestureBox||canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];
};
function pair(){
 const [[x,y],[a,b]]=[...hands.values()];
 return [(x+a)/2,(y+b)/2,Math.max(3,Math.hypot(x-a,y-b))];
}
canvas.onpointerdown=e=>{
 worldFocus.clear();cancelWheel();
 if(e.button!==0)return;
 gestureBox=canvas.getBoundingClientRect();
 canvas.setPointerCapture(e.pointerId);
 const p=pointer(e);hands.set(e.pointerId,p);
 moved=hands.size>1;startPos=p;$('hover').hidden=true;clearTimeout(holdTimer);
 if(e.pointerType==='touch'&&hands.size===1&&mode!=='world')holdTimer=setTimeout(()=>{
   if(!moved&&hands.has(e.pointerId)){moved=true;quickPin(...p)}
 },610);
 canvas.classList.add('grabbing');
};
canvas.onpointermove=e=>{
 const old=hands.get(e.pointerId);
 if(!old&&mode==='world'&&e.pointerType==='mouse'&&!placing){
  worldFocus.move(e);return;
 }
 const [x,y]=pointer(e);
 if(e.pointerType!=='touch'){position=[x,y];if(!old)updateCoords()}
 if(!old){
  if(topography.picking()){canvas.style.cursor='crosshair';$('hover').hidden=true;return}
  const surveyTarget=!placing&&mode==='detail'&&fieldPoints.at(x,y);
  const target=surveyTarget||targetAt(x,y);
  if(surveyTarget){canvas.style.cursor='pointer';fieldPoints.hover(surveyTarget,x,y);return}
  hoverAt(e,x,y,target);
  canvas.style.cursor=placing?'crosshair':target?'pointer':'grab';
  return;
 }
 if(hands.size===1){
  if(!moved&&Math.hypot(x-startPos[0],y-startPos[1])<4)return;
  moved=true;clearTimeout(holdTimer);const [dx,dy]=unrotate(x-old[0],y-old[1]);cx-=dx/z;cy-=dy/z;hands.set(e.pointerId,[x,y]);
  constrain();duringMove();
 }else{
  const [u,v,d]=pair();hands.set(e.pointerId,[x,y]);
  const [a,b,D]=pair();const [dx,dy]=unrotate(a-u,b-v);cx-=dx/z;cy-=dy/z;zoom(D/d,a,b,true);
 }
};
// The canvas acts on pointerup. A synthetic click on the new dialog
// would immediately select the row that appeared under the finger.
canvas.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
canvas.onpointerup=canvas.onpointercancel=e=>{
 gestureBox=null;
 clearTimeout(holdTimer);if(!hands.delete(e.pointerId))return;
 if(hands.size)return;
 canvas.classList.remove('grabbing');
 if(e.type==='pointercancel'||moved){prevTap=null;return}
 const [x,y]=pointer(e);
 if(mobileOpen&&mobile()){mobileOpen=false;render();return}
 if(topography.picking()){prevTap=null;topography.pick(x,y);return}
 if(placing){
  const [u,v]=pointAt(x,y).map(Math.round);
  if(inside(region,u,v))editNote(null,u,v);
  else toast(t('Выберите точку внутри листа.','Pick a point inside the sheet.'));
  return;
 }
 if(mode==='detail'&&fieldPoints.openAt(x,y)){prevTap=null;return}
 const o=mode==='world'&&e.pointerType==='mouse'?worldFocus.pick(x,y):targetAt(x,y);
 // A highlighted item may cover its group at a shared building anchor.
 const pack=o?.pack||(o?.j&&selected===o.id&&hits.find(h=>h[4]?.pack?.includes(o))?.[4].pack);
 const doorway=mode==='detail'&&passageTarget(o);
 if(doorway){
  prevTap=null;inspectDrawing(doorway);
 }else if(pack){prevTap=null;showPack(pack)}
 else if(o?.to)changeRegion(o.to);
 else if(region===26&&o?.id==='l749'){prevTap=null;changeRegion(annaExitIndex[756][0])}
 else if(o?.rank===3&&annaExitIndex[o.id.slice(1)])changeRegion(annaExitIndex[o.id.slice(1)][0]);
 else if(o){
  if(mode==='detail'&&vehicleCabin.has(o)){
   prevTap=null;closePopup();vehicleCabin.open(o.id);return;
  }
  if(mode==='detail'&&siteFor(o)&&!outdoors(o)&&!o.deck&&!isTrack(o.k)){
   prevTap=null;inspectDrawing(o);return;
  }
  selectItem(o.id,false);
 }
 else{
  closePopup();
  if(prevTap&&performance.now()-prevTap[0]<330&&Math.hypot(prevTap[1]-x,prevTap[2]-y)<28){zoom(1.75,x,y);prevTap=null}
  else prevTap=[performance.now(),x,y];
 }
};
// Wheel detents arrive in large jumps. Preserve the focal point and consume
// the full logarithmic delta in small steps. Touchpad deltas stay immediate.
let scrollFrame=0,scrollDelta=0,scrollPoint;
function cancelWheel(){
 if(scrollFrame)cancelAnimationFrame(scrollFrame);
 scrollFrame=scrollDelta=0;
}
function scrollStep(){
 const d=clamp(scrollDelta,-.078,.078),old=z;
 scrollDelta-=d;scrollFrame=0;
 zoom(Math.exp(d),...scrollPoint);
 if(old===z||Math.abs(scrollDelta)<.00001)scrollDelta=0;
 else scrollFrame=requestAnimationFrame(scrollStep);
}
canvas.addEventListener('wheel',e=>{
 e.preventDefault();$('hover').hidden=true;
 scrollPoint=pointer(e);
 const d=-clamp(e.deltaY*(e.deltaMode?18:1),-180,180)*.0024;
 if(d*scrollDelta<0)cancelWheel();
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){cancelWheel();zoom(Math.exp(d),...scrollPoint);return}
 scrollDelta=clamp(scrollDelta+d,-.86,.86);
 if(!scrollFrame)scrollStep();
},{passive:false});
canvas.onkeydown=e=>{
 let vectors={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0],ArrowLeft:[-1,0]};
 if(!vectors[e.key])return;
 e.preventDefault();const [a,b]=unrotate(...vectors[e.key]);cx+=a*70/z;cy+=b*70/z;constrain();duringMove();
};
preview.onclick=e=>{
 const rect=preview.getBoundingClientRect(),[x,y,a,b]=targetBox(),[rw,rh]=rotatedSize(a,b);
 const s=Math.min(298/rw,182/rh);
 const [u,v]=unrotate(((e.clientX-rect.left)/rect.width-.5)*320/s,((e.clientY-rect.top)/rect.height-.5)*202/s);
 cx=x+a/2+u;cy=y+b/2+v;
 constrain();frame();
};
preview.onkeydown=e=>{if(e.key==='Enter')resetCamera()};


