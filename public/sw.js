// Service worker retirement ("kill switch").
//
// SPIM Lite is online-only and no longer registers a service worker. The
// previous worker (spim-lite-v2) intercepted cross-origin API GETs and, when
// a re-fetch failed, resolved them from an empty cache — which iOS Safari
// PWAs surfaced as "network error".
//
// This file stays at /sw.js so browsers that still have the old worker pick
// up these new bytes on their next update check. Once activated, it clears
// every cache it owns and unregisters itself. It has no fetch handler, so
// all requests go straight to the network.

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
      await self.registration.unregister();
    })()
  );
});
