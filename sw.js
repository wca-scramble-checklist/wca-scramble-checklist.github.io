// The page moved. This takes the place of the old offline copy on phones and removes it, so that they show the new address.
// An open page is left alone: a Delegate may be using it.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((names) => Promise.all(names.filter((name) => name.startsWith("scramble-checklist-")).map((name) => caches.delete(name))))
    .then(() => self.registration.unregister()));
});
