const CACHE = "midi-practice";

async function precache() {
  const cache = await caches.open(CACHE);
  await cache.addAll(["./"]);
}

async function respond(event) {
  const request = event.request;
  const key = new URL(request.url);
  key.search = "";
  const cache = await caches.open(CACHE);
  const cached = await cache.match(key.href);
  const network = fetch(request).then(async (response) => {
    if (response.ok) await cache.put(key.href, response.clone());
    return response;
  });
  if (!cached) return network;
  event.waitUntil(network.catch(() => {}));
  return cached;
}

self.addEventListener("install", (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(respond(event));
});
