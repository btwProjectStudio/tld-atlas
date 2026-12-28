
'use strict';
// A single desktop viewer. Floor numbers and checked stops are read from
// the ordinary location card. It remains the only writer to the journal.
const cutZones=p=>profiles[p.id]?.layout||[{key:'site',fixed:[]}];
function insideLinks(p,popup=false){
 if(mobile())return '';
 const caves=caveLinks(p),host=transitRoot(p)||p;
 const count=readablePins(host).length;
 const listing=count&&!p.j?btn('sitePins:'+host.id,'bag',t('Метки объекта','Site pins')+' · '+count,'secondary sitePins'):'';
 if(caves.length)return caves.map(c=>previewCave(p,c)).join('')+listing;
 if(!siteFor(p))return listing;
 const areas=cutZones(p);
 if(!areas.some(a=>guideOf(p,a)))return listing;
 const caption=areas.length>1?t('Этажи и зоны','Floors and areas')+' · '+areas.length:t('Схема объекта','Site diagram');
 return btn('cut:'+p.id,'fit',t('Открыть план','Open plan')+'<small>'+caption+'</small>','openCut')+listing;
}
function cutConvention(site){
 return site.id==='l167'?t('Три вагончика, один список для всей стоянки. Расстановка условная.','Three trailers share a checklist. The layout is illustrative.'):
 t('Схема без масштаба. Расстановка мебели и места осмотра условны.','Not to scale. Furniture and search positions are illustrative.');
}
const pinCSS=([x,y])=>'left:'+x/9+'%;top:'+y/5.5+'%';
function smallPlate(p,zone,current,ids,checked){
 const sheet=campPlate(p,zone,floorIndex);if(!sheet)return '';
 if(p.id==='l394')return whalerCard(p,zone,sheet,current,ids,checked);
 return `<figure class="floor"><div class="split"><b>${t('Вид сверху','Top view')}</b>${btn('cut:'+p.id,'fit',t('Развернуть','Expand'),'link')}</div>
 <div class="plan campDetail"><svg viewBox="0 0 900 550" aria-hidden="true">${sheet.art}</svg>
 ${sheet.points.map((xy,i)=>btn('fixture:'+i,null,String(i+1),'node'+(i===current?' here':'')+(checked[i]?' visitedStop':''),`style="${pinCSS(xy)}" title="${esc(localized(inspection[ids[i]]))}" aria-label="${esc(localized(inspection[ids[i]]))}" aria-pressed="${i===current}"`)).join('')}</div>
 <figcaption>${cutConvention(p)}</figcaption></figure>`;
}
function buildPlate(p,zone,at,ids){
 const special=campPlate(p,zone,at);if(special)return special;
 const plan=guideOf(p,zone);
 if(!plan)return null;
 const points=ids.map(id=>{
  const q=plan.points.find(point=>point.id===id);
  return q&&[q.x*900/340,q.y*550/216];
 });
 const template=document.createElement('template');
 template.innerHTML=floorDrawing(p,zone,null,ids);
 const diagram=template.content.querySelector('.plan svg');if(!diagram)return null;
 return {art:'<g transform="scale('+900/340+' '+550/216+')">'+diagram.innerHTML.replaceAll('boards','largeBoards')+'</g>',points,doors:[],entry:null};
}
function stationMark(id){
 if(typeof id==='number'&&types.includes(id))return glyph(id,20);
 return fixtures[id]?'<svg viewBox="-4 -30 100 106" aria-hidden="true" width="22" height="22"><g class="fixture">'+fixtures[id]+'</g></svg>':'';
}
const desk=document.createElement('dialog');
desk.id='atlasDesk';desk.setAttribute('aria-labelledby','deskTitle');document.body.appendChild(desk);
let deskState=null;
function deskKey(cmd,content,cls='',attrs=''){
 return '<button type="button" class="'+cls+'" data-desk="'+cmd+'" '+attrs+'>'+content+'</button>';
}
function deskIcon(cmd,sign,text){
 return deskKey(cmd,ico(sign,18),'',`title="${esc(text)}" aria-label="${esc(text)}"`);
}
// A direct click opens the drawing first. The card still owns all user state.
let fromDrawing=false;
function inspectDrawing(p){
 closePopup();$('hover').hidden=true;
 if(!siteFor(p)){selectItem(p.id,false);return}
 const branches=caveLinks(p);
 let f=0;
 if(!mobile()&&!branches.length){
  const first=cutZones(p).findIndex((zone,i)=>{
   const ids=stationList(p,zone);
   return ids.length&&guideOf(p,zone)&&buildPlate(p,zone,i,ids);
  });
  if(first>=0)f=first;
  else{openInterior(p.id);return}
 }
 openInterior(p.id,f);
 if(mobile())return;
 fromDrawing=true;
 if(branches.length)openCavern(p.id,linkCaves.indexOf(branches[0]));
 else openCut(p.id);
 if(!desk.open)fromDrawing=false;
}
function openCut(id){
 const p=get(id);if(!p||!siteFor(p))return;
 if(!$('dialog').open||!$('findSlot')||viewing!==p)openInterior(id);
 const zone=currentZone(),ids=stationList(p,zone);
 const at=ids.findIndex(n=>String(n)===$('roomSlot')?.dataset.stop);
 drawDesk({site:p,floor:floorIndex,active:Math.max(at,0)});
}
// An entrance log and a known landmark are different kinds of evidence.
// Collapse repeated TYPES from opposite entrances only in this legend.
// Original IDs, flags and personal checks stay on their respective sides.
function tunnelFinds(state){
 const {site,cave:c,reverse}=state;
 const root=portalKey(site),other=c.a===root?c.b:c.a;
 const shown=new Map();
 for(const key of [root,other]){
  const place=transitRoot(get(key));if(!place)continue;
  for(const p of callouts.get(place.id)||[]){
   if(p.entrySite||!visibleHere(p)||(active.size&&!active.has(p.j))||hideDone&&run().done.includes(p.id))continue;
   if(!shown.has(p.j))shown.set(p.j,p);
  }
 }
 return [...shown.values()].map(p=>{
  const j=p.j;
  let stage=-1,description=t('Запись у входа. Место внутри не установлено.','Entrance record. No verified position inside.');
  if(j===41&&c===linkCaves[0]){
   stage=3;description=t('В снежном зале за камнями есть старое кострище.','Look behind the rocks in the snowy chamber for an old fire pit.');
  }else if(j===28&&c.mine){
   stage=2;description=t('Верстак в зале вдоль маршрута.','Workbench in the chamber along the route.');
  }else if(j===76&&c===linkCaves[0]){
   description=t('Внутри находили уголь. Точки сбора и количество не установлены.','Coal has been found inside. Spots and quantities are unverified.');
  }else if(j===64&&['l652','l651','l412'].includes(c.a)){
   description=t('В общей системе пещер встречали волка. Его положение может меняться.','A wolf has been seen in this cave system. Its position can change.');
  }
  if(reverse&&stage>=0)stage=c.nodes.length-1-stage;
  const name=stage>=0&&j===41?t('Старое кострище','Old fire pit'):label(p);
  return {p,j,stage,name,description};
 }).sort((a,b)=>(b.stage>=0)-(a.stage>=0)||a.j-b.j);
}
function tunnelPanel(state){
 const list=state.loot;
 const toggle=deskKey('loot',ico('bag',16)+t('Находки','Finds')+'<span>'+esc(levelName())+'</span>'+ico(state.showLoot?'up':'down',14),'deskNext lootSwitch','aria-expanded="'+state.showLoot+'"');
 if(!state.showLoot)return toggle;
 if(!list.length)return toggle+'<p class="deskNote">'+t('Нет записей по текущему фильтру.','No records match the current filters.')+'</p>';
 const groups=[list.filter(o=>o.stage>=0),list.filter(o=>o.stage<0)];
 return toggle+groups.map((group,i)=>group.length?'<div class="lootHead">'+(i?t('У входов · без точной привязки','Entrance records · unplaced'):t('На схеме','On the diagram'))+'</div><div class="lootGrid">'+group.map(o=>
  deskKey('find:'+o.j,glyph(o.j,19,o.p.sign)+'<span>'+esc(o.name)+'</span>'+(o.stage>=0?'<b>'+(o.stage+1)+'</b>':''),'lootCard','aria-pressed="false" title="'+esc(o.description)+'"')).join('')+'</div>':'').join('')+
  '<p class="deskNote" id="lootText" aria-live="polite">'+t('Сводка с двух сторон. Возможные находки зависят от прохождения.','Both entrances combined. Finds can vary by run.')+'</p>';
}
function inspectTunnel(j){
 const s=deskState,o=s.loot?.find(v=>v.j===j);
 if(!o||!s.showLoot)return;
 if(o.stage>=0){
  deskFocus(o.stage);
  const el=desk.querySelector('.pick[data-desk="spot:'+o.stage+'"]');
  if(el){
   const r=el.getBoundingClientRect(),m=$('deskMap').getBoundingClientRect();
   if(r.left<m.left+8||r.right>m.right-8||r.top<m.top+8||r.bottom>m.bottom-52){
    s.x+=(m.left+m.right-r.left-r.right)/2;s.y+=(m.top+m.bottom-r.top-r.bottom)/2-12;
    deskPosition();
   }
  }
 }
 for(const v of desk.querySelectorAll('.lootCard'))v.setAttribute('aria-pressed',String(v.dataset.desk==='find:'+j));
 $('lootText').textContent=o.description;
}
function openCavern(id,idx,showLoot=!spoilerFree()){
 const p=get(id),c=linkCaves[idx];if(!p||!caveLinks(p).includes(c))return;
 const reverse=!!c.back&&portalKey(p)===c.b;
 drawDesk({site:p,cave:c,active:0,reverse,showLoot});
}
function deskButton(cmd,pt,name,text,cls=''){
 return deskKey(cmd,text,'stopSpot '+cls,`style="${pinCSS(pt)}" title="${esc(name)}" aria-label="${esc(name)}"`);
}
function drawDesk(state){
 const {site:p,cave:c,floor:f}=state,areas=cutZones(p),area=areas[f],idx=state.active;
 const ids=c?[]:stationList(p,area),checked=c?[]:stopChecks(p,area,ids);
 const plan=c?cavePlate(c):buildPlate(p,area,f,ids);
 const reverse=!!state.reverse,drawings=plan?.art||'';
 const reports=ids.map(id=>state.report?.stop===area.key+'.'+id?state.report:reportAt(p,area,id));
 const entries=c?(reverse?c.back:c.nodes).map(node=>localized(node)):ids.map((id,i)=>reports[i]?localized(reports[i].name):localized(inspection[id]));
 const clean=val=>esc(val||'');
 const num=val=>String(val).padStart(2,'0');
 const from=c&&nameOf(get(c.a).k),to=c&&nameOf(get(c.b).k);
 const titleText=c?(reverse?to+' → '+from:from+' → '+to):label(p);
 const sub=c?.mine?t('Переход через шахту','Mine passage'):c?t('Переходная пещера','Connecting cave'):nameOf(p.k);
 const picture=c?plan.points.slice(1,-1):plan?.points||[];
 if(reverse)picture.reverse();
 const active=state.active=clamp(idx,0,Math.max(0,entries.length-1));
 deskState={...state,entries,ids,reports,x:0,y:0,turn:0,zoom:1,landings:picture};
 if(c)deskState.loot=tunnelFinds(state);
 const marker=i=>c&&state.showLoot&&deskState.loot.find(v=>v.stage===i);
 function stopLabel(i){
  if(!c)return (reports[i]?fieldIcon(reports[i]):stationMark(ids[i]))+'<i>'+String(i+1)+'</i>';
  const loc=marker(i);
  return loc?glyph(loc.j,21)+'<i>'+String(i+1)+'</i>':String(i+1);
 }
 let pins=picture.map((pt,i)=>!pt?'':deskButton('spot:'+i,pt,marker(i)?.name||entries[i],stopLabel(i),'pick'+(active===i?' lit':'')+(checked[i]?' tick':''))).join('');
 if(c){
  pins+=deskButton('exit:'+c.a,plan.points[0],from,ico('back',15)+'<span>'+clean(from)+'</span>','endCap startEnd');
  pins+=deskButton('exit:'+c.b,plan.points.at(-1),to,'<span>'+clean(to)+'</span>'+ico('next',15),'endCap finishEnd');
 }else if(plan){
  for(const [x,y,j,direction] of plan.doors){
   const s=localized(zones[areas[j].key]);
   pins+=deskButton('floor:'+j,[x,y],s,direction||(j>f?'↑':'↓'),'stairsKey');
  }
  if(plan.entry)pins+='<span class="stopSpot entryKey" style="'+pinCSS(plan.entry)+'">'+t('Вход','Entrance')+'</span>';
 }
 let caption='';
 if(c){
  caption=c.nodes.length?t('Порядок ориентиров. Масштаб и азимут условны.','Landmark sequence. Distance and bearing are illustrative.'):t('Известны только выходы. Внутренние ходы пока не нанесены.','Only the exits are known. The interior has not been mapped.');
 }else{
  const guide=guideOf(p,area);
  caption=!plan?t('Для этой зоны пока нет плана.','No plan for this area yet.'):guide?.kind&&p.id!=='l167'&&p.id!=='l181'?localized(guide.kind)+' · '+t('Без масштаба','Not to scale'):cutConvention(p);
 }
 const tabs=c?caveLinks(p).map(route=>{
  const other=get(portalKey(p)===route.a?route.b:route.a);
  return deskKey('branch:'+linkCaves.indexOf(route),esc(nameOf(other.k))+ico('next',14),'deskTab',`aria-pressed="${c===route}"`);
 }).join(''):areas.map((a,i)=>deskKey('floor:'+i,clean(localized(zones[a.key]))+'<span>'+stationList(p,a).length+'</span>','deskTab',`aria-pressed="${f===i}"`)).join('');
 const rows=entries.map((name,i)=>deskKey('spot:'+i,'<span>'+num(i+1)+'</span>'+(!c?reports[i]?fieldIcon(reports[i]):stationMark(ids[i]):marker(i)?glyph(marker(i).j,18):'')+'<b>'+clean(name)+'</b><i>'+(checked[i]?'✓':'')+'</i>','deskRow',`aria-pressed="${i===active}"`)).join('');
 const exits=c?[c.a,c.b].map(id=>deskKey('exit:'+id,esc(nameOf(get(id).k))+ico('next',15),'deskExit')).join(''):'';
 desk.innerHTML=`<header><div><small>${clean(sub)}</small><h2 id="deskTitle">${clean(titleText)}</h2></div>
 <div class="deskTools">${deskIcon('minus','minus',t('Отдалить','Zoom out'))}<output id="deskZoom">100%</output>${deskIcon('plus','plus',t('Приблизить','Zoom in'))}
 ${deskKey('turn','<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M20 5V11H14 M20 11A8 8 0 1 0 19 16"/></svg>','',`aria-label="${t('Повернуть','Rotate')}" title="${t('Повернуть на 90°','Rotate 90°')}"`)}
 ${deskIcon('fit','fit',t('Показать целиком','Fit to view'))}${deskIcon('close','close',t('Закрыть','Close'))}</div></header>
 <div class="deskGrid"><div id="deskMap"><div id="deskPaper">
 <svg viewBox="0 0 900 550" aria-hidden="true">${drawings}</svg>${pins}</div>
 <p class="deskCaption">${clean(caption)}</p><div id="deskInfo" hidden></div></div>
 <aside>${fromDrawing?deskKey('details',ico('book',16)+t('Карточка объекта','Site details'),'deskNext'):''}<div class="deskSection">${c?t('Выходы','Exits'):t('Этажи и зоны','Floors & areas')}</div>
 ${c?exits:tabs}
 ${c?.back?deskKey('reverse',ico('switch',15)+t('В обратную сторону','Reverse direction'),'deskNext'):''}
 ${c&&caveLinks(p).length>1?'<div class="deskSection">'+t('Ответвления','Branches')+'</div>'+tabs:''}
 ${c?tunnelPanel(deskState):''}
 ${rows?'<div class="deskListHead"><span>'+ (c?t('Ориентиры по пути','Along the route'):t('Места осмотра','Search stops'))+'</span><span id="deskCount">'+(c?entries.length:checked.filter(Boolean).length+' / '+entries.length)+'</span></div>'+rows:''}
 <div class="deskTip" id="deskTip" aria-live="polite"></div>
 ${c?'<p class="deskNote">'+clean(localized(c.notes))+'</p>':entries.length?deskKey('check',ico('check',16)+'<span></span>','deskCheck')+deskKey('next',t('Следующая точка','Next stop')+ico('next',15),'deskNext'):''}
 </aside></div>`;
 if(!desk.open)desk.showModal();
 $('hover').hidden=true;
 deskFocus(active,false);
 deskBind();
 deskPosition();
}
function deskFocus(i,activate=true){
 const s=deskState;if(!s?.entries.length)return;
 if(i<0||i>=s.entries.length)return;
 s.active=i;
 const c=s.cave,p=s.site,a=c?null:currentZone(),id=s.ids[i];
 if(!c&&activate)inspectFixture(i);
 const checked=c?[]:stopChecks(p,a,s.ids);
 for(const button of desk.querySelectorAll('[data-desk^="spot:"]')){
  const j=Number(button.dataset.desk.split(':')[1]);
  button.setAttribute('aria-pressed',String(i===j));button.classList.toggle('lit',i===j);
  button.classList.toggle('tick',!!checked[j]);
  if(!c&&button.classList.contains('deskRow'))button.querySelector('i:last-child').textContent=checked[j]?'✓':'';
 }
 const info=$('deskTip');
 if(c){info.textContent=t('Отсчёт от входа','Starting from')+' · '+nameOf(get(s.reverse?c.b:c.a).k);return}
 const hint=s.reports[i]?.detail||stopTip(p,a,id);
 info.innerHTML='<b>'+esc(s.entries[i])+'</b>'+esc(localized(hint));
 const check=desk.querySelector('.deskCheck');
 check.setAttribute('aria-pressed',String(checked[i]));
 check.querySelector('span').textContent=checked[i]?t('Осмотрено','Checked'):t('Отметить осмотр','Mark checked');
 $('deskCount').textContent=checked.filter(Boolean).length+' / '+checked.length;
}
function deskPosition(){
 const s=deskState,map=$('deskMap'),paper=$('deskPaper');
 if(!map||!desk.open)return;
 const W=map.clientWidth,H=map.clientHeight,rot=s.turn%2,ar=900/550;
 const size=rot?Math.min(H-70,(W-36)*ar):Math.min(W-40,(H-78)*ar);
 const a=Math.max(100,size)*s.zoom,b=a/ar;
 const mx=Math.max(0,((rot?b:a)-W)/2+72),my=Math.max(0,((rot?a:b)-H)/2+72);
 s.x=clamp(s.x,-mx,mx);s.y=clamp(s.y,-my,my);
 paper.style.width=a+'px';paper.style.height=b+'px';
 paper.style.transform='translate(-50%,-50%) translate('+s.x+'px,'+s.y+'px) rotate('+s.turn*90+'deg)';
 paper.style.setProperty('--straight',-s.turn*90+'deg');
 $('deskZoom').textContent=Math.round(100*s.zoom)+'%';
 $('deskInfo').hidden=true;
}
function deskMagnify(f,x=0,y=0){
 const s=deskState,factor=clamp(s.zoom*f,.65,5)/s.zoom;
 s.x=x+(s.x-x)*factor;s.y=y+(s.y-y)*factor;s.zoom*=factor;deskPosition();
}
function deskBind(){
 const map=$('deskMap');
 let drag;
 map.onwheel=e=>{
  e.preventDefault();const r=map.getBoundingClientRect();
  deskMagnify(Math.exp(-clamp(e.deltaY,-240,240)*.0016),e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2+12);
 };
 map.onpointerdown=e=>{
  if(e.target.closest('button')||e.button!==0)return;
  map.setPointerCapture(e.pointerId);drag=[e.clientX-deskState.x,e.clientY-deskState.y];map.classList.add('panning');
 };
 map.onpointermove=e=>{
  if(drag){deskState.x=e.clientX-drag[0];deskState.y=e.clientY-drag[1];deskPosition();return}
  const pin=e.target.closest('.pick'),hint=$('deskInfo');
  if(!pin){hint.hidden=true;return}
  const j=Number(pin.dataset.desk.split(':')[1]),r=map.getBoundingClientRect();
  hint.textContent=deskState.entries[j];hint.hidden=false;
  hint.style.left=clamp(e.clientX-r.left+14,6,r.width-hint.offsetWidth-7)+'px';
  hint.style.top=clamp(e.clientY-r.top-44,5,r.height-hint.offsetHeight-8)+'px';
 };
 map.onlostpointercapture=map.onpointerup=map.onpointercancel=()=>{drag=null;map.classList.remove('panning')};
 map.onpointerleave=()=>{$('deskInfo').hidden=true};
}
desk.addEventListener('click',event=>{
 const target=event.target.closest('button[data-desk]');
 if(!target)return;
 const [action,arg]=target.dataset.desk.split(':'),s=deskState,i=Number(arg);
 switch(action){
  case 'details':fromDrawing=false;desk.close();break;
  case 'close':desk.close();break;
  case 'plus':deskMagnify(1.25);break;
  case 'minus':deskMagnify(.8);break;
  case 'turn':s.turn=(s.turn+1)%4;s.x=s.y=0;deskPosition();break;
  case 'fit':s.zoom=1;s.x=s.y=s.turn=0;deskPosition();break;
  case 'spot':{
   deskFocus(i);
   const item=s.showLoot&&s.loot?.find(v=>v.stage===i);
   if(item)inspectTunnel(item.j);
   const mark=desk.querySelector('.pick[data-desk="spot:'+i+'"]');
   if(mark&&target.classList.contains('deskRow')){
    const r=mark.getBoundingClientRect(),m=$('deskMap').getBoundingClientRect();
    if(r.left<m.left+8||r.right>m.right-8||r.top<m.top+8||r.bottom>m.bottom-52){
     s.x+=(m.left+m.right-r.left-r.right)/2;s.y+=(m.top+m.bottom-r.top-r.bottom)/2-12;deskPosition();
    }
   }else desk.querySelector('.deskRow.lit')?.scrollIntoView({block:'nearest'});
   break;
  }
  case 'next':deskFocus((s.active+1)%s.entries.length);break;
  case 'check':inspectFixture(s.active);checkStop();deskFocus(s.active,false);break;
  case 'floor':showInterior(i,true);openCut(s.site.id);break;
  case 'branch':openCavern(s.site.id,i,s.showLoot);break;
  case 'loot':{
   drawDesk({...s,showLoot:!s.showLoot});
   for(const prop of ['zoom','turn','x','y'])deskState[prop]=s[prop];
   deskPosition();desk.querySelector('.lootSwitch').focus({preventScroll:true});break;
  }
  case 'find':inspectTunnel(i);break;
  case 'reverse':drawDesk({site:s.site,cave:s.cave,reverse:!s.reverse,active:0,showLoot:s.showLoot});break;
  case 'exit':desk.close();$('dialog').close();selectItem(arg);break;
 }
});
desk.onclose=()=>{
 if(desk.open)return;
 if(fromDrawing&&viewing===deskState?.site&&$('dialog').open)$('dialog').close();
 fromDrawing=false;deskState=null;desk.replaceChildren();
};
window.addEventListener('resize',()=>{if(desk.open)deskPosition()});

