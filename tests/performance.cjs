// Optional lab tools live outside the application's dependencies. See docs/performance/README.md.
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { gzipSync } = require('node:zlib');
const tools = path.resolve('.phase4-local/tools/node_modules');
const metrics = ['first-contentful-paint', 'largest-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time', 'speed-index'];
const profiles = {
  mobile: [390, 844, 2, 4, 100, 4000, 1000],
  desktop: [1440, 960, 1, 1, 40, 10000, 5000],
};

function serve() {
  const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', png: 'image/png',
    webp: 'image/webp', woff2: 'font/woff2', svg: 'image/svg+xml', ico: 'image/x-icon' };
  const root = path.resolve(process.env.BUILD || 'dist');
  const files = new Map();
  for (const file of fs.readdirSync(root, { recursive: true })) {
    const ext = path.extname(file).slice(1);
    if (!types[ext]) continue;
    const gzip = ['html', 'js', 'css', 'svg'].includes(ext);
    const data = fs.readFileSync(path.join(root, file));
    const body = gzip ? gzipSync(data, { level: 6 }) : data;
    files.set('/' + file, { body, headers: {
      'Content-Type': types[ext], 'Content-Length': body.length,
      'Cache-Control': file === 'sw.js' || ext === 'html' ? 'no-store' : 'public, max-age=3600',
      ...(gzip ? { 'Content-Encoding': 'gzip' } : {}),
    } });
  }
  return http.createServer((req, res) => {
    const item = files.get(req.url === '/' ? '/index.html' : req.url);
    if (!item) return res.writeHead(404).end();
    res.writeHead(200, item.headers).end(item.body);
  });
}

async function run() {
  const { default: lighthouse } = await import(path.join(tools, 'lighthouse/core/index.js'));
  const { launch } = await import(path.join(tools, 'chrome-launcher/dist/index.js'));
  const [label, count = '3'] = process.argv.slice(2);
  if (!label || !/^[a-z0-9-]+$/.test(label)) throw Error('Supply an evidence label');
  const server = serve();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = 'http://127.0.0.1:' + server.address().port + '/';
  const data = [];
  const file = 'docs/performance/' + label + '.json';
  const chrome = await launch({ chromePath: process.env.CHROME_PATH, chromeFlags: ['--headless=new', '--disable-dev-shm-usage'] });
  try {
    for (let i = 0; i < Number(count); i++) {
      for (const [formFactor, profile] of Object.entries(profiles)) {
        const [width, height, deviceScaleFactor, cpuSlowdownMultiplier, requestLatencyMs, downloadThroughputKbps, uploadThroughputKbps] = profile;
        for (const warm of (i || process.env.COLD_ONLY ? [false] : [false, true])) {
          const { lhr } = await lighthouse(url, {
            port: chrome.port, formFactor, emulatedUserAgent: false, disableStorageReset: warm,
            screenEmulation: { mobile: formFactor === 'mobile', width, height, deviceScaleFactor, disabled: false },
            throttlingMethod: 'devtools', throttling: { cpuSlowdownMultiplier, requestLatencyMs, downloadThroughputKbps, uploadThroughputKbps },
            onlyAudits: [...metrics, 'network-requests', 'lcp-breakdown-insight', 'render-blocking-insight'],
            logLevel: 'error', maxWaitForLoad: 45000,
          });
          if (lhr.runtimeError) throw Error(lhr.runtimeError.message);
          const audits = lhr.audits;
          const row = { formFactor, warm };
          for (const [i, key] of metrics.entries()) {
            const value = audits[key].numericValue;
            if (!Number.isFinite(value)) throw Error(key + ': ' + audits[key].errorMessage);
            row[['fcp', 'lcp', 'cls', 'tbt', 'si'][i]] = i === 2 ? +value.toFixed(5) : Math.round(value);
          }
          row.element = audits['lcp-breakdown-insight']?.details?.items?.find(x => x.selector)?.selector;
          const requests = audits['network-requests'].details.items.filter(x => x.url.startsWith('http'));
          row.requests = requests.length;
          row.bytes = {};
          for (const { resourceType, transferSize } of requests) {
            row.bytes[resourceType] = (row.bytes[resourceType] || 0) + transferSize;
          }
          console.log(formFactor, warm ? 'warm' : 'cold', JSON.stringify(row));
          if (!i && !warm) {
            const details = Object.fromEntries(['render-blocking-insight','lcp-breakdown-insight','network-requests'].map(k => [k, audits[k]?.details]));
            fs.writeFileSync('.phase4-local/' + label + '-' + formFactor + '.json', JSON.stringify(details));
          }
          data.push(row);
          fs.writeFileSync(file, JSON.stringify({ lighthouse: lhr.lighthouseVersion, runs: data }, null, 2) + '\n');
        }
      }
    }
  } finally {
    await chrome.kill();
    server.close();
  }
}

module.exports = { serve, profiles };
if (require.main === module) run().catch(error => { console.error(error); process.exitCode = 1; });
