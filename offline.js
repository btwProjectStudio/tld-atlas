'use strict';
const localMode=!!window.portable||!/^https?:$/.test(location.protocol);
let offlineReady=localMode,registration=null,progress=null;
const supported=()=>!localMode&&'serviceWorker' in navigator&&'caches' in window&&isSecureContext;
const cacheName=()=> 'bps-tld:'+new URL('./',location.href).pathname+':'+PACK.tag;
let checking=supported();
const sizeMb=()=> (PACK.bytes/1048576).toFixed(1)+t(' МБ',' MB');
function offlineStatus(){
 if(localMode)return ['check',t('Локально','Local file')];
 if(progress!==null)return ['offline',progress+'%'];
 if(checking)return ['offline',t('Проверка…','Checking…')];
 return offlineReady?['check',t('Без сети','Offline ready')]:['offline',t('Скачать','Offline')];
}
function offlineDialog(){
 let instructions;
 if(localMode)instructions=t('Карта открыта с устройства. Подключение для просмотра не требуется.','You opened a local copy. No network connection is required to view it.');
 else if(!supported())instructions=t('Для сохранения нужен браузер с поддержкой автономного режима и защищённое соединение.','Offline downloads require a compatible browser and a secure connection.');
 else instructions=t('На iPhone сначала откройте карту в Safari, выберите «Поделиться» и «На экран Домой». На Android установите карту из меню браузера. Затем запустите её с иконки и дождитесь отметки «Без сети».','On iPhone, open in Safari and use Share, then Add to Home Screen. On Android, install from the browser menu. Open from the icon and wait for Offline ready.');
 dialog(t('Карта без интернета','Offline map'),
 note(instructions)+
 (supported()?note(t('Полная копия включает 22 региона и все символы. Не закрывайте карту до окончания загрузки. Браузер может очистить хранилище при нехватке места.','The full copy includes 22 regions and all symbols. Keep the map open while downloading. The browser may clear storage when space is low.'))+
 (offlineReady?note('✓ '+t('Все регионы сохранены на устройстве.','All regions saved on this device.')):btn('download','offline',progress===null?t('Сохранить','Download')+' · '+sizeMb():progress+'%','accent',progress===null?'':'disabled')):'')+
 photographControls()+note(t('Чтобы перенести свои метки, используйте экспорт в журнале.','Use journal export to transfer your pins.')));
 if($('shotStatus'))knownPictures().then(set=>shotMessage(set.size)).catch(()=>shotMessage(0));
}
async function checkCache(){
 const cache=await caches.open(cacheName()),keys=new Set((await cache.keys()).map(x=>x.url));
 return PACK.files.every(f=>keys.has(new URL(f,location.href).href));
}
if(supported()&&navigator.serviceWorker.controller){
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
   const btn=document.createElement('button');btn.className='warn';
   btn.textContent=t('Новая версия готова · обновить','Update ready · reload');
   btn.onclick=()=>location.reload();$('view').append(btn);
 },{once:true});
}
async function startOffline(){
 if(!supported())return;
 try{
  const existing=await navigator.serviceWorker.getRegistration('./');
  if(existing?.active&&existing.scope===new URL('./',location.href).href){
   registration=existing;offlineReady=await checkCache();checking=false;header();
   if(!navigator.onLine)return;
  }
  registration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
  await navigator.serviceWorker.ready;
  offlineReady=await checkCache();
 }catch{if(!registration?.active)registration=null}finally{checking=false;header()}
}
async function cacheAll(){
 if(progress!==null||!supported())return;
 $('dialog').close();progress=0;header();
 let failed=false;
 try{
  if(!registration)await startOffline();
  if(!registration)throw Error();
  await navigator.serviceWorker.ready;
  const cache=await caches.open(cacheName()), keys=new Set((await cache.keys()).map(x=>x.url));
  let pos=0,finished=0;
  async function fetchNext(){
   while(!failed&&pos<PACK.files.length){
    const file=PACK.files[pos++],url=new URL(file,location.href);
    if(!keys.has(url.href)){
     try{
      const data=await fetch(url,{cache:'reload'});
      if(!data.ok||data.redirected||(!file.endsWith('.html')&&data.headers.get('content-type')?.includes('text/html')))throw Error();
      await cache.put(url.href,data);
     }catch{failed=true;return}
    }
    const percent=Math.round(100*(++finished)/PACK.files.length);
    if(progress!==percent){progress=percent;header()}
   }
  }
  await Promise.all(Array.from({length:5},fetchNext));
  if(failed||!(await checkCache()))throw Error();
  offlineReady=true;frame();
  toast(t('Все регионы доступны без сети','All regions available offline'));
 }catch{
  toast(t('Загрузка прервана. Нажмите «Скачать», чтобы продолжить.','Download interrupted. Press Offline to resume.'),5500);
 }finally{progress=null;header()}
}
