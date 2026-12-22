const assert = require('node:assert/strict');
const check = require('./browser.cjs');

const widths = [320, 375, 390, 414, 768, 1024, 1280, 1440, 1920];

check(async ({ context }) => {
  const ctx = await context({ reducedMotion: 'reduce', hasTouch: true });
  const page = await ctx.newPage();
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  for (const width of widths) {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 960 });
    await page.waitForFunction(() => document.querySelectorAll('.swiper-initialized').length === 3);
    await page.waitForTimeout(350);
    const report = await page.evaluate(async () => {
      const q = selector => document.querySelector(selector);
      const all = selector => Array.from(document.querySelectorAll(selector));
      const slider = q('.packages-swiper');
      const next = q('#packages .swiper-button-next');
      const prev = q('#packages .swiper-button-prev');
      const settle = async () => {
        const wrapper = slider.querySelector('.swiper-wrapper');
        await Promise.allSettled(wrapper.getAnimations().map(animation => animation.finished));
      };
      const seen = new Set();
      const mismatches = [];
      for (const root of all('.swiper')) {
        const slide = root.querySelector('.swiper-slide');
        const measured = slide.getBoundingClientRect().width;
        if (Math.abs(measured - root.swiper.slidesSizesGrid[0]) > 1) mismatches.push(root.className);
      }
      for (let step = 0; step < 10; step++) {
        await settle();
        for (const card of all('.pkg-card')) {
          const rect = card.getBoundingClientRect();
          if (rect.width && rect.left >= -1 && rect.right <= innerWidth + 1) seen.add(card.dataset.id);
        }
        if (next.disabled) break;
        next.click();
      }
      const ended = slider.swiper.isEnd;
      for (let step = 0; step < 10 && !prev.disabled; step++) {
        prev.click();
        await settle();
      }
      await settle();
      const clips = all('.pkg-footer,.pkg-price-box,.review-card,.card-footer,.pax-total,.pax-total-box,.pkg-title')
        .filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.className);
      return {
        width: document.documentElement.scrollWidth,
        cards: Array.from(seen), ended, returned: slider.swiper.isBeginning, mismatches, clips,
        gallery: all('#gallery .gallery-wrapper img').filter(el => el.offsetWidth).length,
        mobile: !!q('#burgerBtn').offsetWidth,
        autoplay: q('.reviews-swiper').swiper.autoplay.running,
      };
    });
    console.log(width, JSON.stringify(report));
    assert.deepEqual(report, {
      width, cards: ['5', '8', '9', '10', '4', '2', '7', '3', '6', '1'], ended: true, returned: true,
      mismatches: [], clips: [], gallery: 6, mobile: width <= 768, autoplay: false,
    });
  }
  await ctx.close();
});
