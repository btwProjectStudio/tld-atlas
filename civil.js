'use strict';
// Reused by the crop worker and by the desktop relief/forest generators.
function civilInk(k){
 const source=civilPlates[k];if(!source)return null;
 const tag='ways'+k;
 if(spruceCache[tag])return spruceCache[tag];
 function layer(parts){return parts.length?new Path2D(parts.join('')):null}
 const ref=terrain[k][4],span=ref.map(({m,d,id})=>[id===236?'foot':id===262?'narrow':m?'bridge':'rail',d]);
 for(const [type,d] of source.deck)span.push([type,new Path2D(d)]);
 const {road,dirt,rail,trail,end}=source;
 const lane=layer(road),access=layer(dirt);
 return spruceCache[tag]={lane,access,rail:layer(rail),trail:layer(trail),span,end,
  grade:lane&&access?layer([...road,...dirt]):lane||access};
}
// Line weights follow the scale of the engraving. A blocked road never
// gets joined to its far side. Thinner snow lanes have no painted edge.
function civilDrawing(k,overview=false){
 const ink=civilInk(k);if(!ink)return;
 const {rail,span,end}=ink,far=overview&&z<=.115;
 const lane=!far&&ink.lane,access=!far&&ink.access;
 if(far&&!rail)return;
 const px=1/z,road=clamp(23,(overview?2.45:5.6)*px,20*px),bed=clamp(14,(overview?1.55:3.8)*px,11*px);
 ctx.save();ctx.lineJoin='round';ctx.lineCap='butt';
 // Clip the whole shoulder, not just the centre line. Decks and raised
 // beds on wet ground have their own construction.
 ctx.clip(terrain[k][5],'evenodd');
 function clipBanks(){
  const water=overviewWater(k);
  if(!water)return;
  if(!ink.dry){
   const [,,a,b]=A.boxes[k];ink.dry=new Path2D(water);ink.dry.rect(-512,-512,a+1024,b+1024);
  }
  ctx.clip(ink.dry,'evenodd');
 }
 ctx.save();if(k!==8)clipBanks();
 if(lane)line(lane,day?'#4b45394f':'#061b2485',road*1.95);
 if(access)line(access,day?'#6555408a':'#0a1f22c2',road*1.03);
 if(rail){
  if(k===8){
   // A continuous gravel shoulder marks the raised grade across the marsh.
   line(rail,day?'#3a5957':'#142d31',bed*4.85);
   line(rail,day?'#b8b39a':'#62756c',bed*4.45);
   line(rail,day?'#77785f':'#9eac93',bed*4.2,[bed*.18,bed*.56]);
  }
  line(rail,day?'#687a73':'#152b34',bed*2.88);
  line(rail,day?'#bfbaa6':'#566460',bed*2.42);
 }
 ctx.restore();
 for(const [type,spanPath] of span){
  if(far&&type!=='rail')continue;
  const u=type==='rail'?bed*2.08:type==='foot'?road*.55:road;
  line(spanPath,day?'#263b3d':'#08191e',2.24*u);
  line(spanPath,day?'#ad8b65':'#f3d09f',1.91*u);
  line(spanPath,day?'#7b654a':'#664e36',1.61*u);
  line(spanPath,day?'#eeddbf':'#cab58f',1.6*u,[.115*u,.31*u]);
 }
 ctx.save();if(lane||access)clipBanks();
 if(access){
  line(access,day?'#f1e7cd':'#b2bca5',road*.78);
  line(access,day?'#bead91':'#707969',road*.46);
  if(z>.26)line(access,day?'#e6decb':'#a2a891',road*.21);
 }
 if(lane){
  line(lane,day?'#455650':'#153235',road*1.40);
  line(lane,day?'#fffae5':'#e1dfbe',road*1.17);
  line(lane,day?'#7a8178':'#627674',road*.85);
  line(lane,day?'#96968a':'#768681',road*.54);
  if(z>.32)line(lane,day?'#75796e':'#586c6a',road*.16);
 }
 ctx.restore();
 if(rail){
  line(rail,day?'#725437':'#dcad79',bed*2.24,[bed*.36,bed*1.23]);
  line(rail,'#16272b',bed*1.45);line(rail,day?'#e4be8b':'#ffd09b',bed*.98);line(rail,'#24363a',bed*.47);
 }
 for(const [type,d] of span)if(!far&&type==='narrow'){
  line(d,day?'#554438':'#172329',1.37*road);
  line(d,day?'#e9c894':'#f3c497',road*.25);
 }
 // Fallen rock symbol at known blocked ends. No warning icon at unknown gaps.
 if(!far)for(const [x,y] of end){
  ctx.save();ctx.translate(x,y);ctx.scale(road*.055,road*.055);
  const a=new Path2D('M-16 5L-11 -7 -3 -12 6 -6 11 5 5 11 -9 12Z M6 6L10 -3 16 -1 20 9 11 12Z');
  fill(a,day?'#917e67':'#927c64');line(a,day?'#544334':'#11262a',2.1);
  line(new Path2D('M-13 1L-10 -6 -3 -10 3 -6 M10 3L13 -1 16 1'),'#fff1c8',2.3);
  ctx.restore();
 }
 ctx.restore();
}
// Keep the dashed footpath ink independent of pin visibility and labels.
function civilTrails(k){
 const trail=k>=26?terrain[k][6]:civilInk(k)?.trail;if(!trail)return;
 const [x,y,a,b]=A.boxes[k];ctx.save();ctx.translate(x,y);
 ctx.beginPath();ctx.rect(0,0,a,b);ctx.clip();ctx.clip(terrain[k][5],'evenodd');ctx.lineCap='round';
 const len=clamp(z*16,3.2,12),ds=[len/z,len*.97/z],width=clamp(z*4.3,1.35,2.4)/z;
 line(trail,day?'#faf8e4d6':'#0a2328de',width+1.84/z,ds);
 line(trail,day?'#754d2f':'#eed5a5',width,ds);
 ctx.restore();
}
