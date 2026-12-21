// Keep this URL available for browsers still updating the old root worker.
self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(retire());
});

async function retire() {
  if (self.registration.scope !== self.location.origin + "/") return;

  try {
    await Promise.allSettled([
      caches.delete("srengenge-v1.1.0"),
      caches.delete("srengenge-static-v1.1.0"),
      caches.delete("srengenge-dynamic-v1.1.0"),
    ]);
  } finally {
    await self.registration.unregister();
  }
}
