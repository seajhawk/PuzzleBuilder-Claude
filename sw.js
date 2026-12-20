// Puzzle Builder moved from /PuzzleBuilder-Claude/ to /pbc/. This replaces the old service
// worker: it removes only this address's cached copy of the game (the other games on this
// site keep theirs), unregisters itself and sends any open window to the new address.
// Saves are kept: they are in the browser's storage for the whole site, which /pbc/ reads.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const scope = self.registration.scope;
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.includes(scope) || n.includes('/PuzzleBuilder-Claude/')).map((n) => caches.delete(n)));
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    await Promise.all(windows.map((w) => w.navigate('/pbc/').catch(() => undefined)));
    await self.registration.unregister();
  })());
});
