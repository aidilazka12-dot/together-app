// Network only. No fetch interception or private data storage.
self.addEventListener("activate", (event) =>
  event.waitUntil(self.clients.claim()),
);
