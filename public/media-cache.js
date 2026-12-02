/* Public media only. A new asset revision discards only BYRO-owned media caches. */
const CACHE='byro-public-media-__ASSET_REV__';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('byro-public-media-')&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
const eligible=url=>url.origin===self.location.origin&&url.pathname.startsWith('/assets/')&&/\.(webp|svg|woff2)$/.test(url.pathname);
async function media(request){
 let cache;try{cache=await caches.open(CACHE);const saved=await cache.match(request);if(saved)return saved;}catch{}
 const response=await fetch(request);
 if(cache&&response.ok)try{await cache.put(request,response.clone());}catch{}
 return response;
}
self.addEventListener('fetch',event=>{
 const request=event.request;if(request.method!=='GET'||request.headers.has('range')||!eligible(new URL(request.url)))return;
 event.respondWith(media(request));
});
self.addEventListener('message',event=>{
 if(event.data?.type!=='byro-warm-media')return;
 const urls=[...new Set(event.data.urls||[])].filter(value=>{try{return eligible(new URL(value,self.location.origin));}catch{return false;}}).slice(0,12);
 // Reuse the browser's already downloaded responses, without revalidating their stale HTTP TTL.
 event.waitUntil(Promise.allSettled(urls.map(async value=>{
  const url=new URL(value,self.location.origin).href,cache=await caches.open(CACHE);
  if(await cache.match(url))return;
  const response=await fetch(url,{cache:'force-cache'});if(response.ok)await cache.put(url,response);
 })));
});
