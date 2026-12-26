'use strict';
const canvas=$('map'),preview=$('mini');
let ctx=canvas.getContext('2d',{alpha:false});
let w=0,h=0,px=1,z=1,cx=0,cy=0,fit=1,dirty=0,hits=[],moving=false,stopTimer,texture;
const geom=new Map();
function path(d){if(d instanceof Path2D)return d;if(!geom.has(d))geom.set(d,new Path2D(d));return geom.get(d)}
let turns=0,position=null,holdTimer=null;
const temporaryAngles=new Map();
// All rotations use the same full-circle scale. Older sessions stored
// signed offsets. Read them without clamping west to south.
function compassAngle(value){
 const n=Number(value);
 return Number.isFinite(n)?((Math.round(n)%360)+360)%360:0;
}
function storeAngle(key,value){
 temporaryAngles.set(key,value);save('north.'+key,value);
}
function mapOffset(k=region){
 const key=mode==='world'?'world':k;
 if(temporaryAngles.has(key))return temporaryAngles.get(key);
 return compassAngle(read('north.'+key));
}
let angleCache={};
function orientation(){
 const key=mode==='world'?'world':region;
 if(angleCache.key!==key||angleCache.turns!==turns){
  const deg=mapOffset(),rad=deg*Math.PI/180;
  angleCache={key,turns,deg,rad,c:Math.cos(rad),s:Math.sin(rad)};
 }
 return angleCache;
}
const rotate=(x,y)=>{const {c,s}=orientation();return [x*c-y*s,x*s+y*c]};
const unrotate=(x,y)=>{const {c,s}=orientation();return [x*c+y*s,y*c-x*s]};
const rotatedSize=(x,y)=>{const {c,s}=orientation();return [x*Math.abs(c)+y*Math.abs(s),x*Math.abs(s)+y*Math.abs(c)]};
const screen=(x,y)=>{const [u,v]=rotate((x-cx)*z,(y-cy)*z);return [u+w/2,v+h/2]};
const pointAt=(x,y)=>{const [u,v]=unrotate((x-w/2)/z,(y-h/2)/z);return [cx+u,cy+v]};
let overscan=0;
const viewSize=()=>rotatedSize(w+overscan*2,h+overscan*2);
function targetBox(){return mode==='world'?[0,0,40100,14400]:A.boxes[region]}
function frame(){
 if(!dirty)dirty=requestAnimationFrame(()=>{dirty=0;paint()});
}
function baseScale(){
 const [a,b]=rotatedSize(...targetBox().slice(2)),compact=mobile(),world=mode==='world';
 const side=world?(compact?32:w<700?62:93):(compact?96:142);
 const v=world?(compact?(h<415?112:207):160):(compact?(h<415?128:242):178);
 if(!world&&!compact&&region===3){
  // Leave room for the instrument strip and printed coordinates at fit.
  let pad=collapsed&&w>(h-148)*a/b+784?148:196;
  // Diagonal sheets need the vertical margin. Free it gradually on short
  // desktops so the cabin names can stay beside the shore when rotated.
  const need=clamp((b*.119+pad-h)/95,0,1);
  pad-=(pad-100)*need*clamp((b-4000)/640,0,1);
  return Math.max(.002,Math.min((w-170)/a,Math.max(85,h-pad)/b));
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
 const [u,v]=mode==='world'?[0,0]:unrotate(mobile()?29:40,!mobile()&&region===3?0:mobile()?-6:4);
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
  fit=baseScale();z=clamp(ratio*fit,fit*.72,5);
  if(fitted)[cx,cy]=sheetCenter();else constrain();
  if(selected)revealSelection();frame();
 }
}
function zoom(f,x=w/2,y=h/2,repositioned=false){
 const next=clamp(z*f,.72*fit,mode==='world'?.45:5);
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
    const transform=new DOMMatrix().translate(a+Math.cos(angle)*r,b+Math.sin(angle)*r*.62).scale(.9+rand()*1.25);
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
 if(k>=26)return terrain[k][1];
 const key=k===3?'water':'banks'+k;
 return spruceCache[key]??=(k===3?lakeBanks():plateWater(k,terrain[k][1]));
}
function paintLand(k,overview=false){
 if(k===3&&!overview&&!mobile()){paintLakeSheet();return}
 if(!overview&&!mobile()&&regionalSheets[k]){regionalLand(k);return}
 if(k>=26){paintAnnaLand(k,overview);return}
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
 for(const el of document.querySelectorAll('.maptop, .rail, .corner, #mini:not([hidden]), #coords, #stamp, #popup:not([hidden])')){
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
 z=clamp(Math.min((w-136)/Math.max(x1-x0,1),(h-168)/Math.max(y1-y0,1)),z,Math.min(z*4,5));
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
const labelsByScale=new Map();
function landmarkLabels(){
 const published=regionalLocal()?regionalLayout(region):null;
 if(isTrack(region)){
  sectionLabels(!!published);
  if(published)lakeLettering(region,z/fit>=1.82?published.close:published.rows);
  return;
 }
 if(published)lakeLettering(region,z/fit>=1.82?published.close:published.rows);
 if(published&&namesOn)regionalExits();
 const print=lakeLocal();
 if(print){
  if(namesOn)lakeLandmarkIcons();
  lakeLettering();lakeSupplement();
 }
 if(!namesOn)return;
 const priority=p=>p.rank===3?15:p.id==='l192'?14:p.id==='l620'?12:profiles[p.id]?11:p.name[0]===nameOf(region)?9:/Office|Trapper|Hydro|Forestry|Camp|Homestead|Lodge|Factory|Church/.test(p.name[1])?7:picture(p)?5:1;
 const cacheKey=[region,z>.39,lang].join('/');
 let order=labelsByScale.get(cacheKey);
 if(!order){
  order=byRegion[region].filter(p=>p.show&&(p.rank!==1||z>.39||under(p))).sort((a,b)=>priority(b)-priority(a)).map(p=>[p,picture(p),priority(p)>=7]);
  labelsByScale.set(cacheKey,order);
 }
 for(const [p,special,important] of order){
  if(!mobile()&&transitRoot(p)&&p.rank!==3)continue;
  if(print&&(lakeCaptionIds.has(p.id)||lakeInkIds.has(p.id)))continue;
  if(published&&(p.rank===3||published.ids.has(p.id)||z/fit>=1.82&&published.extra.some(t=>'l'+t[0]===p.id)))continue;
  const [x,y]=screen(p.x,p.y),exit=p.rank===3,txt=label(p);
  if(x<6-overscan||x>w-6+overscan||y<12-overscan||y>h-12+overscan)continue;

  const fs=clamp((mobile()?10:11)+z*3,11,17)+(important?1:0);
  font(fs);
  const width=Math.min(225,ctx.measureText(txt).width),bh=fs+8,bw=width+(exit?30:6);
  let cy=exit?y:y+(special?22:14);const tx=clamp(x,bw/2+6-overscan,w+overscan-bw/2-6-(exit&&!mobile()?72:0));
  if(!exit&&important&&!fits(tx,cy,bw,bh)&&fits(x,y,21,21)&&y-24>bh/2+2-overscan&&fits(tx,y-24,bw,bh))cy=y-24;
  if(cy>h+overscan-bh/2-2||!fits(tx,cy,bw,bh)||(!exit&&!fits(x,y,21,21))){
   // Keep the label separate from the pin underneath. The label is a
   // link to the building, the original point remains a link to the group.
   if((profiles[p.id]||exit)&&!spoilerFree()&&!fits(x,y,19,19)){
    const ly=[y-34,y+35,y-55,y+56].find(v=>v>=bh/2+3-overscan&&v<h+overscan-bh/2-3&&fits(tx,v,bw+6,bh+4));
    if(ly!==undefined){
     const shade=exit?'#eea361':'#234352',dir=Math.sign(ly-y);
     ctx.beginPath();ctx.moveTo(x,y+dir*16);ctx.lineTo(tx,ly);ctx.strokeStyle=exit?shade:'#a3dac8';ctx.lineWidth=1.5;ctx.stroke();
     box(tx-bw/2,ly-bh/2,bw,bh,5,shade,exit?'#ffd7a4':'#84bdad');
     words((exit?'↗  ':'')+txt,tx,ly+1,exit?'#172a30':'#f1f5ee',null,bw-6);
     occupied.push([tx,ly,bw+4,bh+4]);hits.push([tx,ly,bw/2+2,bh/2+2,p]);
    }
   }else if(!exit&&fits(x,y,19,19)){
    const sw=under(p)?'#a8d7fc':profiles[p.id]?'#ffbd76':'#a3dac8';
    drawLandmark(x,y,special,sw);
    hits.push([x,y,11,11,p]);occupied.push([x,y,20,20]);
   }
   continue;
  }
  if(exit){
   box(tx-bw/2,cy-bh/2,bw,bh,5,'#eea361','#ffd7a4');
   words('↗  '+txt,tx,cy+1,'#172a30',null,bw-6);
  }else{
   if(special){
    const sw=under(p)?'#a8d7fc':profiles[p.id]?'#ffbb77':special==='water'?'#86def7':'#98ebd3';
    drawLandmark(x,y,special,sw);
   }else circle(x,y,3,'#ecf2e7','#183038',1.8);
   words(txt,tx,cy,day?'#173842':'#f1f5ee',day?'#eaf0e7f2':'#172e36f2',width);
  }
  occupied.push([tx,cy,bw,bh],[x,y,18,18]);
  hits.push([tx,cy,bw/2+3,bh/2+3,p],[x,y,11,11,p]);
 }
}
// Group on a fixed map grid. Panning and rotation only move the centres.
let pinCache={};
function pinGroups(){
 if(spoilerFree())return;
 const progress=done();
 // The radius is in screen pixels. A single cell at overview covers
 // roughly the size of one small symbol, even on the large mainland sheets.
 const small=!mobile()&&z<fit*2.15;
 const size=mobile()?(active.size===1?37:z<fit*2.15?51:45):small?(region===3&&z*A.boxes[3][2]<640?38:28):34;
 const level=Math.round(Math.log2(z)*16);
 const key=[region,mode,run().level,size,level,lang,w,h,orientation().rad,[...active].join(','),hideDone?run().done.join(','):'*'].join('/');
 if(pinCache.key!==key){
 const groups=new Map(),radius=size/Math.pow(2,level/16);
 const cells=[];
 const pins=mapItems(),blocked=new Set();
 if(small&&(lakeLocal()||regionalLocal())&&!isTrack(region)){
  // Reserve the closest label positions first. Keep uncovered real
  // anchors and combine obscured neighbours before moving any caption.
  const text=lakeLettering(region,region===3?lakeType:regionalLayout(region).rows,true);
  for(const p of pins){
   const [x,y]=screen(p.x,p.y);
   if(text.some(t=>Math.abs(x-t.x)<t.a/2+16&&Math.abs(y-t.y)<t.b/2+16))blocked.add(p);
  }
 }
 if(!mobile()){
  // Centre on a real symbol. Prioritise entrances and independent
  // sightings over an unlocated inventory printed beside a building.
  const rank=p=>p.entrySite?0:p.sheetSite?6.5:p.j===11||p.j===12?1:categories[p.j]===2?2:
    categories[p.j]===0?3:categories[p.j]===1?4:categories[p.j]===3?5:6;
  pins.sort((p,q)=>Number(blocked.has(p))-Number(blocked.has(q))||rank(p)-rank(q));
 }
 for(const p of pins){
  const tx=Math.floor(p.x/radius),ty=Math.floor(p.y/radius);
  const sheltered=blocked.has(p),reach=sheltered?3:1;
  let group,limit=radius*radius*(sheltered?(w<1400?6.25:4):1);
  for(let u=tx-reach;u<=tx+reach;u++)for(let v=ty-reach;v<=ty+reach;v++){
   const existing=groups.get(u*65536+v);
   if(!existing)continue;
   for(const candidate of existing){
    const o=candidate[0],distance=(p.x-o.x)**2+(p.y-o.y)**2;
    if(distance<limit){group=candidate;limit=distance}
   }
  }
  if(!group){
   const key=tx*65536+ty;
   if(!groups.has(key))groups.set(key,[]);
   group=[];groups.get(key).push(group);cells.push(group);
  }
  group.push(p);
 }
 pinCache={key,cells:cells.map(pack=>{
   const palette=pack.length>1&&pack.some(o=>o.j!==pack[0].j||o.sign!==pack[0].sign||o.anchor&&o.name!==pack[0].name)?[...new Set(pack.map(o=>color[categories[o.j]]))]:null;
   return {pack,palette};
 })};
 }
 for(const {pack,palette} of pinCache.cells){
  const p=pack[0];let [x,y]=screen(p.x,p.y);
  if(x<-22-overscan||x>w+22+overscan||y<-22-overscan||y>h+22+overscan)continue;
  // At a shared anchor the selected silhouette replaces the underlying
  // group badge. Its list remains available on the next click.
  const pointed=selected&&pack.length>1&&pack.find(o=>o.id===selected);
  if(!pointed&&pack.length>1&&typeof roofBadge==='function'){
   const badge=roofBadge(pack,x,y);
   if(badge)[x,y]=badge;
  }
  const door=passageTarget({pack});
  if(door){
   entranceMark(door,x,y,pack);
  }else if(pointed&&pointed.x===p.x&&pointed.y===p.y){
   hits.push([x,y,17,17,{pack}]);
   occupied.push([x,y,31,31]);
  }else drawPin(x,y,pack,palette,progress,small);
 }
}
// Leave the terrain visible between the strokes of a landmark.
function drawLandmark(x,y,icon,ink){
 const shape=illustrations[icon];
 ctx.save();ctx.translate(x,y);
 line(shape,'#0b202b',4.55);line(shape,ink,1.8);
 ctx.restore();
}
const focusCorners=new Path2D('M-18 -9V-15Q-18 -18-15 -18H-9 M9 -18H15Q18 -18 18 -15V-9 M18 9V15Q18 18 15 18H9 M-9 18H-15Q-18 18-18 15V9');
function drawPin(x,y,pack,palette,progress,small=false){
 const p=pack[0],n=pack.length,checked=n===1&&progress.has(p.id);
 const showStamp=(o,x,y,s)=>{
  ctx.drawImage(signStamp(o.j,o.sign),x-s/2,y-s/2,s,s);
  if(o.reviewBank&&o.j===69){
   box(x-11,y-13,11,12,3,'#f5c984','#0d252f');
   font(10);words('?',x-5.5,y-6,'#0b212b');
  }
 };
 if(!mobile()&&(small||palette||p.reviewBank)){
  // Main silhouette is the record at the hit centre. In a mixed group
  // the small +N badges stand for OTHER records, not units.
  if(transitRoot(p))ctx.drawImage(signStamp(39,'passage'),x-(small?14:16),y-(small?14:16),small?24:29,small?24:29);
  else showStamp(p,x-(n>1?2:0),y-(n>1?2:0),small?24:29);
  if(n>1||checked){
   const count=checked?'✓':(palette?'+':'')+(palette?n-1:n);
   const tw=count.length*5.45+5,tx=x+13-tw/2,ty=y+8;
   box(tx-tw/2,ty-6,tw,12,3,checked?'#75f4c8':'#0a1e27',checked?'#0c2e33':pinColor(p.j));
   font(9.5);words(count,tx,ty+.45,checked?'#12373a':'#fff5dc');
  }
  const span=small?25:31,r=small?14:17;
  occupied.push([x,y,span,span]);hits.push([x,y,r,r,n>1?{pack}:p]);
  return;
 }
 if(palette){
  // A packed group describes several types. Keep its number centred
  // and use a thin colour bar instead of implying a single item.
  const width=n>99?31:n>9?26:23;
  box(x-width/2+3,y-13,width-1,20,4,'#688888','#0b2129');
  box(x-width/2,y-10,width,23,4,'#0d2530','#92b7b7');
  font(n>99?11:12);words(String(n),x,y,'#f1f8ed');
  const step=(width-5)/palette.length;
  for(let i=0;i<palette.length;i++){
   ctx.fillStyle=palette[i];ctx.fillRect(x-width/2+3+i*step,y+8,step-1,2.4);
  }
 }else{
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
function drawSelection(p){
 if(!p||p.k!==region||hideDone&&run().done.includes(p.id))return;
 const [x,y]=screen(p.x,p.y);
 if(x<-24-overscan||x>w+24+overscan||y<-24-overscan||y>h+24+overscan)return;
 if(!passageTarget(p)&&hit(x,y)!==p&&(!p.aliasOf||hit(x,y)?.id!==p.aliasOf)){
  if(p.j){
   if(!pinAllowed(p.j))return;
   drawPin(x,y,[p],null,done());
  }else if(p.kind==='place'){
   const icon=picture(p)||'flag';
   drawLandmark(x,y,icon,'#ffcb8c');
   hits.push([x,y,15,15,p]);
  }
 }
 ctx.save();ctx.translate(x,y);
 line(focusCorners,'#10252e',5);line(focusCorners,'#ffc075',2.3);ctx.restore();
}
function drawNotes(){
 for(const p of run().notes){
  if(p.k!==region||!inFrame(p.x,p.y,0,0,24)||hideDone&&run().done.includes(p.id))continue;
  const [x,y]=screen(p.x,p.y),co=personalColors[p.tint];
  ctx.save();ctx.translate(x,y);
  fill('M0 0C-2-4-12-11-12-19A12 12 0 1 1 12-19C12-11 3-4 0 0Z',co);
  circle(0,-19,5,'#132932');ctx.restore();
  hits.push([x,y-15,15,19,p]);occupied.push([x,y-14,32,40]);
 }
}
function paintScene(){
 hits=[];occupied=[];if(mode!=='world'&&document.body.classList.contains('compactWorld'))document.body.classList.remove('compactWorld');
 ctx.setTransform(px,0,0,px,overscan*px,overscan*px);ctx.lineJoin='round';ctx.lineCap='round';
 background();ctx.save();ctx.translate(w/2,h/2);ctx.rotate(orientation().rad);ctx.scale(z,z);ctx.translate(-cx,-cy);
 landscape();
 ctx.restore();
 if(!moving){ctx.fillStyle=grain();ctx.fillRect(0,0,w,h)}
 reserveControls();
 if(mode==='world')worldLabels();
 else{
  if(lakeLocal())lakeArchitecture();
  else if(regionalLocal())regionalArchitecture();
  if(typeof caveEngravings==='function')caveEngravings();
  pinGroups();drawNotes();
  const o=get(selected);
  if(o&&o.k===region&&o.j)occupied.push([...screen(o.x,o.y),44,44]);
  landmarkLabels();
  if(regionalLocal())regionalObjectDetails();
  drawOrigin();drawSelection(o);
 }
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
 const current=run(),key=[mode,region,islandFocus,w,h,day,lang,orientation().deg,namesOn,allPinsShown(),selected,originPin,
  route.join(','),[...active].join(','),hideDone,book.current,current.level,current.done.length].join('/');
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
 mini();
 const zoomLabel=$('zoom'),zoomText=(z/fit).toFixed(1)+'×';if(zoomLabel&&zoomLabel.textContent!==zoomText)zoomLabel.textContent=zoomText;

 updateCoords();
}
let originPin=null;
function origin(){
 const p=get(originPin);
 return mode!=='world'&&p?.k===region?p:null;
}
function headingBetween(o,u,v){
 if(Math.hypot(u-o.x,v-o.y)<.01)return null;
 return (Math.round(Math.atan2(u-o.x,o.y-v)*180/Math.PI)+720)%360;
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
function updateCoords(){
 if(mode==='detail'&&isTrack(region)){
  const value=t('Схема без масштаба','Diagram not to scale');
  if($('coords').textContent!==value)$('coords').textContent=value;
  return;
 }
 const [x0,y0]=targetBox(),start=origin(),goal=start&&get(selected);
 const [u,v]=goal?[goal.x,goal.y]:position?pointAt(...position):[cx,cy];
 const head=goal?t('Цель','Target'):position?t('Курсор','Cursor'):t('Центр','Center');
 const yaw=headingBetween(start||{x:cx,y:cy},u,v);
 const pointer=document.querySelector('#tools .aim');
 if(pointer){
  const opacity=yaw===null?'0':'1';if(pointer.getAttribute('opacity')!==opacity)pointer.setAttribute('opacity',opacity);
  if(yaw!==null)pointer.setAttribute('transform','rotate('+(yaw+orientation().deg)+')');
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
  const [sx,sy,rx,ry,target]=hits[i],dx=x-sx,dy=y-sy;
  if(Math.abs(dx)>rx||Math.abs(dy)>ry)continue;
  if(!target?.pack&&!target?.j)return nearest||target;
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
  const target=targetAt(x,y);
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
 if(placing){
  const [u,v]=pointAt(x,y).map(Math.round);
  if(inside(region,u,v))editNote(null,u,v);
  else toast(t('Выберите точку внутри листа.','Pick a point inside the sheet.'));
  return;
 }
 const o=mode==='world'&&e.pointerType==='mouse'?worldFocus.pick(x,y):targetAt(x,y);
 // A highlighted item may cover its group at a shared building anchor.
 const pack=o?.pack||(o?.j&&selected===o.id&&hits.find(h=>h[4]?.pack?.includes(o))?.[4].pack);
 const doorway=mode==='detail'&&passageTarget(o);
 if(doorway){
  prevTap=null;closePopup();openInterior(doorway.id);
 }else if(pack){prevTap=null;showPack(pack)}
 else if(o?.to)changeRegion(o.to);
 else if(o?.rank===3&&annaExitIndex[o.id.slice(1)])changeRegion(annaExitIndex[o.id.slice(1)][0]);
 else if(o){
  if(o.j&&spoilerFree()&&siteFor(o)){openInterior(o.id);return}
  selectItem(o.id,false);
  if(siteFor(o)&&!outdoors(o)&&!o.deck&&!isTrack(o.k))openInterior(o.id);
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
 const rect=preview.getBoundingClientRect(),[x,y,a,b]=targetBox(),s=Math.min(298/a,182/b);
 cx=x+a/2+((e.clientX-rect.left)/rect.width-.5)*320/s;
 cy=y+b/2+((e.clientY-rect.top)/rect.height-.5)*202/s;
 constrain();frame();
};
preview.onkeydown=e=>{if(e.key==='Enter')resetCamera()};

// Map symbols stay on their drawing coordinates. A separate label can sit
// beside a roof, a portal or a switch without concealing the feature itself.
function sectionLabels(permanent=false){
 const sheet=annaGrid[region],nodes=[];
 // Protect the deck joints and both approaches on the illustrated sheet.
 if(permanent){
  for(const [art,x,y] of sheet.details){
   if(art!=='board')continue;
   const [u,v]=screen(...annaWorld(x,y));
   const e=clamp(182*z,20,180);
   occupied.push([u,v,e,e,'roof']);
  }
 }
 for(const a of [...sheet.exits,...sheet.points]){
  const o=get(a.key),[u,v]=screen(o.x,o.y);
  if(u<0-overscan||v<0-overscan||u>w+overscan||v>h+overscan)continue;
  const r=clamp(z*(a.to?46:69),10,34);
  nodes.push({a,o,u,v,r});
  occupied.push([u,v,2*r,2*r,permanent&&a.art==='board'?'roof':null]);
  // A building may contain several finds. The printed caption remains a
  // separate target while the symbol opens the list at the building.
  if(!hits.some(([x,y,d,,p])=>(p?.pack||p?.j)&&(x-u)**2+(y-v)**2<=d*d))
   hits.push([u,v,r+1,r+1,o]);
 }
 if(!namesOn)return;
 const fs=clamp(10.7+z*4,11,15);
 font(fs);
 for(const {a,o,u,v,r} of nodes){
  if(permanent&&!a.to&&regionalLayout(region).ids.has(a.key))continue;
  const txt=label(o),exit=!!a.to,tw=ctx.measureText(txt).width;
  let bw=Math.min(215,tw+31),bh=fs+10;
  const side=u>w/2?1:-1;
  let tag;
  for(const compact of [false,true]){
   if(compact)bw=bh;
   for(const gap of [3,14,26]){
    const dy=r+gap+bh/2,dx=r+gap+bw/2;
    const offsets=[[0,dy],[0,-dy],[dx*side,0],[-dx*side,0]];
    for(const sy of [1,-1])for(const sx of [side,-side])offsets.push([sx*bw*.4,sy*dy],[sx*dx,sy*dy*.8]);
    for(const [x,y] of offsets){
     const tx=u+x,ty=v+y;
     if(tx-bw/2<4-overscan||tx+bw/2>w+overscan-4||ty-bh/2<4-overscan||ty+bh/2>h+overscan-4||!fits(tx,ty,bw,bh))continue;
     tag={tx,ty,compact};break;
    }
    if(tag)break;
   }
   if(tag)break;
  }
  if(!tag)continue;
  const {tx,ty,compact}=tag;
  const ink=exit?'#122831':'#f4fcf6',accent=exit?'#ffd097':a.icon==='water'?'#86def7':'#98ebd3';
  const dx=tx-u,dy=ty-v,dist=Math.hypot(dx,dy),off=Math.min(r*.75,dist);
  const reach=Math.min((bw/2)/Math.abs(dx),(bh/2)/Math.abs(dy));
  ctx.beginPath();ctx.moveTo(u+dx*off/dist,v+dy*off/dist);ctx.lineTo(tx-dx*reach,ty-dy*reach);
  ctx.strokeStyle=day?'#22454e':'#c3dcd9';ctx.lineWidth=1;ctx.stroke();
  box(tx-bw/2,ty-bh/2,bw,bh,7,exit?'#f0aa68':'#0b242ee6',exit?'#ffe0b5':'#598386');
  const ix=compact?tx:tx-bw/2+12;
  if(exit)words('↗',ix,ty+.6,ink,null,14);
  else{
   ctx.save();ctx.translate(ix,ty);ctx.scale(.82,.82);line(illustrations[a.icon],accent,1.6);ctx.restore();
  }
  if(!compact)words(txt,tx+8,ty+.5,ink,null,bw-28);
  occupied.push([tx,ty,bw,bh]);hits.push([tx,ty,bw/2+1,bh/2+1,o]);
 }
}
