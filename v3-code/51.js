
'use strict';
// The terrain is an illustration in sheet units. The hover area follows its
// outside rings, including islands. Lakes and cliff hatching inside a region
// do not split it into smaller mouse targets.
const worldFocus=(()=>{
 const layer=document.createElement('canvas'),probe=document.createElement('canvas').getContext('2d');
 layer.id='regionOutline';layer.hidden=true;layer.setAttribute('aria-hidden','true');
 layer.style.cssText='position:absolute;pointer-events:none;contain:strict';
 motionSheet.after(layer);
 const brush=layer.getContext('2d');
 const geometry=new Map(),anchors=new Map();
 let client=null,row=null,current=null,scheduled=0,shown=null,pending=0;
 function shape(k){
  if(k==='anna'){
   if(!geometry.has(k)){
    const island=new Path2D();island.addPath(new Path2D(annaOutline),new DOMMatrix().scale(2));
    geometry.set(k,island);
   }
   return geometry.get(k);
  }
  if(annaGrid[k]){
   if(!geometry.has('a'+k))geometry.set('a'+k,annaLayer(k)[0]);
   return geometry.get('a'+k);
  }
  const small=worldResolution<.07,key=small?-k:k;
  if(geometry.has(key))return geometry.get(key);
  // Positive signed area is the exterior winding in the sheet's Y-down frame.
  // Omit minor fragments at the same raster threshold as paintLand.
  const rings=landforms[k][0].split('M').slice(1).filter(d=>{
   if(small&&d.length<=140)return false;
   const a=d.split('Z')[0].trim().split(' ').map(Number);
   let area=0;
   for(let i=0,j=a.length-2;i<a.length;j=i,i+=2)area+=a[j]*a[i+1]-a[i]*a[j+1];
   return area>0;
  });
  const result=rings.length?roundedSurvey('M'+rings.join('M')):shell[k];
  geometry.set(key,result);return result;
 }
 function anchor(k){
  if(annaGrid[k])return annaWorld(...annaGrid[k].center);
  if(anchors.has(k))return anchors.get(k);
  const [x,y,a,b]=A.boxes[k],land=tinyAreas[k][0];
  let u=a/2,v=b/2,best=Infinity;
  // Some narrow transit maps have no land at the centre of their sheet.
  if(!probe.isPointInPath(land,u,v,'evenodd')){
   for(let i=1;i<20;i++)for(let j=1;j<20;j++){
    const dx=a*i/20,dy=b*j/20,d=(dx-a/2)**2+(dy-b/2)**2;
    if(d<best&&probe.isPointInPath(land,dx,dy,'evenodd')){best=d;u=dx;v=dy}
   }
  }
  const pt=[x+u,y+v];anchors.set(k,pt);return pt;
 }
 function reserveLinks(){
  const nodes=new Set();
  for(const edge of worldPassages){
   const {start,end,control:[u,v]}=edge;
   if(annaGrid[start.k]||annaGrid[end.k])continue;
   nodes.add(start);nodes.add(end);
   if(route.length&&activePassage(edge)){
    for(const t of [.25,.5,.75]){
     const s=1-t;
     const pos=screen(s*s*start.x+2*s*t*u+t*t*end.x,s*s*start.y+2*s*t*v+t*t*end.y);
     occupied.push([...pos,8,8]);
    }
   }
  }
  for(const p of nodes)if(inFrame(p.x,p.y))occupied.push([...screen(p.x,p.y),8,8]);
 }
 function pick(x,y){
  const label=hit(x,y);
  if(label||mode!=='world')return label;
  // Printed geography never opens a region, even over a rotated edge.
  if(areaNames.some(q=>q.chars?.some(g=>Math.abs((g.x-x)*(g.c??1)+(g.y-y)*(g.s??0))<=g.dx&&Math.abs((g.y-y)*(g.c??1)-(g.x-x)*(g.s??0))<=g.dy)))return null;
  const [u,v]=pointAt(x,y);
  // Overlaps follow the same stacking order as overland().
  for(let i=K.length-1;i>=0;i--){
   const k=K[i],[a,b,c,d]=worldBox(k),dx=u-a,dy=v-b;
   if(dx< -6||dy< -6||dx>c+6||dy>d+6)continue;
   if(probe.isPointInPath(shape(k),dx,dy))return {to:k};
  }
  return null;
 }
 function hide(){
  if(scheduled)cancelAnimationFrame(scheduled);
  scheduled=0;current=shown=null;layer.hidden=true;
 }
 function present(k){
  if(!k||mode!=='world'||moving||hands.size||placing||$('dialog').open){hide();return}
  current=k;
  if(shown!==k&&!scheduled)scheduled=requestAnimationFrame(draw);
 }
 function draw(){
  scheduled=0;
  const k=current;
  if(!k||mode!=='world'||moving||hands.size||placing||$('dialog').open){hide();return}
  if(shown===k)return;
  // A bounded transparent overlay keeps pointer motion off the terrain
  // renderer, the worker and the full label-placement pass.
  const [u,v,a,b]=worldBox(k),[x,y]=screen(u,v),[mx,my]=screen(u+a/2,v+b/2);
  const [rw,rh]=rotatedSize(a*z,b*z),label=hits.find(q=>q[4].to===k);
  const [tx,ty,lw,lh]=label||[mx,my,0,0];
  const [rx,ry]=rotatedSize(lw,lh),turn=orientation().rad;
  const left=Math.max(0,Math.floor(Math.min(mx-rw/2,tx-rx)-12));
  const top=Math.max(0,Math.floor(Math.min(my-rh/2,ty-ry)-12));
  const wide=Math.min(w,Math.ceil(Math.max(mx+rw/2,tx+rx)+12))-left;
  const high=Math.min(h,Math.ceil(Math.max(my+rh/2,ty+ry)+12))-top;
  if(wide<=0||high<=0){hide();return}
  const ratio=Math.min(restingDpr,Math.sqrt(3000000/(wide*high)));
  const width=Math.ceil(wide*ratio),height=Math.ceil(high*ratio);
  if(layer.width!==width)layer.width=width;
  if(layer.height!==height)layer.height=height;
  brush.resetTransform();brush.clearRect(0,0,width,height);
  brush.setTransform(width/wide,0,0,height/high,-left*width/wide,-top*height/high);
  brush.lineJoin='round';brush.lineCap='round';
  const rim=day?'#effff9':'#07252a',accent=day?'#007665':'#84ffe0';
  brush.save();
  brush.translate(x,y);brush.rotate(orientation().rad);brush.scale(z,z);
  const contour=shape(k);
  brush.fillStyle=day?'#27e1ae38':'#4ffad62b';brush.fill(contour);
  brush.lineWidth=5.2/z;brush.strokeStyle=rim;brush.stroke(contour);
  brush.lineWidth=2.3/z;brush.strokeStyle=accent;brush.stroke(contour);
  brush.restore();
  if(label){
   const [ax,ay]=screen(...anchor(k));
   if(Math.abs(ax-tx)>rx||Math.abs(ay-ty)>ry){
    brush.beginPath();brush.moveTo(ax,ay);brush.lineTo(tx,ty);
    brush.lineWidth=3.5;brush.strokeStyle=rim;brush.stroke();
    brush.lineWidth=1.6;brush.strokeStyle=accent;brush.stroke();
    brush.beginPath();brush.arc(ax,ay,3.3,0,Math.PI*2);brush.fillStyle=accent;brush.fill();
   }
  }
  // Never draw through names, route colours or pin counts.
  brush.save();brush.globalCompositeOperation='destination-out';brush.fillStyle='#000';
  for(const [a,b,c,d,o] of hits)if(o.to){
   brush.save();brush.translate(a,b);brush.rotate(turn);brush.beginPath();brush.roundRect(-c-1,-d-1,2*c+2,2*d+2,8);brush.fill();brush.restore();
  }
  brush.restore();
  if(label){
   brush.save();brush.translate(tx,ty);brush.rotate(turn);brush.beginPath();brush.roundRect(-lw-1,-lh-1,2*lw+2,2*lh+2,8);
   brush.lineWidth=4;brush.strokeStyle=rim;brush.stroke();
   brush.lineWidth=1.8;brush.strokeStyle=accent;brush.stroke();brush.restore();
  }
  Object.assign(layer.style,{left:left+'px',top:top+'px',width:wide+'px',height:high+'px'});
  layer.hidden=false;shown=k;
 }
 // Process the latest mouse position once per display frame. The click
 // path always performs its own hit test, even before the next frame.
 function move(e){
  client=[e.clientX,e.clientY];row=null;
  if(!pending)pending=requestAnimationFrame(()=>{
   pending=0;
   if(!client||mode!=='world'||hands.size||$('dialog').open)return;
   const b=canvas.getBoundingClientRect();
   position=[client[0]-b.left,client[1]-b.top];
   const target=pick(...position);
   updateCoords();canvas.style.cursor=target?'pointer':'grab';
   if(!$('hover').hidden)$('hover').hidden=true;
   present(target?.to);
   if(scheduled){cancelAnimationFrame(scheduled);draw()}
  });
 }
 function clear(){
  if(pending)cancelAnimationFrame(pending);
  pending=0;client=row=null;hide();
 }
 function refresh(){
  if(mode!=='world'||moving||hands.size||placing||$('dialog').open){
   if(mode!=='world'){clear();if(layer.width>1)layer.width=layer.height=1}
   else hide();
   return;
  }
  shown=null;
  if(row?.isConnected){present(row.dataset.a==='rail:0'?'anna':+row.dataset.a.split(':')[1])}
  else if(client&&document.elementFromPoint(...client)===canvas){
   const b=canvas.getBoundingClientRect();
   const target=pick(client[0]-b.left,client[1]-b.top);
   present(target?.to);canvas.style.cursor=target?'pointer':'grab';
  }else hide();
  if(scheduled){cancelAnimationFrame(scheduled);draw()}
 }
 const list=$('list'),selector='button[data-a^="region:"],button[data-a="rail:0"]';
 function highlight(e){
  if(mode!=='world'||e.pointerType==='touch'||mobile())return;
  const next=e.target.closest(selector);
  if(!next||row===next)return;
  client=null;row=next;present(row.dataset.a==='rail:0'?'anna':+row.dataset.a.split(':')[1]);
 }
 function unhighlight(e){
  if(row&&!row.contains(e.relatedTarget))clear();
 }
 list.addEventListener('pointerover',highlight);
 list.addEventListener('pointerout',unhighlight);
 list.addEventListener('focusin',highlight);
 list.addEventListener('focusout',unhighlight);
 window.addEventListener('blur',clear);
 return {pick,anchor,reserveLinks,move,clear,hide,refresh};
})();

