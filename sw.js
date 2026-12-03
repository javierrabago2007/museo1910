/* =====================================================================
   sw.js — «Service worker»: permite usar el museo SIN INTERNET.
   La primera vez que se abre con internet, guarda en el teléfono o la
   computadora todos los archivos del museo. Después funciona sin datos.
   - Páginas, código y textos: primero intenta internet (para tener lo más
     nuevo) y, si no hay o tarda más de 4 segundos, usa la copia guardada.
   - Imágenes y tipografías: usa la copia guardada (cargan más rápido).
   Si agregas archivos nuevos, súmalos a la lista ARCHIVOS y cambia VERSION.
   ===================================================================== */
const VERSION = 'museo1910-v6';
// Solo se tocan copias cuyo nombre empiece con "museo" (en github.io el dominio
// lo comparten otras páginas, y sus copias no se deben borrar).
const ES_DEL_MUSEO = (k) => k.startsWith('museo');
const ARCHIVOS = [
  './', 'index.html', 'styles.css', 'app.js', 'datos.js', 'retratos.js', 'manifest.webmanifest',
  'imagenes/logo-museo.png', 'imagenes/mateo.png', 'imagenes/lupita.png', 'imagenes/mapa-mexico.webp',
  'Personajes históricos/Porfirio Díaz.jpg', 'Personajes históricos/Francisco I. Madero.jpg',
  'Personajes históricos/Emiliano Zapata.jpg', 'Personajes históricos/Francisco Villa.jpg',
  'Personajes históricos/Venustiano Carranza.jpg', 'Personajes históricos/Plutarco Elías Calles.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(a => encodeURI(a)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => ES_DEL_MUSEO(k) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

function conTiempo(promesa, ms) {
  return new Promise((ok, mal) => { const t = setTimeout(() => mal(new Error('tiempo')), ms); promesa.then(r => { clearTimeout(t); ok(r); }, e => { clearTimeout(t); mal(e); }); });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const esFuente = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !esFuente) return;

  const esImagen = req.destination === 'image' || req.destination === 'font' || esFuente;
  if (esImagen) {
    // Primero la copia guardada; si no existe, se descarga y se guarda.
    e.respondWith(caches.open(VERSION).then(c => c.match(req, { ignoreSearch: !esFuente })).then(r => r || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copia = res.clone(); caches.open(VERSION).then(c => c.put(req, copia)); }
      return res;
    })));
    return;
  }
  // Páginas y código: primero internet (máx. 4 s), si no, la copia guardada.
  e.respondWith(conTiempo(fetch(req), 4000).then(res => {
    if (res.ok) { const copia = res.clone(); caches.open(VERSION).then(c => c.put(req, copia)); }
    return res;
  }).catch(() => caches.open(VERSION).then(c => c.match(req, { ignoreSearch: true }).then(r => r || c.match('index.html')))));
});
