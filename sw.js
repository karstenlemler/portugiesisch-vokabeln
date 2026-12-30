// Nur Dateien dieser App speichern, keine externen Anfragen und keine Nutzerdaten.
const prefix = "pt-vokabeln-shell-";
const version = prefix + "1";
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
self.addEventListener("fetch", event => {
  if(event.request.method !== "GET")return;
  const url = new URL(event.request.url);
  url.search = "";
  url.hash = "";
  const key = url.href === self.registration.scope ? assets[0] : url.href;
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
