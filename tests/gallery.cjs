const assert = require('node:assert/strict');
const sharp = require('sharp');
const check = require('./browser.cjs');

check(async ({ context }) => {
  const ctx = await context({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  page.setDefaultTimeout(30000);
  const requests = [];
  page.on('request', request => {
    const path = new URL(request.url()).pathname;
    if (path.startsWith('/img/gallery/')) requests.push(path);
  });
  await page.goto('/');
  const links = page.locator('.gallery-grid a');
  const toggle = page.locator('#gallery-toggle');
  const viewer = page.locator('#photo-viewer');
  const current = viewer.locator('output');
  const first = links.first();
  const photos = await links.evaluateAll(items => items.map(link => {
    const img = link.querySelector('img');
    return { full: link.getAttribute('href'), alt: img.alt, srcset: img.srcset,
      src: img.getAttribute('src') };
  }));
  assert.equal(new Set(photos.map(p => p.full)).size, 15);
  assert.equal(new Set(photos.map(p => p.alt)).size, 15);
  for (const { full, alt, srcset, src } of photos) {
    assert.ok(alt.trim());
    assert.match(full, /-full\.webp$/);
    assert.equal(src, full.replace('-full.', '-368.'));
    const variants = srcset.split(', ').map(s => s.split(' '));
    assert.equal(variants.length, 2);
    for (const [path, descriptor] of [...variants, [full]]) {
      const meta = await sharp('dist' + path).metadata();
      assert.equal(meta.format, 'webp');
      assert.ok(!meta.exif && !meta.xmp && !meta.iptc);
      if (descriptor) assert.equal(descriptor, meta.width + 'w');
      else assert.ok(Math.max(meta.width, meta.height) <= 1920);
    }
  }

  await first.evaluate(el => el.scrollIntoView({ block: 'center' }));
  await page.locator('.preview img').evaluateAll(images => Promise.all(images.map(i => i.decode())));
  assert.equal(await page.locator('.gallery-grid a:visible').count(), 6);
  assert.equal(await page.locator('.gallery-actions p').innerText(), 'Showing 6 of 15 photos');
  assert.deepEqual(requests.slice().sort(), photos.slice(0, 6).map(p => p.src).sort());
  const scroll = () => page.evaluate(() => scrollY);
  const y = await scroll();
  await first.press('Enter');
  await viewer.locator('img').evaluate(img => img.decode());
  assert.deepEqual(requests.slice(6), [photos[0].full]);
  await page.mouse.wheel(0, 600);
  for (const key of ['Shift+Tab', 'Tab', 'Tab', 'Tab', 'Tab']) {
    await page.keyboard.press(key);
    assert.equal(await viewer.locator('button:focus').count(), 1);
  }
  assert.equal(await scroll(), y);
  await page.keyboard.press('ArrowLeft');
  assert.equal(await current.textContent(), '15 / 15');
  await viewer.getByRole('button', { name: 'Next photo' }).click();
  for (const [i, photo] of photos.entries()) {
    assert.equal(await current.textContent(), (i + 1) + ' / 15');
    const img = viewer.locator('img');
    await img.evaluate(el => el.decode());
    assert.equal(await img.getAttribute('alt'), photo.alt);
    assert.equal(new URL(await img.getAttribute('src')).pathname, photo.full);
    if (i < 14) await page.keyboard.press('ArrowRight');
  }
  await page.keyboard.press('Escape');
  assert.ok(await first.evaluate(el => el === document.activeElement));
  assert.equal(await scroll(), y);
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
  assert.ok(!requests.slice(6).some(path => !path.endsWith('-full.webp')));

  for (const [width, height] of [[320, 700], [844, 390], [768, 1024], [1024, 768], [1440, 960]]) {
    await toggle.click();
    assert.equal(await page.locator('#gallery-more a:focus').count(), 1);
    await page.setViewportSize({ width, height });
    const boxes = await links.evaluateAll(items => items.map(el => {
      const { x, y, right, bottom } = el.getBoundingClientRect();
      return { x, y, right, bottom };
    }));
    for (const [i, box] of boxes.entries()) {
      assert.ok(box.x >= 0 && box.right <= width && box.bottom > box.y);
      if (i) assert.ok(box.y > boxes[i-1].y || (box.y === boxes[i-1].y && box.x > boxes[i-1].x));
    }
    await links.last().click();
    await viewer.getByRole('button', { name: 'Previous photo' }).click();
    assert.equal(await current.textContent(), '14 / 15');
    await page.setViewportSize({ width, height: height - 20 });
    await page.waitForFunction(() => document.querySelector('#photo-viewer').offsetHeight === innerHeight);
    assert.ok(await viewer.locator('button').evaluateAll(buttons => buttons.every(el => {
      const r = el.getBoundingClientRect();
      return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight && r.height >= 44;
    })));
    await viewer.getByRole('button', { name: 'Close photo' }).click();
    await toggle.click();
    assert.equal(await page.locator('#gallery-toggle:focus').count(), 1);
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
  }
  await ctx.close();
  console.log('OK gallery variants, deferred requests, all slides, focus, scroll, resizing and collapse');
});
