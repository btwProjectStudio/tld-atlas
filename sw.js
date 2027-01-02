// BPS MAPS 2027 v4.0beta — scoped, opt-in offline reader.
'use strict';
const base=new URL('./',self.location.href);
if(self.registration.scope!==base.href)throw Error('Unexpected map scope');
const tag='6831f8023e2b0951-brand2';
const name='bps-tld:'+base.pathname+':'+tag;
const home=new URL('index.html',base).href;
const scripts=new Set(["assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-01.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-02.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-03.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-04.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-05.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-06.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-07.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-08.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-09.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-10.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-11.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-12.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-13.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-14.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-15.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-16.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-17.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-18.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-19.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-20.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-21.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-22.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-23.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-24.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-25.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-26.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-27.js","assets/BPS-MAPS-2027-v4.0beta-6831f8023e2b0951-28.js"]);

self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));

// Only the download button in offline.js writes to Cache Storage.
// Let a connected browser see map updates. Offline, all deep links use
// the same HTML, with the originally requested URL still in the address bar.
async function navigate(request){
 try{
  return await fetch(request,{cache:'no-cache'});
 }catch(error){
  const copy=await caches.match(home,{cacheName:name});
  if(copy)return copy;
  throw error;
 }
}
async function script(request){
 const copy=await caches.match(request.url,{cacheName:name});
 return copy || fetch(request);
}
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||request.headers.has('Range'))return;
 const url=new URL(request.url);
 if(url.origin!==base.origin||!url.pathname.startsWith(base.pathname))return;
 const file=url.pathname.slice(base.pathname.length);
 if(request.mode==='navigate'&&(file===''||file==='index.html')){
  event.respondWith(navigate(request));
 }else if(request.destination==='script'&&!url.search&&scripts.has(file)){
  // Reload can mark parser requests as "reload" too. The download button
  // uses fetch() (an empty destination), so it still goes to the network.
  event.respondWith(script(request));
 }
});
