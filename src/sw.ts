/// <reference lib="webworker" />
import {precacheAndRoute,cleanupOutdatedCaches,createHandlerBoundToURL} from 'workbox-precaching';
import {registerRoute,NavigationRoute} from 'workbox-routing';
import {CacheFirst,StaleWhileRevalidate} from 'workbox-strategies';
import {ExpirationPlugin} from 'workbox-expiration';
import {CacheableResponsePlugin} from 'workbox-cacheable-response';
declare const self:ServiceWorkerGlobalScope & {__WB_MANIFEST:Array<{url:string;revision:string|null}>};
const base=new URL(self.registration.scope).pathname;
const same=(url:URL)=>url.origin===self.location.origin;
precacheAndRoute(self.__WB_MANIFEST);
cleanupOutdatedCaches();
// Warm the first manifest even if the initial page fetch preceded worker control.
self.addEventListener('install',event=>{event.waitUntil((async()=>{try{const url=new URL(base+'stickers/manifest.json',self.location.origin).href;const response=await fetch(url);if(response.ok)await (await caches.open('maoui-manifest-v1')).put(url,response);}catch{/* Existing cached shell remains usable. */}})())});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim())});
registerRoute(({url})=>same(url)&&url.pathname===base+'stickers/manifest.json',new StaleWhileRevalidate({cacheName:'maoui-manifest-v1',plugins:[new CacheableResponsePlugin({statuses:[200]})]}));
registerRoute(({url})=>same(url)&&url.pathname.startsWith(base+'stickers/')&&/\.(webp|png|gif|jpe?g|svg)$/i.test(url.pathname),new CacheFirst({cacheName:'maoui-stickers-v1',plugins:[new CacheableResponsePlugin({statuses:[200]}),new ExpirationPlugin({maxEntries:300,maxAgeSeconds:30*86400,purgeOnQuotaError:true})]}));
registerRoute(({url})=>same(url)&&url.pathname.startsWith(base+'stickers/')&&/\.(zip|wastickers)$/i.test(url.pathname),new CacheFirst({cacheName:'maoui-downloads-v1',plugins:[new CacheableResponsePlugin({statuses:[200]}),new ExpirationPlugin({maxEntries:40,maxAgeSeconds:30*86400,purgeOnQuotaError:true})]}));
registerRoute(({url})=>same(url)&&url.pathname===base+'share-target',async({request})=>{try{const form=await request.formData();const file=form.get('image');if(!(file instanceof File)||!file.size||file.size>30*1024*1024||(!file.type.startsWith('image/')&&!/\.(heic|heif)$/i.test(file.name)))throw Error('Invalid image');const cache=await caches.open('maoui-share-inbox-v1');await cache.put(new URL(base+'shared-image',self.location.origin).href,new Response(file,{headers:{'Content-Type':file.type||'application/octet-stream'}}));return Response.redirect(new URL(base+'#/maker',self.location.origin).href,303);}catch{return Response.redirect(new URL(base+'?share=error#/maker',self.location.origin).href,303);}},'POST');
registerRoute(new NavigationRoute(createHandlerBoundToURL(base+'index.html'),{denylist:[/\/share-target$/]}));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')void self.skipWaiting()});
