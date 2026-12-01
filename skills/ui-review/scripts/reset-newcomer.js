// A newcomer's device in the Playwright MCP browser. The session replaces __BASE_URL__ with the app's base URL (for
// example http://localhost:3000) and runs this with browser_run_code_unsafe { code }. It ends on about:blank at
// 375×812, with no cookies, storage, service workers or IndexedDB for the app's origin. Navigate to the walker's start
// URL next. A fresh tab drops any init script an earlier check installed.
async (page) => {
  const base = '__BASE_URL__';
  const context = page.context();
  const fresh = await context.newPage();
  for (const old of context.pages()) if (old !== fresh) await old.close();
  await context.clearCookies();
  await fresh.setViewportSize({ width: 375, height: 812 });
  // Any address on the app's origin gives access to its storage. A missing file is fine: a 404 page is the same origin.
  await fresh.goto(new URL('/__ui-review-reset__.txt', base).href).catch(() => undefined);
  await fresh.evaluate(async () => {
    localStorage.clear();
    sessionStorage.clear();
    for (const reg of (await navigator.serviceWorker?.getRegistrations()) ?? []) await reg.unregister();
    for (const key of (await caches?.keys?.()) ?? []) await caches.delete(key);
    const dbs = (await indexedDB.databases?.()) ?? [];
    await Promise.all(
      dbs.map(
        (d) =>
          new Promise((done) => {
            const q = indexedDB.deleteDatabase(d.name);
            q.onsuccess = q.onerror = q.onblocked = done;
          }),
      ),
    );
  });
  await fresh.goto('about:blank');
  return 'newcomer device ready';
}
