
'use strict';
// An item next to a box is not evidence that it is inside it. Only explicit
// journal observations are indexed as contents of an individual container.
const lootBoxes=new Set([27,29,37,42,43,44,57]);
function containerButton(p){
 if(!lootBoxes.has(p.j))return '';
 return btn('contents:'+p.id,'bag',t('Находки в контейнере','Container finds'),'secondary containerButton');
}
function openContents(id){
 const p=items.get(id);
 if(!p||!lootBoxes.has(p.j))return;
 viewing=null;selectedStop=null;
 dialog(esc(label(p)),
   btn('select:'+p.id,'target',esc(nameOf(p.k)+' · '+coords(p)),'link')+
   note(levelName()+' · '+t('Здесь только ваши записи за это прохождение. Содержимое контейнера в другой игре может отличаться.','These are your entries for this run. Contents may vary in another game.'))+
   '<div id="findSlot" data-container="'+esc(p.id)+'"></div>');
 findForm();
}
function findInBoxes(words,regionKey){
 const seen=new Map(),skip=hideDone?done():null;
 for(const f of run().finds){
  if(f.level!==run().level||skip?.has(f.site)||f.zone!==0)continue;
  const p=items.get(f.site);
  if(!p||!lootBoxes.has(p.j)||!visibleHere(p))continue;
  const name=normalize(f.title),type=gearByTitle.get(name);
  if(!words.every(word=>(type?name+' '+itemTerms(type):name).includes(word)))continue;
  if(!seen.has(p))seen.set(p,[]);
  seen.get(p).push((type?lootName(type):f.title)+' × '+f.qty);
 }
 if(!seen.size)return '';
 const boxes=Array.from(seen.keys()).sort((a,b)=>(b.k===regionKey)-(a.k===regionKey));
 return title(t('В моих контейнерах','In my containers'),boxes.length)+
  searchRows('contents',boxes,p=>row('select:'+p.id,objIcon(p),esc(label(p))+'<small>'+
   esc(seen.get(p).join(', ')+' · '+nameOf(p.k)+' · '+coords(p))+'</small>',ico('next',16),'boxResult'));
}
// A direct atlas assignment is required. Don't join records by distance.
// A query opens one actual marker without turning on the full loot layer.
let indexedFinds;
function nearLandmarks(words,regionKey){
 if(!indexedFinds){
  indexedFinds=new Map();
  for(const p of items.values()){
   if(p.retired||p.unverifiedSite||!p.sheetSite||p.scope!=='near'||!items.has(p.sheetSite)||p.recipe||!pinTopicByKey.get('loot').ids.includes(p.j))continue;
   if(!indexedFinds.has(p.j))indexedFinds.set(p.j,[]);
   indexedFinds.get(p.j).push(p);
  }
 }
 const skip=hideDone?done():null,results=[];
 for(const [j,pins] of indexedFinds){
  if(!pinAllowed(j))continue;
  const target=itemTerms(j);
  if(!words.some(w=>w.length>=3&&target.includes(w)))continue;
  const rest=words.filter(w=>!target.includes(w));
  for(const p of pins){
   if(!visibleHere(p)||skip?.has(p.id))continue;
   const place=get(p.sheetSite);
   if(rest.length&&!rest.every(w=>regions[p.k].includes(w)||place.terms?.includes(w)))continue;
   results.push(p);
  }
 }
 if(!results.length)return '';
 results.sort((a,b)=>(b.k===regionKey)-(a.k===regionKey));
 return title(t('Рядом с ориентирами','Near landmarks'),results.length)+
  note(t('Точное место неизвестно. Метка рядом со зданием не подтверждает находку внутри.','Exact spot unknown. A nearby pin does not confirm a find inside.'))+
  searchRows('nearby',results,p=>itemRow(p,label(get(p.sheetSite))+' · '+nameOf(p.k)));
}

