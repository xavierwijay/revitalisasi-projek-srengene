// Run against dist. Host checks model the Vercel rule, not actual edge routing.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const check = require('./browser.cjs');
const config = require('../vercel.json');

const robots = config.headers.filter(rule => rule.headers.some(h => h.key.toLowerCase() === 'x-robots-tag'));
assert.equal(robots.length, 1);
const [rule] = robots;
// Vercel's strict /:path* matcher skips the bare slash. Pin the root-inclusive form.
assert.equal(rule.source, '/(.*)');
assert.deepEqual(rule.has, [{ type: 'host', value: { suf: '.vercel.app' } }]);
assert.deepEqual(rule.headers, [{ key: 'X-Robots-Tag', value: 'noindex' }]);
for (const [host, noindex] of Object.entries({
  'revitalisasi-projek-srengene.vercel.app': true,
  'branch-preview.vercel.app': true,
  'www.srengengetrip.online': false,
  'srengengetrip.online': false,
  'preview.vercel.app.example': false,
})) {
  assert.equal(host.endsWith(rule.has[0].value.suf), noindex);
}
assert.doesNotMatch(fs.readFileSync('dist/index.html', 'utf8'), /noindex/i);
assert.deepEqual(config.headers.find(h => h.source === '/sw.js')?.headers,
  [{ key: 'Cache-Control', value: 'no-store' }]);

check(async ({ context }) => {
  for (const width of [390, 1440]) {
    const ctx = await context({ viewport: { width, height: 844 }, reducedMotion: 'no-preference' });
    const page = await ctx.newPage();
    const response = await page.goto('/');
    const headers = response.headers();
    assert.match(headers['content-security-policy'], /frame-ancestors 'none'/);
    assert.equal(headers['x-frame-options'], 'DENY');
    assert.equal(headers['referrer-policy'], 'strict-origin-when-cross-origin');
    assert.equal(headers['x-content-type-options'], 'nosniff');
    assert.equal(headers['permissions-policy'], 'camera=(), microphone=()');
    assert.equal(headers['x-robots-tag'], undefined);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForSelector('.packages-swiper.swiper-initialized');
    const result = await page.evaluate(async () => {
      const header = document.querySelector('#header');
      const transitions = [];
      document.addEventListener('transitionend', e => transitions.push([e.target.id, e.propertyName]));
      const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
      const settle = async el => {
        await frame();
        await frame();
        await Promise.allSettled(el.getAnimations({ subtree: true }).map(a => a.finished));
        await frame();
      };
      const bars = [];
      for (const top of [100, 0]) {
        scrollTo({ top, behavior: 'instant' });
        await settle(header);
        bars.push(header.getBoundingClientRect().top);
      }
      const panels = [];
      for (const [panel, button] of [['#gallery-more', '#gallery-toggle'], ['#packages details', '#packages summary']]) {
        const el = document.querySelector(panel);
        const heights = [el.offsetHeight];
        for (let i = 0; i < 2; i++) {
          // Sample real geometry, including ::details-content on both legs.
          const samples = [];
          document.querySelector(button).click();
          const start = performance.now();
          do {
            await frame();
            samples.push(el.offsetHeight);
          } while (performance.now() - start < 550);
          if (new Set(samples).size < 3) throw Error(panel + ' snapped: ' + samples);
          heights.push(el.offsetHeight);
        }
        panels.push(heights);
      }
      return { bars, panels, transitions, blur: getComputedStyle(header).backdropFilter,
        shadow: getComputedStyle(document.querySelector('.pkg-card')).boxShadow };
    });

    assert.ok(result.bars[0] > 0 && result.bars[1] === 0);
    assert.match(result.blur, /blur/);
    assert.match(result.shadow, /rgba?/);
    for (const [before, open, closed] of result.panels) assert.ok(open > before && before === closed);
    assert.ok(result.transitions.filter(([id, name]) => id === 'header' && name === 'transform').length >= 2);
    console.log(width, result.bars, result.panels, await page.evaluate(() => navigator.userAgent));
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    if (width === 390) await page.locator('#burgerBtn').click();
    const works = await page.evaluate(async () => {
      const art = [...document.images].filter(img => img.offsetWidth && img.src.includes('/_astro/') &&
        !/aboutus[1-4]\./.test(img.src));
      return Promise.all(art.map(async img => {
        img.loading = 'eager';
        await img.decode();
        const box = img.getBoundingClientRect();
        return { name: img.src.split('/').pop().split('.')[0], width: box.width, height: box.height,
          fit: getComputedStyle(img).objectFit };
      }));
    });
    const originals = fs.readdirSync('public/img', { recursive: true }).filter(file => file.endsWith('.png'));
    for (const { name, width, height, fit } of works) {
      const file = originals.find(path => path.split('/').pop() === name + '.png');
      assert.ok(file && width && height, name);
      const png = fs.readFileSync('public/img/' + file);
      const ratio = png.readUInt32BE(16) / png.readUInt32BE(20);
      assert.ok(fit === 'contain' || Math.abs(height - width / ratio) <= 1, name);
    }
    assert.equal(works.length, 18);
    assert.equal(new Set(works.map(({ name }) => name)).size, 17);
    await ctx.close();
  }
});
