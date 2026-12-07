// Service worker: guarda a app no dispositivo para funcionar sem Internet.
// Sobe a versão sempre que publicares alterações, para os telemóveis receberem a nova.
const CACHE = 'aprender-a-brincar-v5';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'privacy.html',
  'css/app.css', 'js/art.js', 'js/core.js', 'js/games.js', 'js/scene.js', 'js/parents.js', 'js/main.js',
  'icons/logo.svg', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// rede primeiro (apanha atualizações), cache se estiver offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
