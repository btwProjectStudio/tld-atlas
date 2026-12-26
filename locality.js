'use strict';
// A pin in the vicinity is never treated as proof of a room's contents.
const fixedCaches=new Set(['m3-58','m5-291','m7-335','m8-231','m10-350','m11-350','m12-214','m14-340']);
const cacheAt=o=>cacheIDs.includes(+o.id.slice(1))||fixedCaches.has(o.id);
const surveyNeighbors=new Map();
function around(o){
 if(surveyNeighbors.has(o.id))return surveyNeighbors.get(o.id);
 const rows=byRegion[o.k].filter(p=>p.j&&p!==o).map(p=>[p,Math.hypot(p.x-o.x,p.y-o.y)]).filter(([p,d])=>d<=(categories[p.j]===2?245:148)).sort((a,b)=>a[1]-b[1]);
 surveyNeighbors.set(o.id,rows);return rows;
}
const vicinityCache=new Map();
function vicinityName(p){
 if(!p.j)return nameOf(p.k);
 const id=lang+':'+p.id;
 if(!vicinityCache.has(id))vicinityCache.set(id,describeVicinity(p));
 return vicinityCache.get(id);
}
function describeVicinity(p){
 if(p.anchor)return nameOf(p.k)+' · '+esc(label(get(p.anchor)));
 if(!p.j)return nameOf(p.k);
 const named=byRegion[p.k].filter(o=>o.kind==='place'&&o.rank===2&&o.show&&!/^(cave|house|cabin|trailers?|bridge|car|tunnel|tree|exit|camp)$/i.test(o.name[1]));
 let best,dist=Infinity;
 for(const o of named){
  const n=Math.hypot(o.x-p.x,o.y-p.y);if(n<dist){best=o;dist=n}
 }
 const [x,y,a,b]=A.boxes[p.k];
 const col=clamp(Math.floor(5*(p.x-x)/a),0,4);
 const row=clamp(Math.floor(5*(p.y-y)/b),0,4);
 return nameOf(p.k)+' · '+('ABCDE'[col])+(row+1)+(best&&dist<380?' · '+esc(label(best)):'');
}
function wildlifeRate(o){
 const rank={61:5,62:4,64:0,65:2,66:3}[o.j];
 if(rank===undefined)return '';
 if(run().level===4)return t('Для режима нет оценки','No preset estimate');
 return densityName(density[run().level][rank]);
}
function neighborhood(o){
 const seen=new Set(),sections=[[],[],[]];
 for(const [p,d] of around(o)){
  const j=p.j;
  if(seen.has(j)||!pinAllowed(j)||![20,21,23,24,25,26,27,28,29,30,31,37,38,40,41,42,43,44,46,47,48,49,50,51,52,53,54,55,61,62,63,64,65,66,67,68,76,79,80,81,102].includes(j))continue;
  const kind=categories[j]===2?2:[20,21,24,25,26,28,29,30,31,40,41,42,43,79,80,81].includes(j)?0:1;
  const yaw=(Math.round(Math.atan2(p.x-o.x,o.y-p.y)*180/Math.PI)+720)%360;
  sections[kind].push(row('select:'+p.id,glyph(j,18),'<b>'+typeOf(j)+'</b>'+(wildlifeRate(p)?'<small>'+wildlifeRate(p)+'</small>':''),'<small>'+(d<10?t('Рядом','Near'):azimuth(yaw))+'</small>'+ico('next',14)));
  seen.add(j);
 }
 if(!seen.size)return '';
 const sub=[t('Оснащение и укрытия','Facilities and shelter'),t('Возможные находки','Potential finds'),t('Животные и следы','Wildlife and signs')];
 return `<details class="vicinity"><summary>${t('В окрестностях','Surroundings')} · ${seen.size}</summary>${note(t('Ближайшая метка каждого типа. Угол отсчитывается от объекта по часовой стрелке. Метки могут быть снаружи или за скалой.','Nearest pin of each type. Bearings run clockwise from the site. Pins may be outside or behind a cliff.'))}${sections.map((group,i)=>group.length?title(sub[i])+group.join(''):'').join('')}</details>`;
}
function commonChances(l){
 return l>=3?note(t('Вероятность зависит от типа контейнера. Единый процент для всех ящиков не подтверждён.','Availability varies by container. No single rate has been verified across all containers.')):'';
}
function regionalSurvey(){
 return `<details class="distribution"><summary>${t('Где искать по регионам','Find by region')}</summary>
 ${note(t('Цифры показывают число мест на карте. Находки в них зависят от прохождения.','Counts refer to map locations. Actual spawns depend on your run.'))}
 <div class="segments" id="series">${[50,54,28,64,65,66].map((j,i)=>btn('distribution:'+j,null,glyph(j,19),i===0?'active':'',`title="${typeOf(j)}" aria-label="${typeOf(j)}"`)).join('')}</div>
 <div id="seriesRows">${surveyRows(50)}</div></details>`;
}
const noPinLocations=()=>t('Нет подтверждённых мест','No confirmed locations');
function surveyRows(j){
 if(!pinAllowed(j))return title(typeOf(j))+note(allowed(j)
  ?noPinLocations()+t(' для этой сложности. Молот можно найти. Запишите находку в журнале объекта.',' for this difficulty. You can still find a heavy hammer. Log it at the site where you found it.')
  :t('Недоступно на этой сложности.','Unavailable on this difficulty.'));
 const data=K.map(k=>[k,byRegion[k].filter(p=>p.j===j).length]).filter(([,n])=>n).sort((a,b)=>b[1]-a[1]);
 return title(typeOf(j),data.reduce((v,row)=>v+row[1],0))+
 data.map(([k,n])=>row('groupMap:'+k+':'+j,glyph(j,17),nameOf(k),'<b>'+n+'</b>'+ico('next',15))).join('');
}
