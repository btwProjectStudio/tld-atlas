
'use strict';
// A roof can be much larger than its marker at reading zoom. Keep its real
// footprint interactive, including the drawings without a separate label.
const caveAlias=transitExits;
const portalKey=p=>caveAlias[transitRoot(p)?.id||p?.id]||p?.id;
function passageTarget(o){
 if(!o)return;
 if(!o.pack)return transitRoot(o);
 const site=transitRoot(o.pack[0]);
 return site&&o.pack.every(q=>transitRoot(q)===site)?site:null;
}
function caveLinks(p){
 const id=portalKey(p);
 return id?linkCaves.filter(c=>c.a===id||c.b===id):[];
}
// Separate floor cards still belong to one physical entrance. Two prepper
// cache cards have a registered hatch at exactly the same sheet coordinates.
// Keep all journal keys and original floor assignments intact.
const relatedCards=new Map([
 ['l71',['l73']],['l32',['l36','l37']],
 ['m5-291',['l316']],['m7-335',['l279']]
]);
const entryForCard=new Map();
for(const [id,cards] of relatedCards)for(const card of cards){
 const door=get(id),inside=get(card);
 if(!door||!inside||door.k!==inside.k||door.j===19&&(!cacheAt(door)||!cacheAt(inside)||door.x!==inside.x||door.y!==inside.y))
  throw Error('Review nested card '+card+' at '+id);
 entryForCard.set(card,id);
}
function placeAt(p){
 const id=transitRoot(p)?.id||p?.sheetSite||p?.drawingSite||p?.anchor||p?.id;
 return entryForCard.get(id)||id;
}
const siteOfPack=pack=>{
 if(!pack?.length)return null;
 const id=placeAt(pack[0]);
 return id&&pack.every(q=>placeAt(q)===id)?get(id):null;
};
function paintedPoint(q,x,y,hx,hy){
 const c=q.inkCos??1,s=q.inkSin??0,u=x-q.x,v=y-q.y;
 return Math.abs(u*c+v*s)<=(q.inkWidth??q.a)*hx&&Math.abs(v*c-u*s)<=(q.inkHeight??q.b)*hy;
}
function drawnRoof(x,y){
 if(mode!=='detail'||mobile()||moving)return;
 const list=region===3?lakeDrawn:regionalDrawn;
 for(let i=list.length-1;i>=0;i--){
  const q=list[i];if(!paintedPoint(q,x,y,.49,.485))continue;
  const p=q.type==='cottage'&&region===3?get(['m3-21','m3-414','m3-27'].includes(q.id)?'l189':'l197'):get(q.id);
  if(p?.k===region)return {p,q};
 }
 if(region!==3)for(const q of regionalObjectDrawn){
  if(paintedPoint(q,x,y,.46,.46)&&get(q.id)?.k===region)return {p:get(q.id),q};
 }
}
function targetAt(x,y){
 const o=hit(x,y);
 if(o||mobile()||mode!=='detail')return o;
 const roof=drawnRoof(x,y);
 if(roof)return roof.p;
 if(isTrack(region))for(const point of annaGrid[region].points){
  const site=get(point.key),[u,v]=screen(site.x,site.y);
  if((x-u)**2+(y-v)**2<clamp(z*44,10,42)**2)return site;
 }
 for(const p of caveDoors.get(region)||[]){
  const [u,v]=screen(p.x,p.y);
  if((x-u)**2+(y-v)**2<16**2)return p;
 }
}
const pinOwner=p=>['l189','l197'].includes(p.id)?'l195':p.id;
function readablePins(p){
 if(spoilerFree())return [];
 const owner=pinOwner(p),children=relatedCards.get(owner);
 const all=isTrack(p.k)?byRegion[p.k].filter(q=>q.anchor===p.id):children?
  [owner,...children].flatMap(id=>callouts.get(id)||[]):callouts.get(owner)||[];
 return all.map(q=>legendById.get(q.id)||q).filter(q=>!q.retired&&pinAllowed(q.j)&&(!active.size||active.has(q.j))&&(!hideDone||!run().done.includes(q.id)));
}
function siteSymbols(list){
 const totals=new Map();
 for(const p of list){const key=p.anchor?p.id:p.sign||p.j;if(!totals.has(key))totals.set(key,{p,n:0});totals.get(key).n++}
 const groups=[...totals.values()];
 return '<div class="peekGrid hoverSigns">'+groups.slice(0,10).map(({p,n})=>'<span>'+glyph(p.j,20,p.sign)+'<span>'+esc(label(p))+(n>1?' ×'+n:'')+'</span></span>').join('')+
  (groups.length>10?'<span>+'+(groups.length-10)+'</span>':'')+'</div>';
}
let previousPeek=null;
function hoverSite(tt,x,y,target){
 if(mobile()||mode!=='detail'||moving||isCustom(target)||target.to)return false;
 const roof=drawnRoof(x,y);
 const obj=target.pack?siteOfPack(target.pack):get(placeAt(target));
 // A mixed group overlapping a roof must describe the group the click opens.
 if(target.pack&&!obj)return false;
 const p=passageTarget(target)||(target.pack?obj:roof?.p||obj);
 if(!p||p.k!==region)return false;
 if(roof&&target?.j&&!target.sheetSite&&obj!==p&&target!==roof.p)return false;
 const cave=caveLinks(p);
 const island=isTrack(region)&&!!annaPoint[p.id];
 if(!roof&&!callouts.has(pinOwner(p))&&!siteFor(p)&&!cave.length&&!island)return false;
 const visual=roof?.p===p?roof.q:null;
 let [u,v]=visual?[visual.x,visual.y]:screen(p.x,p.y);
 // Displaced print captions may be visible when the actual site is off screen.
 if(u<0||u>w||v<0||v>h){u=x;v=y}
 const key=[p.id,lang,mapDifficulty(),run().level,spoilerFree(),active.size,[...active].join(),hideDone?run().done.join():'',target.pack?.length||0,u,v,w,h,z].join('/');
 if(!tt.hidden&&tt.dataset.site&&previousPeek===key)return true;
 const pins=readablePins(p).filter(q=>!q.entrySite&&!(q.j===30&&vehicleCabin.has(p))),areas=lacksInterior(p)?[]:profiles[p.id]?.layout||[];
 const fixtures=pins.filter(a=>a.scope==='fixed'||a.scope==='hole'),examples=pins.filter(a=>a.scope==='example'),near=pins.filter(a=>a.scope==='near');
 const heading=cave.length?(cave[0].mine?t('Переход через шахту','Mine passage'):t('Пещера между регионами','Connecting cave')):p.id==='l167'?t('Лесозаготовительная стоянка','Logging Camp'):nameOf(p.k);
 let html='<div class="peekKicker">'+esc(heading)+'</div><strong>'+esc(label(p))+'</strong>';
 if(cave.length){
  html+='<div class="peekLevels">'+cave.map(c=>esc(nameOf(get(c.a).k)+' ↔ '+nameOf(get(c.b).k))).join('<br>')+'</div>';
 }else if(areas.length>1){
  html+='<div class="peekLevels">'+areas.map(a=>esc(localized(zones[a.key]))).join(' · ')+'</div>';
 }
 if(spoilerFree()){
  if(callouts.has(pinOwner(p))||relatedCards.has(pinOwner(p))||island)html+='<p>'+t('Чтобы увидеть содержимое, включите «Все метки» или выберите фильтр.','Enable All pins or choose a filter to see contents.')+'</p>';
 }else if(cave.length){
  html+='<div class="peekLabel">'+t('Вход, схема и находки','Entrance, route and finds')+'</div>';
  if(pins.length)html+='<div class="peekLabel">'+t('Записи у входа · положение внутри неизвестно','Entrance records · position inside unknown')+'</div>'+siteSymbols(pins);
 }else if(island&&pins.length){
  html+='<div class="peekLabel">'+t('У ориентира · схема','Landmark · schematic')+'</div>'+siteSymbols(pins);
 }else if(pins.length&&pinOwner(p)==='l195'){
  html+='<div class="peekLabel">'+t('Общие сведения о домиках · конкретный дом неизвестен','Lake cabins · individual cabin unknown')+'</div>'+siteSymbols(pins);
 }else if(pins.length){
  for(const [list,head] of [[fixtures,t('На объекте','On site')],[examples,t('Типовая схема','Example layout')],[near,t('Рядом · точное место неизвестно','Nearby · exact spot unknown')]]){
   if(list.length)html+='<div class="peekLabel">'+head+'</div>'+siteSymbols(list);
  }
 }else if(areas.length){
  const known=[...new Set(areas.flatMap(a=>a.fixed))].filter(j=>pinAllowed(j)&&(!active.size||active.has(j)));
  if(known.length&&!hideDone&&!callouts.has(pinOwner(p)))html+='<div class="peekLabel">'+t('Оснащение по схеме','Facilities on plan')+'</div>'+siteSymbols(known.map(j=>({j,name:A.legend[j]})));
 }
 if(!spoilerFree()&&p.k===16&&!active.size){
  const report=fieldAt(p.id).find(q=>q.stop);
  if(report)html+='<div class="fieldPeek">'+fieldIcon(report)+'<span>'+esc(localized(report.name))+'</span><small>'+esc(levelName())+'</small></div>';
 }
 const hint=vehicleCabin.has(p)?vehicleCabin.siteHint():cave.length?t('Открыть переход','Explore passage'):target.pack?t('Открыть список','Open list'):siteFor(target)?t('Осмотреть объект','Inspect site'):t('Карточка на карте','Map details');
 html+='<div class="peekAction">'+ico('next',14)+hint+'</div>';
 tt.dataset.site=p.id;tt.innerHTML=html;tt.hidden=false;
 const a=tt.offsetWidth,b=tt.offsetHeight,pad=10,dy=Math.max(22,(visual?.b||0)*.48+11);
 const txt=(region===3?lakePrinted:regionalPrinted).find(q=>'l'+q.id===(p.id==='l167'?'l168':p.id));
 const extra=txt&&Math.abs(txt.y-v)<b/2&&Math.abs(txt.x-u)<24?txt.a*.5+12:0;
 const dx=Math.max(22,(visual?.a||0)*.49+11,Math.min(extra,(visual?.a||0)*.49+61));
 const right=w-u-dx>=a+pad,left=u-dx>=a+pad;
 const side=right||left,flip=left&&(!right||u>w*.64);
 let top=side?v-b/2:v-b-dy,xx=side?(flip?u-dx-a:u+dx):u-a/2;
 if(!side&&top<pad)top=v+dy;
 xx=clamp(xx,pad,w-a-pad);top=clamp(top,pad,h-b-pad);
 tt.style.left=xx+'px';tt.style.top=top+'px';
 tt.dataset.edge=side?(flip?'right':'left'):(top<v?'bottom':'top');
 tt.style.setProperty('--tip',clamp(side?v-top:u-xx,15,(side?b:a)-15)+'px');
 previousPeek=key;hoverPack=null;
 return true;
}
function clearPeek(tt){
 if(tt.dataset.site){delete tt.dataset.site;delete tt.dataset.edge;previousPeek=null;tt.textContent=''}
}

