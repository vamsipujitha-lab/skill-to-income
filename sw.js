// Offline help for students on weak or no internet (Skill to Income Academy).
// Every request goes to the internet first, so students always get the newest roadmaps and jobs.
// Only when the internet fails or is very slow is the copy saved from an earlier visit used instead.
// Videos (media/*.mp4), YouTube and other sites are never stored here.
const CACHE = "sti-v1";
const SLOW_MS = 8000;   // after this long with no answer, use the saved copy if there is one

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("sti-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const keep = (req, url) => req.method === "GET" && url.origin === self.location.origin &&
  url.pathname.startsWith(new URL("./", self.registration.scope).pathname) &&
  !/\.(mp4|webm|mov)$/i.test(url.pathname) && !req.headers.has("range");

self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (!keep(req, url)) return;   // the browser handles it as usual
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Pages are always checked with the server (no 10-minute browser cache), so a new version shows on the next open.
    const fresh = req.mode === "navigate" ? fetch(req.url, { cache: "no-cache", credentials: "same-origin" }) : fetch(req);
    const fromNet = fresh.then((res) => {
      if (res && res.ok && res.type === "basic") cache.put(req, res.clone()).catch(() => {});
      return res;
    });
    const saved = await cache.match(req, { ignoreSearch: req.mode === "navigate" });
    if (!saved) return fromNet;                               // first visit: plain internet
    const slow = new Promise((r) => setTimeout(() => r(saved), SLOW_MS));
    try { return await Promise.race([fromNet.catch(() => saved), slow]); } catch (err) { return saved; }
  })());
});
