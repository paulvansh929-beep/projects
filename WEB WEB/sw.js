const CACHE = 'prank-os-v1';
const URLS = [
  'index.html',
  'PHANTOM_OS.html',
  'windows4_retro_fixed.html',
  'corn.html',
  'bsod.html',
  'virus_scanner.html',
  'manifest.json',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(URLS)));
  self.skipWaiting();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
