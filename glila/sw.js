// Keeps /glila/ working without internet. Only touches this folder.
// Change the version whenever files in this folder change.
const CACHE = "glila-v3"
const FILES = ["./", "app.css", "app.js", "torah.js", "stam.ttf", "manifest.webmanifest", "icon-192.png", "ocr/worker.min.js", "ocr/heb.traineddata",
  "ocr/tesseract-core-lstm.wasm.js", "ocr/tesseract-core-simd-lstm.wasm.js", "ocr/tesseract-core-relaxedsimd-lstm.wasm.js"]
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())))
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("glila-") && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())))
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)) }
    return r
  })))
})
