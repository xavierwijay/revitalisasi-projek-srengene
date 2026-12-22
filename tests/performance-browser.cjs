// Supplemental unthrottled lab observations. Run with LIVE_FONTS=1.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const check = require('./browser.cjs');
const label = process.argv[2];
assert.match(label, /^[a-z0-9-]+$/);

function coverage(entries) {
  let total = 0, used = 0;
  for (const entry of entries) {
    if (!entry.url.includes('127.0.0.1')) continue;
    total += (entry.text || entry.source || '').length;
    const ranges = entry.ranges || entry.functions.flatMap(f => f.ranges.filter(r => r.count > 0)
      .map(r => ({ start: r.startOffset, end: r.endOffset })));
    let end = 0;
    for (const r of ranges.sort((a, b) => a.start - b.start)) {
      used += Math.max(0, r.end - Math.max(end, r.start));
      end = Math.max(end, r.end);
    }
  }
  return { total, used };
}

check(async ({ context }) => {
  const report = {};
  for (const width of [390, 1440]) {
    const ctx = await context({ viewport: { width, height: width === 390 ? 844 : 960 } });
    const page = await ctx.newPage();
    page.setDefaultTimeout(30000);
    let mapRequests = 0;
    page.on('request', req => { if (req.url().includes('google.com/maps/embed')) mapRequests++; });
    await page.addInitScript(() => {
      window.samples = { events: [], shifts: [], fontsReady: null };
      new PerformanceObserver(list => {
        for (const e of list.getEntries()) if (e.name === 'click') window.samples.events.push(e.duration);
      }).observe({ type: 'event', durationThreshold: 16 });
      new PerformanceObserver(list => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.samples.shifts.push([Math.round(e.startTime), +e.value.toFixed(5)]);
      }).observe({ type: 'layout-shift' });
      document.fonts.addEventListener('loadingdone', () => window.samples.fontsReady = Math.round(performance.now()));
    });
    await page.coverage.startCSSCoverage();
    await page.coverage.startJSCoverage({ reportAnonymousScripts: false });
    await page.goto('/');
    await page.waitForTimeout(1800);
    const initial = mapRequests;
    const info = await page.evaluate(async () => {
      await document.fonts.ready;
      const faces = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.weight);
      const weights = [...new Set([...document.querySelectorAll('body *')].filter(el =>
        [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) &&
        getComputedStyle(el).fontFamily.includes('Poppins')).map(el => getComputedStyle(el).fontWeight))];
      const images = [...document.images].map(img => [img.getAttribute('src'), img.offsetWidth, img.offsetHeight]);
      return { faces, weights, images };
    });
    fs.writeFileSync('.phase4-local/' + label + '-' + width + '-slots.json', JSON.stringify(info.images));
    delete info.images;
    const css = coverage(await page.coverage.stopCSSCoverage());
    const js = await page.coverage.stopJSCoverage();
    // V8 block coverage contains nested ranges. Count only the most specific range for each span.
    const script = {};
    for (const el of js.filter(e => e.url.includes('127.0.0.1') && e.source)) {
      const bytes = new Uint8Array(el.source.length);
      const ranges = el.functions.flatMap(f => f.ranges).sort((a,b) => (b.endOffset-b.startOffset)-(a.endOffset-a.startOffset));
      for (const r of ranges) bytes.fill(Number(r.count > 0), r.startOffset, r.endOffset);
      const name = el.url.split('/').pop().split('.')[0] || 'inline';
      const counts = script[name] ||= [0, 0];
      counts[0] += bytes.length;
      counts[1] += bytes.reduce((sum, x) => sum + x, 0);
    }
    const card = page.locator('[data-id="5"]');
    await card.evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'end' }));
    await page.waitForTimeout(500);
    const latency = [];
    for (let i = 0; i < 7; i++) {
      await page.evaluate(() => document.addEventListener('click', event => {
        requestAnimationFrame(() => requestAnimationFrame(() => window.sample = Math.round(performance.now() - event.timeStamp)));
      }, { once: true, capture: true }));
      await card.locator('.increase').click();
      await page.waitForFunction(() => window.sample !== undefined);
      latency.push(await page.evaluate(() => { const n = window.sample; delete window.sample; return n; }));
    }
    assert.equal(await card.locator('.pax-number').textContent(), '8');
    await page.locator('iframe').evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
    await page.waitForTimeout(550);
    const samples = await page.evaluate(() => window.samples);
    report[width] = { ...info, css, script, mapRequests: [initial, mapRequests], latency, ...samples };
    console.log(width, JSON.stringify(report[width]));
    await ctx.close();
  }
  fs.writeFileSync('docs/performance/' + label + '-browser.json', JSON.stringify(report, null, 2) + '\n');
});
