'use strict';
// Only source-hosted game captures. No remote request until the reader opens a photo.
const captures={
 l181:[["https://media.invisioncic.com/g266965/monthly_2018_10/5bb972a0a3e1b_viewofthelarder.png.f2274d0697f9e234504202de610d41f9.png","https://hinterlandforums.com/forums/topic/21368-setting-up-shop-at-camp-office/","Hinterland Forums","Вид сверху","From upstairs"],["https://media.invisioncic.com/g266965/monthly_2025_10/IMG_8680.jpeg.221f1d41d3eaa0b16be3ee8e7056ae9c.jpeg","https://hinterlandforums.com/forums/topic/47617-520-days-in-home-at-the-mystery-lake-cabin/","Hinterland Forums","Первый этаж","Ground floor"]],
 l130:[["https://media.invisioncic.com/g266965/monthly_2019_06/screen_758a39cb-74cc-412f-8635-0ebdabc36fc0_hi.png.0c7f97845a373a88784994b94698d87b.png","https://hinterlandforums.com/forums/topic/23168-battery/","Hinterland Forums","Въезд","Approach"]],
 l192:[["https://media.invisioncic.com/g266965/monthly_2015_07/trapper-01.jpg.f80cd3c7e553427b35dee5ee25ec5a1d.jpg","https://hinterlandforums.com/forums/topic/5854-hole-outside-trappers-homestead/","Hinterland Forums","У дома","Exterior"]],
 l196:[["https://media.invisioncic.com/g266965/monthly_2015_07/trapper-01.jpg.f80cd3c7e553427b35dee5ee25ec5a1d.jpg","https://hinterlandforums.com/forums/topic/5854-hole-outside-trappers-homestead/","Hinterland Forums","У хижины","Exterior"]],
 l118:[["https://steamuserimages-a.akamaihd.net/ugc/844841864859719292/3CF711875E2A45162DE6074AC3CC926F37E82F87/","https://steamcommunity.com/sharedfiles/filedetails/?id=1103704788","Steam Community","Вход","Entrance"]],
 l166:[["https://media.invisioncic.com/g266965/monthly_2021_09/screen_7eb116d4-5c7f-4e44-9339-87aa5fae8f16_hi.png.a254563468042ee8369fa9ef95055c79.png","https://hinterlandforums.com/forums/topic/40333-where-iswas-carter-hydro-dams-reservoir/","Hinterland Forums","Плотина","Dam"]],
 l229:[["https://media.invisioncic.com/g266965/monthly_2019_12/screen_a97cbf80-1c9c-4c17-8dd1-79a538f6120a_hi.png.229c4988cacb9ffbe8c510131ea586b7.png","https://hinterlandforums.com/forums/topic/36024-bleak-inlet-the-locked-workshop-at-the-cannery-pier/","Hinterland Forums","Вид на завод","Cannery"]],
 l288:[["https://images.steamusercontent.com/ugc/314494334753997211/B7E7338703E8A3F9500596B7B782D0C46891D571/?ima=fit&imcolor=%23000000&imh=640&impolicy=Letterbox&imw=1024&letterbox=true","https://steamcommunity.com/sharedfiles/filedetails/?id=630567056","Steam Community","У озера","By the lake"]],
 l324:[["https://images.steamusercontent.com/ugc/112983518037795963/C6B8F45736EEE4A82C8630912015DA290678E331/?ima=fit&imcolor=%23000000&imh=576&impolicy=Letterbox&imw=1024&letterbox=true","https://steamcommunity.com/sharedfiles/filedetails/?id=805135199","Steam Community","Вид на ферму","Farmstead"]],
 l390:[["https://unmappedworlds.com/assets/images/the-long-dark-desolation-point-processing-plant.jpg","https://unmappedworlds.com/posts/the-long-dark-interloper-death-march/","Unmapped Worlds","Внутри цеха","Inside the plant"]],
 l394:[["https://media.invisioncic.com/g266965/monthly_2020_12/screen_d418029a-567a-4c66-9923-497785b50fe0_hi.png.0ee620d34aa64c8f3e7ede9222e255f2.png","https://hinterlandforums.com/forums/topic/38690-the-rikendid-something-escape/","Hinterland Forums","Судно","Ship"]],
 l152:[["https://media.invisioncic.com/g266965/monthly_2021_11/1698841667_reclusivefallsenterance.png.d18162cb2fad988dc3ac24d961fd235c.png","https://hinterlandforums.com/forums/topic/40747-hrv-ice-cave-illumination-project-ii/","Hinterland Forums","Вход за водопадом","Cave entrance"]],
 l110:[["https://i0.wp.com/cliqist.com/wp-content/uploads/2017/02/TheLongDark_6.jpg?ssl=1&w=1918","https://cliqist.com/2017/02/27/surviving-long-darks-forlorn-muskeg/","Cliqist","Снаружи","Outside"]],
 l22:[["https://www.thelongdark.com/img/tld-tftft-part5-003-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Дом снаружи","Exterior"],["https://www.thelongdark.com/img/tld-tftft-part5-007-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Внутри","Inside"]],
 l5:[["https://www.thelongdark.com/img/tld-tftft-part5-006-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Станция","Station"],["https://www.thelongdark.com/img/tld-tftft-part5-005-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Под куполом","Inside the dome"],["https://www.thelongdark.com/img/tld-tftft-part5-004-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Сияние","Aurora"]],
 l21:[["https://www.thelongdark.com/img/tld-tftft-part5-008-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Замёрзший водопад","Frozen waterfall"]],
 l68:[["https://www.thelongdark.com/img/01-TLD_TFTFT_forsaken-airfield-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Башня","Tower"],["https://www.thelongdark.com/img/05-TLD_TFTFT_ControlTowerVista-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Диспетчерская","Control room"]],
 l71:[["https://www.thelongdark.com/img/06-TLD_TFTFT_CamberAviation-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Ангар","Hangar"],["https://www.thelongdark.com/img/07-TLD_TFTFT_HangarInterior-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Внутри","Inside"]],
 l32:[["https://www.thelongdark.com/img/02-tld-tftft-buried-echoes-foggy-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Комплекс","Mine complex"],["https://www.thelongdark.com/img/07-tld-tftft-buried-echoes-mine-access-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Вход","Entrance"],["https://www.thelongdark.com/img/09-tld-tftft-buried-echoes-pov-interior-lantern-comp.jpg","https://www.thelongdark.com/expansion/","Hinterland Studio","Внутри","Inside"]]
};

function photoCard(p){
 const list=captures[p.id];if(!list)return '';
 return `<details id="photos" class="photos"><summary>
 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 6h4l2-3h6l2 3h4q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V7q0-1 1-1Z"/><circle cx="12" cy="13" r="4.25"/></svg>
 ${t('Кадры из игры','Game screenshots')} · ${list.length}<span>${t('Онлайн','Online')}</span></summary>
 <div id="shotBody"></div></details>`;
}
function showCapture(p,i){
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
 if(!navigator.onLine){lost();return}
 picture.onload=()=>{
  const a=document.createElement('a');a.target='_blank';a.rel='noopener noreferrer';a.href=url;
  a.append(picture);frame.replaceChildren(a);
 };
 picture.onerror=lost;
 picture.src=url;
}
function enablePhotos(p){
 const target=$('photos');if(!target)return;
 target.ontoggle=()=>{
  if(target.open&&!target.querySelector('.photoFrame'))showCapture(p,0);
 };
}

