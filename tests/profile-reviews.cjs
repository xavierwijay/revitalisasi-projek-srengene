const assert = require('node:assert/strict');
const check = require('./browser.cjs');
const { testimonials } = require('../src/data/reviews.ts');

const profile = 'https://share.google/UIfrg5nAeFPXh8iVC';
const embed = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3948.8432514825154!2d111.08758397423058!3d-8.218513982477422!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7bb914295b2399%3A0x499cc995cc9e6104!2sSrengenge%20Surf%20Trip!5e0!3m2!1sid!2sid!4v1797933266046!5m2!1sid!2sid';
const names = ['Khairunnisa M.', 'Annisa L.', 'Fadhila K.', 'Alfina J.', 'Dina J.', 'Davina L. A.', 'Nadya H.', 'Bernadetta H.'];

check(async ({ context }) => {
  const plain = await context({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await plain.newPage();
  await page.goto('/');
  assert.equal(await page.title(), 'Srengenge Surf Trip — Authentic Surf Trip di Pulau Jawa');
  assert.equal(await page.locator('[property="og:title"]').getAttribute('content'), await page.title());
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://www.srengengetrip.online/');
  const description = 'Jelajahi pengalaman surf trip autentik bersama Srengenge. Berbasis di Pacitan, Jawa Timur, dengan petualangan selancar dan eksplorasi pesisir di Pulau Jawa.';
  for (const selector of ['[name=description]', '[property="og:description"]']) {
    assert.equal(await page.locator(selector).getAttribute('content'), description);
  }
  assert.match(await page.locator('#about').innerText(), /layanan surf trip authentic di Pulau Jawa/);
  assert.doesNotMatch(await page.content(), /Gunung ?Kidul|Jawa Tengah|Yogyakarta|Jepitu|Girisubo|55883|110\.70654|Visit Basecamp/i);
  const schema = JSON.parse(await page.locator('[type="application/ld+json"]').textContent());
  assert.equal(schema.name, 'Srengenge Surf Trip');
  assert.equal(schema.areaServed, 'Pulau Jawa, Indonesia');
  assert.equal(schema.address.addressRegion, 'Jawa Timur');
  assert.equal(schema.address.postalCode, '63514');
  assert.deepEqual(schema.makesOffer.map(o => o.price), [950000, 2700000, 2700000, 2600000]);
  for (const key of ['geo', 'aggregateRating', 'review']) assert.ok(!(key in schema));
  for (const selector of ['.addr-text', '.footer-location-text']) {
    const text = await page.locator(selector).innerText();
    assert.match(text, /Srengenge Surf Trip\s+Plelen, Sidoharjo, Kec\. Pacitan\s+Kabupaten Pacitan, Jawa Timur 63514\s+Indonesia/);
  }
  const map = page.locator('#contact iframe');
  assert.equal(await map.getAttribute('src'), embed);
  assert.equal(await map.getAttribute('loading'), 'lazy');
  assert.ok(await map.getAttribute('title'));
  for (const selector of ['.addr-text a', '.footer-location-link', '.review-cta a']) {
    const link = page.locator(selector);
    assert.ok(await link.isVisible());
    assert.equal(await link.getAttribute('href'), profile);
  }
  assert.equal(await page.locator('.review-cta a').innerText(), 'Read All Google Reviews');
  assert.match(await page.locator('#review header').innerText(), /5\.0\s*★★★★★\s*48 Google Reviews\s+Rating as of 22 December 2026 · 8 selected reviews/);
  assert.deepEqual(await page.locator('.reviewer-name').allTextContents(), names);
  assert.deepEqual(await page.locator('.reviewer-avatar').allTextContents(), 'KM AL FK AJ DJ DA NH BH'.split(' '));
  assert.deepEqual(await page.locator('.card-footer .stars').allTextContents(), Array(8).fill('★★★★★'));
  assert.deepEqual(await page.locator('.review-body p:visible').allTextContents(), testimonials.map(t => t.quote));
  assert.equal(await page.locator('.review-body button:visible').count(), 0);
  assert.ok(await page.locator('.review-body p').evaluateAll(items => items.every(p =>
    p.scrollHeight <= p.clientHeight && p.getBoundingClientRect().bottom <= p.closest('.review-card').getBoundingClientRect().bottom)));
  await plain.close();

  for (const width of [390, 768, 1440]) {
    const ctx = await context({ viewport: { width, height: 900 }, reducedMotion: 'reduce', hasTouch: true });
    const p = await ctx.newPage();
    await p.goto('/');
    await p.evaluate(() => document.fonts.ready);
    const toggle = p.locator('#review-0 + button');
    await toggle.waitFor();
    const heights = () => p.locator('.review-card').evaluateAll(cards => cards.map(c => c.offsetHeight));
    const collapsed = await heights();
    assert.equal(new Set(collapsed).size, 1);
    assert.ok(await p.locator('#review-3 + button').isHidden());
    assert.ok(await p.locator('.review-body p').evaluateAll(items => items.every(q =>
      q.nextElementSibling.hidden === (q.scrollHeight <= q.clientHeight))));
    await toggle.press('Enter');
    assert.equal(await toggle.innerText(), 'Read Less');
    assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
    assert.ok((await heights())[0] > collapsed[0]);
    assert.ok(await p.locator('#review-0').evaluate(q => q.scrollHeight <= q.clientHeight));
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
    await toggle.tap();
    assert.equal(await toggle.innerText(), 'Read More');
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
    assert.deepEqual(await heights(), collapsed);
    // Advance while expanded too. An offscreen review must not stretch the next cards.
    await toggle.press('Space');
    for (const name of names) {
      const active = p.locator('#review .swiper-slide-active:not([inert]) .reviewer-name');
      assert.equal(await active.innerText(), name);
      await p.locator('#review .next-btn').press('Space');
    }
    assert.deepEqual(await p.locator('.swiper').evaluateAll(items => items.map(el => el.swiper.realIndex)), [0, 0, 0]);
    assert.deepEqual(await heights(), collapsed);
    await ctx.close();
    console.log(width, 'OK review disclosure and carousel');
  }
});
