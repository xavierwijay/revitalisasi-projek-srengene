const assert = require('node:assert/strict');
const check = require('./browser.cjs');

async function swipe(page, selector) {
  const box = await page.locator(selector).evaluate(el => {
    el.scrollIntoView({ block: 'center', behavior: 'instant' });
    const { x, y, width, height } = el.getBoundingClientRect();
    return { x, y, width, height };
  });
  const session = await page.context().newCDPSession(page);
  for (let i = 0; i <= 8; i++) {
    await session.send('Input.dispatchTouchEvent', {
      type: i === 0 ? 'touchStart' : 'touchMove',
      touchPoints: [{ x: box.x + box.width * (0.85 - 0.7 * i / 8), y: box.y + box.height / 2 }],
    });
  }
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await session.detach();
}

check(async ({ context }) => {
  const ctx = await context({ hasTouch: true, viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  page.setDefaultTimeout(25000);
  await page.goto('/');
  const indices = () => page.evaluate(() => Array.from(document.querySelectorAll('.swiper'), e => e.swiper.realIndex));
  const gallery = page.locator('#gallery-toggle');
  await gallery.tap();
  assert.equal(await gallery.getAttribute('aria-expanded'), 'true');
  assert.equal(await page.locator('.gallery-grid a:visible').count(), 15);
  await gallery.tap();
  assert.equal(await gallery.getAttribute('aria-expanded'), 'false');
  assert.equal(await page.locator('.gallery-grid a:visible').count(), 6);
  const beforeGallery = await indices();
  await page.locator('.gallery-grid a').first().tap();
  await swipe(page, '#photo-viewer .stage');
  await page.waitForFunction(() => document.querySelector('#photo-viewer output').value === '2 / 15');
  await page.locator('#photo-viewer button').first().tap();
  assert.deepEqual(await indices(), beforeGallery);
  console.log('OK mobile gallery and isolated swipe');
  for (const [n, section] of ['#about', '#packages', '#review'].entries()) {
    const before = await indices();
    await swipe(page, section + ' .swiper');
    const after = await indices();
    console.log(section, 'swipe', before, after);
    assert.notEqual(before[n], after[n]);
    after[n] = before[n];
    assert.deepEqual(after, before);
  }
  await page.setViewportSize({ width: 768, height: 960 });
  await page.reload();
  const next = page.locator('.packages-swiper .swiper-button-next');
  await page.locator('#about .next-btn').press('Enter');
  assert.deepEqual(await indices(), [1, 0, 0]);
  await page.locator('#review .next-btn').press('Space');
  assert.deepEqual(await indices(), [1, 0, 1]);
  await next.press('Enter');
  assert.deepEqual(await indices(), [1, 1, 1]);
  await next.click();
  assert.deepEqual(await indices(), [1, 2, 1]);
  for (let i = 0; i < 6; i++) await next.tap();
  assert.deepEqual(await indices(), [1, 8, 1]);
  const last = await page.locator('[data-id="1"]').boundingBox();
  assert.ok(last.x >= 0 && last.x + last.width <= 769);
  console.log('OK keyboard, mouse and touch controls, final package at 768');
  await page.reload();
  await page.locator('[data-id="5"] .increase').focus();
  for (const id of ['5', '8', '9', '10', '4']) {
    if (id !== '5') await page.keyboard.press('Tab');
    if (id !== '4') await page.keyboard.press('Tab');
    await page.waitForTimeout(250);
    const focused = page.locator(':focus');
    assert.equal(await focused.evaluate(e => e.closest('.pkg-card')?.dataset.id), id);
    const box = await focused.boundingBox();
    assert.ok(box.x >= 0 && box.x + box.width <= 769, 'Focused booking must be on screen');
  }
  console.log('OK Tab through all available inquiries');
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.locator('.gallery-grid a').first().click();
  await page.locator('#photo-viewer').waitFor({ state: 'visible' });
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.gallery-grid a:visible').count(), 6);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.reload();
  const running = () => page.locator('.reviews-swiper').evaluate(el => el.swiper.autoplay.running);
  const pause = page.locator('.review-motion');
  assert.equal(await running(), true);
  await pause.click();
  assert.equal(await running(), false);
  await pause.click();
  assert.equal(await running(), true);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await pause.waitFor({ state: 'hidden' });
  assert.equal(await running(), false);
  await ctx.close();
  console.log('OK desktop gallery, autoplay, pause, resume and reduced motion');
});
