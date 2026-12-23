const assert = require('node:assert/strict');
const fs = require('node:fs');
const check = require('./browser.cjs');
const { packages } = require('../src/data/packages.ts');
const site = 'https://www.srengengetrip.online/';

check(async ({ context }) => {
  const ctx = await context({ reducedMotion: 'reduce', viewport: { width: 1024, height: 768 } });
  const page = await ctx.newPage();
  await page.goto('/');
  const content = selector => page.locator(selector).getAttribute('content');
  const og = key => content('[property="og:' + key + '"]');
  const twitter = key => content('[name="twitter:' + key + '"]');
  assert.equal(await page.locator('html').getAttribute('lang'), 'id');
  assert.equal(await page.locator('title').count(), 1);
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), site);
  assert.doesNotMatch(fs.readFileSync('dist/index.html', 'utf8'), /noindex|https:\/\/srengengetrip\.online/i);
  assert.equal(await og('type'), 'website');
  assert.equal(await twitter('card'), 'summary_large_image');
  for (const read of [og, twitter]) {
    assert.equal(await read('url'), site);
    assert.equal(await read('title'), await page.title());
    assert.equal(await read('description'), await content('[name=description]'));
    assert.equal(await read('image'), site + 'img/hero1.png');
    assert.ok((await read('image:alt')).trim());
  }
  const png = fs.readFileSync('dist/img/hero1.png');
  assert.equal(await og('image:width'), String(png.readUInt32BE(16)));
  assert.equal(await og('image:height'), String(png.readUInt32BE(20)));
  const index = site + 'sitemap-index.xml';
  assert.equal(await page.locator('link[rel=sitemap]').getAttribute('href'), index);
  assert.equal(fs.readFileSync('dist/robots.txt', 'utf8').trim().replaceAll('\r', ''), 'User-agent: *\nAllow: /\n\nSitemap: ' + index);
  for (const [file, url] of [['sitemap-index.xml', site + 'sitemap-0.xml'], ['sitemap-0.xml', site]]) {
    const xml = fs.readFileSync('dist/' + file, 'utf8');
    assert.deepEqual(await page.evaluate(xml => Array.from(new DOMParser().parseFromString(xml, 'application/xml')
      .querySelectorAll('loc'), el => el.textContent), xml), [url]);
  }

  const data = JSON.parse(await page.locator('[type="application/ld+json"]').textContent());
  assert.equal(data['@type'], 'SportsActivityLocation');
  assert.equal(data['@id'], site + '#business');
  assert.equal(data.url, site);
  assert.equal(data.telephone, '+6285183001691');
  assert.equal(data.email, 'srengengetrip@gmail.com');
  assert.equal(data.hasMap, await page.locator('.addr-text a').getAttribute('href'));
  assert.deepEqual(data.sameAs, [await page.locator('.contact-btn.instagram').getAttribute('href')]);
  for (const url of data.image) {
    assert.ok(url.startsWith(site) && fs.existsSync('dist' + new URL(url).pathname));
  }
  assert.deepEqual(data.makesOffer, packages.filter(p => p.status === 'fixed').map(({ id, price, name }) => ({
    '@type': 'Offer', '@id': site + '#offer-' + id, name, price, priceCurrency: 'IDR',
    availability: 'https://schema.org/InStock', itemOffered: { '@type': 'Service', name },
  })));
  for (const link of await page.locator('a[href^="https://wa.me/"]').all()) {
    assert.equal(new URL(await link.getAttribute('href')).pathname, '/6285183001691');
  }
  assert.deepEqual(await page.evaluate(() => {
    const ids = Array.from(document.querySelectorAll('[id]'), el => el.id);
    const refs = Array.from(document.querySelectorAll('a[href^="#"]'), el => el.hash.slice(1));
    for (const el of document.querySelectorAll('[aria-controls],[aria-labelledby]')) {
      refs.push(...(el.getAttribute('aria-controls') || el.getAttribute('aria-labelledby')).split(' '));
    }
    return [...ids.filter((id, i) => ids.indexOf(id) !== i), ...refs.filter(id => id && !ids.includes(id))];
  }), []);
  assert.equal(await page.locator('h1').count(), 1);
  assert.deepEqual(await page.locator('main h2 img').evaluateAll(images => images.map(img => img.alt)),
    ['What are we exactly?', 'Gallery', 'Packages', 'Reviews', 'Contact Us']);
  assert.equal(await page.locator('img:not([alt]),.sticker:not([alt=""])').count(), 0);
  assert.equal(await page.locator('#available-trips h3.pkg-title').count(), 5);
  console.log('OK metadata, sitemap, offers, links and artwork equivalents');

  await page.keyboard.press('Tab');
  assert.ok(await page.locator('.skip-link:focus-visible').count());
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'main');
  await page.keyboard.press('Tab');
  assert.ok(await page.locator('.hero-cta a:focus-visible').count());
  await page.locator('#about .next-btn').press('Enter');
  assert.ok(await page.locator('#about .prev-btn:focus').count());
  const card = page.locator('[data-id="5"]');
  await card.locator('.increase').press('Enter');
  assert.match(await card.locator('[aria-live]').textContent(), /2 PAX, Total\s*Rp 1\.900\.000/);
  await card.locator('.decrease').press('Enter');
  assert.ok(await card.locator('.increase:focus').count());
  await page.locator('.addr-text a').focus();
  await page.keyboard.press('Tab');
  await page.waitForFunction(() => document.activeElement === document.querySelector('.map-frame iframe') &&
    getComputedStyle(document.querySelector('.map-frame')).outlineStyle === 'solid');
  await page.keyboard.press('Tab');
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.map-frame')).outlineStyle === 'none');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.locator('#review .next-btn').focus();
  assert.equal(await page.locator('.reviews-swiper').evaluate(el => el.swiper.autoplay.running), false);
  await ctx.close();
  console.log('OK skip link, focus retention, PAX status and review pause');
});
