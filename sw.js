/* 離線快取：只快取本站自己的檔案，外部網站不快取。
   更新網頁後把 VERSION 改一個新值，使用者下次開啟就會自動換新。
   快取名稱以 tenchi- 開頭，只清自己的舊快取，不會動到其他攻略。 */
const VERSION = 'tenchi-v2026-12-11-8';
const FILES = ['./','index.html','app.js','data.js','data-ref.js','tenchi.css','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('tenchi-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* 有網路時先抓最新版並更新快取；離線時才用快取 */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
