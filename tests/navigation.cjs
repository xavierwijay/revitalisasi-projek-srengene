const assert = require('node:assert/strict');
const check = require('./browser.cjs');

check(async ({ context }) => {
  const ctx = await context({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/');
  const burger = page.locator('#burgerBtn');
  const menu = page.locator('#mobileMenu');
  const focus = () => page.evaluate(() => document.activeElement.id);
  const locked = () => page.evaluate(() => getComputedStyle(document.documentElement).overflowY === 'hidden');
  const header = page.locator('#header');
  const initial = await header.boundingBox();
  const button = await burger.boundingBox();
  assert.deepEqual(initial, { x: 0, y: 0, width: 390, height: 60 });
  const floating = { x: 12, y: 12, width: 390 - 24, height: 60 };
  for (const y of [1200, 700]) {
    await page.evaluate(y => scrollTo(0, y), y);
    await page.waitForFunction(y => scrollY === y, y);
    await page.waitForFunction(() => document.querySelector('#header').getBoundingClientRect().top === 12);
    assert.deepEqual(await header.boundingBox(), floating);
    assert.deepEqual(await burger.boundingBox(), { ...button, x: button.x - 12, y: button.y + 12 });
    assert.ok(await page.locator('.logo-link').isVisible());
    await burger.click({ trial: true });
  }
  async function checkAnchor(id) {
    const target = await page.locator('#' + id).boundingBox();
    const bar = await header.boundingBox();
    assert.ok(target.y >= bar.y + bar.height && target.y < page.viewportSize().height, id);
  }
  await burger.focus();
  await page.keyboard.press('Enter');
  assert.equal(await focus(), 'closeMenu');
  await menu.evaluate(el => Promise.all(el.getAnimations().map(animation => animation.finished)));
  const panel = await menu.boundingBox();
  assert.equal(panel.y, floating.y);
  assert.equal(panel.x + panel.width, floating.x + floating.width);
  assert.ok(panel.y + panel.height <= 844 - 12);
  assert.equal(await locked(), true);
  for (let i = 0; i < 5; i++) {
    await page.keyboard.press('Tab');
    assert.ok(await page.locator('#mobileMenu a:focus').count());
  }
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.querySelector('#burgerBtn').ariaExpanded === 'false');
  assert.equal(await locked(), false);
  assert.equal(await focus(), 'burgerBtn');
  assert.equal(await page.evaluate(() => scrollY), 700);
  await burger.click();
  await page.mouse.click(15, 220);
  await menu.waitFor({ state: 'hidden' });
  await burger.click();
  await page.locator('#closeMenu').click();
  await burger.click();
  await page.locator('#mobileMenu a[href="#gallery"]').click();
  await page.waitForURL('**/#gallery');
  assert.equal(await focus(), 'gallery');
  await checkAnchor('gallery');
  assert.equal(await locked(), false);
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForFunction(() => document.querySelector('#header').getBoundingClientRect().top === 0);
  assert.deepEqual(await header.boundingBox(), initial);
  await burger.click();
  await page.setViewportSize({ width: 1024, height: 900 });
  await menu.waitFor({ state: 'hidden' });
  assert.equal(await locked(), false);
  await page.evaluate(() => scrollTo(0, 1200));
  await page.waitForFunction(() => document.querySelector('#header').getBoundingClientRect().top === 16);
  assert.equal((await header.boundingBox()).y, 16);
  for (const id of ['about', 'gallery', 'packages', 'review', 'contact']) {
    await page.locator('.nav-menu a[href="#' + id + '"]').click();
    await page.waitForURL('**/#' + id);
    await checkAnchor(id);
  }
  await ctx.close();
  console.log('OK mobile dialog, keyboard, lock, scroll, resize and desktop anchors');

  for (const javaScriptEnabled of [false, true]) {
    const fallback = await context({ javaScriptEnabled, reducedMotion: 'reduce', viewport: { width: 375, height: 800 } });
    if (javaScriptEnabled) {
      await fallback.route('**/', async route => {
        const response = await route.fetch();
        const body = (await response.text()).replaceAll('type="module"', 'type="application/x-disabled"');
        await route.fulfill({ response, body });
      });
    }
    const tab = await fallback.newPage();
    tab.setDefaultTimeout(30000);
    await tab.goto('/');
    assert.equal(await tab.locator('#loading').count(), 0);
    await tab.waitForTimeout(1800);
    assert.equal(await tab.locator('.hero-content').evaluate(el => getComputedStyle(el).opacity), '1');
    await tab.locator('.mobile-nav-fallback').click();
    await tab.waitForURL('**/#footer-nav');
    await tab.locator('.footer-nav-links a[href="#packages"]').click();
    await tab.waitForURL('**/#packages');
    await tab.locator('#gallery-more summary').click();
    assert.equal(await tab.locator('.gallery-grid a:visible').count(), 15);
    assert.equal(await tab.locator('#gallery-toggle:visible').count(), 0);
    assert.equal(await tab.locator('.swiper button.swiper-nav-button:visible').count(), 0);
    assert.equal(await tab.locator('#packages .trip-controls:visible, #packages button:visible').count(), 0);
    assert.equal(await tab.locator('#packages a:visible').count(), 5);
    assert.equal(await tab.locator('#packages details[open]').count(), 0);
    await tab.locator('#packages summary').click();
    assert.equal(await tab.locator('.unavailable-card:visible').count(), 5);
    for (const width of [320, 768, 1440]) {
      await tab.setViewportSize({ width, height: 900 });
      const boxes = await tab.locator('.pkg-card').evaluateAll(cards => cards.map(el => {
        const { left, right, top, bottom } = el.getBoundingClientRect();
        return { left, right, top, bottom };
      }));
      assert.equal(boxes.length, 10);
      for (const [i, box] of boxes.entries()) {
        assert.ok(box.left >= 0 && box.right <= width && box.bottom > box.top, JSON.stringify(box));
        for (const other of boxes.slice(0, i)) {
          assert.ok(box.left >= other.right || box.top >= other.bottom, 'Fallback cards overlap');
        }
      }
    }
    await fallback.close();
    console.log('OK fallback', javaScriptEnabled ? 'modules unavailable' : 'JS disabled');
  }
});
