
'use strict';
// Personal photos belong to a site and its stable zone key, across playthroughs.
// Only the keys are held in memory. Load the selected JPEG on demand.
const captures=Object.create(null);
let photoDB=null,photoBusy=false;
const photoUnavailable=()=>t('Хранилище фото недоступно. Разрешите браузеру хранить данные и откройте карту заново.','Photo storage is unavailable. Allow site storage and reopen the map.');
const photoPrivacy=()=>t('Фото остаются в этом браузере для всех прохождений. Они не отправляются в сеть и не входят в экспорт журнала. Сохраните оригиналы отдельно.','Photos stay in this browser across all playthroughs. They are never uploaded or included in journal exports. Keep the originals separately.');
const photoZone=()=>currentZone().key;
const zonePhotos=(id,key)=>(captures[id]||[]).filter(k=>k[1]===key);

function photoTransaction(mode,operation){
 return new Promise((resolve,reject)=>{
  const tx=photoDB.transaction('photos',mode);
  const request=operation(tx.objectStore('photos'));
  tx.oncomplete=()=>resolve(request.result);
  tx.onabort=()=>reject(tx.error||new Error('Photo transaction aborted'));
 });
}
function setPhotoIndex(keys){
 for(const id of Object.keys(captures))delete captures[id];
 for(const key of keys){
  if(Array.isArray(key)&&key.length===4&&typeof key[0]==='string'&&typeof key[1]==='string')
   (captures[key[0]]??=[]).push(key);
 }
 document.dispatchEvent(new Event('photoschanged'));
}
async function openPhotoStore(){
 if(typeof document==='undefined')return false;
 try{
  const db=await new Promise((resolve,reject)=>{
   const request=indexedDB.open('bps-tld-local-photos',1);
   let blocked=false;
   request.onupgradeneeded=()=>request.result.createObjectStore('photos');
   request.onsuccess=()=>blocked?request.result.close():resolve(request.result);
   request.onerror=()=>reject(request.error);
   request.onblocked=()=>{blocked=true;reject(new Error('Photo store blocked'))};
  });
  photoDB=db;
  db.onversionchange=db.onclose=()=>{
   db.close();photoDB=null;setPhotoIndex([]);
   if($('photos'))disablePhotoCard($('photos'));
  };
  setPhotoIndex(await photoTransaction('readonly',store=>store.getAllKeys()));
  return true;
 }catch{
  photoDB?.close();photoDB=null;
  return false;
 }
}
const photoReady=openPhotoStore();

async function localJPEG(file){
 if(!(file instanceof File)||!file.size||file.size>16*1024*1024)throw Error('Invalid size');
 const signatures={'image/jpeg':[[0,255,216,255]],'image/png':[[0,137,80,78,71,13,10,26,10]],'image/webp':[[0,82,73,70,70],[8,87,69,66,80]]};
 const bytes=new Uint8Array(await file.slice(0,12).arrayBuffer());
 if(!signatures[file.type]?.every(([pos,...sig])=>sig.every((byte,i)=>bytes[pos+i]===byte)))throw Error('Invalid image');
 // Re-encode pixels only. Never retain the input, its filename or its EXIF data.
 const bitmap=await createImageBitmap(file);
 try{
  const {width,height}=bitmap;
  if(!width||!height||width*height>48000000)throw Error('Invalid dimensions');
  const ratio=Math.min(1,1600/Math.max(width,height)),canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(width*ratio));
  canvas.height=Math.max(1,Math.round(height*ratio));
  const pen=canvas.getContext('2d',{alpha:false});
  pen.fillStyle='#fff';pen.fillRect(0,0,canvas.width,canvas.height);
  pen.drawImage(bitmap,0,0,canvas.width,canvas.height);
  const jpeg=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.88));
  if(!jpeg||jpeg.type!=='image/jpeg')throw Error('JPEG encoding failed');
  return jpeg;
 }finally{bitmap.close()}
}
function photoCard(p){
 return `<details class="photos" id="photos"><summary>${t('Мои фото','My photos')}<span id="photoCount"></span></summary>
 <div style="padding:0 10px 10px">
 <small class="photoScope" id="photoScope"></small>
 <div id="shotBody"></div>
 <div id="otherPhotoZones" class="segments stations"></div>
 <input id="photoFile" type="file" accept="image/jpeg,image/png,image/webp" hidden>
 <button type="button" class="secondary" style="width:100%" id="photoAdd" disabled>${ico('plus',16)}${t('Добавить фото','Add photo')}</button>
 <div role="status" id="photoStatus" class="photoScope"></div>
 ${note(t('JPEG, PNG или WebP до 16 МБ и 48 Мп. Сохраняется копия до 1600 пикселей без метаданных.','JPEG, PNG or WebP up to 16 MB and 48 MP. A copy up to 1600 pixels is saved without metadata.'))}
 ${note(photoPrivacy())}</div></details>`;
}
function disablePhotoCard(card){
 card.querySelector('#photoAdd').disabled=true;
 card.querySelector('#photoFile').disabled=true;
 card.querySelector('#photoStatus').textContent=photoUnavailable();
 card.querySelector('#shotBody').replaceChildren();
 card.querySelector('#otherPhotoZones').replaceChildren();
 card.querySelector('#photoCount').textContent='';
}
function refreshPhotoCard(p,card){
 const zone=photoZone(),all=captures[p.id]?.length||0,here=zonePhotos(p.id,zone).length;
 card.querySelector('#photoCount').textContent=String(all);
 card.querySelector('#photoScope').textContent=localized(zones[zone])+' · '+(here||t('Фото пока нет','No photos yet'));
 card.querySelector('#otherPhotoZones').innerHTML=(profiles[p.id]?.layout||[]).map((a,i)=>{
  const count=zonePhotos(p.id,a.key).length;
  return count&&zone!==a.key?btn('floor:'+i,null,localized(zones[a.key])+' · '+count,'secondary'):'';
 }).join('');
 card.querySelector('#photoAdd').disabled=photoBusy;
}
async function changePhoto(card,p,key,file){
 if(photoBusy||!photoDB||card!==$('photos'))return;
 photoBusy=true;
 const status=card.querySelector('#photoStatus');
 const deleting=!file;
 status.textContent=deleting?t('Удаление…','Deleting…'):t('Сохранение…','Saving…');
 card.querySelector('#photoAdd').disabled=true;
 card.querySelectorAll('#shotBody button').forEach(el=>el.disabled=true);
 let decoding=!deleting;
 try{
  const jpeg=deleting?null:await localJPEG(file);
  decoding=false;
  // Refresh the index in the same transaction. An aborted write leaves it intact.
  const keys=await photoTransaction('readwrite',store=>{
   if(deleting)store.delete(key);else store.add(jpeg,key);
   return store.getAllKeys();
  });
  setPhotoIndex(keys);
  status.textContent=deleting?t('Фото удалено.','Photo deleted.'):t('Фото сохранено в браузере.','Photo saved in this browser.');
 }catch{
  status.textContent=decoding?t('Не удалось прочитать фото. Выберите JPEG, PNG или WebP до 16 МБ и 48 Мп.','Cannot read the photo. Choose a JPEG, PNG or WebP up to 16 MB and 48 MP.'):
   deleting?t('Не удалось удалить фото.','Could not delete the photo.'):t('Фото не сохранено. Проверьте свободное место и доступ к хранилищу.','Photo not saved. Check free space and site storage permissions.');
 }finally{
  photoBusy=false;
  const current=$('photos');
  if(current&&photoDB&&viewing){
   refreshPhotoCard(viewing,current);
   if(current.open)showCapture(viewing,current===card&&!deleting?zonePhotos(p.id,key[1]).length-1:0);
   if(current===card)card.querySelector('#photoAdd').focus({preventScroll:true});
  }
 }
}
async function showCapture(p,i){
 const host=$('shotBody');
 if(!host||p?.id!==viewing?.id||!photoDB||photoBusy)return;
 const zone=photoZone(),list=zonePhotos(p.id,zone);
 const focusAt=[...host.querySelectorAll('button[data-a^="still:"]')].indexOf(document.activeElement);
 host.replaceChildren();
 if(!list.length)return;
 const n=clamp(i,0,list.length-1),key=list[n];
 const labelText=t('Фото','Photo')+' '+(n+1)+' / '+list.length+' · '+localized(zones[zone]);
 host.innerHTML=`<div class="split">${list.length>1?btn('still:'+((n+list.length-1)%list.length),null,'‹','secondary','aria-label="'+t('Предыдущее фото','Previous photo')+'"'):''}
 <small aria-live="polite">${labelText}</small>
 ${list.length>1?btn('still:'+((n+1)%list.length),null,'›','secondary','aria-label="'+t('Следующее фото','Next photo')+'"'):''}</div>
 <button type="button" class="photoFrame" style="display:block;width:100%;aspect-ratio:auto;padding:0;margin:6px 0" aria-label="${t('Увеличить фото','Enlarge photo')}" aria-pressed="false" disabled></button>
 <button type="button" class="link" id="photoRemove">${ico('trash',15)}${t('Удалить фото','Delete photo')}</button>
 <div id="photoPrompt" hidden>${note(t('Удалить это фото из браузера для всех прохождений?','Delete this photo from the browser for all playthroughs?'))}
 <div class="split"><button type="button" class="secondary" id="photoCancel">${t('Отмена','Cancel')}</button>
 <button type="button" class="secondary" id="photoConfirm">${t('Удалить','Delete')}</button></div></div>`;
 const frame=host.querySelector('.photoFrame'),card=host.closest('details');
 if(focusAt>=0)host.querySelectorAll('button[data-a^="still:"]')[focusAt]?.focus({preventScroll:true});
 const remove=host.querySelector('#photoRemove'),prompt=host.querySelector('#photoPrompt'),cancel=host.querySelector('#photoCancel');
 remove.onclick=()=>{remove.hidden=true;prompt.hidden=false;cancel.focus()};
 cancel.onclick=()=>{prompt.hidden=true;remove.hidden=false;remove.focus()};
 host.querySelector('#photoConfirm').onclick=()=>changePhoto(card,p,key);
 try{
  const jpeg=await photoTransaction('readonly',store=>store.get(key));
  if(!frame.isConnected)return;
  if(!(jpeg instanceof Blob)||jpeg.type!=='image/jpeg')throw Error('Invalid photo');
  const img=new Image(),url=URL.createObjectURL(jpeg);
  img.alt=labelText;img.style.height='auto';
  img.onload=()=>{URL.revokeObjectURL(url);frame.disabled=false};
  img.onerror=()=>{URL.revokeObjectURL(url);frame.textContent=t('Не удалось показать фото.','Cannot display photo.')};
  frame.append(img);img.src=url;
  frame.onclick=()=>{
   const large=frame.getAttribute('aria-pressed')!=='true';
   frame.setAttribute('aria-pressed',String(large));
   frame.setAttribute('aria-label',large?t('Уменьшить фото','Shrink photo'):t('Увеличить фото','Enlarge photo'));
   frame.style.overflow=large?'auto':'';frame.style.maxHeight=large?'60vh':'';
   img.style.width=large?'auto':'';img.style.maxWidth=large?'none':'';
   img.style.maxHeight=large?'none':'';img.style.cursor=large?'zoom-out':'zoom-in';
  };
 }catch{
  frame.textContent=t('Фото недоступно. Откройте карту заново.','Photo unavailable. Reopen the map.');
 }
}
async function enablePhotos(p){
 const card=$('photos');if(!card)return;
 const ready=await photoReady;
 if($('photos')!==card)return;
 if(!ready||!photoDB)return disablePhotoCard(card);
 refreshPhotoCard(p,card);
 const file=card.querySelector('#photoFile');
 card.querySelector('#photoAdd').onclick=()=>file.click();
 file.onchange=()=>{
  const selected=file.files[0];file.value='';
  if(selected&&card===$('photos'))changePhoto(card,p,[p.id,photoZone(),Date.now(),runId()],selected);
 };
 card.ontoggle=()=>{
  if(card.open)showCapture(p,0);else card.querySelector('#shotBody').replaceChildren();
 };
 if(card.open)showCapture(p,0);
}
function photographControls(){
 return title(t('Мои фото','My photos'))+note(photoPrivacy())+
 note(t('Добавляйте снимки в карточке здания на нужном этаже. При очистке данных сайта фотографии удаляются.','Add photos on the relevant floor of a building card. Clearing site data removes them.'));
}

