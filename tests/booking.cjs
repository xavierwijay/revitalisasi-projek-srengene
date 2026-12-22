const assert = require('node:assert/strict');
const check = require('./browser.cjs');

const bookable = [
  ['5', 'surfin pacitan 2D1N', 950000],
  ['8', 'mengarungi laut lepas 3D2N', 2700000],
  ['9', 'Mystery Trip 3D2N', 2700000],
  ['10', 'Yoga and Surf 3D2N', 2600000],
];

check(async ({ context }) => {
  for (const javaScriptEnabled of [true, false]) {
    const ctx = await context({ javaScriptEnabled, viewport: { width: 320, height: 844 } });
    const page = await ctx.newPage();
    await page.goto('/');
    const cards = page.locator('.pkg-card');
    assert.deepEqual(await cards.evaluateAll(els => els.map(el => el.dataset.id)),
      ['5', '8', '9', '10', '4', '2', '7', '3', '6', '1']);
    assert.deepEqual(await cards.evaluateAll(els => els.map(el => [
      el.querySelector('.pkg-title').textContent,
      el.querySelector('.amount').textContent,
      el.querySelector('.duration').textContent,
      el.querySelectorAll('.pkg-features li').length,
      el.querySelector('a.book-btn') ? 'fixed' : el.querySelector('a.intensive-btn') ? 'custom' : 'unavailable',
    ])), [
      ['surfin pacitan 2D1N', '950K', '/ 2D1N', 6, 'fixed'],
      ['mengarungi laut lepas 3D2N', '2.7jt', '/ 3D2N', 6, 'fixed'],
      ['Mystery Trip 3D2N', '2.7jt', '/ 3D2N', 6, 'fixed'],
      ['Yoga and Surf 3D2N', '2.6jt', '/ 3D2N', 6, 'fixed'],
      ['INTENSIVE TRIP', 'Custom', 'Flexible', 5, 'custom'],
      ['surfin pacitan 3D2N', '2.4jt', '/ 3D2N', 6, 'unavailable'],
      ['mengarungi laut lepas 2D1N', '1.8jt', '/ 2D1N', 6, 'unavailable'],
      ['Surf Only', '250K', '/ Session', 5, 'unavailable'],
      ['One Day Surf', '550K', '/ 1 Day', 5, 'unavailable'],
      ['Wediombo Surf & Camp', '750K', '/ 2D1N', 6, 'unavailable'],
    ]);
    assert.deepEqual(await page.locator('.unavailable-card .pax-total').allTextContents(),
      ['Rp 2.400.000', 'Rp 1.800.000', 'Rp 250.000', 'Rp 550.000', 'Rp 750.000']);
    assert.equal(await page.locator('.intensive-package .pax-controls').count(), 0);
    const features = id => page.locator('[data-id="' + id + '"] .pkg-features .text').allTextContents();
    const template = await features(8);
    for (const [id, activity] of [
      [9, '2 mystery side quests across the trip dan surfing 2 kali'],
      [10, 'Yoga sesh 2 kali dan surfing 2 kali'],
    ]) {
      assert.deepEqual(await features(id), template.with(1, activity));
    }
    assert.equal(await page.locator('.unavailable-card').evaluateAll(cards =>
      cards.every(card => getComputedStyle(card).filter === 'grayscale(1)')), true);
    for (const [id, name, price] of bookable) {
      const card = page.locator('.pkg-card[data-id="' + id + '"]');
      const result = await card.evaluate((el, enabled) => {
        const get = s => el.querySelector(s);
        const samples = [];
        function capture() {
          samples.push([get('.pax-number').textContent, get('.pax-total').textContent, get('a.book-btn').href]);
        }
        get('.decrease').click();
        capture();
        if (enabled) {
          for (let i = 2; i <= 10; i++) {
            get('.increase').click();
            if ([2, 3, 5, 10].includes(i)) capture();
          }
          for (let i = 0; i < 10; i++) get('.decrease').click();
          capture();
        }
        return samples;
      }, javaScriptEnabled);
      const quantities = javaScriptEnabled ? [1, 2, 3, 5, 10, 1] : [1];
      result.forEach(([quantity, total, href], i) => {
        const n = quantities[i];
        const exact = 'Rp ' + (n * price).toLocaleString('id-ID');
        assert.equal(quantity, String(n));
        assert.equal(total, exact);
        const url = new URL(href);
        assert.equal(url.origin + url.pathname, 'https://wa.me/6285183001691');
        assert.equal(url.searchParams.get('text'), 'Hi, I want to book ' + name + ' for ' + n + ' pax. Total: ' + exact);
      });
      assert.equal(await card.locator('.increase').isDisabled(), !javaScriptEnabled);
    }
    assert.equal(await page.locator('.unavailable-card button:disabled').count(), 15);
    assert.equal(await page.locator('.unavailable-card [href]').count(), 0);
    assert.match(await page.locator('.intensive-btn').getAttribute('href'), /6285183001691.*INTENSIVE/);
    if (javaScriptEnabled) {
      await page.locator('[data-id="5"] .increase').click();
      await page.locator('[data-id="9"] .increase').evaluate(button => button.click());
      await page.locator('[data-id="10"] .increase').evaluate(button => button.click());
      await page.locator('[data-id="10"] .increase').evaluate(button => button.click());
      assert.deepEqual(await page.locator('.pax-number').allTextContents(), ['2', '1', '2', '3', '1', '1', '1', '1', '1']);
    }
    await ctx.close();
    console.log('OK exact totals, WhatsApp drafts and availability, JS enabled:', javaScriptEnabled);
  }
});
