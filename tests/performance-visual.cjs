// Run with LIVE_FONTS=1 on baseline and candidate builds, in that order.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const sharp = require('sharp');
const check = require('./browser.cjs');

const label = process.argv[2];
assert.match(label, /^[a-z0-9-]+$/);
const root = '.phase4-local/captures';
const dir = root + '/' + label;
fs.mkdirSync(dir, { recursive: true });

async function compare(image, filename) {
  const file = root + '/baseline/' + filename;
  const [a, b] = await Promise.all([file, image].map(source => sharp(source).removeAlpha().raw().toBuffer()));
  assert.equal(a.length, b.length);
  let sum = 0, large = 0;
  for (let i = 0; i < a.length; i++) {
    const delta = Math.abs(a[i] - b[i]);
    sum += delta;
    if (delta > 24) large++;
  }
  return { mae: +(sum / a.length).toFixed(3), over24Percent: +(large * 100 / a.length).toFixed(3) };
}

check(async ({ context }) => {
  const ctx = await context({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  page.setDefaultTimeout(60000);
  const report = {};
  for (const width of [390, 768, 1440]) {
    const height = width === 390 ? 844 : 960;
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' });
    await page.evaluate(async () => {
      for (const img of document.images) img.loading = 'eager';
      await Promise.all([...document.images].map(img => img.decode()));
      await document.fonts.ready;
      if (![...document.fonts].some(font => font.status === 'loaded' && font.family.includes('Poppins'))) throw Error('Poppins missing');
    });
    const shot = async (name, full = false) => {
      await page.waitForTimeout(350);
      const geometry = await page.evaluate(() => {
        const boxes = [...document.querySelectorAll('body *:not(script,style,path)')].map(el => {
          const r = el.getBoundingClientRect();
          return [r.x, r.y, r.width, r.height].map(n => Math.round(n * 10) / 10);
        }).filter(r => r[2] && r[3]);
        return { boxes, width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight };
      });
      assert.equal(geometry.width, width);
      const key = width + '-' + name;
      const filename = key + '.png';
      const image = await page.screenshot({ path: dir + '/' + filename, fullPage: full,
        ...(full ? { clip: { x: 0, y: 0, width, height: geometry.height } } : {}) });
      fs.writeFileSync(dir + '/' + key + '.json', JSON.stringify(geometry));
      const baseline = JSON.parse(fs.readFileSync(root + '/baseline/' + key + '.json'));
      const moved = geometry.boxes.filter((box, i) => box.some((x, j) => Math.abs(x - (baseline.boxes[i]?.[j] ?? Infinity)) > 1)).length;
      const result = { height: geometry.height, boxes: geometry.boxes.length, moved, ...await compare(image, filename) };
      report[key] = result;
      console.log(key, JSON.stringify(result));
    };
    await shot('hero');
    await shot('full', true);
    if (width <= 768) {
      await page.locator('#burgerBtn').click();
      await shot('dialog');
      await page.keyboard.press('Escape');
    }
    if (width === 390) {
      await page.locator('#mobileExpandBtn').click();
      await page.locator('#gallery').evaluate(el => el.scrollIntoView());
      await shot('expanded');
    }
    await page.evaluate(() => {
      document.querySelector('.packages-swiper').swiper.slideTo(0, 0);
      const card = document.querySelector('[data-id="5"]');
      card.querySelector('.increase').click();
      card.querySelector('.increase').click();
      card.scrollIntoView({ block: 'center', inline: 'nearest' });
    });
    assert.equal(await page.locator('[data-id="5"] .pax-total').textContent(), 'Rp 2.850.000');
    await shot('quote');
  }
  await ctx.close();
  fs.writeFileSync('docs/performance/' + label + '-visual.json', JSON.stringify(report, null, 2) + '\n');
});
