
'use strict';
// Reused by the crop worker and by the desktop relief/forest generators.
function civilInk(k){
 if(islandSurveys[k])return terrain[k][8].ink;
 const source=civilPlates[k];if(!source)return null;
 const tag='ways'+k;
 if(spruceCache[tag])return spruceCache[tag];
 function layer(parts){return parts.length?new Path2D(parts.join('')):null}
 const ref=terrain[k][4],span=ref.map(({m,d,id})=>[id===236?'foot':id===262?'narrow':m?'bridge':'rail',d]);
 for(const [type,d,surface] of source.deck)span.push([type,new Path2D(d),surface]);
 const road=source.road.slice(),dirt=source.dirt.slice(),trail=source.trail.slice(),{rail,end}=source;
 // Preserve the long lines and classify each approach by the surface seen on
 // the regional overview. The routes are not evidence of loot or passability.
 if(!source.survey?.registered&&k===9)trail.push(...dirt.splice(0,2));
 if(!source.survey?.registered&&k===16){
  const approach=road.shift();
  const turn=approach.indexOf('927.5 1386.7');
  dirt.push(turn<0?approach:approach.slice(0,turn)+'927.5 1386.7 Q867 1217 810 1077 Q788 1011 886 992 L1225 944 Q1325 934 1290 888 Q1190 775 938 784 Q872 788 869 735 Q855 646 938 539 Q981 470 1038 450 L1138.8 302.8',...road.splice(0));
 }
 const plank=localWays[k]?.[3]&&surveyPath(k,localWays[k][3]);
 if(plank)span.push(['foot',plank]);
 if(k===10){
  const east=road.findIndex(d=>d.startsWith('M2236.4 549.3'));
  if(east>=0)road[east]=road[east].replace('M2236.4 549.3','M2219.6 542.8 L2236.4 549.3');
  const slope=trail.findIndex(d=>d.startsWith('M2353.2 661.5 '));
  if(slope>=0)trail[slope]=trail[slope].replace('M2353.2 661.5 ','M2371.8 610.9 Q2366 638 2353.2 661.5 ');
  // The ends at the church are tangent to one bend, with no barrier.
  const a=road.findIndex(d=>d.startsWith('M765.7 492.1 ')),b=road.findIndex(d=>d.startsWith('M772 500.7 '));
  if(a>=0&&b>=0){
   road[a]=road[a].replace('M765.7 492.1 C780.2 443.5','M773.2 515.5 Q769 491 775.8 466.8 C780.2 443.5');
   road[b]=road[b].replace('M772 500.7 C783.8 589.2','M773.2 515.5 C783.8 589.2');
  }
 }
 const lane=layer(road),access=layer(dirt);
 return spruceCache[tag]={lane,access,rail:layer(rail),trail:layer(trail),span,end,
  grade:lane&&access?layer([...road,...dirt]):lane||access};
}
// Line weights follow the scale of the engraving. A blocked road never
// gets joined to its far side. Thinner snow lanes have no painted edge.
// Fixed sleeper pitch in the coordinate system of each sheet. Separate beds
// and decks are drawn first. The same ties continue through the centre gap.
// Fixed dimensions in each sheet's own units. Each crossing shares its gauge
// with both approaches, including the short length beneath a portal.
function trackUnit(k){
 return ({3:9.2,4:7.6,8:7.8,9:6.4,15:5.8,17:6.3,19:5.3,21:6.25,25:6.1,26:5,27:5,28:4.85,29:4.85,30:5,31:6.6})[k]||8;
}
// Trace two physical rails. A thick outline plus a thinner stroke would erase
// the inner V wherever a pair of tracks meet. This runs in the crop worker too.
function traceRails(k,unit){
 const token='railPair'+k+'@'+unit;
 if(spruceCache[token])return spruceCache[token];
 const strip=islandSurveys[k], [,,sx=1,sy=1,ox=0,oy=0]=strip?.frame||[];
 const d=strip?strip.rail+' '+(strip.branch||''):civilPlates[k]?.rail?.join(' ')||infrastructure[k]?.[0];
 if(!d)return null;
 const a=d.match(/[a-z]|-?(?:\d*\.)?\d+(?:e[-+]?\d+)?/gi),runs=[];
 let op,i=0,list,x=0,y=0;
 const read=()=>+a[i++],place=(u,v)=>{x=u;y=v;const last=list.at(-1);if(!last||Math.hypot(u-last[0],v-last[1])>.001)list.push([u,v])};
 const X=()=>(read()+ox)*sx,Y=()=>(read()+oy)*sy;
 while(i<a.length){
  if(/[a-z]/i.test(a[i]))op=a[i++];
  if(op==='M'){list=[];runs.push(list);place(X(),Y());op='L'}
  else if(op==='L')place(X(),Y());
  else if(op==='H')place(X(),y);
  else if(op==='V')place(x,Y());
  else if(op==='C'||op==='Q'){
   const ax=x,ay=y,bx=X(),by=Y(),cx=X(),cy=Y(),quad=op==='Q',dx=quad?cx:X(),dy=quad?cy:Y();
   const n=Math.max(5,Math.min(180,Math.ceil((Math.hypot(ax-bx,ay-by)+Math.hypot(cx-bx,cy-by)+Math.hypot(cx-dx,cy-dy))/(unit*1.1))));
   for(let j=1;j<=n;j++){
    const t=j/n,r=1-t;
    const value=(p,q,u,v)=>quad?r*r*p+2*r*t*q+t*t*u:r*r*r*p+3*t*r*r*q+3*t*t*r*u+t*t*t*v;
    place(value(ax,bx,cx,dx),value(ay,by,cy,dy));
   }
  }else throw Error('Unsupported railway command '+op+' in '+k);
 }
 const pair=new Path2D(),clips=new Path2D();
 for(const nodes of runs){
  if(nodes.length<2)continue;
  const tangents=nodes.slice(1).map(([x,y],j)=>{
   const dx=x-nodes[j][0],dy=y-nodes[j][1],l=Math.hypot(dx,dy);return [dx/l,dy/l,l];
  });
  for(const side of [-1,1]){
   const off=.505*unit*side;
   nodes.forEach(([x,y],j)=>{
    const [u,v]=tangents[j-1]||tangents[0],[s,t]=tangents[j]||tangents.at(-1);
    const m=off/Math.max(1.45,1+s*u+t*v),xx=x-(v+t)*m,yy=y+(u+s)*m;
    if(j)pair.lineTo(xx,yy);else pair.moveTo(xx,yy);
   });
   let next=unit*.19;
   tangents.forEach(([u,v,len],j)=>{
    for(;next<len;next+=unit*.97){
     const x=nodes[j][0]+next*u-off*v,y=nodes[j][1]+next*v+off*u;
     clips.moveTo(x-v*.18*unit,y+u*.18*unit);clips.lineTo(x+v*.18*unit,y-u*.18*unit);
    }
    next-=len;
   });
  }
 }
 return spruceCache[token]={pair,clips,runs:runs.length};
}
// Final decking goes over the cut pavement. Keep the two separate banks of
// a missing span separate. Do not extend an existing line at either end.
function finishSpans(k,span,road,bed,overview){
 if(overview||!span.length)return;
 const dark=day?'#263f42':'#091d24',edge=day?'#624635':'#865e43',metal=day?'#667d7b':'#536469',
       timber=day?'#b38959':'#bd9467',light=day?'#f7ecd3':'#ecdbb7';
 ctx.save();ctx.lineJoin='round';ctx.lineCap='butt';
 for(const [idx,[type,d,surface]] of span.entries()){
  if(surface==='fractured')continue;
  if(type==='rail'||type==='lift'){
   const u=bed*(type==='lift'?1.13:1);
   const steel=type==='lift'||k===21||k===25||k===31;
   line(d,dark,u*4.48);
   line(d,steel?'#a75839':edge,u*4.1);
   line(d,steel?'#ce8664':timber,u*3.86);
   line(d,dark,u*3.86,[u*.26,u*1.35]);
   line(d,light,u*3.52);
   line(d,dark,u*3.32);
   line(d,metal,u*2.99);
   line(d,steel?'#9ca8a3':'#c3a77f',u*2.9,[u*.39,u*.35]);
   continue;
  }
  if(k===5||k===6||k===24||k===15||k===16)continue;
  if(type==='foot'){
   const bridge=k===13&&[0,1,7,9,10,11].includes(idx)||k===7;
   const u=k===18?5.1:k===17?6.6:k>=26?7.4:bridge?8.6:9.4;
   // Slim timber walk, visible individual boards, paired cords and posts.
   line(d,dark,u*1.56);line(d,edge,u*1.39);
   line(d,light,u*1.31);line(d,dark,u*1.12);
   line(d,'#473627',u*.99);
   line(d,timber,u,[.358*u,.085*u]);
   line(d,'#dfbd8c',.97*u,[.081*u,.362*u]);
   if(bridge){
    line(d,dark,u*1.64,[.16*u,1.612*u]);
    line(d,light,u*1.48,[.075*u,1.697*u]);
   }
  }else if(type==='bridge'){
   const dirt=surface==='access',u=k===18?7.8:dirt?road*.70:road;
   line(d,dark,u*2.2);line(d,edge,u*2.02);line(d,light,u*1.88);
   line(d,dark,u*1.63);line(d,metal,u*1.45);
   line(d,dark,u*2.06,[.11*u,.77*u]);
   line(d,day?'#fff5d5':'#e5d6b1',u*1.29);
   line(d,dirt?timber:metal,u*1.12);
   line(d,dirt?edge:'#34484b',u*1.12,[.053*u,dirt?.25*u:1.707*u]);
   if(!dirt)line(d,day?'#647372':'#394f56',u*.76);
  }
 }
 if(k===10){
  // Fissure between the two piles of fallen spruce. Preserve the intact northern lip.
  ctx.save();ctx.translate(2423,618);
  const frost=new Path2D('M-6.1 7.7L-3.1 3.8L-3.7 2.4L-1.6 .8L-.5 -4.1L.8 -1.2L2.4 1.5L2 2.4L5.5 7.7Z');
  ctx.fillStyle=day?'#857559':'#304845';ctx.fill(frost);
  line('M-6.1 7L-3.1 3.8L-3.7 2.4L-1.6 .8L-.5 -4.1L.8 -1.2L2.4 1.5L2 2.4L5.5 7',dark,.81);
  line('M-7 6.7L-4.1 3.4M3.3 2.6L6.1 5.7M-2 2.2L-.6 -.6',light,.6);
  line('M-2 5l1 -1M1.5 6l.6 1M-8 9l2 -1',dark,.8);
  ctx.restore();
  // The asphalt and the concrete end of the east span do not meet.
  // Glancing bank line, shaded broken lip and two separate fragments.
  ctx.save();ctx.translate(2214.7,540.6);ctx.rotate(.45);
  const ledge='M-6 28Q0 24 2 16L4 3L6 -7Q7 -14 15 -21';
  line(ledge,day?'#62533e50':'#0f263654',4.2);
  line(ledge,dark,.59);ctx.translate(-.65,-.28);
  line(ledge,day?'#ffe9b791':'#bbdfd478',.53);
  ctx.translate(.65,.28);
  const piece=(d,c,w=.46)=>{
   const a=new Path2D(d);ctx.fillStyle=c;ctx.strokeStyle=dark;ctx.lineWidth=w;ctx.fill(a);ctx.stroke(a);
  };
  piece('M-1 -5L.6 -6.2L3.1 -6L5.1 -3.1L3.6 -1.6L.1 -.7L-1 -2.6Z',metal);
  piece('M.5 -4.7L2.6 -5.3L4.6 -3.4L2.3 -2.8Z',day?'#dcd5c1':'#9eacaa',.18);
  piece('M5 -1L8.7 -2L7 .4L9.1 3.2L6.1 2.8L5.7 5L4 5L4.8 1.7Z',day?'#7b7166':'#334345');
  piece('M12 5.2L13.5 2L15.6 3.6L15 5.4Z',day?'#827562':'#304044');
  line('M-1 6L.8 5L-.3 3.3L1.7 2L-.5 -.3L.3 -1.2',dark,.89);
  line('M4 10l2 -2m-5 4l1.5 -2M6 -11l-2.6 1M-1 15l2 -1',dark,.6);
  ctx.restore();
 }
 if(k===14){
  // Crumbled south end of the broken highway deck, above the log.
  ctx.save();ctx.translate(1217.1,2875.6);ctx.rotate(2.038);
  line('M-7 -20L-2 -16L-6 -8L1 0L-3 6L1 11L-6 21',dark,3.8);
  line('M-8 -21L-4 -16L-8 -8L-1 0L-5 6L-1 11L-8 20',light,1.2);
  line('M-16 -10l6 3 -5 5 M-24 8l6 4 -9 2',dark,3.2);
  line('M-16 -10l6 3 -5 5 M-24 8l6 4 -9 2',timber,1.7);
  ctx.restore();
 }
 ctx.restore();
}
function steelTrack(rail,gauge,overview,k){
 ctx.save();
 ctx.lineJoin='round';ctx.lineCap='butt';
 const u=gauge,ink=day?'#253539':'#0a1e26',far=overview||u*z<1.6;
 const band=(w,c,len,offset)=>{
  ctx.lineDashOffset=-offset*u;
  line(rail,c,w*u,[len*u,(.97-len)*u]);
 };
 if(far){
  line(rail,ink,u*1.54);
  line(rail,day?'#8f5a36':'#d3a376',2.24*u,[.37*u,1.21*u]);
  line(rail,day?'#d9e5e0':'#b4caca',u*1.02);line(rail,ink,.53*u);
 }else{
  line(rail,day?'#aaa593':'#525d59',2.18*u);
  band(2.24,ink,.38,0);band(2.11,day?'#795038':'#99674a',.258,.05);
  band(2.04,day?'#c29764':'#d9af7c',.066,.054);
  ctx.lineDashOffset=0;
  const {pair,clips}=traceRails(k,u);
  if(u*z>4)line(clips,ink,.152*u);
  line(pair,ink,.348*u);
  line(pair,day?'#697578':'#829698',.218*u);
  line(pair,day?'#fffae7':'#eff3e0',.10*u);
 }
 ctx.restore();
}
function civilDrawing(k,overview=false){
 const ink=civilInk(k);if(!ink)return;
 const {rail,span,end}=ink,far=overview&&z<=.115;
 const lane=!far&&ink.lane,access=!far&&ink.access;
 if(far&&!rail)return;
 const px=1/z,local=!!islandSurveys[k],
  road=k===23&&!overview?20:k===24&&!overview?6.25:k===16&&!overview?Math.max(6.4,Math.min(11.25,2.65*px)):k===15&&!overview?12:k===17&&!overview?10.3:k===6&&!overview?18:k===18&&!overview?Math.max(5.7,Math.min(10.3,2.65*px)):k===5&&!overview?23:local?14.4:clamp(21,(overview?2.45:4.4)*px,20*px),
  bed=overview?clamp(13,1.7*px,12*px):trackUnit(k);
 ctx.save();ctx.lineJoin='round';ctx.lineCap='butt';
 // Clip the whole shoulder, not just the centre line. Decks and raised
 // beds on wet ground have their own construction.
 // Cuttings stay visible across cliff shading. The bank mask and the sheet still bound the roads.
 if(overview)ctx.clip(terrain[k][5],'evenodd');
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
 for(const [type,spanPath,surface] of span){
  if(far&&type!=='rail')continue;
  const u=type==='rail'||type==='lift'?bed*2.08:type==='foot'?road*.66:road;
  if(k===24&&!overview&&(type==='foot'||type==='bridge'))continue;
  if(k===27&&type==='grade'){
   line(spanPath,day?'#687a73':'#152b34',bed*2.88);
   line(spanPath,day?'#bfbaa6':'#566460',bed*2.42);continue;
  }
  if(type==='grade'){
   line(spanPath,day?'#3a5957':'#142d31',bed*3.86);
   line(spanPath,day?'#b8b39a':'#62756c',bed*3.42);
   line(spanPath,day?'#77785f':'#9eac93',bed*3.25,[bed*.18,bed*.56]);
   line(spanPath,day?'#bfbaa6':'#566460',bed*2.42);continue;
  }
  if(!overview&&surface==='fractured')continue;
  if(!overview&&(type==='rail'||type==='lift'||(['foot','bridge'].includes(type)&&![5,6,24,15].includes(k))))continue;
  if(type==='lift'){
   line(spanPath,'#231c1e',2.9*u);line(spanPath,'#b84932',2.62*u);
   line(spanPath,'#f2b794',2.55*u,[u*.19,u*.55]);
  }
  line(spanPath,day?'#263b3d':'#08191e',2.24*u);
  line(spanPath,day?'#ad8b65':'#f3d09f',1.91*u);
  line(spanPath,day?'#7b654a':'#664e36',1.61*u);
  line(spanPath,day?'#eeddbf':'#cab58f',1.6*u,[.115*u,.31*u]);
  // Carry the road surface across water. Timber remains visible at both sides.
  if(surface==='access'){
   line(spanPath,day?'#85664e':'#433934',road*.94);
   line(spanPath,day?'#dcc49d':'#d6b787',road*.75);
   line(spanPath,day?'#ad8b65':'#987756',road*.41);
  }else if(type==='bridge'){
   line(spanPath,day?'#496057':'#122d36',road*1.35);
   line(spanPath,day?'#fff9e0':'#e0e9ce',road*1.19);
   line(spanPath,day?'#6c7776':'#445b61',road*.86);
   if(z>.32)line(spanPath,day?'#828c87':'#506a6b',road*.47);
  }
 }
 ctx.save();if(lane||access)clipBanks();
 if(access){
  line(access,day?'#85664e':'#433934',road*.94);
  line(access,day?'#dcc49d':'#d6b787',road*.75);
  line(access,day?'#968e74':'#6d7268',road*.47);
  if(z>.26)line(access,day?'#c3b994':'#ada588',road*.13);
 }
 if(lane){
  // Asphalt through Pleasant Valley has a gravel shoulder rather than
  // bright double stripes. Keep all passes on the same centre line.
  if(k===24&&!overview){
   const laneWays=civilPlates[k].road;
   for(const [d,span] of [[laneWays.slice(2),10.2],[laneWays.slice(0,2),14.7]]){
    const p=new Path2D(d.join(' '));
    line(p,day?'#3c463c':'#0d2329',span+2.35);
    line(p,day?'#a48e6e':'#928671',span+1.25);
    line(p,day?'#c5b594':'#b9a688',span+1.12,[1.15,3.8,2,2.1]);
    line(p,day?'#f4e3bf':'#e5d7af',span-.22);
    line(p,day?'#676f6b':'#354b52',span-1.82);
    line(p,day?'#7b837c':'#53656a',span-3.1);
    line(p,day?'#505b5833':'#243b4130',span-4.1,[7,4.2,15,2]);
    line(p,day?'#778079':'#526368',span-6.15);
   }
   // The two turnouts of Mirthless Fork are blind spurs. Use the
   // existing trailer, guard rail and grouped cars as the anchors.
   ctx.save();ctx.lineCap=ctx.lineJoin='round';
   const spurs='M351.5 812.7 Q353 805 358 795 L369 771 M327 800.2 Q324 805 322 812';
   const apron='M360 766.2 Q366 764 378 766.2 M315 811 L328 812';
   function turnout(trunk,width,shade){
    line(spurs,shade,trunk);line(apron,shade,width);
   }
   turnout(10.4,19.5,day?'#3c463c':'#0d2329');
   turnout(9.9,18.3,day?'#a48e6e':'#928671');
   turnout(9.35,17.05,day?'#e7d8b8':'#c5b594');
   turnout(7.7,15.4,day?'#747c77':'#4e6267');
   // The through lane cuts through the caps on the two service spurs.
   // Redraw the actual road curvature, not a second approximate centreline.
   ctx.save();ctx.lineCap='butt';
   const corner=laneWays[3];
   line(corner,day?'#676f6b':'#354b52',8.4);
   line(corner,day?'#7b837c':'#53656a',7.1);
   line(corner,day?'#778079':'#526368',4.05);ctx.restore();
   line('M350.6 810 L355 798 L367 775 M324 803 L321 808',day?'#5c655c':'#384e54',.65);
   line('M353 810 L357.7 798 L370 775 M326 804 L324 809',day?'#5c655c':'#384e54',.6);
   ctx.restore();
  }else if((k===16||k===18)&&!overview&&z<.38){
   line(lane,day?'#3b4035':'#0d232a',road*1.95);
   line(lane,day?'#ccb991':'#e4d3ad',road*1.44);
   line(lane,day?'#766e5b':'#66777a',road*.78);
  }else if(k===5&&!overview){
   line(lane,day?'#374d4c':'#11262d',road*1.77);
   line(lane,day?'#a79778':'#857967',road*1.57);
   line(lane,day?'#bdb595':'#a59376',road*1.53,[1.3,4.7]);
   line(lane,day?'#e7e1c6':'#cfccae',road*1.24);
   line(lane,day?'#7b807b':'#536366',road*1.07);
   line(lane,day?'#676f6b':'#425256',road*.74);
   line(lane,day?'#777d76':'#506062',road*.54);
  }else{
  line(lane,day?'#496057':'#122d36',road*1.72);
  line(lane,day?'#b4b198':'#91a392',road*1.51);
  line(lane,day?'#fff9e0':'#e0e9ce',road*1.19);
  line(lane,day?'#6c7776':'#445b61',road*.86);
  if(z>.32)line(lane,day?'#828c87':'#506a6b',road*.47);
  }
 }
 ctx.restore();
 if(k===21&&!overview)for(const log of civilPlates[k].survey.logs)windthrow(...log);
 finishSpans(k,span,road,bed,overview);
 if(rail)steelTrack(rail,bed,overview,k);
 for(const [type,d] of span)if(!far&&type==='narrow'){
  line(d,day?'#554438':'#172329',1.37*road);
  line(d,day?'#e9c894':'#f3c497',road*.25);
 }
 // The cut lies below ground between its two mouths.
 if(local)for(const [x,y,,u,v] of islandSurveys[k].cuts||[]){
  const [,,sx,sy]=islandSurveys[k].frame;
  const cut=new Path2D();cut.moveTo(x*sx,y*sy);if(k===29)cut.bezierCurveTo(701*sx,60*sy,707*sx,57.4*sy,u*sx,v*sy);
  else if(x===766)cut.quadraticCurveTo(779*sx,121*sy,u*sx,v*sy);
  else cut.lineTo(u*sx,v*sy);
  line(cut,day?'#a1aca2':'#34484d',bed*3.2);
  line(cut,day?'#52615b':'#1c3038',bed*.64,[bed*.7,bed*.65]);
  line(cut,day?'#eee0ba':'#bcb097',bed*.25,[bed*.7,bed*.65]);
 }
 // Registered details use the same local transform as the linework.
 const reg=civilPlates[k]?.survey;
 if(reg?.registered&&!overview){
  ctx.save();
  if(k===15)for(const [type,p] of span)if(type==='foot'){
   const u=road*.66;
   line(p,'#08191e',2.24*u);line(p,'#f3d09f',1.91*u);line(p,'#664e36',1.61*u);
   line(p,'#cab58f',1.6*u,[.115*u,.31*u]);
  }
  if(k===16){
   ctx.save();ctx.lineCap='butt';
   for(const axis of reg.deckEnds){
    line(axis,day?'#453829':'#0e2429',19.8);
    line(axis,day?'#ad8b65':'#c6af8a',16.65);
    line(axis,day?'#7b654a':'#514c43',13.5);
    line(axis,day?'#cfbd9d':'#b8bca9',11.9);
    line(axis,day?'#737971':'#536a6f',9.4);
   }
   line('M1315.4 3120.9 L1332.8 3123.7 M1308.9 3164.8 L1326.3 3167.6',day?'#655b4a':'#2f4246',1.25);
   ctx.restore();
  }
  if(k===24){
   // Use actual deck endpoints, so the railing, joints and shadow
   // cannot drift away from the deck during a map rotation.
   const deep=day?'#323b39':'#0c232a',snow=day?'#ffebc4':'#e5e0c3';
   function deck(axis,half,wood){
    const [x,y,t,v]=axis.match(/-?[\d.]+/g).map(Number);
    const n=Math.hypot(t-x,v-y);
    ctx.save();ctx.translate(-1.35,-3.3);line(axis,'#011e295e',half*2+.8);ctx.restore();
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(v-y,t-x));
    ctx.lineJoin='round';ctx.lineCap='butt';
    const run=(y,from=0,to=n)=>'M'+from+' '+y+' L'+to+' '+y;
    const rib=(x,r)=>'M'+x+' '+(-r)+' L'+x+' '+r;
    line(run(0),deep,half*2+.9);
    if(wood){
     // Keep the walk centre, plank pitch, two landings and old anchor points.
     // A shallow hanging line distinguishes this footbridge from a car deck.
     const count=Math.round(n/2.1),pitch=n/count,slings=Math.round(n/13);
     const start=.56,reach=n-2*start,edge=half-.6;
     const grain=['#a66e42','#cf995b','#bd8650','#dbab6e','#aa7443'];
     for(let i=0;i<count;i++){
      const u=pitch*(i+.5),end=half-.35-[.12,0,.24,.08][i%4];
      line(rib(u,end),grain[i%grain.length],pitch-.21);
      line(rib(u-.47,end-.07),i%3?'#e4b979':snow,.21);
      if(i%4===2)line('M'+(u+.41)+' -2.3v2.05','#744b31',.24);
     }
     ctx.lineCap='round';
     for(const side of [-edge,edge]){
      line(run(side),deep,.95);
      line(run(side),'#a67e50',.38);
      // Draw the supports in the same local coordinate frame as the deck.
      // The tie points lie exactly on the same quadratic as the upper rope.
      const end=side-4.45,sag=2.95;
      const rope='M'+start+' '+end+'q'+(reach/2)+' '+(2*sag)+' '+reach+' 0';
      for(let i=0;i<=slings;i++){
       const t=i/slings,u=start+t*reach,v=end+4*sag*t*(1-t);
       const post='M'+u+' '+(side+.15)+' V'+v;
       if(i===0||i===slings){
        line(post,deep,2);line(post,'#ac7546',1.22);
        line('M'+(u-.26)+' '+(side-.6)+'V'+(v+.2),'#f2c07c',.4);
        circle(u,v-.46,.91,snow,deep,.42);
       }else{
        line(post,deep,.84);line(post,'#d4af75',.37);
       }
      }
      line(rope,deep,1.04);line(rope,day?'#ab783f':'#e4be85',.48);
      for(let i=0;i<=slings;i++){
       const t=i/slings;
       circle(start+t*reach,end+4*sag*t*(1-t),.48,snow,deep,.3);
      }
     }
     ctx.restore();return;
    }else{
     line(run(0),day?'#8f8271':'#948b79',half*2-1.2);
     line(run(0),day?'#d8ceb0':'#b7bda7',half*2-3.4);
     line(run(0),day?'#717b75':'#4a6267',half*2-5.3);
     line(run(0),day?'#686f6f':'#3e5459',half*2-8.1);
     for(const x of [1,n-1])line(rib(x,half-.9),'#152a2ea0',1.25);
    }
    const count=Math.round(n/8.5);
    for(const dir of [-1,1]){
     const side=dir*(half-.6),rail=run(side);
     line(rail,deep,1.75);
     line(rail,snow,.75);
     for(let i=0;i<=count;i++){
      const x=.56+(n-1.12)*i/count;
      circle(x,side,.82,snow,deep,.55);
     }
    }
    ctx.restore();
   }
   deck(reg.deckEnds[0],9.15,false);deck(reg.deckEnds[1],7.28,false);
   for(const [type,span] of civilPlates[k].deck)if(type==='foot')deck(span,3.58,true);
   // Broken pavement ends above the river. No road or crossing
   // is inferred between these two damaged edges.
   fill('M1339 635.2L1343.5 639 1341 642 1345.5 645 1339 651.1 1336 642Z M1309 669.4L1314.6 675.6 1318 673.8 1320 678 1323.5 675 1316 666Z',day?'#616450':'#243837');
   const scars='M1339 635.2L1343.5 639 1341 642 1345.5 645 1339 651.1 M1309 669.4L1314.6 675.6 1318 673.8 1320 678 1323.5 675';
   line(scars,deep,2.65);line(scars,day?'#a5927c':'#a39882',1.2);
   line('M1342 641l5 2 3 -2 6 3M1319 676l-4 3 2 4 -3 3',deep,.75);
  }
  if(reg.rooms?.length){
   ctx.save();ctx.lineJoin='round';
   for(const room of reg.rooms){
    const floor=new Path2D(room);
    line(floor,day?'#343939':'#0a1c24',6);fill(floor,day?'#938c7b':'#42515c');
    ctx.save();ctx.clip(floor);
    line(floor,day?'#d5c7a6':'#89999c',3.3);
    const hatch=new Path2D();
    for(let i=0;i<4040;i+=8){hatch.moveTo(i,0);hatch.lineTo(i-1000,1000)}
    line(hatch,day?'#54493c6b':'#071e2366',1.85);
    ctx.restore();
   }
   for(const axis of reg.tunnels){
    line(axis,day?'#504639':'#0e2429',5.9);line(axis,day?'#f7e6bf':'#b0c1ba',2.4,[4,5]);
   }
   for(const steps of reg.stairs||[]){
    line(steps,'#172a2c',11);line(steps,'#795739',9);line(steps,'#fff1c8',8,[1.45,3.8]);
   }
   ctx.restore();
  }
  for(const block of reg.rubble||[]){
   const pieces=new Path2D(block);
   if(k===24){
    // Broken surfaces are clipped to the three surveyed fragments only.
    // Snow sits on the rim, not in a rectangular band round every chip.
    const rim=day?'#494c44':'#132d34',shade=day?'#686859':'#304851';
    const rock=day?'#998f76':'#526973',lit=day?'#b9b29b':'#839b9e';
    const cap=day?'#faf2d5':'#d5e0d1';
    ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
    ctx.translate(-.55,-.84);fill(pieces,'#0c242b66');
    ctx.restore();
    ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
    line(pieces,rim,1.65);fill(pieces,shade);ctx.clip(pieces);
    fill('M1318 659L1321 654 1326 653 1330 649 1337 647 1333 658Z '+
         'M1317 634L1323 630 1327 628 1329 631 1323 636Z '+
         'M1304 636L1312 633 1316 641 1316 646 1311 648 1310 642Z',rock);
    fill('M1319 659L1326 653 1330 654 1336 649 1332 658Z '+
         'M1318 634L1324 631 1329 631 1323 636Z '+
         'M1304 636L1309 635 1311 640 1314 646 1310 648Z',lit);
    line('M1332 658L1329 655 1328 652 M1329 655L1326 655.3 '+
         'M1326 633L1324 631 1325 629 M1307 639L1311 638 1313 640',rim,.67);
    fill('M1319 659L1322 656.3 1325 656 1327 657.2 1332 656.8 1333 655 1332 659Z '+
         'M1318 634L1321 632.6 1323 633.6 1326 632 1323 636Z '+
         'M1305 638L1309 636 1310 638 1309 640 1311 643 1314 646 1310 649Z',cap);
    ctx.restore();continue;
   }
   line(pieces,'#101e23',3.2);fill(pieces,day?'#796e61':'#425057');
   ctx.save();ctx.clip(pieces);line(pieces,'#8e9b91',4.1);
   if(k===25)rockSlide(618,405,.73,110,48);
   ctx.restore();
  }
  if(k===23&&reg.damage){
   const chips=new Path2D(reg.damage);
   line(chips,day?'#493f35':'#152b30',2.45);
   fill(chips,day?'#aba180':'#334f4b');
   line('M1030.2 446.1l-2.7 -3.1 2.8 -4 M1358 284l4.8 4.8 -1.7 5 M1362 289l5.8 -2.3',day?'#51483c':'#15262e',1.45);
  }else if(reg.damage){
   line(reg.damage,'#18262d',4.6);line(reg.damage,'#98847a',1.8);
  }
  if(reg.underground){
   line(reg.underground,'#152c32c0',6,[5.8,5.4]);line(reg.underground,'#cab593a8',2.7,[5.8,5.4]);
  }
  if(reg.facility){
   // The structures sit in front of timber on the banks.
   for(const log of reg.logs)windthrow(...log);
   ctx.save();ctx.lineJoin='round';
   const roof=new Path2D(reg.facility);
   ctx.save();ctx.translate(0,8);line(roof,'#091f2b',5);fill(roof,'#1a333d');ctx.restore();
   line(roof,'#0c252c',6);fill(roof,day?'#a69985':'#75898a');
   ctx.save();ctx.clip(roof);
   line(roof,'#304754',12);line(roof,'#c7cebd',5);
   const house='M409 1158 L492 1130 L513 1199 L438 1221 Z M537 1220 L723 1156 L739 1197 L548 1253 Z M756 1081 L819 1057 L833 1096 L769 1122 Z';
   line(house,'#152c32',5);fill(house,'#f3edda');
   line('M425 1172L496 1148 M557 1230 L726 1173 M774 1090L823 1074','#b4caca',9);
   line('M441 1210 L502 1189 M558 1248 L731 1188','#a46446',8);
   line('M441 1210 L502 1189 M558 1248 L731 1188','#f4e1b4',4,[6,9]);
   ctx.restore();
   if(reg.gate){line(reg.gate,'#18323b',3);line(reg.gate,'#d0d6ca',1.25)}
   ctx.restore();
  }
  if(reg.platforms){
   fill(reg.platforms,day?'#9b8872':'#5f6b67');line(reg.platforms,'#1c2a2a',3);
  }
  if(reg.industrial){
   line(reg.industrial,'#10242a',8);line(reg.industrial,'#708080',5.7);line(reg.industrial,'#d4c393',4,[3.2,2.4]);
  }
  if(reg.sheds){
   ctx.save();ctx.lineCap='butt';
   line(reg.sheds,'#0c1921',road*2.35);line(reg.sheds,'#63574a',road*1.98);
   line(reg.sheds,'#dacba5',road*1.82,[1.4,4]);ctx.restore();
  }
  if(reg.parking){
   fill(reg.parking,day?'#95886e':'#44555c');line(reg.parking,'#293537',2);
  }
  for(const [[a,b],[x,y]] of reg.ropeLines){
   const desc='M'+a+' '+b+'L'+x+' '+y;
   line(desc,'#162331',4.5);line(desc,'#d77b46',2.45);line(desc,'#ffe7c0',2.45,[2.2,5.6]);
   for(const [u,v] of [[a,b],[x,y]])circle(u,v,3,'#e5a060','#0c1922',1.45);
  }
  if(k===14){
   // Aerial plan in local sheet units. The journal and menu use the same
   // site's front elevation, not a second miniature hovering over the yard.
   ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
   const apron='M1240 1456 L1334 1384 L1428 1381 L1440 1396 L1441 1445 L1484 1446 L1557 1490 L1650 1546 L1625 1582 L1585 1611 L1542 1584 L1532 1606 L1419 1652 L1397 1627 L1329 1603 L1320 1570 L1280 1535 Z',
    edge='#102630',concrete=day?'#898575':'#667e80',snow=day?'#fff5d8':'#e3ebe1';
   ctx.save();ctx.clip(new Path2D(apron));
   fill(apron,day?'#d8c194':'#536e67');
   line(apron,'#25353746',32);line(apron,'#20323560',9);
   const stones=rng(141437);
   for(let i=0;i<1300;i++){
    ctx.fillStyle=i%3?'#1a282421':'#eadbbd29';ctx.fillRect(1230+stones()*430,1375+stones()*285,stones()*3,.95);
   }
   ctx.restore();
   const approach='M1579.1 1644 Q1577 1612 1558 1591 Q1540 1573 1470 1581 Q1446 1584 1428 1547 L1398 1521';
   line(approach,'#2533369d',17);line(approach,day?'#b4a07d':'#899792',13.5);
   line(approach,day?'#e4d3ab':'#b4bdb4',8.4);line(approach,day?'#b2a689':'#899892',5.5);
   const wall=reg.enclosure;
   ctx.save();ctx.translate(2,3);line(wall,'#051c2099',9);ctx.restore();
   line(wall,edge,7.8);line(wall,concrete,5.3);line(wall,'#d7e1d1',2.45);line(wall,'#4a5556',4.5,[1.35,9]);
   const fence='M1440 1443L1479 1445L1529 1477 M1561 1498 L1607 1533 L1653 1555 M1372 1519L1348 1534L1341 1553 M1413 1509L1442 1515';
   line(fence,edge,2.4);line(fence,'#bbc7b8',1.25,[2,1.8]);
   function roof(x,y,l,d,a,levels=1){
    ctx.save();ctx.translate(x,y);ctx.rotate(a);
    const r=(u,v,w,h,c,stroke=false)=>{ctx.fillStyle=c;ctx.fillRect(u,v,w,h);if(stroke){ctx.setLineDash([]);ctx.lineWidth=1.5;ctx.strokeStyle=edge;ctx.strokeRect(u,v,w,h)}};
    const h=4.2*levels;
    r(-l/2+3,-d/2+4,l,d+1,'#0c22247a');
    r(-l/2,-d/2-h,l,d+h,'#394548',true);
    for(let i=0;i<levels;i++)for(let j=-l/2+3;j<l/2-2;j+=5.2)r(j,d/2-h+1+i*4.2,2.65,2.15,j%3<1?'#eac88a':'#93afae');
    r(-l/2-1,-d/2-h,l+2,d,day?'#b19b7c':'#738a8c',true);
    r(-l/2+.5,-d/2-h+1.4,l-1,d-3.1,snow);
    r(-l/2+1,-h,l-2,d/2-1.6,day?'#d7cdb5':'#b3c9c7');
    if(l>17){r(-l*.26,-h-3,4,3,'#53666a',true);r(-l*.26,-h-3,4,1.2,snow)}
    ctx.restore();
   }
   // Three parallel wings, transverse hall, connector, vestibule.
   for(const [x,y] of [[1326,1451],[1335,1469],[1344,1487]])roof(x,y,87,11,-.428,2);
   roof(1356,1449,57,24,-.43,2);roof(1354,1466,24,48,-.43,2);
   roof(1392,1470,65,10,-.44);roof(1429,1452,20,10,-.15);
   roof(1398,1480,12,24,-.42);roof(1375,1494,10,26,-.43);
   roof(1385,1514,58,18,-.43,2);roof(1398,1510,22,25,-.43,1);
   // Detached eastern service yard, checkpoint and parked vehicles.
   for(const args of [[1535,1480,25,14,-.8],[1512,1491,9,10,-.75],[1563,1502,24,14,.77],[1514,1524,36,13,-1],[1501,1536,23,11,.59],[1548,1567,31,16,-1],[1592,1598,30,17,-.55],[1430,1416,10,9,.3]])roof(...args);
   for(const [x,y,l] of [[1382,1549,8],[1386,1556,8],[1409,1542,8],[1413,1550,8],[1393,1563,20]]){
    ctx.save();ctx.translate(x,y);ctx.rotate(-.43);
    ctx.fillStyle=edge;ctx.fillRect(-l/2,-3,l,6);ctx.fillStyle=l>12?'#b45f3f':'#a69b83';ctx.fillRect(1-l/2,-2,l-2,3.8);
    ctx.fillStyle='#efe5ca';ctx.fillRect(1-l/2,-2,l*.54,2.75);ctx.restore();
   }
   for(const [x,y] of [[1241,1456],[1281,1537],[1335,1388],[1436,1396],[1440,1441],[1418,1650],[1544,1586],[1573,1604],[1614,1591]]){
    ctx.save();ctx.translate(x,y);
    ctx.fillStyle='#19313b';ctx.fillRect(-4,-13,8,15);
    ctx.fillStyle=concrete;ctx.fillRect(-2.8,-10,4,11);
    ctx.fillStyle=edge;ctx.fillRect(-7,-16,14,9);
    ctx.fillStyle='#f0c67f';ctx.fillRect(-5,-14,4,3);ctx.fillRect(1,-14,4,3);
    const cap='M-9 -15 L-3 -21 L4 -21 L9 -15 L1 -12Z';
    line(cap,edge,2.5);fill(cap,snow);fill('M1 -12L4 -21L9 -15Z','#82a4a8');
    ctx.restore();
   }
   line('M1544 1584L1556 1592 M1563 1597L1574 1604',edge,4.6);
   line('M1544 1584L1556 1592 M1563 1597L1574 1604','#ebb66e',2.4,[2.1,2.8]);
   ctx.restore();
  }
  else if(k===24&&reg.enclosure){
   line(reg.enclosure,'#17292e',2.45);
   line(reg.enclosure,day?'#8f7657':'#909c93',1.46);
   line(reg.enclosure,day?'#43372e':'#17292e',2.88,[1.25,5.65]);
   line(reg.enclosure,day?'#f5e1b5':'#e5d7b8',.63);
  }else if(reg.enclosure){
   line(reg.enclosure,'#142933',6);line(reg.enclosure,'#6d7268',3.3);
   line(reg.enclosure,'#ecdec3',3.55,[1.3,4.7]);
  }
  if(k===12){
   // Surveyed extents follow each existing BPS deck axis. A broken edge
   // terminates its pavement, so a lane cannot show beneath the cutouts.
   const deep=day?'#343933':'#0c202a',snow=day?'#fff5d5':'#e5d6b1';
   const face=day?'#717b75':'#536469',edge=day?'#704832':'#865e43';
   function ruin(x,y,q,t,outline,guards,breaks){
    const len=Math.hypot(q-x,t-y),d=new Path2D(outline);
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(t-y,q-x));
    ctx.lineJoin='round';ctx.lineCap='butt';
    ctx.save();ctx.translate(1,3.8);fill(d,'#07162670');ctx.restore();
    fill(d,face);line(d,deep,3.6);
    ctx.save();ctx.clip(d,'evenodd');
    const strip='M-5 0H'+(len+5);
    line(strip,deep,30);line(strip,snow,26);line(strip,face,22.5);
    line(strip,day?'#596354':'#435457',15.8);
    line(strip,'#87958c4a',6.5,[13,6]);
    for(const [a,b,y] of guards){
     const bar='M'+a+' '+y+'H'+b;
     line(bar,deep,7.5);line(bar,edge,5.6);line(bar,snow,2.4);
     line(bar,deep,6.5,[2.1,14.4]);
    }
    line(breaks,deep,2);line(breaks,'#946d50',.85);
    ctx.restore();line(d,deep,1.9);line(d,'#e1e3cc',.72);ctx.restore();
   }
   ruin(302.3,1837.4,354.8,1871.4,
    'M-2 -14L3 -18H62L58 -13L64 -9L55 -4L58 2L53 8L61 12L60 17H2L-2 14Z',
    [[2,58,-15],[3,58,15]],'M54 -3L46 -4L42 1L41 6 M52 8L44 12');
   ruin(368.2,1884,417,1913.9,
    'M-3 -17H55L59 -12V15L55 18H0L5 12L4 6L10 3L6 -3L9 -7L2 -8Z',
    [[0,54,-15],[3,56,15]],'M4 7L15 10L20 6M6 -3L17 -6L21 -10');
   ruin(1543.8,2106.2,1899.1,1978.1,
    'M-2 -3L13 -12L25 -15L22 -8L34 -4L46 -7L54 -17L169 -16L284 -18L356 -17L380 -19L374 -12L379 -7L371 -2L375 6L373 10L379 16L285 15L154 18L31 16L26 10L18 6L11 5L-2 3Z '+
    'M57 5L68 3L73 6L70 10L59 11Z M118 -8L127 -14L142 -11L146 -2L139 8L124 11L115 5Z',
    [[56,367,-14.5],[39,368,14.5]],'M126 -11L118 -14L113 -16M142 5L154 3L160 9 M115 3L104 2L96 -3 M33 8L39 0L42 3L51 -1 M372 5L353 6L343 -1');
   // The detached pieces beyond the east lip are rendered by reg.remains.
  }
  if(reg.remains){
   ctx.save();ctx.lineCap='butt';
   line(reg.remains,'#122d36',road*1.72);line(reg.remains,'#91a392',road*1.51);
   line(reg.remains,'#e0e9ce',road*1.19);line(reg.remains,'#445b61',road*.86);
   ctx.restore();
  }
  for(const [x,y,a,l,h] of reg.slides)rockSlide(x,y,a,l||55,h||l*.48||33);
  if(k===16||k===24||k===30)airfieldEscarpments(reg.falls,k);
  else for(const {x,y,s,angle} of reg.falls)cascade(x,y,k===17?(angle||0)*Math.PI/180-Math.PI/2:angle||0,(s||1)*1.25,k);
  if(k===12){
   // Two named breaks in the ice channel. Keep the hit targets in the
   // directory, with no free-floating duplicate on top of either break.
   cascade(2030.9,384.9,1.37,.86,k);cascade(3326.9,755.8,.7,.86,k);
  }
  if(k===24)for(const [x,y,a,l] of reg.logs){
   // Keep the length, taper the branches to the scale of these insets.
   ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(1,.48);
   ctx.rotate(-a);ctx.translate(-x,-y);windthrow(x,y,a,l);ctx.restore();
  }
  else if(!reg.facility&&k!==21)for(const log of reg.logs)if(k!==14||!(Math.abs(log[0]-1390.5)<1||Math.abs(log[0]-1653)<4&&Math.abs(log[1]-1555)<5))windthrow(...log);
  if(k===16&&reg.guard){
   ctx.save();ctx.lineCap='butt';
   line(reg.guard,'#10232a',3.3);line(reg.guard,day?'#785f45':'#b0a994',1.8);
   line(reg.guard,'#1b2c33',3.8,[.8,6]);ctx.restore();
  }else
  if(k===23&&reg.guard){
   ctx.save();ctx.lineCap='butt';
   line(reg.guard,'#0e2429',5.7);line(reg.guard,day?'#988572':'#85999c',3.3);
   line(reg.guard,day?'#6a6053':'#d5d8c8',1.6);line(reg.guard,'#152c37',5.2,[1.4,8]);ctx.restore();
  }else if(reg.guard){
   ctx.save();ctx.lineCap='butt';
   line(reg.guard,'#0e2429',7.9);line(reg.guard,day?'#988572':'#85999c',5.3);
   line(reg.guard,'#f3d9a8',3.3);line(reg.guard,'#102632',6.9,[2,7]);ctx.restore();
  }
  for(const plan of reg.foundations||[]){
   const pad=new Path2D(plan);
   line(pad,'#10202a',3.4);fill(pad,'#744837');
   ctx.save();ctx.clip(pad);
   line(pad,'#e5e3d1',2.4);
   const slats=new Path2D();
   for(let i=880;i<991;i+=4){slats.moveTo(i,127);slats.lineTo(i-39,227)}
   line(slats,'#c8945e',1.8);
   line('M878 142 L937 180 M882 194 L921 213 M885 171 L911 143 M900 215 L914 194','#2a2825',2.1);
   ctx.restore();
  }
  if(reg.handcar&&k!==9){
   ctx.save();ctx.translate(...reg.handcar);ctx.rotate(.12);
   ctx.fillStyle='#192832';ctx.fillRect(-6,-6,12,12);ctx.fillStyle='#cd8b4e';ctx.fillRect(-5,-5,10,10);
   line('M-3 -5V5 M3 -5V5 M0 -5V5','#613a21',1.2);
   line('M-5 0L5 0 M-5 -3V3 M5 -3V3','#162530',2);
   circle(0,0,1.8,'#dedfcb','#273739',1);ctx.restore();
  }

  // Distinguish broken boughs from long trunks crossing a channel.
  if(k===10){
   ctx.save();ctx.lineCap='butt';
   const covered='M2002.9 1821.5 L2108 1801 L2141.4 1795.6';
   line(covered,day?'#6657414f':'#101d2550',road*1.21);
   line(covered,day?'#7055419c':'#d7c6a889',road*.19,[road*.46,road*.4]);
   ctx.restore();
  }
  for(const [x,y,a,l] of reg.stems){
   ctx.save();ctx.translate(x,y);ctx.rotate(a);
   const p='M'+(-l/2)+' 0 L'+l/2+' 0',u=k===24?.39:Math.max(.56,Math.min(1.25,l/48));
   line(p,'#10252c',8.2*u);line(p,'#966640',5.7*u);
   ctx.translate(0,-1.75*u);line(p,'#efd5a1',1.45*u);
   circle(-l/2,1.7*u,3.8*u,'#deb67a','#282c2b',1.3*u);ctx.restore();
  }
  if(reg.iceTrack){
   ctx.save();ctx.clip(overviewWater(k),'evenodd');
   ctx.lineCap='round';ctx.lineJoin='round';
   const s=Math.max(.78,Math.min(1.16,Math.max(...A.boxes[k].slice(2))/3300));
   const parts=[6.65*s,9.5*s];
   line(reg.iceTrack,'#11304052',7*s);
   line(reg.iceTrack,'#0c2731',6.3*s,parts);
   line(reg.iceTrack,day?'#ffcb71':'#ffb25f',3.65*s,parts);ctx.restore();
  }
  if(k===24&&reg.wire){
   ctx.save();ctx.lineCap='round';
   for(const [x,y] of reg.poles){
    const post='M'+x+' '+y+'l0 -3.1';
    line(post,'#0e2429',2.05);line(post,day?'#995f39':'#c69765',1.02);
   }
   line(reg.wire,day?'#4b382d':'#081e21',1.36);
   line(reg.wire,day?'#a99975':'#b5b79e',.43);
   for(const [x,y] of reg.poles){
    circle(x,y,1.19,day?'#7e492c':'#c68b51','#0f2329',.79);
    circle(x+.24,y+.28,.5,'#fff0c7');
   }
   ctx.restore();
  }else if([15,17,18].includes(k)&&reg.wire){
   // Utility line in plan view. A dot marks the pole base, never a letter.
   line(reg.wire,day?'#372d22d9':'#081e21e8',1.24);
   line(reg.wire,day?'#7c715d':'#acb8a5',.44);
   for(const [x,y] of reg.poles)circle(x,y,1.08,day?'#554232':'#c6af84','#0f2329',.7);
  }else if(reg.wire){
   line(reg.wire,day?'#514338b0':'#112827d0',1.55);
   for(const [x,y] of reg.poles){
    ctx.save();ctx.translate(x,y);ctx.rotate(-(spruceCache.tilt||0));
    const arm='M0 0 L0 -13 M-5 -11 L5 -11';
    line(arm,'#15232b',4);line(arm,'#c79862',1.9);line('M-5 -12 L5 -12','#ede7d2',1.25);
    ctx.restore();
   }
  }
  for(const [x,y] of reg.rocks){
   ctx.save();ctx.translate(x,y);ctx.rotate((x+y)%5);
   const stone='M-6 2 L-5 -3 L-1 -5 L6 -2 L7 3 L2 5 L-3 5 Z';
   line(stone,'#132b31',2.9);fill(stone,'#637471');fill('M-5 -3 L-1 -5 L6 -2 L1 -2 L-3 1 Z','#e0e0cb');ctx.restore();
  }
  if(k===9){
   ctx.save();ctx.lineCap='butt';
   const lip='M324 1147 Q338 1148.5 350 1149.1';
   line(lip,'#11212c',3.3);line(lip,day?'#956344':'#cd9665',1.45);
   const scrap='M301 1102L303 1109 M307 1111L326 1123';
   line(scrap,'#152c31',6.5,[1.7,3.8]);line(scrap,'#573f34',2.4);line(scrap,'#cb8f62',1.06);
   ctx.restore();
  }
  for(const [x,y,a,l] of reg.debris){
   if(k===22){
    // Pieces of snapped timber collect along the edge of the concrete.
    ctx.save();ctx.translate(x,y);ctx.rotate(a);
    const half=l*.5,h=Math.min(4.5,Math.max(1.7,l*.14));
    ctx.scale(half,h);
    const shard='M-1 0L-.5 -.72L.22 -.55L.62 -1L1 -.28L.87 .67L.35 .5L.24 .92L-.55 .78Z';
    fill(shard,'#122229');ctx.scale(.93,.73);fill(shard,day?'#a27345':'#a66e46');
    fill('M-.88 -.05L-.48 -.71L.3 -.5L.65 -.9L.97 -.3L.55 -.45L-.05 -.13Z','#dac39f');
    ctx.restore();continue;
   }
   ctx.save();ctx.translate(x,y);ctx.rotate(a);
   const part='M'+(-l*.5)+' 0 L'+(l*.5)+' 0';
   line(part,'#122832',4);line(part,'#b88b58',2);ctx.restore();
  }
  for(const [x,y,a,l] of reg.stacks){
   ctx.save();ctx.translate(x,y);ctx.rotate(a);
   for(let j=0;j<4;j++){
    const part='M'+(-l*.5)+' 0 L'+(l*.5)+' 0';
    line(part,'#16262b',4.4);line(part,j===0?'#ead9b4':'#c99862',2.8);ctx.translate(0,3.7);
   }
   ctx.restore();
  }
  for(const [x,y,a,length] of reg.wagons){
   if(k===9&&x===463.4&&y===1157.9)continue;
   if(k===21&&x===786.4&&y===438.7){
    ctx.save();ctx.translate(x,y);ctx.rotate(a);
    ctx.fillStyle='#192832';ctx.fillRect(-8,-6,16,12);
    ctx.fillStyle='#cd8b4e';ctx.fillRect(-7,-5,14,10);
    line('M-3 -5V5 M3 -5V5 M0 -5V5','#613a21',1.2);
    line('M-5 0L5 0 M-5 -3V3 M5 -3V3','#162530',2);
    circle(0,0,1.8,'#dedfcb','#273739',1);ctx.restore();continue
   }
   ctx.save();ctx.translate(x,y);ctx.rotate(a);
   const p=length*.48,w=Math.min(8,p*.64);
   ctx.lineJoin='round';
   ctx.fillStyle='#061d24a8';ctx.fillRect(-p+2,-w+4,p*2,w*2);
   ctx.fillStyle='#102530';ctx.fillRect(-length*.51,-2,length*1.02,4);
   const body=new Path2D();body.rect(-p,-w,p*2,w*2);
   line(body,'#0b202e',3);fill(body,'#853e2d');
   ctx.fillStyle='#512d28';ctx.fillRect(-p,w*.55,p*2,w*.45);
   ctx.fillStyle='#b46940';ctx.fillRect(-p,-w,p*2,w*1.2);
   for(let j=2-p;j<p;j+=3.8){ctx.fillStyle='#773f32';ctx.fillRect(j,-w,1,w*1.48)}
   ctx.fillStyle='#e7e9d8';ctx.fillRect(-p,-w,2*p,w*.39);
   ctx.fillStyle='#d2dbcd';ctx.fillRect(-.73*p,-w*.61,p*.62,1.4);
   ctx.restore();
  }
  ctx.restore();
 }
 if(k===7&&!overview){
  ctx.save();
  const survey=civilPlates[k].survey;
  for(const {x,y,angle,s} of survey.falls)cascade(x,y,angle,s*1.35,k);
  for(const log of survey.logs)windthrow(...log);
  for(const [x,y,a,l] of survey.debris){
   ctx.save();ctx.translate(x,y);ctx.rotate(a);
   line('M-6 0L6 0','#253537',4.2);line('M-6 -1L6 -1','#d6ae81',2.4);ctx.restore();
  }
  // The head and walk of the T are clipped to a single surveyed footprint.
  const path=new Path2D('M'+survey.pier.map(v=>v.join(' ')).join('L')+'Z');
  line(path,day?'#4b4030':'#102636',4);fill(path,'#906143');
  ctx.save();ctx.clip(path);ctx.translate(1277,2198);ctx.rotate(.366);
  for(let i=0;i<41;i+=3.8){
   line('M-6 '+i+'H6','#583622',1.45);
   line('M-6 '+(i+1)+'H6','#e3b485',1);
  }
  for(let i=-16;i<17;i+=3.2)line('M'+i+' -5V3','#503b31',1);
  line('M-14 -1.7H13 M-2 2L-2 40','#f9f2d7',1.4);ctx.restore();
  for(const [a,b] of [[1266,2194],[1287,2202],[1262,2233]])circle(a,b,1.8,'#dcd7bb','#243134',1);
  ctx.restore();
 }
 if(k===6&&!overview){
  ctx.save();
  const dp=civilPlates[k],survey=dp.survey;
  const dark=day?'#343e38':'#0a1e2b',metal=day?'#637678':'#738a94',snow=day?'#fffdea':'#dcf7fe',
        wood=day?'#9b663a':'#ae774c',silk=day?'#6c5342':'#cfac84';
  const poly=ps=>'M'+ps.map(q=>q.join(' ')).join('L');
  for(const [kind,d] of span){
   if(kind==='bridge'){
    line(d,dark,36);line(d,wood,33);line(d,dark,32,[3,10]);
    line(d,snow,26);line(d,dark,23);line(d,metal,21);
    line(d,day?'#606965':'#4c6066',17);
   }else if(kind==='foot'){
    line(d,dark,14);line(d,wood,11.5);line(d,'#47342c',10);
    line(d,day?'#c19862':'#bc8e5e',9.4,[3.2,1.3]);line(d,snow,9,[.8,3.7]);
   }
  }
  // The tangent of each approach continues to its own crumbling edge.
  // Place the joint across the lane, never across the opening in the ice.
  ctx.save();ctx.lineCap='butt';ctx.lineJoin='round';
  const ash=day?'#6c7776':'#445b61',lit=day?'#828c87':'#506a6b';
  const approach='M1675.2 323.5 Q1684 318.8 1694 313 Q1704 307.2 1718 299 M1808 244 Q1819 236.8 1827 233.4 Q1835 230 1840 227.6';
  line(approach,day?'#496057':'#122d36',road*1.72);
  line(approach,day?'#b4b198':'#91a392',road*1.51);
  line(approach,day?'#fff9e0':'#e0e9ce',road*1.19);
  line(approach,ash,road*.86);
  if(z>.32)line(approach,lit,road*.47);
  for(const d of dp.ruin){
   ctx.save();ctx.translate(3,8);fill(d,'#071c2780');line(d,'#071c2773',5);ctx.restore();
   fill(d,day?'#656958':'#465462');line(d,dark,5);line(d,snow,2.4);
  }
  // Draw each slab through a clip which includes its own approach. The
  // pavement and the narrow shoulders now share a single centreline.
  const west='M1665 329.0 Q1685.4 318.1 1700 309.7 C1720 298.2 1740 285 1775 263';
  const east='M1844 225.5 Q1836 229.5 1827 233.4 C1807 242 1788 256 1767 269';
  const laneMask=['M1663 312 L1703 289 L1718 299 L1721 315 L1670 346 Z','M1801 235 L1839 210 L1854 236 L1829 252 Z'];
  for(const [i,d] of dp.ruin.entries()){
   const axis=i?east:west,mask=new Path2D(d);
   // One combined nonzero mask; both subpaths use the same winding.
   mask.addPath(new Path2D(laneMask[i]));
   ctx.save();ctx.clip(mask);
   line(axis,day?'#c5c6ab':'#b8cec7',road*1.19);
   line(axis,day?'#eee8cd':'#dce6d4',road*1.10);
   line(axis,ash,road*.86);
   if(z>.32)line(axis,lit,road*.47);
   ctx.restore();
  }
  const lip='M1709.2 293.9 L1720 311.3 M1809.4 231.1 L1819 249.7';
  line(lip,dark,1.05);line(lip,metal,.46);
  ctx.restore();
  for(const [x,y,a] of [[1754,271,.08],[1767,264,3.18]]){
   ctx.save();ctx.translate(x,y);ctx.rotate(a);
   line('M-16 -5L-9 -1 -11 4 -5 5 -7 8 -1 11',dark,2.6);
   line('M-10 1L-2 -3M-4 6L2 1M-1 9L6 4',dark,2.5);
   line('M-10 1L-2 -3M-4 6L2 1M-1 9L6 4','#c7834c',1.25);
   ctx.restore();
  }
  fill(dp.yard,day?'#97876f':'#636d69');line(dp.yard,dark,4.4);line(dp.yard,snow,1.9);
  for(const [x,y] of survey.falls)cascade(x,y,-.68,.7,k);
  // Wire branches share their terminating poles. Keep building tie-ins fine.
  const posts=new Map();
  for(const [j,cable] of [survey.main,...survey.branches].entries()){
   const d=poly(cable);
   line(d,'#0e242db3',2.55);line(d,day?'#4b5048':'#cebfa389',.9);
   for(const p of (j?cable.slice(0,-1):cable))posts.set(p.join(' '),p);
  }
  for(const [x,y] of posts.values()){
   ctx.save();ctx.translate(x,y);ctx.rotate(-(spruceCache.tilt||0));
   const d='M0 0l-10 6';
   line(d,'#0c18269c',4);line('M-2 3l5 -7',dark,4.4);
   line('M-2 3l5 -7',silk,2.1);ctx.restore();
   circle(x,y,2.3,snow,dark,1.3);
  }
  for(const seg of survey.fences){
   const d=poly(seg);
   line(d,dark,4.6);line(d,metal,3);line(d,snow,1.4);
   line(d,dark,8,[3,13]);line(d,wood,5,[2,14]);
  }
  for(const trunk of survey.logs)windthrow(...trunk);
  // The vehicle register supplies the illustration and its hit target.

  for(const ps of survey.fieldEdges)line(poly(ps),day?'#604e3b':'#d7c6a9',1.85);
  for(const ps of survey.rubble){
   const outline=poly(ps)+'Z';
   fill(outline,metal);line(outline,dark,2.4);
   ctx.save();ctx.clip(new Path2D(outline));rockSlide(149,1027,.42,45,36);ctx.restore();
  }
  for(const [x,y,r,len] of survey.chips){
   ctx.save();ctx.translate(x,y);ctx.rotate(r);
   const p='M0 0h'+len;
   line(p,dark,4.6);line(p,wood,2);ctx.restore();
  }
  for(const ps of survey.wreckage){
   const d=poly(ps)+'Z';
   fill(d,day?'#836548':'#a08868');line(d,dark,1.3);
   line(poly(ps.slice(0,2)),snow,1.3);
  }
  for(const [x,y] of survey.platforms){
   ctx.save();ctx.translate(x,y);ctx.rotate(-(spruceCache.tilt||0));ctx.rotate(.12);
   ctx.fillStyle=dark;ctx.fillRect(-6,-9,12,18);ctx.fillStyle=metal;ctx.fillRect(-4,-7,8,14);
   line('M-3 -5L3 -1M-3 0L3 4',dark,2);ctx.restore();
  }
  const pier=poly(survey.pier)+'Z',slip=poly(survey.slip);
  line(slip,dark,11);line(slip,metal,8);
  line(slip,dark,5);line(slip,wood,5,[3,1.5]);
  fill(pier,wood);line(pier,dark,2.5);
  line('M1772 787V791L1806 790V783',snow,2,[2,3]);
  for(const [x,y] of survey.tanks){
   ctx.save();ctx.translate(x,y);ctx.rotate(-(spruceCache.tilt||0));ctx.translate(0,-4);
   ctx.fillStyle='#06182367';ctx.beginPath();ctx.ellipse(4,8,11,5,0,0,7);ctx.fill();
   let wall=ctx.createLinearGradient(-10,0,10,0);
   wall.addColorStop(0,'#2c4349');wall.addColorStop(.33,'#a06948');wall.addColorStop(1,'#503a2e');
   fill('M-10 -3H10V6Q0 13 -10 6Z',wall);line('M-10 -3V6Q0 13 10 6V-3',dark,1.8);
   line('M-9 2Q0 7 9 2',dark,1.1);ctx.beginPath();ctx.ellipse(0,-3,10,4.5,0,0,7);ctx.fillStyle=snow;ctx.fill();ctx.strokeStyle=dark;ctx.lineWidth=1.6;ctx.stroke();
   line('M1 -4l3 1',metal,1.7);ctx.restore();
  }
  for(const [x,y] of survey.guard){
   ctx.save();ctx.translate(x,y);ctx.rotate(-(spruceCache.tilt||0));ctx.translate(-2,-2);
   const hut='M-11 -7L2 -13L9 -8V7L1 11L-11 6Z';
   fill(hut,'#a5714c');line(hut,dark,2);
   fill('M0 11V-3L9 -8V7Z','#453929');
   fill('M-12 -7L-6 -15L6 -11L0 -3Z',snow);
   line('M-12 -7L-6 -15L6 -11L0 -3Z',dark,1.9);
   line('M-8 -1L-3 1',dark,5);line('M-8 -2L-3 0',snow,2);ctx.restore();
  }

  ctx.restore();
 }
 if(k===5&&!overview){
  const shoulder=day?'#5c4d39':'#10252c',pale=day?'#ffeac0':'#bde6e8';
  for(const [kind,d] of span){
   if(kind==='bridge'){
    line(d,shoulder,road*1.95);
    line(d,pale,road*1.79);
    line(d,day?'#925f3f':'#89603e',road*1.66);
    line(d,day?'#493626':'#142127',road*1.66,[3,15]);
    line(d,day?'#384446':'#102630',road*1.42);
    line(d,day?'#dce4d1':'#9dafa7',road*1.24);
    line(d,day?'#687776':'#4c6066',road*.94);
   }else if(kind==='foot'){
    line(d,shoulder,29);line(d,day?'#a77144':'#d3a570',25);
    line(d,'#47342c',21);line(d,day?'#c19862':'#bc8e5e',19,[4.3,1.9]);
    line(d,'#f8ebd3a6',19,[1.15,5.05]);
   }
  }
  const survey=civilPlates[k].survey;
  const dark=day?'#343e38':'#0a1e2b',metal=day?'#637678':'#738a94',snow=day?'#fffdea':'#dcf7fe',
        wood=day?'#9b663a':'#ae774c',silk=day?'#6c5342':'#cfac84';
  const poly=ps=>'M'+ps.map(q=>q.join(' ')).join('L');
  ctx.save();ctx.lineJoin='round';ctx.lineCap='butt';
  // Wire branches share their terminating poles. Keep building tie-ins fine.
  const posts=new Map();
  for(const [j,cable] of [survey.main,...survey.branches].entries()){
   const d=poly(cable);
   line(d,'#0e242db3',2.55);line(d,day?'#4b5048':'#cebfa389',.9);
   for(const p of (j?cable.slice(0,-1):cable))posts.set(p.join(' '),p);
  }
  for(const [x,y] of posts.values()){
   ctx.save();ctx.translate(x,y);ctx.rotate(-(spruceCache.tilt||0));
   const d='M0 0l-10 6';
   line(d,'#0c18269c',4);line('M-2 3l5 -7',dark,4.4);
   line('M-2 3l5 -7',silk,2.1);ctx.restore();
   circle(x,y,3.8,snow,dark,1.3);
  }
  for(const seg of survey.fences){
   const d=poly(seg);
   line(d,dark,5.3);line(d,metal,3);line(d,snow,1.4);
   line(d,dark,8,[3,13]);line(d,wood,5,[2,14]);
  }
  for(const seg of survey.fieldEdges)line(poly(seg),day?'#635841a8':'#d5bb86aa',2.2);
  line(survey.verge,day?'#585647':'#192e33',4.2,[13,6]);
  line(survey.verge,day?'#f2ead9':'#b0c9bc',1.2,[13,6]);
  for(const seg of survey.curvedEnds){
   const d=poly(seg);line(d,dark,7);line(d,wood,4.4);line(d,snow,1.4);
  }
  for(const trunk of survey.logs)windthrow(...trunk);
  for(const [x,y,a,l] of survey.piers){
   ctx.save();ctx.translate(x,y);ctx.rotate(a);
   const d='M-'+l/2+' 0H'+l/2;
   line(d,dark,15);line(d,wood,12);line(d,snow,11,[1,4.5]);
   ctx.restore();
  }
  for(const points of survey.aircraft.outlines){
   const d=poly(points)+'Z';
   ctx.save();ctx.translate(3,5);fill(d,'#0a1b2980');ctx.restore();
   fill(d,metal);line(d,dark,3.1);line(d,'#d7e3de',1.25);
   line(poly(points.slice(0,3)),snow,3.5);
   const [x,y]=points[0];line('M'+x+' '+y+'l7 3','#ad4b2d',3);
  }
  for(const part of survey.aircraft.parts){
   const d=poly(part);
   line(d,dark,6);line(d,metal,4);line(d,snow,1.2);
  }
  // Unlabelled footprints are printed to scale. They are not inventory entries.
  for(const [x,y] of survey.foundations){
   ctx.save();ctx.translate(x,y);ctx.rotate(.31);
   ctx.fillStyle=dark;ctx.fillRect(-6,-9,12,18);
   ctx.fillStyle=metal;ctx.fillRect(-4,-7,8,14);
   line('M-3 -5L3 -1M-3 0L3 4',dark,2);line('M-5 7V-8H4',snow,1.4);
   ctx.restore();
  }
  for(const [x,y] of survey.barns){
   ctx.save();ctx.translate(x,y);ctx.rotate(-(spruceCache.tilt||0));ctx.scale(.8,.8);
   fill('M-36 11L-8 25 36 7 11 -3Z','#00152394');
   const walls='M-26 -7L6 -16 25 -6 25 9 -7 20 -26 10Z';
   fill(walls,'#9b5039');line(walls,dark,2);
   fill('M-7 0L25 -7 25 9 -7 20Z','#5b382d');
   line('M-3 1L-3 15 M5 -1L5 12 M15 -4L15 10 M21 -5L21 8',wood,2);
   fill('M-23 10V-1L-13 3V16Z',dark);line('M-22 8V0L-15 3V12',wood,1.6);
   const roof='M-30 -6L-19 -22 14 -31 29 -6 -6 5 -19 -19 -28 -5Z';
   fill(roof,snow);line(roof,dark,2.4);line('M-7 1L26 -9','#a8c4c6',3);
   ctx.restore();
  }
  for(const [x,y] of survey.picnic){
   ctx.save();ctx.translate(x,y);ctx.rotate(-(spruceCache.tilt||0));
   line('M-14 -7V11 M10 -14V5 M15 -3V11 M-6 -3V18',dark,4.2);
   line('M-14 -7V11 M10 -14V5 M15 -3V11 M-6 -3V18',wood,2.1);
   const canopy='M-20 -6L-11 -16 8 -22 21 -9 -5 -1 -11 -14Z';
   fill(canopy,snow);line(canopy,dark,2.1);
   line('M-11 7L10 1',dark,6);line('M-11 6L10 0',wood,4);
   ctx.restore();
  }
  // The vehicle register supplies the illustration and its hit target.

  for(const [x,y,r,s] of survey.falls)cascade(x,y,r,s,k);
  ctx.restore();

 }
 // Small fixed works on the coast. Piers, log booms and obstructions use
 // local coordinates so they pan and turn with the shore. No inventory pins.
 if(k===4&&!overview){
  const edge=day?'#4c4540':'#12242c',board=day?'#a8784f':'#9e714e',
        glint=day?'#fff0cf':'#f1cb92',frost=day?'#fffce7':'#d6eeeb';
  ctx.save();ctx.lineJoin='round';ctx.lineCap='butt';
  function wood(d,u){
   line(d,'#04161e60',u+7);
   line(d,edge,u+3);line(d,board,u);line(d,glint,u-1,[1.55,4.1]);
   line(d,edge,1);
  }
  function boom(x,y,a,w=39,b=4){
   ctx.save();ctx.translate(x,y);ctx.rotate(a);
   ctx.fillStyle='#061d2788';ctx.fillRect(-w*.5+2,-b*2.7+4,w+2,b*5.7);
   for(let j=0;j<b;j++){
    const v=(j-(b-1)/2)*5.5,u=w*.5-j%2*1.35;
    line('M-'+u+' '+v+'H'+u,edge,6.4);line('M-'+u+' '+v+'H'+u,board,4.6);
    line('M-'+u+' '+(v-1.6)+'H'+(u-4),glint,1.3);
    circle(u,v,2.4,glint,edge,.77);
   }
   ctx.restore();
  }
  // Fishing Camp. The short fingers share a spine on the landward side.
  wood('M953 848 L1002 887 L1022 872 M986 874 L1003 858 M1025 869 L1051 852 M1022 872 L1038 888 L1070 866',8.4);
  wood('M3242 984 L3252 1012',9);
  // Log Sort: narrow land access, partly broken floating timber booms.
  wood('M2027 552 L2052 575 L2070 651 L2138 681',9.4);
  wood('M2138 681 L2152 707 L2124 730 L2091 719 L2069 749 L2112 801 L2165 781 L2164 757 L2211 728 L2206 703 L2243 660 L2257 620 M2156 778 L2184 806 L2215 830 L2204 858',11.5);
  for(const a of [[2099,579,1.58,44,6],[2127,585,1.61,38,5],[2116,625,.26,35,5],[2185,634,1.08,28,4],[2244,625,.27,44,4],[2261,660,.35,31,5],[2240,700,.8,31,4],[2298,729,1.75,38,6],[2144,711,-.55,39,4],[2095,735,2.27,45,4],[2082,762,1.02,36],[2124,794,-.43,46,6],[2181,769,.88,46],[2201,827,.82,35],[2106,860,.2,28,3],[1938,525,.55,26],[1977,537,-.45,26],[2038,534,1.45,38],[2058,547,1.53,26]])boom(...a);
  // The cut at the inland end of the line does not lead to another region.
  for(const [x,y,a,w] of [[807,143,-.57,54],[854,120,-.54,57],[900,90,-.55,48],[778,162,-.43,33]])boom(x,y,a,w,3);
  // The train at the unloading site follows the curve of the track.
  ctx.save();ctx.translate(820,109.6);ctx.rotate(-.5);
  ctx.fillStyle='#061d2788';ctx.fillRect(-33,-9,73,28);
  ctx.fillStyle=edge;ctx.fillRect(-38,-13,76,26);
  ctx.fillStyle=day?'#9b5337':'#aa644f';ctx.fillRect(-34,-10,68,20);
  for(let u=-31;u<=31;u+=10){
    ctx.fillStyle='#56392d';ctx.fillRect(u,-10,2,20);
    ctx.fillStyle='#e3a778';ctx.fillRect(u+2,-9,1.3,17);
  }
  ctx.fillStyle=frost;ctx.fillRect(-34,-10,68,4);
  line('M-34 7H34',edge,1.6);line('M-4 -5H10V7H-4Z',edge,1.8);
  ctx.restore();
  ctx.save();ctx.translate(931.3,48.7);ctx.rotate(-.5);
  fill('M-6 -22L12 -33L26 -27L30 -17L45 -14L63 -20L74 9L55 7L42 25L14 17L-8 22L5 0Z',day?'#6a7673':'#324f58');
  line('M-6 -22L12 -33L26 -27L30 -17L45 -14L63 -20 M15 -9L27 -6L31 -9L42 -5',frost,4);
  line('M-2 -17L5 0L-5 19 M10 2L22 7L31 5L41 10',edge,4);
  ctx.restore();
  // The head of Bear Creek is upstream of the short rail crossing.
  cascade(541,100,.46,1.02,k);
  // Rockfall is local to the west shoulder. The road is still drawn through it.
  rockSlide(475,1443,.42,72,31);
  rockSlide(448,1460,-.35,46,23);
  for(const tree of [
   [504.0, 1455.0, 0.197, 40.8],
   [443.0, 1474.5, -0.015, 66.0],
   [430.0, 1491.0, 0.219, 36.9],
   [2657.5, 623.0, 1.515, 54.1],
   [2734.0, 611.0, -1.071, 25.1],
   [3068.0, 538.0, 0.723, 45.3],
   [3200.0, 2205.0, 0.077, 78.2],
   [3237.5, 2292.5, 0.624, 70.2],
   [3252.0, 2323.0, 0.245, 57.7],
   [218.0, 713.0, 1.424, 54.6],
   [228.5, 721.5, 1.362, 33.7],
   [949.5, 300.0, 1.722, 46.5],
   [865.0, 509.5, 1.964, 57.4]
  ])windthrow(...tree);
  ctx.restore();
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
// Field sketches relative to the long side of each BPS sheet. Deliberately
// separate from saves and route finding. End strokes at gaps in the evidence.
// [broad footpaths, narrow footpaths, edge of offshore shading, wooden spans]
const localWays={
 // Coastal highway. Old lookout switchbacks and the short turn to the town.
 4:["", "M69.64835 23.60782 Q64.93281 33.56619 68.30751 38.82409 Q69.97979 45.90493 57.86703 56.13449 C45.42283 65.03827 29.95045 64.52604 24.55696 66.36404 Q15.14094 71.86299 17.15974 92.06598 L13.12215 97.03764 L14.46299 111.4705 M57.86703 56.13449 Q68.97039 52.71459 74.69533 52.71459 Q77.72352 49.30976 80.42026 47.72787 L92.18651 41.44551 L107.32745 43.79575 L114.06178 44.85034 M24.22551 92.06598 Q32.30068 92.57822 39.03501 97.30882 L57.53559 116.18604 Q66.62016 122.73958 74.69533 122.73958 Q92.53302 121.70005 96.22409 126.68677 C97.58 117.76793 109.69276 120.38934 121.12756 126.94289 L131.22152 124.57759 M57.53559 116.18604 L55.18535 123.79417 Q50.80126 128.78089 49.46042 133.24031 Q47.44163 139.79386 45.42283 145.56399 L43.0726 155.53743 M148.7127 45.37764 Q172.26026 41.95774 199.51396 44.06693 L185.38241 45.37764 Q175.9664 45.63375 172.60677 56.3906 Q169.91003 64.52604 188.75711 64.78215 M419.90887 13.63438 L415.87129 19.6757 L403.41202 26.75654 L399.37444 34.62079 M522.52079 88.64609 L532.28331 86.02467 L537.33029 78.16042 M533.2927 164.9685 L537.99318 156.32084 M484.16373 270.94005 L482.14493 265.16992", "M-8.40661 255.9799L86.13013 255.9799L96.90205 255.46766L101.27108 244.43963L110.0242 242.87281L114.73974 235.00856L123.14635 222.4137L127.86189 207.46861L139.29669 192.50845L143.33428 187.0095L151.74089 183.07738L161.83486 178.61795L170.91942 177.30724L178.31664 177.56336L186.39181 184.90031L199.86047 193.56304L212.63612 203.00919L229.79585 206.94131L245.28331 212.44026L259.06835 212.71144L270.17171 209.29155L285.31265 202.73801L302.14094 193.81916L311.55696 191.46892L317.28189 190.15822L324.67911 193.30693L334.77307 198.80588L342.84824 207.98084L350.26052 219.00887L356.64835 223.19711L370.7799 226.34583L379.53302 228.71113L390.96782 238.41339L395.00541 243.12892L395.33685 244.43963L399.04299 262.27732L398.0336 276.439L403.08058 287.45197L409.4684 306.07307L408.80551 316.57381L406.10877 323.91076L402.07118 331.26278L403.75853 334.66761L414.51538 340.69386L460.61617 343.05916L480.45759 351.72189L588.13155 354.07213L588.13155 458.98908L-7.53281 461.76115Z", "", "M-8.40661 255.9799L86.13013 255.9799L96.90205 255.46766L101.27108 244.43963L98.24289 231.58866L109.34625 230.27795L118.77732 221.35911L122.4684 205.35942L136.94646 185.95491L160.82546 175.72535L170.91942 177.30724L183.03218 177.56336L190.4294 183.86079L202.21071 192.77963L216.6737 199.86047L236.53018 205.10331L253.01197 209.29155L268.83087 205.88672L287.67795 197.75129L302.14094 193.56304L311.55696 191.46892L317.28189 189.10362L332.42283 195.40105L343.19475 204.3199L356.64835 219.79228L370.7799 225.03512L381.88325 228.71113L396.69276 241.0348L401.73974 249.17024L403.41202 266.20945L407.11816 282.99255L410.4778 303.72283L411.15575 319.19522L413.17454 330.47937L459.26026 337.81633L480.45759 351.72189L588.13155 354.07213L588.13155 458.98908L-7.53281 461.76115Z"],
 // Pleasant Valley is registered against three road bridges and seven short timber crossings.
 5:['',''],
 // Separate causeways on the approach to the lighthouse. The broken bridge is drawn as two stubs.
 6:["","","M509.7017 177.6826L509.7146 176.6684L509.7532 176.1382L509.8819 175.7521L510.2911 175.4149L511.6888 174.5063L512.1985 174.0533L512.5537 173.4561L512.9115 172.653L513.2049 171.8551L513.3568 171.2734L513.331 170.7843L513.1895 170.1897L511.9488 166.2798L511.4494 164.3159L511.3748 162.7792L512.0234 161.1293L513.2384 158.8204L514.6798 156.4678L516.008 154.6711L517.766 153.0418L522.8394 149.0289L524.7853 147.4125L526.4223 145.7883L531.7351 140.1281L537.2125 135.0753L538.7106 133.4872L540.412 131.204L542.7106 127.9119L544.8676 124.7099L546.1494 122.7022L546.78 121.4074L547.4132 119.7961L547.9564 118.1513L548.3116 116.7562L548.8521 113.0883L551.143 96.293L551.4621 95.0961L552.4557 92.2904L552.7903 91.0935L552.9396 89.719L553.1301 86.0923L553.2794 84.6586L553.614 83.3561L554.6178 80.2725L554.9525 78.97L555.161 77.0936L555.596 71.6831L555.7761 70.1413L556.0824 69.3871L556.6024 68.5351L557.2047 67.7269L557.7581 67.1039L570.0103 55.8299L571.2458 54.4399L572.7825 52.5763L574.1004 51.2224L574.6692 51.3511L575.982 421.2594L-1.4929 421.2594L-1.0039 316.1118L-0.3063 315.5662L1.2535 315.6614L6.1132 316.7116L13.2561 318.4284L17.8223 319.4297L20.332 320.0475L22.368 320.7193L24.3783 321.7772L29.2997 324.8454L31.3255 326.0474L35.83 328.2868L40.2572 330.2945L42.3344 331.0281L47.2868 332.6008L48.7257 333.2031L49.4618 334.0551L50.1645 335.3473L51.1967 337.4502L51.6291 337.9522L52.2005 338.503L52.8106 339.0101L53.3588 339.3807L55.1272 340.1992L56.2391 340.6034L57.1683 340.8222L58.4064 340.8222L60.2108 340.7063L61.9894 340.5313L63.14 340.3588L63.8813 340.0731L64.7282 339.5995L65.5287 339.0487L66.1258 338.5313L66.6303 337.8183L67.7191 335.8595L68.1078 335.2623L68.5196 334.8917L69.0808 334.4901L69.6496 334.2044L70.0898 334.1813L70.9263 334.8402L72.3781 336.1246L74.723 338.2996L75.7526 339.3962L76.2082 340.0345L76.3961 340.5905L76.0743 341.5943L75.387 343.2597L74.7461 345.0126L74.5685 346.279L75.1271 347.2391L76.1927 348.3022L77.4385 349.2365L78.5325 349.8054L80.4372 350.2146L83.5183 350.6908L86.553 351.0255L88.3136 351.0152L88.8259 350.1863L89.0472 348.6316L89.1528 346.9946L89.3175 345.9187L89.7525 345.2494L90.4192 344.5004L91.6341 343.3704L92.1154 343.0487L92.7435 342.714L93.3973 342.436L93.9507 342.2893L94.6585 342.3176L96.7512 342.5493L97.6057 342.521L98.4783 342.2198L99.6212 341.6896L106.5787 338.0809L109.5928 336.485L111.3509 335.494L112.0973 334.7656L113.7009 332.7656L114.4911 332.1221L116.6198 331.3576L120.3727 330.1375L124.1256 328.9689L126.2543 328.364L127.2555 328.3692L130.3984 328.9561L130.9286 328.9046L131.567 328.7604L132.1616 328.5313L132.5605 328.2353L133.1577 327.1594L135.5464 322.4181L135.6622 322.3615L136.2156 322.4181L139.6673 323.1337L143.9891 324.117L145.1602 324.4953L146.5399 325.0127L147.8887 325.5944L148.9569 326.1761L155.8063 330.8814L160.6376 334.328L164.2206 337.0899L167.2605 339.9753L170.8821 343.7282L174.0661 347.1851L175.8036 349.1876L176.4677 350.3536L177.0674 351.8749L177.5385 353.4476L177.8113 354.7732L177.9426 357.1721L178.1562 364.9919L178.3004 367.2313L178.671 368.2789L179.3377 369.4835L180.1459 370.5904L180.9516 371.3497L183.003 372.4102L186.6916 374.1425L190.5731 375.8748L193.2038 376.9352L195.0802 377.3805L197.3891 377.7074L199.7237 377.9185L201.6722 378.0163L204.3955 377.9803L212.5628 377.6663L220.5653 377.2158L223.1933 377.0099L224.8639 376.8065L225.5357 376.5723L226.1097 376.441L228.8278 375.5968L228.887 375.5015L228.8844 375.1875L228.8278 375.1077L228.5189 375.0923L229.497 374.6187L230.6862 374.1605L233.8162 373.0176L238.8123 371.2853L241.0594 370.5466L242.9333 370.0112L245.0414 369.5659L247.8393 369.0485L250.6244 368.5955L252.6887 368.3381L254.4622 368.2609L256.5986 368.2712L258.7299 368.3716L260.4879 368.5698L262.6706 369.0408L265.6771 369.8053L268.5342 370.647L270.2691 371.3497L271.0618 372.4179L271.7362 374.0807L272.2974 375.7126L272.7401 376.6778L273.3553 377.1051L274.2562 377.4758L275.1905 377.692L275.9061 377.656L276.6989 376.9867L277.2291 376.423L277.7079 376.0858L278.0734 375.5453L279.1751 374.4822L280.3591 373.7692L282.7967 373.5015L287.0077 373.2441L291.4582 373.0717L294.619 373.0485L297.0411 373.2055L299.942 373.5299L302.7914 374.0395L305.0694 374.7474L308.7579 376.84L320.3744 383.988L323.6279 385.8927L325.2006 386.2685L327.1929 386.3612L336.4464 386.1527L339.8826 385.9442L342.521 385.5324L344.8865 384.5671L347.687 383.0716L350.2661 381.5324L351.9675 380.4359L353.1052 379.4475L355.6149 376.8168L356.7552 375.8284L358.4463 374.7885L360.9508 373.378L363.5531 372.0138L365.5325 371.118L367.2931 370.629L369.4604 370.2094L373.4861 369.6509L375.5144 369.5093L380.7653 369.3034L382.7782 369.1618L384.5646 368.8967L390.5774 367.7204L396.3225 366.2892L399.836 365.481L402.495 365.0691L404.8605 365.257L410.5207 366.3639L412.6108 366.6393L414.6622 366.4514L417.2156 366.0087L420.7188 365.3008L422.5078 365.0614L423.0354 365.0691L439.4575 367.4887L443.9311 367.9494L446.2271 368.2609L447.7457 368.6985L448.5952 369.6869L450.0803 372.8786L450.886 374.0266L452.276 374.9507L454.3583 376.0704L456.608 377.1077L458.505 377.7847L460.6543 378.1965L463.5758 378.5672L466.6131 378.8168L469.1099 378.8657L471.864 378.6161L475.5654 378.1064L479.3904 377.4603L482.5204 376.8065L487.3131 375.4706L494.8781 373.2493L502.5254 370.9584L508.425 369.1258L508.389 369.1618L510.3143 368.6727L514.2062 367.3111L518.2139 365.8208L520.4867 364.9404L520.9655 364.6702L522.2885 364.2197L523.8123 363.9031L525.6656 363.6637L527.5292 363.5145L529.0839 363.4733L530.8342 363.6226L535.506 364.2583L537.3721 364.4514L539.1713 364.5029L541.3541 364.49L543.4519 364.3999L544.9911 364.2197L546.3579 363.7873L547.9924 363.0949L549.4982 362.351L550.4737 361.7744L551.1507 361.1747L551.892 360.3382L552.5046 359.4373L552.7903 358.6342L552.6204 356.9096L551.4518 349.548L551.4364 348.261L551.5419 347.5943L551.7865 347.1284L564.955 336.9921L568.2085 334.4129L569.861 332.9741L571.7941 331.1491L573.4646 329.2006L574.3346 327.3859L574.5328 322.1144L574.5766 312.5649L574.4968 303.1621L574.3346 298.3256L573.39 297.3706L571.5264 296.6473L569.6191 296.1248L568.5431 295.7773L568.2162 295.3372L567.964 294.6731L567.6937 293.3578L566.955 281.1493L566.7156 278.094L566.4016 276.4904L565.8842 274.5959L565.2819 272.7272L564.7079 271.1957L564.0 269.5535L563.0245 267.4891L561.9383 265.52L560.8984 264.1687L559.529 263.3939L557.6449 262.7582L555.6886 262.1919L554.103 261.6204L549.4313 259.2627L546.7543 257.7955L544.9911 256.6526L543.8714 255.4815L542.7003 253.883L541.6835 252.1816L541.0272 250.7067L540.7157 249.0645L540.5613 246.9384L540.5175 244.7608L540.5381 242.959L540.7492 240.941L541.143 238.228L541.4802 235.4301L541.5162 233.1521L541.089 230.9539L540.3219 228.3284L539.4056 225.7853L538.5304 223.8343L537.3464 222.0634L535.6913 220.0119L531.9564 215.7751L530.793 214.5679L529.6038 213.4199L528.5948 212.5602L527.4931 211.9115L524.7003 210.5731L523.627 209.909L522.6772 208.9411L519.8175 205.4302L519.1122 204.8356L517.3387 203.5049L516.6772 202.882L514.5151 199.9219L513.1663 197.9296L512.1985 196.344L511.4726 194.8202L510.6798 192.9232L509.9823 191.0699L509.5473 189.6774L509.3491 188.429L509.2435 186.9052L509.2126 184.0918L509.5601 182.9387L509.7377 180.9078L509.7738 178.8641Z","","M509.7738 178.8641L509.7017 177.6826L509.7146 176.6684L509.7532 176.1382L509.8819 175.7521L510.2911 175.4149L511.6888 174.5063L512.1985 174.0533L512.5537 173.4561L512.9115 172.653L513.2049 171.8551L513.3568 171.2734L512.963 169.4767L513.1895 170.1897L511.9488 166.2798L511.4494 164.3159L511.3748 163.397L511.0222 162.7483L510.7056 162.2901L510.5254 162.5475L509.887 162.2284L509.4984 161.9581L509.3671 161.6981L511.1431 158.3391L512.5949 155.7908L513.8458 153.8217L515.3722 151.9324L519.8432 146.7407L521.645 144.5039L527.6785 136.0251L531.4571 130.5503L534.2318 126.3315L536.515 122.5915L539.1739 118.0355L541.6012 113.4538L543.1893 109.6263L543.9332 105.6186L544.3322 100.643L545.0812 82.8001L545.2048 78.3137L545.1713 75.8298L544.6205 74.6972L543.56 73.4282L542.4738 72.2674L541.8509 71.454L541.7196 70.6844L541.735 69.6805L541.8509 68.0821L541.9847 67.6522L542.0156 67.0705L541.9641 66.481L541.8509 66.0229L541.5034 65.4128L540.0233 63.1143L540.0233 62.8285L540.1443 62.4605L540.3348 62.1181L540.5381 61.9045L543.4982 61.0551L546.8573 59.3743L547.8225 58.9959L548.7363 58.9212L551.632 59.0988L552.0876 58.9984L553.614 58.5068L557.0425 58.0692L557.9383 57.8891L558.5355 57.5956L559.2124 57.1349L560.4093 56.1902L562.7723 53.9277L563.5496 53.2816L564.6281 52.6355L568.6976 50.3987L569.2742 49.9354L570.5406 48.6613L571.0142 48.0822L573.3308 44.3241L573.6602 43.884L574.1055 43.3254L574.4994 42.9342L574.6692 42.9857L575.982 421.2594L-1.4929 421.2594L-1.0039 316.1118L-0.3063 315.5662L1.2535 315.6614L6.1132 316.7116L13.2561 318.4284L17.8223 319.4297L20.332 320.0475L22.368 320.7193L24.3783 321.7772L29.2997 324.8454L31.3255 326.0474L35.83 328.2868L40.2572 330.2945L42.3344 331.0281L47.2868 332.6008L48.7257 333.2031L49.4618 334.0551L50.1645 335.3473L51.1967 337.4502L51.6291 337.9522L52.2005 338.503L52.8106 339.0101L53.3588 339.3807L55.1272 340.1992L56.2391 340.6034L57.1683 340.8222L58.4064 340.8222L60.2108 340.7063L61.9894 340.5313L63.14 340.3588L63.8813 340.0731L64.7282 339.5995L65.5287 339.0487L66.1258 338.5313L66.6303 337.8183L67.7191 335.8595L68.1078 335.2623L68.5196 334.8917L69.0808 334.4901L69.6496 334.2044L70.0898 334.1813L70.9263 334.8402L72.3781 336.1246L74.723 338.2996L75.7526 339.3962L76.2082 340.0345L76.3961 340.5905L76.0743 341.5943L75.387 343.2597L74.7461 345.0126L74.5685 346.279L75.1271 347.2391L76.1927 348.3022L77.4385 349.2365L78.5325 349.8054L80.4372 350.2146L83.5183 350.6908L86.553 351.0255L88.3136 351.0152L88.8259 350.1863L89.0472 348.6316L89.1528 346.9946L89.3175 345.9187L89.7525 345.2494L90.4192 344.5004L91.6341 343.3704L92.1154 343.0487L92.7435 342.714L93.3973 342.436L93.9507 342.2893L94.6585 342.3176L96.7512 342.5493L97.6057 342.521L98.4783 342.2198L99.6212 341.6896L106.5787 338.0809L109.5928 336.485L111.3509 335.494L112.0973 334.7656L113.7009 332.7656L114.4911 332.1221L116.6198 331.3576L120.3727 330.1375L124.1256 328.9689L126.2543 328.364L127.2555 328.3692L130.3984 328.9561L130.9286 328.9046L131.567 328.7604L132.1616 328.5313L132.5605 328.2353L133.1165 327.2212L135.5464 322.4181L136.1487 321.7566L136.9904 321.0359L137.9685 320.4361L138.7175 320.2354L140.2336 320.5262L142.9389 321.2161L145.9247 322.0475L147.639 322.5726L148.5244 323.3242L148.9569 323.6279L149.1576 323.458L149.3018 323.1002L154.9826 324.9998L159.0521 326.5494L162.2129 328.1066L165.276 330.2894L169.1421 333.4322L172.9053 336.8762L175.6491 339.9727L177.402 343.6175L180.5603 353.0769L182.4445 356.575L185.6182 359.4681L190.169 362.7088L194.9567 365.6689L198.8408 367.7204L202.6503 369.1695L207.3968 370.5492L212.2153 371.5762L216.241 371.9674L221.3838 371.3883L228.7017 370.0781L241.2602 367.5917L259.3296 364.3227L261.363 364.0936L263.9062 363.8928L266.1841 363.759L267.4377 363.7307L268.0426 363.8825L268.7607 364.2069L269.3965 364.629L269.7543 365.0691L269.8701 366.091L269.9525 367.8774L269.4454 368.2094L269.8212 368.4128L269.9833 368.4462L270.0657 369.8516L270.2691 371.3497L271.0618 372.4179L271.7362 374.0807L272.2974 375.7126L272.7401 376.6778L273.3553 377.1051L274.2562 377.4758L275.1905 377.692L275.9061 377.656L276.6989 376.9867L277.2291 376.423L277.7079 376.0858L278.0734 375.5453L279.1751 374.4822L280.3591 373.7692L282.7967 373.5015L287.0077 373.2441L291.4582 373.0717L294.619 373.0485L297.0411 373.2055L299.942 373.5299L302.7914 374.0395L305.0694 374.7474L308.4259 375.1283L318.8351 376.1965L322.9587 376.5749L336.5699 377.3934L338.8659 377.656L339.0821 378.3432L338.7166 380.4436L338.4824 381.45L338.5313 382.3664L339.0049 382.616L339.8981 382.6469L340.8942 382.5363L341.6716 382.3664L342.2018 382.163L343.1645 381.903L344.8041 381.2441L349.4527 379.1617L350.9637 378.3767L350.8839 378.2969L350.9637 378.248L350.5467 377.8336L346.974 376.5749L346.5261 376.1991L346.019 375.6508L345.6613 375.1077L345.6613 374.7474L346.6883 374.2274L351.095 372.2326L352.9457 371.3497L367.5402 363.4733L368.5183 365.0691L368.8606 365.4038L369.3548 365.7255L369.8877 365.9881L370.3458 366.1502L370.9919 366.2326L371.9571 366.2815L373.6663 366.2789L374.2454 366.2017L375.6019 365.8697L376.1373 365.6612L377.2853 364.9173L377.8773 364.4257L378.2995 363.9623L378.4977 363.5634L378.8786 362.508L379.1231 362.2635L386.0369 361.3214L388.4152 360.9508L390.719 360.4179L396.791 358.8916L399.3547 358.4025L402.4924 358.158L406.7369 357.9675L412.8913 357.7873L412.7652 358.2738L411.5039 359.4115L407.1359 362.8426L406.15 363.8336L406.9119 364.0704L408.7369 364.0344L412.096 363.7307L412.9737 363.5376L415.0303 362.9018L415.751 362.7526L416.4357 362.8916L418.0496 363.4321L418.4022 363.3703L418.204 362.6084L417.0998 359.656L416.7549 358.4025L416.7472 358.0422L420.567 357.862L421.7227 357.9135L430.7214 359.3909L437.0894 360.5441L441.5939 361.5428L444.8551 362.7757L452.4664 366.3433L455.6994 367.7204L463.9104 370.8478L468.6517 372.2969L472.5848 372.8169L477.3544 371.7795L484.039 369.6045L490.8781 367.2493L496.111 365.6612L501.3362 364.6444L507.9179 363.5814L513.7377 362.8015L516.6772 362.6239L515.1251 363.9572L509.434 368.1476L508.425 369.1258L502.5254 370.9584L508.425 369.1258L508.389 369.1618L510.3143 368.6727L514.2062 367.3111L520.4867 364.9404L521.3799 364.4359L523.4031 363.01L524.2962 362.5209L525.3207 362.176L526.6308 361.8285L527.9745 361.584L529.0839 361.5428L530.5742 361.9109L535.0632 363.3188L536.7286 363.7307L538.2138 363.795L540.0619 363.7281L542.8547 363.4733L543.5626 363.2905L544.3965 362.9842L545.2048 362.6187L545.8405 362.2635L547.7041 360.8555L548.7697 359.9546L549.4699 359.2519L549.9152 358.5672L550.3605 357.6741L550.6977 356.7552L550.8083 355.983L550.5252 354.7037L548.9808 349.3163L548.919 348.5364L548.9345 346.6548L548.5587 344.6548L548.6462 344.3485L552.17 341.5506L554.7749 339.3035L556.5998 337.3215L558.0799 334.6291L559.9846 330.5725L561.8122 326.2534L563.0605 322.7785L563.8945 319.4992L564.6719 315.4941L565.1841 311.4709L565.2227 308.1325L564.3321 303.6331L562.6461 297.072L560.8392 290.5547L558.6642 283.0644L557.4776 279.3012L556.1442 275.6873L554.7723 272.9975L552.8032 270.8302L550.0464 268.4904L547.1661 266.318L544.8367 264.6578L542.4043 263.1443L531.5266 257.1649L530.0105 256.143L529.0839 255.0825L528.5356 252.856L527.9513 249.1752L527.4828 245.3605L527.2821 242.7274L527.4597 240.7608L527.9127 238.3902L528.461 236.0968L528.9294 234.3619L529.6038 232.802L530.5845 230.9488L531.3979 229.1676L531.5806 227.8239L530.708 226.7789L529.0607 225.6978L527.2254 224.6502L525.7891 223.7056L521.9462 220.3697L519.6219 218.1998L517.8355 216.3182L516.2422 214.1509L514.3194 211.232L510.86 205.6619L506.9192 199.0956L504.8472 195.4354L503.5756 192.8177L503.0222 190.308L502.6593 187.0648L502.4636 184.1897L502.4173 182.7791L502.5228 182.707L504.3993 182.8821L506.7674 183.7366L508.2809 184.1562L509.2126 184.0918L509.5601 182.9387L509.7377 180.9078Z M228.8278 375.1077L227.3143 375.136L226.8458 375.2364L226.4417 375.517L225.9681 375.9649L225.6052 376.3793L225.5357 376.5723L224.8639 376.8065L225.5357 376.5723L226.1097 376.441L228.8278 375.5968L228.887 375.5015L228.8844 375.1875Z"],
 // Timberwolf Mountain. Foot trails from the mountain plate.
 7:['',''],
 // The marsh remains interrupted by water. No ice route implied.
 8:['',''],
 // Broken Railroad. The lodge approach is a footpath, separate from the yard.
 9:['',''],
 // Milton. Farm approach and the wooded walk to the basin.
 10:['',''],
 // Hushed River Valley, both sides of the falls. Do not connect over water.
 11:['',''],
 // Bleak Inlet. The upper gorge walk stays on the high side of the inlet.
 12:['',''],
 // Ash Canyon. The upper trail splits by Miner's Folly; no line across the ravine.
 13:['',''],
 // Blackrock. End the walkway at the broken bridge.
 14:['',''],
 // Transfer Pass.
 15:['',''],
 // Airfield. Woodland paths and the two airport spurs.
 16:['',''],
 // ZoC. Two branches at the eastern settlement and low southern walk.
 17:['',''],
 // Sundered Pass is oriented south-up on this sheet.
 18:['',''],
 // Ravine: the lower trail is not an extension of the rail bridge.
 21:['',''],
 // Winding River: upper ledge and the separate walk above the dam.
 22:['',''],
 // Crumbling highway: two distinct paths down to the arch.
 23:['',''],
 // Two map segments of Keeper's Pass with separate ends.
 24:['',''],
 // Far Range Branch Line. Walk beside the collapse, not a bypass railway.
 25:['',''],
};

function surveyPath(k,d){
 const v=new Path2D(),factor=Math.max(...A.boxes[k].slice(2))/574;
 if(d)v.addPath(new Path2D(d),new DOMMatrix().scale(factor));
 return v;
}
// Keep the cache local to the painter. The walking ink and pins stay independent.
function walkedPaths(k){
 if(islandSurveys[k])return terrain[k][8].walk;
 const key='walk'+k;
 if(spruceCache[key])return spruceCache[key];
 const [wide,fine,sea,deck]=localWays[k]||[];
 const ink={wide:surveyPath(k,wide),fine:surveyPath(k,fine),sea:sea?surveyPath(k,sea):null,deck:deck?surveyPath(k,deck):null};
 if(k===3){
  for(const [,d,major] of lakePaths)(major?ink.wide:ink.fine).addPath(new Path2D(d));
 }else if(k>=26){
  if(terrain[k][6])ink.wide.addPath(terrain[k][6]);
 }else{
  for(const d of civilPlates[k]?.wide||[])ink.wide.addPath(new Path2D(d));
  const path=civilInk(k)?.trail;
  const m=civilPlates[k]?.survey;
  if(m?.registered){
   if(m.sea)ink.sea=new Path2D(m.sea);
   if(m.thin)ink.thin=new Path2D(m.thin);
  }
  if(path)(m?.registered||[5,6,7,10,18].includes(k)?ink.fine:ink.wide).addPath(path);
 }
 return spruceCache[key]=ink;
}
// Sheet-length dashes: changing the camera never advances the dash phase.
// Draw before roads and decks. Never let a footpath paint over a rail.
function trailStroke(d,major,k){
 if(!d)return;
 const scale=Math.min(1.34,Math.max(.63,Math.max(...A.boxes[k].slice(2))/3050));
 const s=(major?14.5:7.6)*scale, dash=[s,s*(major?.69:1.26)];
 const width=(major?5.3:3.85)*scale;
 ctx.save();
 ctx.lineJoin='round';ctx.lineCap='round';
 line(d,day?'#eee1c64d':'#122a31a8',width*1.83);
 line(d,day?'#fff6dfed':'#091d24f0',width*1.52,dash);
 line(d,major?(day?'#834921':'#ffc675'):(day?'#32544b':'#e0f3db'),width,dash);
 ctx.restore();
}
function trailLayer(k){
 const paths=walkedPaths(k),[,,a,b]=A.boxes[k];
 ctx.save();
 const wet=overviewWater(k);
 if(wet){
  if(!paths.dry){
   paths.dry=new Path2D(wet);paths.dry.rect(-512,-512,a+1024,b+1024);
  }
  ctx.clip(paths.dry,'evenodd');
 }
 ctx.lineJoin='round';ctx.lineCap='butt';
 if(k===24){
  // The cut for the shallow cave re-inks the trail when the terrain is
  // nearly complete. Stop that second pass at the edges of the bridge.
  if(!paths.footMask){
   const mask=new Path2D();mask.rect(-512,-512,a+1024,b+1024);
   for(const [type,span] of civilPlates[k].deck){
    if(type!=='foot')continue;
    const [x,y,t,v]=span.match(/-?[\d.]+/g).map(Number);
    const s=3.58/Math.hypot(t-x,v-y),u=(v-y)*s,w=(x-t)*s;
    mask.moveTo(x-u,y-w);mask.lineTo(t-u,v-w);
    mask.lineTo(t+u,v+w);mask.lineTo(x+u,y+w);mask.closePath();
   }
   paths.footMask=mask;
  }
  ctx.clip(paths.footMask,'evenodd');
 }
 trailStroke(paths.fine,false,k);trailStroke(paths.wide,true,k);
 ctx.restore();
}
// Clearance around roads, paths, railway, water and decks. Sample the base
// and canopy, not an arbitrary radius around the cursor. Only one byte/cell
// is retained for the most recently engraved forest in this painter.
function treeClearance(k){
 if(spruceCache.clearing?.k===k)return spruceCache.clearing;
 const [,,a,b]=A.boxes[k],unit=4,w=Math.ceil(a/unit),h=Math.ceil(b/unit);
 const tile=surface(w,h),g=tile.getContext('2d',{willReadFrequently:true});
 g.scale(1/unit,1/unit);g.lineCap='round';g.lineJoin='round';
 const ink=civilInk(k),wet=overviewWater(k),walk=walkedPaths(k);
 const buffer=(path,n)=>{if(path){g.lineWidth=n;g.stroke(path)}};
 if(wet){g.fill(wet,'evenodd');buffer(wet,5)}
 for(const [x,y] of plateReview[k].falls){
  g.beginPath();g.arc(x,y,k===24?15:32,0,2*Math.PI);g.fill();
 }
 if(k>=26&&k<=31){
  const q=islandSurveys[k],[,,sx,sy]=q.frame;
  for(const [x,y] of Object.values(q.points)){
   g.beginPath();g.arc(x*sx,y*sy,26,0,Math.PI*2);g.fill();
  }
  for(const [,x,y,,len,d] of q.fixtures||[])g.fillRect((x-len/2)*sx-3,(y-d/2)*sy-3,len*sx+6,d*sy+6);
 }
 const facility=civilPlates[k]?.survey?.facility;
 if(facility)g.fill(new Path2D(facility));
 buffer(ink?.lane||terrain[k][3],42);buffer(ink?.access,27);
 buffer(ink?.rail||terrain[k][2],k===8?75:38);
 for(const [,d] of ink?.span||[])buffer(d,35);
 buffer(walk.deck,23);buffer(walk.wide,16);buffer(walk.fine,10);
 const rgba=g.getImageData(0,0,w,h).data,mask=new Uint8Array(w*h);
 for(let i=0;i<mask.length;i++)mask[i]=rgba[4*i+3];
 tile.width=tile.height=1;
 const blocked=(x,y)=>x<0||y<0||x>=a||y>=b||mask[Math.floor(y/unit)*w+Math.floor(x/unit)]>80;
 return spruceCache.clearing={k,occupied(x,y,n,co=1,si=0){
  const dx=n*si,dy=n*co;
  return blocked(x,y)||blocked(x-dx*.46,y-dy*.46)||blocked(x-dx*.89,y-dy*.89);
 }};
}

