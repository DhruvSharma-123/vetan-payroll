'use strict';
const scope = self.registration.scope;
const prefix = 'vetan-pwa:'+scope+':';
const cacheName = prefix+'90c46ee5ed801bb9';
const shell = new URL('index.html',scope).href;
const assets = ['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png','favicon.png'];
const addresses = assets.map(s=>new URL(s,scope).href);
self.addEventListener('install', event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  await cache.addAll(addresses.map(addr=>new Request(addr,{cache:'reload',credentials:'omit',redirect:'error'})));
 })())
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)));
  await self.clients.claim()
 })())
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 url.search='';url.hash='';
 const addr=url.href===scope?shell:url.href;
 if(!addresses.includes(addr))return;
 event.respondWith((async()=>{
  const saved=await caches.match(addr,{cacheName});
  if(saved)return saved;
  return fetch(req)
 })())
});
self.addEventListener('message',event=>{
 if(event.data==='ready-check'&&event.ports[0]){
  event.waitUntil(caches.match(shell,{cacheName}).then(r=>event.ports[0].postMessage(!!r)))
 }
});
