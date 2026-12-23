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
    page.setDefaultTimeout(30000);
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
      ['Surfin Pacitan', 'Rp950.000', '2D1N', 6, 'fixed'],
      ['Mengarungi Laut Lepas', 'Rp2.700.000', '3D2N', 6, 'fixed'],
      ['Mystery Trip', 'Rp2.700.000', '3D2N', 6, 'fixed'],
      ['Yoga and Surf', 'Rp2.600.000', '3D2N', 6, 'fixed'],
      ['Intensive Trip', 'Custom pricing', 'Flexible', 5, 'custom'],
      ['Surfin Pacitan', 'Rp2.400.000', '3D2N', 6, 'unavailable'],
      ['Mengarungi Laut Lepas', 'Rp1.800.000', '2D1N', 6, 'unavailable'],
      ['Surf Only', 'Rp250.000', 'Session', 5, 'unavailable'],
      ['One Day Surf', 'Rp550.000', '1 Day', 5, 'unavailable'],
      ['Wediombo Surf & Camp', 'Rp750.000', '2D1N', 6, 'unavailable'],
    ]);
    assert.equal(await page.locator('.packages-swiper .swiper-slide').count(), 5);
    assert.equal(await page.locator('#packages details[open]').count(), 0);
    assert.equal(await page.locator('#packages summary').innerText(), 'Currently Unavailable (5)');
    await page.locator('#packages summary').press('Enter');
    await page.locator('#packages details .unavailable-card').last().waitFor({ state: 'visible' });
    assert.equal(await page.locator('#packages details .unavailable-card:visible').count(), 5);
    assert.equal(await page.locator('.intensive-package .pax-controls, .intensive-package .pax-total').count(), 0);
    assert.equal(await page.locator('.intensive-package p').textContent(), 'Tailored specifically for you and your group needs.');
    assert.equal(await page.locator('.pkg-features li').evaluateAll(rows => rows.every(row =>
      row.querySelector('svg[aria-hidden="true"] use')?.getBBox().width > 0)), true);
    const features = id => page.locator('[data-id="' + id + '"] .pkg-features .text').allTextContents();
    const template = await features(8);
    for (const [id, activity] of [
      [9, '2 mystery side quests across the trip dan surfing 2 kali'],
      [10, 'Yoga sesh 2 kali dan surfing 2 kali'],
    ]) {
      assert.deepEqual(await features(id), template.with(1, activity));
    }
    assert.equal(await page.locator('.unavailable-card').evaluateAll(cards =>
      cards.every(card => getComputedStyle(card).opacity === '1' &&
        getComputedStyle(card).filter === 'none' && card.querySelector('.status').textContent === 'Unavailable')), true);
    for (const [id, name, price] of bookable) {
      const card = page.locator('.pkg-card[data-id="' + id + '"]');
      if (javaScriptEnabled) {
        await page.locator('.packages-swiper').evaluate((slider, index) => slider.swiper.slideTo(index, 0),
          bookable.findIndex(([key]) => id === key));
        assert.equal(await card.evaluate(el => !el.closest('[inert]')), true);
      }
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
      assert.equal(await card.locator('.increase').isVisible(), javaScriptEnabled);
      assert.equal(await card.locator('.decrease').isDisabled(), true);
    }
    assert.equal(await page.locator('.unavailable-card :is(button, a, [tabindex], .pax-controls, .pax-total-box)').count(), 0);
    assert.equal(await page.locator('.unavailable-card [href]:not(use)').count(), 0);
    const inquiry = new URL(await page.locator('.intensive-btn').getAttribute('href'));
    assert.equal(inquiry.origin + inquiry.pathname, 'https://wa.me/6285183001691');
    assert.equal(inquiry.searchParams.get('text'), "Hi! I'm interested in the INTENSIVE SURFING TRIP custom package.");
    if (javaScriptEnabled) {
      for (const [index, extra] of [1, 0, 1, 2, 0, 0].entries()) {
        await page.locator('.packages-swiper').evaluate((slider, i) => slider.swiper.slideTo(i % 5, 0), index);
        for (let n = 0; n < extra; n++) await page.locator('.swiper-slide-active .increase').click();
      }
      assert.deepEqual(await page.locator('.pax-number').allTextContents(), ['2', '1', '2', '3']);
      assert.equal(await page.locator('[data-id="5"] .pax-total').textContent(), 'Rp 1.900.000');
    }
    await ctx.close();
    console.log('OK exact totals, WhatsApp drafts and availability, JS enabled:', javaScriptEnabled);
  }
});
