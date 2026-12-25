'use strict';
// Authentic screenshots. Web requests are opt-in. The portable copy also accepts an offline gallery.
const captures={
 l181:[["https://media.invisioncic.com/g266965/monthly_2018_10/5bb972a0a3e1b_viewofthelarder.png.f2274d0697f9e234504202de610d41f9.png","https://hinterlandforums.com/forums/topic/21368-setting-up-shop-at-camp-office/","Hinterland Forums","Вид сверху","From upstairs"],["https://media.invisioncic.com/g266965/monthly_2025_10/IMG_8680.jpeg.221f1d41d3eaa0b16be3ee8e7056ae9c.jpeg","https://hinterlandforums.com/forums/topic/47617-520-days-in-home-at-the-mystery-lake-cabin/","Hinterland Forums","Первый этаж","Ground floor"],["https://d1lss44hh2trtw.cloudfront.net/assets/article/2020/05/19/the-long-dark-fearless-navigator-update_feature.jpg","https://softpoo.weebly.com/blog/how-to-update-map-in-the-long-dark","Shacknews","У озера","By the lake"],["https://steamuserimages-a.akamaihd.net/ugc/89343955956261625/27C553CB04794EFDE16C2C9CF5144360F541987E/","https://steamcommunity.com/sharedfiles/filedetails/?id=826476326","Steam Community","Крыльцо","Porch"],["https://media.invisioncic.com/g266965/monthly_2018_10/5bb96c3f6b478_campoffice%2832%29.thumb.png.f4d36d7b550db5a255b0354c92b487f1.png","https://hinterlandforums.com/forums/topic/21368-setting-up-shop-at-camp-office/","Hinterland Forums","Наверху","Upstairs"]],
 l130:[["https://media.invisioncic.com/g266965/monthly_2019_06/screen_758a39cb-74cc-412f-8635-0ebdabc36fc0_hi.png.0c7f97845a373a88784994b94698d87b.png","https://hinterlandforums.com/forums/topic/23168-battery/","Hinterland Forums","Въезд","Approach"]],
 l192:[["https://media.invisioncic.com/g266965/monthly_2015_07/trapper-01.jpg.f80cd3c7e553427b35dee5ee25ec5a1d.jpg","https://hinterlandforums.com/forums/topic/5854-hole-outside-trappers-homestead/","Hinterland Forums","У дома","Exterior"],["https://media.invisioncic.com/g266965/monthly_2017_09/screen_a0e1fc05-0006-4808-8ac9-82ab027c9c10_hi.png.45c212e02974f7ad6d42b6b89b3754a2.png","https://hinterlandforums.com/forums/topic/17298-trappers-cabin-fever-500-days-stalker-mode/","Hinterland Forums","Верстак и сейф","Workbench and safe"]],
 l196:[["https://media.invisioncic.com/g266965/monthly_2015_07/trapper-01.jpg.f80cd3c7e553427b35dee5ee25ec5a1d.jpg","https://hinterlandforums.com/forums/topic/5854-hole-outside-trappers-homestead/","Hinterland Forums","У хижины","Exterior"],["https://media.invisioncic.com/g266965/monthly_2017_09/screen_a0e1fc05-0006-4808-8ac9-82ab027c9c10_hi.png.45c212e02974f7ad6d42b6b89b3754a2.png","https://hinterlandforums.com/forums/topic/17298-trappers-cabin-fever-500-days-stalker-mode/","Hinterland Forums","Верстак и сейф","Workbench and safe"]],
 l118:[["https://steamuserimages-a.akamaihd.net/ugc/844841864859719292/3CF711875E2A45162DE6074AC3CC926F37E82F87/","https://steamcommunity.com/sharedfiles/filedetails/?id=1103704788","Steam Community","Вход","Entrance"],["https://castlepeak.ru/castlecellar/uploads/Zdanie-s-kljuchem.jpg","https://castlepeak.ru/guides/the-long-dark/kak-otkryt-bank-254/","CastlePeak","Банк с улицы","Street view"]],
 l166:[["https://media.invisioncic.com/g266965/monthly_2021_09/screen_7eb116d4-5c7f-4e44-9339-87aa5fae8f16_hi.png.a254563468042ee8369fa9ef95055c79.png","https://hinterlandforums.com/forums/topic/40333-where-iswas-carter-hydro-dams-reservoir/","Hinterland Forums","Плотина","Dam"],["https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/305620/ss_adc8044af21a0496d3f454762213f6acfa05d24e.1920x1080.jpg?t=1740091378","https://store.steampowered.com/app/305620/The_Long_Dark/","Hinterland Studio · Steam","Машинный зал","Turbine hall"],["https://media.invisioncic.com/g266965/monthly_2018_12/screen_d2d61177-8e80-49cd-80e3-28537bcc0749_hi.thumb.png.f705f28052afefe85d84411da1c27af2.png","https://hinterlandforums.com/forums/topic/21894-carter-hydro-and-environs-questions-about-how-dams-work/","Hinterland Forums","Коридор","Passage"]],
 l229:[["https://media.invisioncic.com/g266965/monthly_2019_12/screen_a97cbf80-1c9c-4c17-8dd1-79a538f6120a_hi.png.229c4988cacb9ffbe8c510131ea586b7.png","https://hinterlandforums.com/forums/topic/36024-bleak-inlet-the-locked-workshop-at-the-cannery-pier/","Hinterland Forums","Вид на завод","Cannery"]],
 l288:[["https://images.steamusercontent.com/ugc/314494334753997211/B7E7338703E8A3F9500596B7B782D0C46891D571/?ima=fit&imcolor=%23000000&imh=640&impolicy=Letterbox&imw=1024&letterbox=true","https://steamcommunity.com/sharedfiles/filedetails/?id=630567056","Steam Community","У озера","By the lake"]],
 l324:[["https://images.steamusercontent.com/ugc/112983518037795963/C6B8F45736EEE4A82C8630912015DA290678E331/?ima=fit&imcolor=%23000000&imh=576&impolicy=Letterbox&imw=1024&letterbox=true","https://steamcommunity.com/sharedfiles/filedetails/?id=805135199","Steam Community","Вид на ферму","Farmstead"],["https://media.invisioncic.com/g266965/monthly_2021_11/screen_902c23d8-0465-40de-8766-5b2c35861c25_hi.png.00ef175cf1bdc8ee428a67bf318c5f9c.png","https://hinterlandforums.com/forums/topic/37491-pleasant-valley-farmstead-something-is-wrong/","Hinterland Forums","Кухня","Kitchen"]],
 l390:[["https://unmappedworlds.com/assets/images/the-long-dark-desolation-point-processing-plant.jpg","https://unmappedworlds.com/posts/the-long-dark-interloper-death-march/","Unmapped Worlds","Внутри цеха","Inside the plant"]],
 l394:[["https://media.invisioncic.com/g266965/monthly_2020_12/screen_d418029a-567a-4c66-9923-497785b50fe0_hi.png.0ee620d34aa64c8f3e7ede9222e255f2.png","https://hinterlandforums.com/forums/topic/38690-the-rikendid-something-escape/","Hinterland Forums","Судно","Ship"]],
 l152:[["https://media.invisioncic.com/g266965/monthly_2021_11/1698841667_reclusivefallsenterance.png.d18162cb2fad988dc3ac24d961fd235c.png","https://hinterlandforums.com/forums/topic/40747-hrv-ice-cave-illumination-project-ii/","Hinterland Forums","Вход за водопадом","Cave entrance"]],
 l110:[["https://i0.wp.com/cliqist.com/wp-content/uploads/2017/02/TheLongDark_6.jpg?ssl=1&w=1918","https://cliqist.com/2017/02/27/surviving-long-darks-forlorn-muskeg/","Cliqist","Снаружи","Outside"]],
 l22:[["https://www.thelongdark.com/img/tld-tftft-part5-003-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Дом снаружи","Exterior"],["https://www.thelongdark.com/img/tld-tftft-part5-007-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Внутри","Inside"]],
 l5:[["https://www.thelongdark.com/img/tld-tftft-part5-006-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Станция","Station"],["https://www.thelongdark.com/img/tld-tftft-part5-005-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Под куполом","Inside the dome"],["https://www.thelongdark.com/img/tld-tftft-part5-004-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Сияние","Aurora"]],
 l21:[["https://www.thelongdark.com/img/tld-tftft-part5-008-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Замёрзший водопад","Frozen waterfall"]],
 l68:[["https://www.thelongdark.com/img/01-TLD_TFTFT_forsaken-airfield-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Башня","Tower"],["https://www.thelongdark.com/img/05-TLD_TFTFT_ControlTowerVista-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Диспетчерская","Control room"]],
 l71:[["https://www.thelongdark.com/img/06-TLD_TFTFT_CamberAviation-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Ангар","Hangar"],["https://www.thelongdark.com/img/07-TLD_TFTFT_HangarInterior-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Внутри","Inside"]],
 l32:[["https://www.thelongdark.com/img/02-tld-tftft-buried-echoes-foggy-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Комплекс","Mine complex"],["https://www.thelongdark.com/img/07-tld-tftft-buried-echoes-mine-access-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Вход","Entrance"],["https://www.thelongdark.com/img/09-tld-tftft-buried-echoes-pov-interior-lantern-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Внутри","Inside"]],
 l338:[["https://images.steamusercontent.com/ugc/1003683443039176861/CADD920B1E4A57E71E5AF8DE37C4014937863C17/","https://steamcommunity.com/sharedfiles/filedetails/?id=2072587986","Steam Community","Вход со стороны улицы","Street entrance"]],
 l165:[["https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/305620/ss_adc8044af21a0496d3f454762213f6acfa05d24e.1920x1080.jpg?t=1740091378","https://store.steampowered.com/app/305620/The_Long_Dark/","Hinterland Studio · Steam","Машинный зал","Turbine hall"],["https://media.invisioncic.com/g266965/monthly_2018_12/screen_d2d61177-8e80-49cd-80e3-28537bcc0749_hi.thumb.png.f705f28052afefe85d84411da1c27af2.png","https://hinterlandforums.com/forums/topic/21894-carter-hydro-and-environs-questions-about-how-dams-work/","Hinterland Forums","Коридор","Passage"]],
 l329:[["https://images.steamusercontent.com/ugc/112983518037795963/C6B8F45736EEE4A82C8630912015DA290678E331/?ima=fit&imcolor=%23000000&imh=576&impolicy=Letterbox&imw=1024&letterbox=true","https://steamcommunity.com/sharedfiles/filedetails/?id=805135199","Steam Community","Вид на ферму","Farmstead"],["https://media.invisioncic.com/g266965/monthly_2021_11/screen_902c23d8-0465-40de-8766-5b2c35861c25_hi.png.00ef175cf1bdc8ee428a67bf318c5f9c.png","https://hinterlandforums.com/forums/topic/37491-pleasant-valley-farmstead-something-is-wrong/","Hinterland Forums","Кухня","Kitchen"]],
 l124:[["https://cdn.mos.cms.futurecdn.net/B4M9kyyMMnYHVCCQsK9rv5.jpg","https://www.pcgamer.com/the-long-dark-story-mode-release-date-set/","PC Gamer","Въезд в город","Town entrance"]],
 l292:[["https://content.invisioncic.com/g266965/monthly_2020_12/20201208214903_1.jpg.2ba0de2cc4952652adf75d51685bef55.jpg","https://hinterlandforums.com/forums/topic/38550-exploring-ash-canyon-thoughtspics/","Hinterland Forums","Технический рюкзак","Technical backpack"]],
 l437:[["https://images.steamusercontent.com/ugc/15019006487694709388/61FB705BA49719C4E672BDD85CDA40C3760BFD90/?ima=fit&imcolor=%23000000&impolicy=Letterbox&imw=1024&letterbox=false","https://steamcommunity.com/app/305620","Steam Community","Периметр","Perimeter"],["https://images.steamusercontent.com/ugc/4119096730515674313/949A2326F40BB49B71CE5115CEB728E154029783/","https://steamcommunity.com/sharedfiles/filedetails/?id=2625595887&l=italian","Steam Community","Двор","Yard"]],
 l187:[["https://images.steamusercontent.com/ugc/831325531948486904/7FADAE08D64E46B400F2E234BA6D24532DE37990/","https://steamcommunity.com/sharedfiles/filedetails/?id=937442672","Steam Community","Развилка · подписи игрока","Junction · player annotations"]],
 l198:[["https://images.steamusercontent.com/ugc/831325531948486904/7FADAE08D64E46B400F2E234BA6D24532DE37990/","https://steamcommunity.com/sharedfiles/filedetails/?id=937442672","Steam Community","Развилка · подписи игрока","Junction · player annotations"]]
};

function photoCard(p){
 const list=captures[p.id];if(!list)return '';
 return `<details id="photos" class="photos"><summary>
 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 6h4l2-3h6l2 3h4q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V7q0-1 1-1Z"/><circle cx="12" cy="13" r="4.25"/></svg>
 ${t('Кадры из игры','Game screenshots')} · ${list.length}<span>${window.offlinePictures?t('Встроено','Included'):'↗'}</span></summary>
 <div id="shotBody"></div></details>`;
}
async function showCapture(p,i){
 const list=captures[p.id],host=$('shotBody');
 if(!host||p.id!==viewing?.id||!list?.[i])return;
 const [url,source,credit,ru,en]=list[i];
 const caption=t(ru,en);
 const link=(target,txt)=>`<a href="${esc(target)}" target="_blank" rel="noopener noreferrer">${esc(txt)} ↗</a>`;
 host.innerHTML=`${list.length>1?'<div class="segments stations">'+list.map((v,j)=>chips('still:'+j,v[lang+3],j===i)).join('')+'</div>':''}
 <div class="photoFrame"><p role="status">${t('Загружаю кадр…','Loading screenshot…')}</p></div>
 <div class="split">${link(source,credit)}${link(url,t('Полный размер','Full size'))}</div>`;
 const frame=host.querySelector('.photoFrame'),status=frame.querySelector('p');
 const picture=new Image();picture.referrerPolicy='no-referrer';picture.alt=label(p)+' · '+caption;
 const lost=()=>{status.textContent=t('Кадр недоступен. Проверьте подключение или откройте источник.','Image unavailable. Check your connection or visit the source.')};
 if(!navigator.onLine&&!window.offlinePictures){
   try{if(!supported()||!(await knownPictures()).has(url)){lost();return}}catch{lost();return}
 }
 picture.onload=()=>{
  const a=document.createElement('button');a.type='button';a.className='shotExpand';
  a.onclick=()=>lightbox(p,i,picture.src,caption);
  a.append(picture);frame.replaceChildren(a);
 };
 picture.onerror=lost;
 picture.src=window.offlinePictures?.[url]||url;
}
function enablePhotos(p){
 const target=$('photos');if(!target)return;
 target.ontoggle=()=>{
  if(target.open&&!target.querySelector('.photoFrame'))showCapture(p,0);
 };
}


// Photos use a separate opt-in cache. A failed image can never cancel the atlas update.
const photoStore='bps-captures:'+new URL('./',location.href).pathname;
const photoURLs=[...new Set(Object.values(captures).flat().map(x=>x[0]))];
let storingPhotos=false;
function photographControls(){
 if(window.offlinePictures)return note('✓ '+t('В файл встроены кадры из игры','Includes game screenshots')+' · '+photoURLs.length);
 if(!supported())return note(t('Для просмотра кадров требуется интернет.','The screenshot gallery needs internet access.'));
 return title(t('Кадры из игры','Game screenshots'))+
 note(t('По желанию сохраните кадры с внешних сайтов. Галерея занимает дополнительное место. Скачивание можно продолжить позже.','Optionally save the screenshots from their original hosts. The gallery uses extra space. You can resume later.'))+
 `<div id="shotStatus" role="status" class="note"></div>${btn('cachePhotos','offline',t('Сохранить кадры','Save screenshots'),'secondary',storingPhotos?'disabled':'')}`;
}
function shotMessage(n,bad=0){
 const target=$('shotStatus');
 if(target)target.textContent=t('На устройстве','On device')+' · '+n+' / '+photoURLs.length+(bad?' · '+t('Недоступно','Unavailable')+' '+bad:'');
 const b=document.querySelector('[data-a="cachePhotos"]');
 if(b){b.disabled=storingPhotos||n===photoURLs.length;b.hidden=n===photoURLs.length}
}
async function knownPictures(){
 const cache=await caches.open(photoStore);
 return new Set((await cache.keys()).map(v=>v.url).filter(u=>photoURLs.includes(u)));
}
async function cachePhotographs(){
 if(!supported()||storingPhotos)return;
 if(!navigator.serviceWorker.controller||!navigator.onLine){$('shotStatus').textContent=t('Дождитесь загрузки карты и проверьте сеть.','Wait for the map download and check your connection.');return}
 storingPhotos=true;
 let saved=0,miss=0;
 try{
  const cache=await caches.open(photoStore),known=await knownPictures();
  const queue=photoURLs.filter(url=>!known.has(url));
  saved=known.size;shotMessage(saved);
  const worker=async()=>{
   while(queue.length){
    const url=queue.shift(),ctl=new AbortController(),timeout=setTimeout(()=>ctl.abort(),16000);
    try{
     const req=new Request(url,{mode:'no-cors',referrerPolicy:'no-referrer',credentials:'omit'});
     const response=await fetch(req,{signal:ctl.signal});
     if(!response.ok&&response.type!=='opaque')throw Error('photo unavailable');
     await cache.put(req,response);
     const shot=new Image();
     shot.referrerPolicy='no-referrer';shot.src=url;
     await Promise.race([shot.decode(),new Promise((_,fail)=>ctl.signal.addEventListener('abort',()=>fail(Error('timeout')),{once:true}))]);
     if(!shot.naturalWidth)throw Error('invalid image');
     saved++;
    }catch{await cache.delete(url);miss++}finally{clearTimeout(timeout)}
    shotMessage(saved,miss);
   }
  };
  await Promise.all([worker(),worker()]);
 }catch{miss=photoURLs.length-saved}finally{storingPhotos=false;shotMessage(saved,miss)}
}

function lightbox(p,i,src,caption){
 const d=document.createElement('dialog');d.className='lightbox';document.body.append(d);
 d.innerHTML=`<div class="split"><strong>${esc(label(p))} · ${esc(caption)}</strong><button type="button" aria-label="${t('Закрыть','Close')}">${ico('close')}</button></div>`;
 const img=new Image();img.referrerPolicy='no-referrer';img.alt=caption;img.src=src;d.append(img);
 d.onclick=e=>{if(e.target===d||e.target.closest('button'))d.close()};
 d.onclose=()=>d.remove();d.showModal();
}
