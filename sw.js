/* العمل دون إنترنت. القاعدة: الجديد من الشبكة أولًا، فإن غابت أو أبطأت فالمحفوظ.
   فلا يلزم تغيير شيء هنا عند تحديث الموقع. */
const C='sarih-10';
const CORE=['/','/about/','/reading/','/taht-al-raghwa/','/taht-al-raghwa/map/','/taht-al-raghwa/mukhtasar/','/taht-al-raghwa/pillars/','/taht-al-raghwa/churnings/','/taht-al-raghwa/matn/','/en/','/en/about/','/en/reading/','/en/taht-al-raghwa/','/en/taht-al-raghwa/map/','/en/taht-al-raghwa/mukhtasar/','/en/taht-al-raghwa/pillars/','/en/taht-al-raghwa/churnings/','/en/taht-al-raghwa/matn/','/assets/site.css','/assets/site.js','/assets/app.js','/assets/map.js','/data/taht-al-raghwa.js','/data/taht-al-raghwa.en.js','/assets/qr-map.svg','/assets/qr-map-en.svg','/assets/qr-mukhtasar.svg','/assets/qr-mukhtasar-en.svg','/assets/qr-matn.svg','/assets/qr-dalil.svg','/assets/qr-dalil-en.svg',
'/kadhaba-batn-akhik/','/kadhaba-batn-akhik/map/','/kadhaba-batn-akhik/mukhtasar/','/en/kadhaba-batn-akhik/','/en/kadhaba-batn-akhik/map/','/en/kadhaba-batn-akhik/mukhtasar/','/data/kadhaba-batn-akhik.js','/data/kadhaba-batn-akhik.en.js','/assets/qr-kadhaba-batn-akhik-guide.svg','/assets/qr-kadhaba-batn-akhik-guide-en.svg','/assets/qr-kadhaba-batn-akhik-map.svg','/assets/qr-kadhaba-batn-akhik-map-en.svg','/assets/qr-kadhaba-batn-akhik-short.svg','/assets/qr-kadhaba-batn-akhik-short-en.svg','/sumu-li-ruyatih/','/sumu-li-ruyatih/map/','/sumu-li-ruyatih/mukhtasar/','/en/sumu-li-ruyatih/','/en/sumu-li-ruyatih/map/','/en/sumu-li-ruyatih/mukhtasar/','/data/sumu-li-ruyatih.js','/data/sumu-li-ruyatih.en.js','/assets/qr-sumu-li-ruyatih-guide.svg','/assets/qr-sumu-li-ruyatih-guide-en.svg','/assets/qr-sumu-li-ruyatih-map.svg','/assets/qr-sumu-li-ruyatih-map-en.svg','/assets/qr-sumu-li-ruyatih-short.svg','/assets/qr-sumu-li-ruyatih-short-en.svg',
'/assets/fonts/amiri-regular.woff2','/assets/fonts/amiri-bold.woff2','/assets/fonts/amiri-quran.woff2','/assets/icon.svg','/assets/icon-192.png','/manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(CORE.map(u=>c.add(new Request(u,{cache:'no-cache'}))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sarih-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin||q.headers.has('range')||/\.(mp4|webm|mp3|m4a|pdf|zip)$/i.test(u.pathname))return;
  const hit=()=>caches.open(C).then(c=>c.match(q,{ignoreSearch:true}));
  const net=fetch(q.mode==='navigate'?q:new Request(q,{cache:'no-cache'})).then(r=>{if(r.status===200&&!r.redirected){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r});
  if(/\.woff2$/.test(u.pathname)){net.catch(()=>{});e.respondWith(hit().then(r=>r||net));return}
  const slow=new Promise(ok=>setTimeout(ok,3000)).then(hit);
  e.respondWith(Promise.race([net,slow.then(r=>r||net)]).catch(()=>hit().then(r=>r||(q.mode==='navigate'?Response.redirect('/'):Response.error()))));
});
