/* 先讀裝置裡存好的檔案；網頁本身有網路時會順便更新 */
const C='pitch-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('pitch-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||q.cache==='no-store')return;
 if(q.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C),home=new URL('./',self.registration.scope).href;const net=fetch(q,{cache:'no-store'}).then(async r=>{if(r.ok)await c.put(home,r.clone());return r});net.catch(()=>{});const old=await c.match(home);if(!old)return net;return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(r=>setTimeout(()=>r(old),2500))])})());return}
 e.respondWith((async()=>{const c=await caches.open(C);return await c.match(u.origin+u.pathname)||fetch(q)})())});
