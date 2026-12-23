const assert = require('node:assert/strict');
const check = require('./browser.cjs');

const sizes = [
  [320, 568], [375, 667], [390, 844], [414, 896], [767, 960], [768, 1024], [769, 960],
  [844, 390], [1023, 768], [1024, 768], [1119, 768], [1120, 768], [1280, 620],
  [1366, 768], [1440, 900], [1920, 1080],
];

check(async ({ context }) => {
  const ctx = await context({ reducedMotion: 'reduce', hasTouch: true });
  const page = await ctx.newPage();
  page.setDefaultTimeout(30000);
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    // Wait for all independent resize handlers, including Swiper's deferred observer.
    await page.waitForFunction(() => {
      const roots = [...document.querySelectorAll('.swiper-initialized')];
      const slider = document.querySelector('.packages-swiper');
      const gutters = innerWidth < 768 ? 32 : innerWidth === 768 ? 40 : 48;
      return roots.length === 3 && slider.clientWidth === Math.min(innerWidth, 1200) - gutters &&
        slider.swiper.params.slidesPerView === (innerWidth >= 1120 ? 3 : innerWidth >= 768 ? 2 : 1) &&
        roots.every(root => {
          const style = getComputedStyle(root);
          const width = root.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
          return Math.abs(root.swiper.width - width) <= 1;
        });
    });
    const report = await page.evaluate(async () => {
      const q = selector => document.querySelector(selector);
      const all = selector => Array.from(document.querySelectorAll(selector));
      const slider = q('.packages-swiper');
      const next = q('#packages .next-btn');
      const prev = q('#packages .prev-btn');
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
        const visible = all('.packages-swiper .swiper-slide:not([inert]) .pkg-card');
        const count = innerWidth >= 1120 ? 3 : innerWidth >= 768 ? 2 : 1;
        const first = step + 1;
        const last = step + count;
        const range = count === 1 ? first : first + '–' + last;
        // The outer clip box includes the approved shadow gutters (7ca5e71).
        const clip = slider.getBoundingClientRect();
        const area = slider.querySelector('.swiper-wrapper').getBoundingClientRect();
        if (Math.abs(area.top - clip.top - 24) > 1 || Math.abs(clip.bottom - area.bottom - 24) > 1) {
          mismatches.push('shadow clearance ' + step);
        }
        const nav = q('.trip-controls').getBoundingClientRect();
        const fill = q('.track span').getBoundingClientRect().width / q('.track').getBoundingClientRect().width;
        if (visible.length !== count || prev.disabled !== (step === 0) || next.disabled !== (last === 5) ||
            q('.trip-position').textContent !== range + ' of 5' || Math.abs(fill - last / 5) > 0.01 ||
            (count === 1 ? nav.top < area.bottom : nav.bottom > area.top)) mismatches.push('navigation ' + step);
        for (const card of visible) {
          const rect = card.getBoundingClientRect();
          if (rect.width && rect.left >= -1 && rect.right <= innerWidth + 1) seen.add(card.dataset.id);
          if (Math.abs(area.height - rect.height) > 1 || card.scrollHeight > card.clientHeight + 1 ||
              (innerWidth <= 414 && (rect.width < innerWidth * 0.88 || rect.width > innerWidth * 0.94))) {
            mismatches.push('card ' + card.dataset.id);
          }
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
      const disclosure = q('#packages details');
      disclosure.open = true;
      for (const card of all('#packages details .pkg-card')) {
        const rect = card.getBoundingClientRect();
        if (rect.width && rect.left >= -1 && rect.right <= innerWidth + 1) seen.add(card.dataset.id);
      }
      const clips = all('.pkg-features li,.pax-controls,.pkg-footer,.pkg-price-box,.review-card,.card-footer,.pax-total,.pax-total-box,.pkg-title')
        .filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.className);
      disclosure.open = false;
      return {
        width: document.documentElement.scrollWidth,
        cards: Array.from(seen), ended, returned: slider.swiper.isBeginning, mismatches, clips,
        gallery: all('#gallery .gallery-wrapper img').filter(el => el.offsetWidth && el.checkVisibility()).length,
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
  // Root text scaling can overflow individual cards even when the page hides overflow.
  for (const [width, height] of [[320, 568], [1024, 768], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    for (const scale of [125, 200]) {
      await page.evaluate(async scale => {
        document.documentElement.style.fontSize = scale + '%';
        await document.fonts.ready;
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      }, scale);
      const clipped = await page.evaluate(() => {
        const selectors = '.card-title,.card-description,.card-footer,.reviewer-avatar,.contact-grid,.contact-btn,.address-box';
        return Array.from(document.querySelectorAll(selectors))
          .filter(el => el.scrollWidth > el.clientWidth + 1)
          .map(el => el.className);
      });
      assert.deepEqual(clipped, [], width + 'px at ' + scale + '%');
    }
  }
  await ctx.close();
});
