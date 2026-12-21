const assert = require('node:assert/strict');
const { setTimeout: delay } = require('node:timers/promises');
const { isDeepStrictEqual } = require('node:util');
const check = require('./browser.cjs');

const legacy = ['srengenge-v1.1.0', 'srengenge-static-v1.1.0', 'srengenge-dynamic-v1.1.0'];
const keep = ['other-app', 'srengenge-future'];
const fixture = "self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));";

async function state(page) {
  return page.evaluate(async () => ({
    caches: (await caches.keys()).sort(),
    scopes: (await navigator.serviceWorker.getRegistrations()).map(r => new URL(r.scope).pathname).sort(),
  }));
}

check(async ({ context, fixtures }) => {
  fixtures.set('/seed.html', '<title>Legacy visit</title><link rel="icon" href="data:,">');
  fixtures.set('/unrelated.js', fixture);
  for (const scenario of ['fresh', 'orphan', 'returning', 'update', 'unrelated-root']) {
    const ctx = await context();
    const page = await ctx.newPage();
    await page.goto('/seed.html');
    const expected = { caches: [], scopes: [] };
    if (scenario !== 'fresh') {
      expected.caches = keep;
      expected.scopes = ['/other/'];
      await page.evaluate(async names => {
        for (const name of names) await caches.open(name);
        await navigator.serviceWorker.register('/unrelated.js', { scope: '/other/' });
      }, [...legacy, ...keep]);
    }
    if (scenario === 'unrelated-root') {
      await page.evaluate(() => navigator.serviceWorker.register('/unrelated.js'));
      expected.scopes.unshift('/');
    }
    if (scenario === 'returning' || scenario === 'update') {
      fixtures.set('/sw.js', fixture);
      await page.evaluate(() => navigator.serviceWorker.register('/sw.js'));
      await page.waitForFunction(() => navigator.serviceWorker.controller?.scriptURL.endsWith('/sw.js'));
      const second = await ctx.newPage();
      await second.goto('/seed.html');
      assert.ok(await second.evaluate(() => navigator.serviceWorker.controller));
      if (scenario === 'update') {
        fixtures.delete('/sw.js');
        await page.evaluate(async () => (await navigator.serviceWorker.ready).update());
      }
    }
    // The update case must retire itself without the new page's cleanup script.
    if (scenario !== 'update') await page.goto('/');
    const deadline = Date.now() + 15000;
    while (!isDeepStrictEqual(await state(page), expected) && Date.now() < deadline) {
      await delay(100);
    }
    assert.deepEqual(await state(page), expected);
    fixtures.delete('/sw.js');
    for (const tab of ctx.pages()) await tab.close();
    const reopened = await ctx.newPage();
    await reopened.goto('/');
    await reopened.reload();
    assert.deepEqual(await state(reopened), expected);
    if (scenario !== 'unrelated-root') assert.equal(await reopened.evaluate(() => navigator.serviceWorker.controller), null);
    await ctx.close();
    console.log('OK', scenario);
  }
});
