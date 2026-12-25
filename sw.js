'use strict';
importScripts('./build.js');
const root=self.registration.scope;
const prefix='bps-tld:'+new URL(root).pathname+':',store=prefix+PACK.tag;
const files=new Set(PACK.files.map(p=>new URL(p,root).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(store);
 await cache.addAll(PACK.files.map(p=>new Request(new URL(p,root).href,{cache:'reload'})));
 const manifest=await cache.match(new URL('build.js',root).href);
 if(!manifest||!(await manifest.text()).includes(PACK.tag))throw new Error('incomplete deployment');
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key!==store&&key.startsWith(prefix))await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method==='GET'&&req.destination==='image'&&u.origin!==self.location.origin){
  event.respondWith((async()=>{
   const saved=await caches.match(req,{cacheName:'bps-captures:'+new URL(root).pathname});
   return saved||fetch(req);
  })());
  return;
 }
 if(req.method!=='GET'||!req.url.startsWith(root))return;
 u.search='';u.hash='';
 const url=u.href===root?root+'index.html':u.href;
 if(!files.has(url))return;
 event.respondWith((async()=>{
  const cache=await caches.open(store),cached=await cache.match(url);
  if(cached)return cached;
  return fetch(req);
 })());
});
