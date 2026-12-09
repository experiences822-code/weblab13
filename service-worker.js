const CACHE_NAME = 'weblab-v2-6-ios-entry';
const APP_SHELL = [
  './', './index.html', './inicio.html', './servicios.html', './proyectos.html',
  './estudio.html', './blog.html', './contacto.html', './styles.css', './script.js',
  './manifest.webmanifest', './armillary.css', './armillary.js', './assets/web-lab-logo-user.png', './assets/web-lab-logo.png',
  './assets/digital-world-background.jpg', './assets/digital-world-orb.png',
  './assets/web-lab-home-concept.png', './assets/web-lab-digital-world-concept.png',
  './assets/web-lab-reference.jpg', './assets/visual-reference-homepage.png',
  './assets/icon-192.png', './assets/icon-512.png', './assets/apple-touch-icon.png', './assets/armillary-cinematic-entrance.webp', './assets/hero-universo-armilar.webp', './assets/hero-universo-armilar-mobile.webp', './assets/identidad-visual-stilllife.webp', './assets/diseno-digital-studio.webp', './assets/estudio-cinematografico.webp'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(request).then(cached => {
    if (cached) return cached;
    return fetch(request).then(response => {
      if (response && response.status === 200) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(() => caches.match('./index.html'));
  }));
});
