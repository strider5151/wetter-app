/* Offline-Speicher für die Wetter-App.
   Seite: erst aus dem Netz (damit Updates sofort ankommen), bei Fehlern oder nach 4 Sekunden Warten aus dem Speicher.
   Fotos, Figuren, Icons: aus dem Speicher (beim ersten Anzeigen gemerkt). Wetterdaten puffert die App selbst.
   CACHE zieht mit jeder Version mit. IMG bleibt über Versionen erhalten: nur hochzählen, wenn ein vorhandenes Bild ersetzt wurde. */
const CACHE = 'wetter-v4.4';
const IMG = 'wetter-img-2', IMG_MAX = 160;
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png'];
const ROOT = new URL('./', self.location).pathname;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
// Nur eigene alte Speicher löschen: andere Apps unter derselben github.io-Adresse teilen sich den Speicherbereich
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('wetter-') && k !== CACHE && k !== IMG).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function page(e, url) {
  const cached = () => caches.match('./index.html');
  const net = fetch(new Request(e.request.url, { cache: 'no-store' })).then(async r => {
    if (!r.ok) return (await cached()) || r;   // Fehlerseiten nie speichern
    if (url.pathname === ROOT || url.pathname === ROOT + 'index.html') {
      const copy = r.clone();   // Speichern darf scheitern (voller Speicher), die Seite kommt trotzdem an
      e.waitUntil(caches.open(CACHE).then(c => c.put('./index.html', copy)).catch(() => {}));
    }
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  const late = new Promise(ok => setTimeout(ok, 4000)).then(cached).then(r => r || net);
  return Promise.race([net, late]).catch(async () => (await cached()) || Response.error());
}
async function asset(e, url) {
  const hit = await caches.match(e.request);
  if (hit) return hit;
  const r = await fetch(e.request);
  if (r.ok && (url.pathname.includes('/img/') || url.pathname.includes('/fig/'))) {
    const copy = r.clone();
    e.waitUntil(caches.open(IMG).then(async c => {
      await c.put(e.request, copy);
      const keys = await c.keys();
      for (const k of keys.slice(0, Math.max(0, keys.length - IMG_MAX))) await c.delete(k);
    }).catch(() => {}));
  }
  return r;
}
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(e.request.mode === 'navigate' ? page(e, url) : asset(e, url));
});
