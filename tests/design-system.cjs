// Run against dist with the same Playwright and sharp setup as gallery.cjs.
const assert = require('node:assert/strict');
const sharp = require('sharp');
const check = require('./browser.cjs');

function luminance(rgb) {
  return rgb.reduce((sum, value, index) => {
    const v = value / 255;
    const linear = v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    return sum + [0.2126, 0.7152, 0.0722][index] * linear;
  }, 0.05);
}

// Compare solid glyph pixels with the same composited background without ink.
async function contrast(target, minimum) {
  const pixels = async () => sharp(await target.screenshot()).removeAlpha().raw().toBuffer();
  const ink = await pixels();
  const original = await target.getAttribute('style');
  const paint = async color => {
    await target.evaluate((el, color) => el.style.setProperty('color', color, 'important'), color);
    return pixels();
  };
  const black = await paint('black');
  const white = await paint('white');
  const background = await paint('transparent');
  await target.evaluate((el, style) => {
    if (style === null) el.removeAttribute('style');
    else el.setAttribute('style', style);
  }, original);
  assert.equal(ink.length, background.length);
  const ratios = [];
  // A pressed button applies brightness(0.93) to the entire surface.
  const coverage = await target.evaluate(el => getComputedStyle(el).filter === "brightness(0.93)" ? 232 : 250);
  for (let i = 0; i < ink.length; i += 3) {
    // Exclude antialiased edges using glyph coverage, independent of ink contrast.
    if (white[i] - black[i] < coverage) continue;
    const a = luminance([...ink.subarray(i, i + 3)]);
    const b = luminance([...background.subarray(i, i + 3)]);
    const ratio = Math.max(a / b, b / a);
    ratios.push(ratio);
  }
  assert.ok(ratios.length > 0, String(target));
  const ratio = Math.min(...ratios);
  console.log(String(target), ratio?.toFixed(2));
  assert.ok(ratio >= minimum);
}

check(async ({ context }) => {
  const ctx = await context({ reducedMotion: 'reduce', deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  for (const [width, cardWidth, cardHeight] of [
    [320, 288, 595], [390, 358, 502], [768, 354, 490], [1024, 478, 469],
    [1120, 341, 510], [1440, 368, 490], [1920, 368, 490],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await page.waitForSelector('.packages-swiper.swiper-initialized');
    const rail = await page.locator('.trips').boundingBox();
    for (const selector of ['.about-carousel-container', '.gallery-wrapper', '.reviews-slider-wrapper', '.contact-grid', '.footer-main']) {
      const box = await page.locator(selector).boundingBox();
      assert.deepEqual([box.x, box.width], [rail.x, rail.width], selector);
    }
    for (const card of await page.locator('#available-trips .pkg-card').all()) {
      const box = await card.boundingBox();
      assert.deepEqual([Math.round(box.width), Math.round(box.height)], [cardWidth, cardHeight]);
    }
    const styles = await page.locator('.hero-cta a, #gallery-toggle, .book-btn').evaluateAll(els =>
      els.map(el => {
        const s = getComputedStyle(el);
        return [s.backgroundImage, s.color, s.boxShadow, s.font].join('|');
      }));
    assert.equal(new Set(styles).size, 1);
    // 7ca5e71 made only Hero and Gallery pills. Check both shapes exactly.
    for (const [selector, radius] of [['.hero-cta a, #gallery-toggle', '9999px'], ['.book-btn', '12px']]) {
      const radii = await page.locator(selector).evaluateAll(els => els.map(el => getComputedStyle(el).borderRadius));
      assert.deepEqual([...new Set(radii)], [radius]);
    }
    if (width !== 390 && width !== 1440) continue;
    for (const selector of ['.hero-cta a', '.book-btn', '#gallery-toggle']) {
      const target = page.locator(selector).first();
      await contrast(target, 4.5);
      await target.hover();
      await page.mouse.down();
      await contrast(target, 4.5);
      await page.mouse.move(0, 0);
      await page.mouse.up();
    }
    await page.locator('#gallery-toggle').click();
    await contrast(page.locator('#gallery-toggle'), 4.5);
    await page.locator('#gallery-toggle').click();
    while (await page.locator('.intensive-btn').evaluate(el => !!el.closest('[inert]'))) {
      assert.ok(await page.locator('#packages .next-btn').isEnabled());
      await page.locator('#packages .next-btn').click();
    }
    await contrast(page.locator('.intensive-btn'), 4.5);
    await page.locator('#packages .prev-btn').click();
    for (const selector of ['.icon-box', '.addr-text svg', '.footer-social-link', '.footer-location-link', '#review .next-btn', '#packages .next-btn']) {
      for (const target of await page.locator(selector).all()) await contrast(target, 3);
    }
  }
  await ctx.close();
});
