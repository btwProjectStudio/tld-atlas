
'use strict';
const regionTotal=k=>active.size?mapItems(k).length:!hideDone?noFiltersCount(k):regionalPins(k).filter(p=>p.j&&visibleHere(p)&&(!hideDone||!run().done.includes(p.id))).length;
const passColor=j=>['#bdebd9','#ffda96','#ff984f','#76dfff','#91f2d0'][j];
const passDash=j=>[[2,4],[],[7,5],[1,5],[4,4]][j];
const passName=j=>[t('Пеший переход','Walking connection'),t('Железная дорога','Railway'),t('Пещера, шахта или тоннель','Cave, mine or tunnel'),t('Катер «Фулмар»','Fulmar boat'),t('Трос','Rope climb')][j];
function swatch(j){
 const d=passDash(j)||[[],[3,5],[]][j-4];
 return `<svg width="62" height="24" viewBox="0 0 62 24" aria-hidden="true" fill="none" stroke="${passColor(j)||['#f5f2d9','#c4d6c3','#79cbdc'][j-4]}" stroke-width="2.5" stroke-linecap="round">
 ${j===1?'<path stroke-width="1.6" d="M5 10H57M5 14H57"/><path stroke-width="11" stroke-dasharray="1.6 6" stroke-linecap="butt" d="M6 12H58"/>':`<path stroke-dasharray="${d.join(' ')}" d="${j===6?'M4 13Q9 6 16 13T30 13T44 13T58 13':'M5 12H57'}"/>`}
 </svg>`;
}
function destinations(p){
 if(!p||p.kind!=='place')return [];
 if(typeof portalKey==='function'&&!mobile()&&transitRoot(p))p=get(portalKey(p));
 const n=p.k===26&&p.id==='l749'?756:+p.id.slice(1);
 if(specialExits[n])return specialExits[n].filter(k=>links(p.k).includes(k));
 if(p.rank!==3||n===654)return [];
 return links(p.k).filter(k=>normalize(p.name[1]).includes(normalize(A.names[k][1]))||normalize(p.name[0]).includes(normalize(A.names[k][0])));
}
function exitDialog(){
 const routes=links(region).map(k=>{
  const paths=crossings(region,k);

  return `<section class="passage">${row('region:'+k,swatch(paths[0]),`<b>${nameOf(k)}</b><small>${paths.map(passName).join(' / ')}</small>`,ico('next'))}
  ${exitNotes(region,k)}</section>`
 }).join('');
 dialog(t('Переходы','Exits')+' · '+nameOf(region),([6,19].includes(region)?railButton():``)+routes+note(t('Название открывает соседний регион. При наличии координат можно отдельно показать точку выхода. Линии на карте мира обозначают связь регионов.','Select a name to open the adjacent region. If an exit is indexed you can also locate it here. Lines on the world map show connections.')));
}
const rotationStep=30;
const dialMarks=Array.from({length:360/rotationStep+1},(_,i)=>i*rotationStep);
function compass(editor=false){
 const labels=t('СВЮЗ','NESW'),degrees=screenNorth();
 const dial=editor?'id="angleDial" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="360" aria-valuenow="'+degrees+'"':
  'type="button" data-a="compass"';
 const tag=editor?'div':'button';
 const hint=editor?t('Выберите положение севера','Set the position of north'):t('Компас и поворот карты','Compass and map rotation');
 return `<${tag} class="rose" ${dial} data-yaw="${degrees}" aria-label="${hint}" title="${hint}"><svg viewBox="-50 -50 100 100" aria-hidden="true">
 <circle r="48" fill="#0c202a" stroke="#8eb8b6" stroke-width="1.4"/>
 <g class="roseFace" transform="rotate(${degrees})">
 <circle fill="none" r="31" stroke="#9cbabf" stroke-dasharray="1.1 2.146" stroke-width="3"/>
 ${editor?Array.from({length:12},(_,i)=>`<path transform="rotate(${rotationStep*i})" d="M0 -34V${i%3?-31:-29}" stroke="${i%3?'#8eb8b6':'#f4e3bf'}" stroke-width="1"/>`).join(''):''}
 ${[0,90,180,270].map((a,i)=>`<g transform="rotate(${a}) translate(0 -40) rotate(${-a-degrees})"><text text-anchor="middle" y="4.3" font-family="Inter,sans-serif" font-weight="700" fill="${i?'#fbf8e9':'#ffb867'}" font-size="13">${labels[i]}</text></g>`).join('')}
 <path fill="#609f9d" d="M-25 0-5-5 0-3 5-5 25 0 5 5 0 3-5 5Z"/>
 <path fill="#d3ede6" d="M0 29-8 0H8Z"/><path fill="#71aaa8" d="M0 29V0H8Z"/>
 <path fill="#ffb766" d="M0-29-8 0H8Z"/><path fill="#eb7330" d="M0-29V0H8Z"/>
 <circle r="4.5" fill="#10222b" stroke="#fff6d8" stroke-width="1.5"/></g>
 <g class="aim" opacity="0"><path d="M-5-26L0-33L5-26L0-13Z" stroke="#052933" stroke-width="2" fill="#63fff4"/><path d="M-3-26L0-30L3-26L0-18Z" fill="#80ffef"/></g></svg></${tag}>`;
}
function navigation(){
 const current=screenNorth();
 dialog(t('Компас','Compass'),`<div class="navigation">${compass(true)}<div><b>${area()}</b>
 <div class="note">${t('Поворот карты','Map rotation')}</div>
 <output id="angleOut">${current}°</output>
 <div class="note">${t('Верх экрана','Screen top')} · <span id="topBearing">${azimuth(compassAngle(-current))}</span></div></div></div>
 <div class="dialHelp">${t('Стрелки поворачивают карту на 30°. В поле можно ввести любой угол от 0° до 360°.','The arrows turn the map by 30°. Enter any angle from 0° to 360° in the field.')}</div>
 <form id="offset" class="split"><input type="number" inputmode="decimal" step="any" aria-label="${t('Поворот карты в градусах','Map rotation in degrees')}" min="0" max="360" required value="${current}"><button type="submit" class="accent">${t('Применить','Apply')}</button>${btn('northReset',null,t('Север ↑','North ↑'),'secondary')}</form>
 <div class="angleSteps">
  ${dialMarks.map(n=>btn('orient:'+n,null,n+'°','secondary','aria-pressed="'+(current===n)+'"')).join('')}
  ${btn('turn:-1',null,'↶ 30°','secondary')}${btn('turn:1',null,'30° ↷','secondary')}
 </div>`+
 (origin()?title(t('Я здесь','I am here'))+note(esc(label(origin())))+btn('origin','close',t('Снять точку отсчёта','Clear origin'),'link'):'')+
 note(t('Карта открывается на 0°. Полный оборот возвращает север наверх.','Maps open at 0°. A full turn brings north back to the top.'))+
 note(t('Азимут возле X и Y отсчитывается от севера. Выберите «Я здесь» на ориентире и укажите цель. Бирюзовая стрелка покажет направление от этого места.','Bearings beside X and Y are measured from north. Choose “I am here” on a landmark and select a target. The teal arrow points to it from that location.'))+
 note(t('Карта не видит направление взгляда персонажа. В игре направление брошенной палки и положение солнца могут расходиться с севером карты.','The map cannot read your character’s facing. The in-game stick and sun can differ from map north.')));
 const form=$('offset'),input=form.elements[0],dial=$('angleDial');
 const face=dial.querySelector('.roseFace'),letters=face.querySelectorAll('g');
 function previewAngle(value){
  const a=compassAngle(value);
  dial.setAttribute('aria-valuenow',value);
  dial.setAttribute('aria-valuetext',value+'°');dial.dataset.yaw=a;
  face.setAttribute('transform','rotate('+a+')');
  letters.forEach((g,i)=>g.setAttribute('transform','rotate('+i*90+') translate(0 -40) rotate('+(-i*90-a)+')'));
  $('angleOut').textContent=value+'°';
  for(const choice of $('dialog').querySelectorAll('.angleSteps [data-a^="orient:"]')){
   choice.setAttribute('aria-pressed',String(choice.dataset.a==='orient:'+value));
  }
  $('topBearing').textContent=azimuth(compassAngle(-a));
 }
 function setAngle(n){input.value=n;previewAngle(n)}
 function point(e){
  const b=dial.getBoundingClientRect();
  const dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2;
  if(Math.hypot(dx,dy)>b.width*.11)setAngle(compassAngle(Math.round(Math.atan2(dx,-dy)*180/Math.PI)));
 }
 dial.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  dial.setPointerCapture(e.pointerId);dial.focus({preventScroll:true});point(e);
 };
 dial.onpointermove=e=>{if(dial.hasPointerCapture(e.pointerId))point(e)};
 dial.onpointerup=e=>{if(dial.hasPointerCapture(e.pointerId)){point(e);dial.releasePointerCapture(e.pointerId)}};
 // Both endpoints indicate north, but the editor can display 360 explicitly.
 function step(e){
  const a=Number(dial.getAttribute('aria-valuenow')),d=rotationStep;
  const by={ArrowLeft:-d,ArrowDown:-d,ArrowRight:d,ArrowUp:d,PageUp:d,PageDown:-d};
  if(e.key==='Enter'&&e.currentTarget===dial){e.preventDefault();form.requestSubmit();return}
  if(e.currentTarget===dial&&(e.key==='Home'||e.key==='End')){
   e.preventDefault();setAngle(e.key==='Home'?0:360);return;
  }
  if(e.key in by&&(e.currentTarget===dial||!['ArrowLeft','ArrowRight'].includes(e.key))){
   e.preventDefault();const n=a+by[e.key];setAngle(n===360?360:compassAngle(n));
  }
 }
 dial.onkeydown=input.onkeydown=step;
 input.oninput=()=>{if(input.validity.valid)previewAngle(input.valueAsNumber)};
 form.onsubmit=e=>{e.preventDefault();northOffset(input.valueAsNumber)};
}
function stepRotation(delta){
 const field=$('dialog').open&&$('offset')?.elements[0];
 const base=field&&field.validity.valid?field.valueAsNumber:screenNorth();
 northOffset(base+rotationStep*delta,(turns+delta+12)%12);
}
function northOffset(n,steps=0){
 if(!Number.isFinite(n))return;
 const fitted=sheetFitted();
 turns=steps;
 storeAngle(mode==='world'?'world':region,compassAngle(n-northBase()));
 applyRotation(fitted);
}
function applyRotation(fitted){
 cancelWheel();angleCache={};$('dialog').close();
 // Only a fitted map follows the available frame. In a detail view keep
 // the exact scale and rotate around the point already at screen centre.
 moving=false;clearTimeout(stopTimer);readyMotion=null;
 position=null;$('hover').hidden=true;worldFocus.hide();
 if(fitted){fit=baseScale();z=fit;[cx,cy]=sheetCenter()}
 toolbar();frame();
}
function pinCountText(n){
 if(lang===2)return n+(n===1?' marcador':' marcadores');
 return lang?n+(n===1?' pin':' pins'):n+' '+(n%100>=11&&n%100<=14?'меток':n%10===1?'метка':[2,3,4].includes(n%10)?'метки':'меток');
}
const labelSteps=[];
function labelOffset(radius,n,i){
 let ring=labelSteps[radius];
 if(!ring){
  ring=Array.from({length:n},(_,m)=>[radius*Math.cos(2*Math.PI*m/n),radius*Math.sin(2*Math.PI*m/n)]);
  labelSteps[radius]=ring;
 }
 return ring[i];
}
// Area names are typeset in screen pixels once the 22 interactive labels
// have been placed. Anchors are typographic positions, not map pins.
let areaNames=[];
// Cartographic baselines in world units. The first two follow the open water
// just outside the western and northern shore. Distances along the curve,
// rather than the Bezier parameter, determine spacing and text orientation.
function letteringPath(curves){
 const result=[];
 let [x,y]=curves[0],d=0;
 result.push([x,y,d]);
 for(let j=1;j<curves.length;j++){
  const [a,b,c,e,u,v]=curves[j],sx=x,sy=y;
  for(let i=1;i<=28;i++){
   const k=i/28,r=1-k;
   const nx=r*r*r*sx+3*r*r*k*a+3*r*k*k*c+k*k*k*u;
   const ny=r*r*r*sy+3*r*r*k*b+3*r*k*k*e+k*k*k*v;
   d+=Math.hypot(nx-x,ny-y);x=nx;y=ny;result.push([x,y,d]);
  }
 }
 return {
  length:d,
  point(t){
   t=clamp(t,0,d);
   let lo=0,hi=result.length-1;
   while(hi-lo>1){const mid=(lo+hi)>>1;if(result[mid][2]<t)lo=mid;else hi=mid}
   const [x,y,p]=result[lo],[u,v,q]=result[hi],s=(t-p)/(q-p);
   return screen(x+(u-x)*s,y+(v-y)*s);
  }
 };
}
const shores={
 far:letteringPath([[180,5650],[1590,4400,3750,4290,5130,3210],[6260,2310,7100,1800,8410,1700]]),
 island:letteringPath([[9320,2180],[11350,730,12810,2580,14760,1470],[16200,650,16700,-1320,19410,-1600]]),
 anna:letteringPath([[30680,3390],[32050,690,36360,490,38370,3230]]),
 ocean:letteringPath([[18550,14200],[21700,15750,26650,15200,30350,13650]])
};
function coastalName(key,phrase){
 const text=phrase.toUpperCase(),sea=key==='ocean',far=key==='far',anna=key==='anna';
 const curve=shores[key],len=curve.length*z;
 const or=orientation(),upright=anna?or.c*7690+or.s*160>=0:or.c*(far?7900:10090)+or.s*(sea?600:3650)>=0;
 let offset=0;
 const at=s=>{const [x,y]=curve.point((upright?s:len-s)/z);return [x,y+offset]};
 const factor=clamp(Math.pow(z/.041,.66),.65,1.28);
 const preferred=Math.round((sea?32:anna?18:20)*factor);
 const min=sea?17:13;
 const ink=sea?(day?'#124d67':'#a0def4'):(day?'#103c43':'#d6f4ea');
 const halo=day?'#d9f3edcf':'#0a2733df';
 const glyphs=Array.from(text);
 ctx.save();ctx.letterSpacing='0px';ctx.textAlign='center';ctx.textBaseline='middle';
 for(offset of sea?[0,14,30,51,75]:anna?[0,-9,-18,-30,-44,-61,-78,-94]:[0,-12,-25,-41])for(let size=Math.max(min,preferred);size>=min;size-=1){
  font(size, !sea);
  const widths=glyphs.map(g=>g===' '?size*.55:ctx.measureText(g).width);
  const core=widths.reduce((x,y)=>x+y,0);
  const gap=Math.min(size*(sea?.60:far?.36:.225),(len*.966-core)/(glyphs.length-1));
  if(gap<size*.062)continue;
  const length=core+gap*(glyphs.length-1);
  // Stay on the same shoreline even when a larger label wins priority.
  for(const anchor of [.5,.36,.64,.20,.80]){
   let s=(len-length)*anchor;
   const chars=[];let x1=Infinity,x2=-Infinity,y1=Infinity,y2=-Infinity;
   for(let i=0;i<glyphs.length;i++){
    const g=glyphs[i],r=widths[i]*.5;
    s+=r;
    const [x,y]=at(s),[a,b]=at(s-8),[u,v]=at(s+8);
    s+=r+gap;
    if(g===' ')continue;
    const angle=Math.atan2(v-b,u-a);
    const ca=Math.abs(Math.cos(angle)),sa=Math.abs(Math.sin(angle));
    const dx=r*ca+size*.49*sa+1.6,dy=size*.49*ca+r*sa+2;
    if(x-dx<5||x+dx>w-5||y-dy<6||y+dy>h-6||!fits(x,y,dx*2,dy*2))break;
    x1=Math.min(x1,x-dx);x2=Math.max(x2,x+dx);y1=Math.min(y1,y-dy);y2=Math.max(y2,y+dy);
    chars.push({g,x,y,angle,dx,dy});
   }
   if(chars.length!==text.replaceAll(' ','').length)continue;
   for(const {g,x,y,angle,dx,dy} of chars){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    ctx.strokeStyle=halo;ctx.lineWidth=sea?4:3.5;ctx.strokeText(g,0,0);
    ctx.fillStyle=ink;ctx.fillText(g,0,0);ctx.restore();
    occupied.push([x,y,dx*2,dy*2]);
   }
   if(!overscan)areaNames.push({key,text,x:(x1+x2)/2,y:(y1+y2)/2,bw:x2-x1,bh:y2-y1,size,chars});
   ctx.restore();return;
  }
 }
 ctx.restore();
}
function worldNames(crowded){
 if(!overscan)areaNames=[];
 if(mobile()||crowded)return;

 coastalName('far',t('Дальний край','Far Territory'));
 coastalName('island',t('Остров Большого Медведя','Great Bear Island'));
 coastalName('ocean',t('Тихий океан','Pacific Ocean'));
 coastalName('anna',t('Остров Анна','Anna Island'));
}

// A small selection of existing regional illustrations. These are passive
// ink, never extra map items or targets. Keep the caption and route clear.
const worldPriority={3:['l181','l166','l192','l174'],5:['l324','l338','l334','l328'],6:['l398','l394'],16:['l71','l68','l456'],17:['l33','l38'],18:['l454','l22']};
function worldIllustrations(placed){
 if(z<.022)return;
 const painted=[];
 for(const {k} of placed){
  if(annaGrid[k]||!shelterSurvey[k]?.hero?.length)continue;
  const [,,width,height]=A.boxes[k];
  if(Math.min(width,height)*z<40)continue;
  const close=z>.08,large=z>.18;
  const cap=large?6:close?4:2;
  const preferred=worldPriority;
  const order=new Set([...(preferred[k]||[]),...shelterSurvey[k].hero]);
  const {index}=mapPrint.sheet(k);
  let count=0;
  for(const id of order){
   const q=index.get(id);
   if(!q||q.optional||q.at.k!==k||['cave','span','steelBridge','gap','falls','truck','mine','portal','ice','blind','tent','ashes','handcar','wing'].includes(q.type))continue;
   const [x,y]=screen(q.at.x,q.at.y);
   const size=Math.min(45,Math.max(14,Math.sqrt(z/.038)*18))*(count?.84:1);
   if(x<-size||x>w+size||y<-size||y>h+size||!fits(x,y,size,size))continue;
   if(painted.some(([u,v,n])=>Math.hypot(x-u,y-v)<(size+n)*.6))continue;
   const picture=q.img;if(!picture?.width)continue;
   const ratio=size/Math.max(picture.width,picture.height);
   const a=ratio*picture.width,b=ratio*picture.height;
   ctx.save();ctx.imageSmoothingQuality='high';
   ctx.drawImage(picture,x-a*.5,y-b*.5,a,b);ctx.restore();
   painted.push([x,y,size]);
   if(++count>=cap)break;
  }
 }
}

function worldLabels(){
 const small=w<720,compact=w<590||h<420;
 const ordered=K.filter(k=>inFrame(...worldBox(k))).map(k=>{
  const [a,b,c,d]=worldBox(k), [x0,y0]=mobile()?screen(a+c/2,b+d/2):screen(...worldFocus.anchor(k));
  return {k,x0,y0};
 });
 const placed=[], crowded=compact&&ordered.length>9;
 // On a portrait screen assign a column by longitude and a row by latitude.
 // Every row keeps its own leader and its full localized name.
 if(crowded){
  const flat=h<420&&w>=520;
  // Leave the island clear between the banks of callouts at overview zoom.
  const padTop=57, bottom=flat?42:82;
  const room=h-padTop-bottom;
  const align=(list,x,y,width,height,cols)=>{
   const rows=Math.ceil(list.length/cols);
   if(!rows)return;
   const bw=width/cols,bh=height/rows;
   list.sort((a,b)=>a.y0-b.y0);
   for(let i=0;i<rows;i++){
    const line=list.slice(i*cols,(i+1)*cols).sort((a,b)=>a.x0-b.x0);
    line.forEach((p,c)=>{
     const wraps=nameOf(p.k).length>Math.floor((bw-10)/5.5);
     placed.push({...p,x:x+(c+.5+(cols-line.length)/2)*bw,y:y+(i+.5)*bh,bw:bw-4,bh:Math.max(18,Math.min(bh-3,wraps?43:33)),wraps});
    });
   }
  };
  if(flat){
   const cols=room>=155?2:3;
   const gap=clamp(w-cols*2*110-66,Math.min(116,w*.18),w*.43);
   const count=Math.ceil(ordered.length/2),wide=(w-gap-55)/2;
   ordered.sort((a,b)=>a.x0-b.x0);
   align(ordered.slice(0,count),2,padTop,wide,room,cols);
   align(ordered.slice(count),wide+gap,padTop,wide,room,cols);
  }else{
   const cols=w>=506?4:3;
   const half=Math.ceil(ordered.length/2);
   const gap=clamp(room-2*Math.ceil(half/cols)*32,Math.min(room*.28,115),Math.min(w*.46,room*.42));
   const hh=(room-gap)/2;
   const top=Math.max(hh*.94,Math.min(hh*1.08,h/2-padTop-gap/2));
   ordered.sort((a,b)=>a.y0-b.y0);
   align(ordered.slice(0,half),2,padTop,w-4,top,cols);
   align(ordered.slice(half),2,padTop+top+gap,w-4,2*hh-top,cols);
  }
 }else{
  // Keep the land of narrow passes visible beside its callout on desktop.
  if(!mobile())for(const {k,x0,y0} of ordered){
   const [,,a,b]=worldBox(k);
   if((!annaGrid[k]&&Math.min(a,b)*z<86)||(k===19&&z<.022))occupied.push([x0,y0,18,18]);
  }
  if(!mobile())worldFocus.reserveLinks();
  // On wide screens leave the most recognisable places uncovered. This
  // reserve is removed before drawing the miniature at its original XY.
  const protectedViews=[];
  if(!mobile()&&w>=1220&&z>=.03)for(const {k} of ordered){
   const id=worldPriority[k]?.[0];
   if(!id)continue;
   const q=mapPrint.sheet(k).index.get(id);
   if(!q||q.optional)continue;
   const [u,v]=screen(q.at.x,q.at.y);
   if(!fits(u,v,16,16))continue;
   const side=Math.min(45,Math.max(14,Math.sqrt(z/.038)*18));
   protectedViews.push([u,v,side,side]);
  }
  const atViews=occupied.length;
  occupied.push(...protectedViews);
  const priority=k=>k===19?5:isTrack(k)?4:route.includes(k)?2:0;
  ordered.sort((a,b)=>priority(b.k)-priority(a.k)||nameOf(b.k).length-nameOf(a.k).length);
  for(const p of ordered){
   const {k,x0,y0}=p,tight=!!annaGrid[k]&&z<.057,fs=tight&&z<.032?10:tight||small||z<.028?11:12;
   p.tight=tight;p.fs=fs;
   p.caption=tight&&isTrack(k)?(z<.021?String(k-25):t('Участок ','Section ')+(k-25)):nameOf(k);
   font(fs);
   const bw=Math.min(w-8,Math.max(tight?24:z<.028?61:83,Math.ceil(ctx.measureText(p.caption).width)+(tight||z<.028?12:20))),bh=tight?(k===19&&z>=.022?32:21):z<.022?22:z<.028?32:39;
   let x,y,best=Infinity;
   for(let radius=0;radius<Math.min(475,Math.max(w,h));radius+=9){
    const steps=radius?Math.ceil(radius*.59):1;
    for(let i=0;i<steps;i++){
     const [dx,dy]=labelOffset(radius,steps,i);
     const tx=clamp(x0+dx,bw/2+5,w-bw/2-5),ty=clamp(y0+dy,bh/2+5,h-bh/2-5);
     const dd=(tx-x0)**2+(ty-y0)**2;
     if(dd<best&&fits(tx,ty,bw,bh)){best=dd;x=tx;y=ty}
    }
    if(isFinite(best))break;
   }
   if(!isFinite(best)){x=clamp(x0,bw/2+4,w-bw/2-4);y=clamp(y0,23,h-23)}
   occupied.push([x,y,bw,bh]);placed.push({...p,x,y,bw,bh,wraps:false});
  }
  occupied.splice(atViews,protectedViews.length);
 }
 if(!crowded)worldIllustrations(placed);
 for(const {x,y,x0,y0,bw,bh} of placed){
  if(Math.abs(x-x0)<bw/2&&Math.abs(y-y0)<bh/2)continue;ctx.save();if(crowded)ctx.globalAlpha=.68;
  ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x,y);ctx.lineWidth=2.8;ctx.strokeStyle='#112633aa';ctx.stroke();ctx.lineWidth=1;ctx.strokeStyle='#b9dbcfcc';ctx.stroke();
  circle(x0,y0,2.4,'#bbf2e3','#102834',1.2);ctx.restore();
 }
 for(const {k,x,y,bw,bh,wraps,tight,caption,fs} of placed){
  const lit=route.includes(k),focus=k===visitedSheet&&!route.length,strong=lit||focus;
  if(!crowded)box(x-bw/2,y-bh/2+2,bw,bh,7,'#0b20295c');
  box(x-bw/2,y-bh/2,bw,bh,7,lit?'#ffb56f':focus?'#6de8c8':crowded?'#0c222ecd':'#0c222eee',strong?'#f4fcdd':crowded?'#61808075':'#759d9d');
  const str=caption||nameOf(k),col=strong?'#102732':'#f3fcfa',n=regionTotal(k);
  font(crowded?Math.min(11,Math.max(8.7,bh*.31)):fs||12);
  if(!crowded&&bh<=22){
   words(str,x,y,col,null,bw-6);
   hits.push([x,y,bw/2,bh/2,{to:k}]);continue;
  }
  if(wraps&&str.includes(' ')&&bh>32){
   const i=str.split('').map((s,i)=>s===' '?i:null).filter(Boolean).sort((a,b)=>Math.abs(a-str.length/2)-Math.abs(b-str.length/2))[0];
   words(str.slice(0,i),x,y-11,col,null,bw-6);words(str.slice(i+1),x,y,col,null,bw-6);
  }else words(str,x,y-bh*.155,col,null,bw-7);
  font(crowded?clamp(bh*.30,8,10):10,false);
  const countText=pinCountText(n);
  words(countText,x,y+bh*.27,strong?'#15363d':'#92dfcc',null,bw-8);
  hits.push([x,y,bw/2,bh/2,{to:k}]);
 }
 worldNames(crowded);
 if(!overscan)document.body.classList.toggle('compactWorld',crowded);
}


// Shaded relief, coastline and peripheral ridges are illustration, not game collision geometry.
function rng(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
function mountain(x,y,s){
 ctx.save();ctx.translate(x,y);ctx.rotate(-(spruceCache.tilt||0));ctx.scale(s,s*.84);
 fill('M-1 0-.62-.33-.46-.46-.4-.4-.06-1 .08-.85 .15-.9 .44-.4 .55-.42 .74-.2 1 0 .45-.08 .22 .02-.22-.07-.6 .02Z',day?'#81998c':'#284751');
 fill('M-.06-1 .08-.85 .15-.9 .44-.4 .55-.42 1 0 .53-.2 .47-.1 .26-.35 .35-.11 .1-.26 .09-.13-.13-.1 .01-.49Z',day?'#547678':'#152f3c');
 fill('M-.65-.29-.46-.46-.4-.4-.06-1 .08-.85 .15-.9 .44-.4 .55-.42 .73-.21 .55-.34 .46-.27 .15-.73 .16-.51-.05-.84-.17-.49-.24-.52-.38-.29-.45-.39Z',day?'#f7f6ed':'#9cbfbd');
 fill('M-.23-.41-.15-.45-.28-.17-.25-.34-.52-.18Z M.12-.46 .25-.3 .13-.38 .1-.31Z',day?'#d8dcc7':'#6d9998');ctx.restore();
}
// Perturb intermediate points only. Leave ports and channel ends fixed.
function coastline(){
 const shape=new Path2D(),r=rng(1135);
 const nodes=[[-900,9300],[180,7240],[3000,5180],[4340,4660],[7900,2750],[10600,3250],[11500,2580],[13000,2910],[14800,2240],[16100,2170],[17600,100],[20000,-730],[21600,180],[22600,-500],[24900,-330],[25900,340],[28300,80],[30100,1690],[29700,3750],[28100,5030],[27400,6820],[28500,8230],[28200,9370],[29800,9280],[31400,10500],[30900,11430],[29830,11140],[28800,11510],[27100,10900],[26600,11310],[25400,10480],[24800,9940],[23000,9990],[21400,11140],[20700,12660],[19300,12400],[18100,12000],[17400,13720],[14700,13520],[13300,12270],[9900,12600],[8300,13580],[5000,13350],[3500,13940],[1030,13400],[-430,11700]];
 const edge=(x,y,u,v)=>{
  if(Math.hypot(u-x,v-y)<94){shape.lineTo(u,v);return}
  const jitter=(r()-.5)*.24,a=(u+x)/2+(v-y)*jitter,b=(v+y)/2+(x-u)*jitter;
  edge(x,y,a,b);edge(a,b,u,v);
 };
 shape.moveTo(...nodes[0]);
 nodes.forEach((v,i)=>edge(...v,...nodes[(i+1)%nodes.length]));
 shape.closePath();return shape;
}
const coast=coastline();
function paintOcean(){
 const ink=day?'#76aebc':'#143a4b',accent=day?'#346e7f55':'#5c9ca74d';
 const [vw,vh]=viewSize();
 const ocean=ctx.createLinearGradient(0,0,0,15200);
 ocean.addColorStop(0,day?'#98c6ce':'#102e3e');ocean.addColorStop(1,ink);
 ctx.fillStyle=ocean;ctx.fillRect(cx-vw/z/2,cy-vh/z/2,vw/z+1,vh/z+1);
 const r=rng(311);
 for(let i=0;i<580;i++){
  const x=r()*45000-5500,y=r()*24000-5500,wx=.5+r(),wy=.5+r();
  if(!inFrame(x,y,400,80))continue;
  ctx.save();ctx.translate(x,y);ctx.scale(wx,wy);line('M0 0q45-30 90 0t90 0t90 0m-170 42q45 30 90 0',accent,1/z);ctx.restore();
 }
 for(const d of [1750,1130,660,350,140]){
  line(coast,accent,d);line(coast,ink,Math.max(d-2/z,1));
 }
 fill(coast,day?'#afc6af':'#223f42');line(coast,day?'#668883':'#597872',1/z);
 // Colour washes soften the edges of the individual survey sheets.
 // No paths or elevations are inferred in the gaps between maps.
 ctx.save();ctx.clip(coast);
 for(const k of K){
  if(annaGrid[k])continue;
  const [x,y,a,b]=A.boxes[k],mx=x+a*.5,my=y+b*.5,r=Math.max(a,b)*.94;
  if(!inFrame(mx-r,my-r,r*2,r*2))continue;
  const wash=ctx.createRadialGradient(mx,my,0,mx,my,r);
  wash.addColorStop(0,day?'#dcebd6dd':'#3d645bee');
  wash.addColorStop(.53,day?'#d6e5cdaa':'#426b5eaa');
  wash.addColorStop(1,day?'#d6e5cd00':'#426b5e00');
  ctx.fillStyle=wash;ctx.fillRect(mx-r,my-r,2*r,2*r);
 }
 ctx.restore();
 for(const d of [115,280,620,1140]){
  ctx.save();ctx.clip(path(coast));line(coast,day?'#31584618':'#a2ccbe0f',d,[1/z,7/z]);ctx.restore();
 }
 for(const [x,y,a,b,n,s] of [[-300,6270,10800,-2330,23,800],[350,8670,4830,-1270,11,490],[8050,4980,8600,-2690,17,660],[15800,6100,2840,-4440,16,480],[9980,10250,3320,-1240,7,450],[19550,4000,2910,-1320,8,425],[26300,5480,2730,-1900,10,420],[21700,8880,910,-4570,12,370],[27720,8390,680,950,5,275],[6950,9960,4760,790,10,410]]){
  for(let i=0;i<n;i++){
   const k=i/(n-1),u=x+a*k+r()*390,v=y+b*k+r()*515,m=s*(.6+r()*.9);
   if(inFrame(u-m,v-m,2*m,m))mountain(u,v,m);
  }
 }
 for(const [x,y] of [[22650,12400],[24800,11620],[27100,12600],[29910,13100],[21100,13900],[7080,14150]]){
  ctx.save();ctx.translate(x,y);ctx.scale(1+r()*1.8,1+r());fill('M-90-10-20-62 116-38 78 35-12 77-141 21Z',day?'#c5d0bc':'#3e5b57');ctx.restore();
 }
 if(mobile()&&z>.025){
  font(clamp(470,15/z,31/z),false,'Oswald');
  ctx.save();ctx.translate(25800,13770);ctx.rotate(-(spruceCache.tilt||0));
  words(t('Т И Х И Й   О К Е А Н','P A C I F I C   O C E A N'),0,0,day?'#23586c':'#81bdcd',null,6000);ctx.restore();
  font(clamp(340,12/z,22/z),false,'Oswald');
  ctx.save();ctx.translate(5750,3860);ctx.rotate(-(spruceCache.tilt||0));
  words(t('Д А Л Ь Н И Й   К Р А Й','F A R   T E R R I T O R Y'),0,0,day?'#294f53':'#aad4cc',null,6600);ctx.restore();
 }
}
const topo={};
function relief(k,land,overview){
 // The land mask intentionally has cutouts at cliff faces. Clipping both
 // masks at once removes almost all the rock. Only clip to the rock itself.
 if(overview)return;
 const cliffs=ridgesByRegion[k][3];
 if(!cliffs)return;
 if(!topo[k]){
  const lines=new Path2D(),shade=new Path2D(),light=new Path2D(),mid=new Path2D(),rim=new Path2D();
  // Hachures follow the local edge, never change the silhouette and never
  // assert a height, a gradient or a pass. Light comes from the upper left.
  for(const polygon of landforms[k][5].split('M').slice(1)){
   const v=polygon.split('Z')[0].trim().split(' ').map(Number),m=v.length;
   let area=0,perimeter=0;
   for(let i=0;i<m;i+=2){
    const u=v[i],b=v[i+1],dx=v[(i+2)%m]-u,dy=v[(i+3)%m]-b;
    area+=u*dy-b*dx;perimeter+=Math.hypot(dx,dy);
   }
   if(!area||perimeter<28)continue;
   const band=clamp(Math.abs(area)/perimeter*.66,9,47);
   for(let i=0;i<m;i+=2){
    const u=v[i],b=v[i+1],dx=v[(i+2)%m]-u,dy=v[(i+3)%m]-b;
    const len=Math.hypot(dx,dy);if(len<2)continue;
    const nx=-dy*Math.sign(area)/len,ny=dx*Math.sign(area)/len;
    const dot=nx*.59+ny*.81,count=Math.ceil(len/19);
    const face=dot>.32?light:dot<-.23?shade:mid;
    const dep=band*(.8+Math.abs(dot)*.2);
    face.moveTo(u,b);face.lineTo(u+dx,b+dy);
    face.lineTo(u+dx+nx*dep,b+dy+ny*dep);face.lineTo(u+nx*dep,b+ny*dep);face.closePath();
    if(dot>.35){rim.moveTo(u,b);rim.lineTo(u+dx,b+dy)}
    for(let n=0;n<count;n++){
     const a=u+dx*n/count,c=b+dy*n/count,step=dep*(n%2?.63:1.04);
     const X=a+dx*.5/count+nx*step,Y=c+dy*.5/count+ny*step;
     const facet=dot>.35?mid:dot<-.23?mid:shade;
     facet.moveTo(a,c);facet.lineTo(X,Y);facet.lineTo(a+dx*.55/count,c+dy*.55/count);facet.closePath();
     lines.moveTo(a,c);lines.lineTo(X,Y);
    }
   }
  }
  topo[k]={lines,shade,light,mid,rim};
 }
 const {lines,shade,light,mid,rim}=topo[k];
 ctx.save();ctx.clip(cliffs,'evenodd');
 ctx.fillStyle=day?'#49625c':'#182d39';ctx.fill(shade);
 ctx.fillStyle=day?'#bccbbf':'#748989';ctx.fill(light);
 ctx.fillStyle=day?'#6c817b99':'#344853a8';ctx.fill(mid);
 if(z>.25)line(lines,day?'#334b436b':'#142e37a3',.78/z);
 line(rim,day?'#f7fff0':'#b8cdc7',clamp(2/z,2,12));
 ctx.restore();
}

// Decorative stones and cut logs only. Building and cave silhouettes
// belong to the sheet. No separate entrance stamps in cached terrain.
const hamlets={};
function settlement(k,x,y,land,sea){
 if(!hamlets[k]){
  const stones=new Path2D(),logs=new Path2D();
  const r=rng(k*281);
  for(const p of byRegion[k]){
   if(p.sheetSite)continue;
   const u=p.x-x,v=p.y-y;
   if([11,12].includes(p.j))for(let i=0;i<6;i++){
    const a=u+r()*84-42,b=v-21-r()*33,m=2+r()*6;
    stones.moveTo(a-m,b);stones.lineTo(a,b-m);stones.lineTo(a+m*1.6,b+m*.2);stones.closePath();
   }
   if(k===3&&['l187','l171'].includes(p.id)){
    for(let i=0;i<(p.id==='l171'?32:15);i++){
     const a=u+r()*180-90,b=v+r()*105-52,m=16+26*r(),d=r()*28-14;
     logs.moveTo(a,b);logs.lineTo(a+m,b+d);
     logs.moveTo(a+m*.38,b+d*.38);logs.lineTo(a+m*.29,b+d*.38-7);
     logs.moveTo(a+m*.65,b+d*.65);logs.lineTo(a+m*.72,b+d*.65+6);
    }
   }
  }
  hamlets[k]={stones,logs};
 }
 const {stones,logs}=hamlets[k];
 ctx.save();
 ctx.clip(land,'evenodd');
 fill(stones,day?'#77928e':'#799994');line(stones,day?'#506f69':'#253c45',1.8);
 line(logs,day?'#75604c':'#152b30',5);line(logs,day?'#96775b':'#ac9472',2);
 ctx.restore();

}

