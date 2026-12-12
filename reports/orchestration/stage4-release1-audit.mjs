import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const DIST_DIR = path.resolve('dist');
const SRC_DIR = path.resolve('src');
const OUT_JSON = path.resolve('reports/orchestration/stage4-release1-audit.json');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.json': 'application/json',
};

const DEV_FLAGS = [
  '?review-plan114=share&sample=1',
  '?review-plan113=1',
  '?review-plan112=1',
  '?review-wave=106-line',
  '?review-plan108=1&mode=share',
];

const VIEWPORTS = [
  { name: '1280x800', width: 1280, height: 800, scale: 1 },
  { name: '360x740-200pct', width: 360, height: 740, scale: 2 },
];

async function walkFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walkFiles(full)));
    else files.push(full);
  }
  return files;
}

async function runStaticHygieneScan() {
  const patterns = [
    { name: 'windows-local-path', regex: /[A-Za-z]:\\(?:Users|AI)\\/g },
    { name: 'unix-home-path', regex: /\/Users\/[A-Za-z0-9._-]+/g },
    { name: 'analytics-tracker', regex: /googletagmanager|google-analytics|\bgtag\(|mixpanel|amplitude|plausible\.io|segment\.com|sentry\.io/gi },
    { name: 'secret-prefix', regex: /\b(?:AIza[0-9A-Za-z\-_]{20,}|ghp_[0-9A-Za-z]{20,}|AKIA[0-9A-Z]{16})\b/g },
  ];
  const findings = [];
  const srcFiles = await walkFiles(SRC_DIR);
  const distFiles = (await walkFiles(DIST_DIR)).filter((f) => /\.(?:html|js|css)$/.test(f));

  for (const file of [...srcFiles, ...distFiles]) {
    const content = await fs.readFile(file, 'utf8');
    for (const pat of patterns) {
      pat.regex.lastIndex = 0;
      const match = content.match(pat.regex);
      if (match) findings.push({ file: path.relative(process.cwd(), file), pattern: pat.name, count: match.length });
    }
  }
  const indexHtml = await fs.readFile(path.join(DIST_DIR, 'index.html'), 'utf8');
  return {
    srcFilesScanned: srcFiles.length,
    distFilesScanned: distFiles.length,
    hasFractionFlowBaseInIndex: indexHtml.includes('/FractionFlow/assets/'),
    findings,
  };
}

function startDistServer() {
  const server = http.createServer(async (req, res) => {
    try {
      const reqPath = (req.url || '/').split('?')[0];
      if (reqPath === '/favicon.ico') {
        res.writeHead(204).end();
        return;
      }
      if (!reqPath.startsWith('/FractionFlow')) {
        res.writeHead(404).end('Not found');
        return;
      }
      let rel = reqPath.slice('/FractionFlow'.length) || '/';
      if (rel === '/') rel = '/index.html';
      const filePath = path.join(DIST_DIR, rel);
      const data = await fs.readFile(filePath);
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      res.end(data);
    } catch {
      res.writeHead(404).end('Not found');
    }
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}/FractionFlow/` });
    });
  });
}

const staticHygiene = await runStaticHygieneScan();
assert.equal(staticHygiene.findings.length, 0, `Static hygiene findings: ${JSON.stringify(staticHygiene.findings)}`);
assert.equal(staticHygiene.hasFractionFlowBaseInIndex, true, 'dist/index.html missing /FractionFlow/assets/ base');

const { server, baseUrl } = await startDistServer();
const originPrefix = new URL(baseUrl).origin;
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--no-proxy-server'] });

const report = {
  baseUrl,
  staticHygiene,
  launches: [],
  devFlagsFailClosed: [],
  externalRequests: [],
  errors: [],
};

try {
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    page.on('pageerror', (e) => report.errors.push(`${vp.name} pageerror: ${e.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') report.errors.push(`${vp.name} console.error: ${msg.text()}`);
    });
    page.on('request', (req) => {
      const u = req.url();
      if (!u.startsWith(originPrefix) && !u.startsWith('data:') && !u.startsWith('blob:')) {
        report.externalRequests.push({ viewport: vp.name, url: u });
      }
    });

    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.locator('[data-entry-chooser]').click();
    const browseIds = await page.evaluate(() => {
      const ids = [...document.querySelectorAll('[data-entry-role="browse"][data-practice-type]')].map(
        (el) => `[data-entry-role="browse"][data-practice-type="${el.getAttribute('data-practice-type')}"]`,
      );
      ids.push('.app-practice-list [data-session-entry="magnitude"]');
      return ids;
    });
    const allTargets = ['[data-session-entry="comparison"]', ...browseIds];
    assert.equal(allTargets.length, 30, `${vp.name}: expected 30 launch targets (1 Start + 26 practice + 2 long + 1 magnitude)`);

    for (const selector of allTargets) {
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      if (vp.scale === 2) {
        await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      }
      if (selector !== '[data-session-entry="comparison"]') {
        const chooser = page.locator('[data-entry-chooser]');
        if ((await chooser.getAttribute('aria-expanded')) === 'false') await chooser.click();
      }
      await page.locator(selector).click();
      await page.locator('.app-episode:not([hidden])').waitFor();

      const snap = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        itemId: document.querySelector('.app-episode')?.getAttribute('data-current-item-id') ?? null,
        localStorageKeys: window.localStorage.length,
        sessionStorageKeys: window.sessionStorage.length,
        cookie: document.cookie,
      }));
      assert.ok(snap.scrollWidth <= snap.clientWidth, `${vp.name} ${selector}: overflow ${snap.scrollWidth} > ${snap.clientWidth}`);
      assert.equal(snap.localStorageKeys, 0, `${vp.name} ${selector}: localStorage mutated`);
      assert.equal(snap.sessionStorageKeys, 0, `${vp.name} ${selector}: sessionStorage mutated`);
      assert.equal(snap.cookie, '', `${vp.name} ${selector}: cookie set`);
      report.launches.push({ viewport: vp.name, selector, ...snap });
    }

    if (vp.name === '1280x800') {
      for (const query of DEV_FLAGS) {
        await page.goto(baseUrl + query, { waitUntil: 'networkidle' });
        const state = await page.evaluate(() => ({
          entryVisible: !document.querySelector('.app-entry-page')?.hasAttribute('hidden'),
          episodeHidden: Boolean(document.querySelector('.app-episode')?.hasAttribute('hidden')),
        }));
        assert.equal(state.entryVisible, true, `DEV flag ${query} did not stay on entry page`);
        assert.equal(state.episodeHidden, true, `DEV flag ${query} opened an episode in production dist`);
        report.devFlagsFailClosed.push({ query, ...state });
      }
    }

    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}

assert.equal(report.externalRequests.length, 0, `External requests detected: ${JSON.stringify(report.externalRequests)}`);
assert.equal(report.errors.length, 0, `Errors detected: ${JSON.stringify(report.errors)}`);
await fs.writeFile(OUT_JSON, JSON.stringify(report, null, 2) + '\n', 'utf8');
console.log(JSON.stringify({
  ok: true,
  totalLaunches: report.launches.length,
  devFlagsFailClosed: report.devFlagsFailClosed.length,
  externalRequests: report.externalRequests.length,
  errors: report.errors.length,
  staticHygiene,
}, null, 2));
