// Run after npm run build, with Playwright available on NODE_PATH.
const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { createServer } = require('node:http');
const { extname } = require('node:path');
const { chromium } = require('playwright');
const siteHeaders = Object.fromEntries(require('../vercel.json').headers
  .filter(rule => rule.source === '/:path*' && !rule.has && !rule.missing)
  .flatMap(rule => rule.headers.map(({ key, value }) => [key, value])));

module.exports = async function check(run) {
  const errors = [];
  const fixtures = new Map();
  const types = { '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.html': 'text/html' };
  const server = createServer(async (req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname;
    const file = path === '/' ? '/index.html' : path;
    try {
      const data = fixtures.get(file) ?? await readFile('dist' + file);
      res.writeHead(200, { ...siteHeaders, 'Content-Type': types[extname(file)] || 'text/plain', 'Cache-Control': 'no-store' });
      res.end(data);
    } catch {
      errors.push('Missing ' + path);
      res.writeHead(404).end();
    }
  });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = 'http://127.0.0.1:' + server.address().port;
  async function context(options = {}) {
    const ctx = await browser.newContext({ baseURL: origin, ...options });
    // Keep third parties out of local runs. Set LIVE_FONTS=1 for a font check.
    await ctx.route('https://**', route => {
      const host = new URL(route.request().url()).hostname;
      if (process.env.LIVE_FONTS && ['fonts.googleapis.com', 'fonts.gstatic.com'].includes(host)) {
        return route.continue();
      }
      return route.fulfill({ body: '', contentType: host === 'fonts.googleapis.com' ? 'text/css' : 'text/html' });
    });
    ctx.on('page', page => {
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => {
        if (message.type() === 'error') errors.push(message.text());
      });
      page.setDefaultTimeout(10000);
    });
    return ctx;
  }
  try {
    await run({ context, fixtures, origin });
    assert.deepEqual(errors, []);
    console.log('No console errors, page errors or missing local resources');
  } finally {
    await browser.close();
    server.close();
  }
};
