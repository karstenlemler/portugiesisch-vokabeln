// Nur Dateien dieser App speichern, keine externen Anfragen und keine Nutzerdaten.
const prefix = "pt-vokabeln-shell-";
const version = prefix + "2";
const audioCache = "pt-audio-v1";
const audioRoot = new URL("audio/", self.registration.scope).href;
const assets = ["index.html","dialoge.js","reise.js","vokabeln.js","app.js",
  "portugal.css","hero-portugal.jpg","favicon-32.png","icon-180.png"]
  .map(file => new URL(file, self.registration.scope).href);

self.addEventListener("install", event => {
  event.waitUntil(caches.open(version).then(cache =>
    cache.addAll(assets.map(url => new Request(url, {cache:"reload"})))
  ).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(prefix) && key !== version).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
// Einige Browser fordern zum Abspielen zunächst nur die ersten Bytes an.
// Die Clips sind klein. Pro Wort wird einmal die ganze Datei gespeichert,
// damit auch weitere Bereichsanfragen ohne Netz beantwortet werden können.
async function playAudio(request, key) {
  const cache = await caches.open(audioCache);
  let clip = await cache.match(key);
  if (!clip) {
    clip = await fetch(key);
    if (clip.status !== 200 || !clip.headers.get("Content-Type")?.startsWith("audio/")) return clip;
    await cache.put(key, clip.clone()).catch(() => {});
  }
  const range = /^bytes=(\d+)-(\d*)$/i.exec(request.headers.get("Range") || "");
  if (!range) return clip;
  const bytes = await clip.arrayBuffer();
  const size = bytes.byteLength;
  const start = Number(range[1]);
  const end = range[2] ? Math.min(Number(range[2]), size-1) : size-1;
  if (start > end) return new Response(null, {
    status:416, headers:{"Content-Range":"bytes */"+size}
  });
  return new Response(bytes.slice(start,end+1), {
    status:206, headers:{
      "Content-Type":"audio/mpeg",
      "Accept-Ranges":"bytes",
      "Content-Range":`bytes ${start}-${end}/${size}`,
      "Content-Length":String(end-start+1)
    }
  });
}
self.addEventListener("fetch", event => {
  if(event.request.method !== "GET")return;
  const url = new URL(event.request.url);
  url.search = "";
  url.hash = "";
  const key = url.href === self.registration.scope ? assets[0] : url.href;
  if (key.startsWith(audioRoot) && key.endsWith(".mp3")) {
    event.respondWith(playAudio(event.request,key).catch(() => fetch(event.request)));
    return;
  }
  if(!assets.includes(key))return;
  event.respondWith((async () => {
    if(!self.navigator.onLine){
      const cached=await caches.match(key,{cacheName:version});
      if(cached)return cached;
    }
    try {
      const response = await fetch(event.request);
      if(response.ok)return response;
      return (await caches.match(key,{cacheName:version})) || response;
    } catch (error) {
      const cached = await caches.match(key,{cacheName:version});
      if(cached)return cached;
      throw error;
    }
  })());
});
