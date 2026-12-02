const CACHE = 'mishkat-shell-v1';
self.addEventListener('install', event => { self.skipWaiting(); });
self.addEventListener('activate', event => { event.waitUntil((async () => { const keys = await caches.keys(); await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))); await self.clients.claim(); })()); });
// Online-first: لا نخزّن بيانات الطلاب أو استجابات الذكاء الاصطناعي.
self.addEventListener('fetch', event => { if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return; event.respondWith(fetch(event.request).catch(() => new Response('الاتصال بالإنترنت مطلوب لتشغيل هذه النسخة. أعد الاتصال ثم حدّث الصفحة.', {status: 503, headers: {'Content-Type':'text/plain; charset=utf-8'}}))); });
