import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const DIST_DIR = path.resolve('dist');
const OUT_JSON = path.resolve('reports/development/plan-113-expand-existing-recipe-banks/stage2-admission-verify.json');
const STAGE2_BANK_IDS = [
  'like-denominator-addition',
  'sum-under-one',
  'like-denominator-subtraction',
  'symbolic-fraction-comparison',
  'number-line-collection',
  'fraction-distance',
  'directed-number-line-endpoint',
  'mixed-number-addition-without-regrouping',
  'plan113-missing-fraction',
  'long-add-preview',
  'long-subtract-preview',
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.json': 'application/json',
};

function startDistServer() {
  const server = http.createServer(async (req, res) => {
    try {
      const reqPath = (req.url || '/').split('?')[0];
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

async function openChooserAndSelect(page, selector) {
  const chooser = page.locator('[data-entry-chooser]');
  if ((await chooser.getAttribute('aria-expanded')) === 'false') {
    await chooser.click();
  }
  await page.locator(selector).click();
  await page.locator('.app-episode:not([hidden])').waitFor();
}

async function measureOverflow(page) {
  return page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
}

async function main() {
  const { server, baseUrl } = await startDistServer();
  const browser = await chromium.launch({ headless: true });
  const results = {
    baseUrl,
    chooserButtonCount: 0,
    uniqueChooserIds: 0,
    chooserGroupCount: 0,
    hasMagnitudeSessionEntry: false,
    layoutSweeps: [],
    orq02CombinedSubtraction: null,
    combinedAddition360: null,
    missingFractionJourney: null,
    plan111Narrow360: {},
    managedStartOk: false,
    magnitudeSessionOk: false,
    localStorageKeysAfterAll: [],
    errors: [],
  };

  try {
    const configs = [
      { name: 'desktop-1280x800', viewport: { width: 1280, height: 800 }, text200: false },
      { name: 'chromebook-1093x614', viewport: { width: 1093, height: 614 }, text200: false },
      { name: 'mobile-360x740', viewport: { width: 360, height: 740 }, text200: false },
      { name: 'mobile-360x740-200pct', viewport: { width: 360, height: 740 }, text200: true },
    ];

    {
      const ctx = await browser.newContext({ viewport: configs[0].viewport });
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(`pageerror:${e.message}`));
      page.on('console', (m) => { if (m.type() === 'error') errors.push(`console:${m.text()}`); });
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.locator('[data-entry-chooser]').click();
      const meta = await page.evaluate(() => {
        const groups = document.querySelectorAll('.app-chooser-group');
        const buttons = [...document.querySelectorAll('.app-practice-list [data-practice-type]')];
        const mag = document.querySelector('.app-practice-list [data-session-entry="magnitude"]');
        return {
          groupCount: groups.length,
          ids: buttons.map((b) => b.getAttribute('data-practice-type')),
          hasMagnitude: Boolean(mag),
        };
      });
      results.chooserButtonCount = meta.ids.length;
      results.uniqueChooserIds = new Set(meta.ids).size;
      results.chooserGroupCount = meta.groupCount;
      results.hasMagnitudeSessionEntry = meta.hasMagnitude;
      if (results.chooserButtonCount !== 25 || results.uniqueChooserIds !== 25 || results.chooserGroupCount !== 5 || !results.hasMagnitudeSessionEntry) {
        throw new Error(`Unexpected chooser metadata: ${JSON.stringify(meta)}`);
      }
      if (errors.length) results.errors.push(...errors);
      await ctx.close();
    }

    for (const cfg of configs) {
      const ctx = await browser.newContext({ viewport: cfg.viewport });
      const page = await ctx.newPage();
      const pageErrors = [];
      page.on('pageerror', (e) => pageErrors.push(`pageerror:${e.message}`));
      page.on('console', (m) => { if (m.type() === 'error') pageErrors.push(`console:${m.text()}`); });
      const checks = [];
      for (const id of STAGE2_BANK_IDS) {
        await page.goto(baseUrl, { waitUntil: 'networkidle' });
        if (cfg.text200) await page.evaluate(() => { document.documentElement.style.fontSize = '32px'; });
        await openChooserAndSelect(page, `[data-practice-type="${id}"]`);
        const ov = await measureOverflow(page);
        if (ov.scrollWidth > ov.clientWidth + 1) {
          throw new Error(`Overflow on ${id} at ${cfg.name}: ${JSON.stringify(ov)}`);
        }
        checks.push({ id, ...ov });
      }
      if (pageErrors.length) results.errors.push(...pageErrors.map((e) => `${cfg.name}:${e}`));
      results.layoutSweeps.push({ config: cfg.name, bankCount: checks.length, maxOverflowDelta: Math.max(...checks.map((c) => c.scrollWidth - c.clientWidth)) });
      await ctx.close();
    }

    // Focused narrow-360px / 200% CSS checks (ORQ-02 combined subtraction, combined addition wrapping, Plan 111 1.44x, missing fraction)
    {
      const ctx = await browser.newContext({ viewport: { width: 360, height: 740 } });
      const page = await ctx.newPage();
      page.on('pageerror', (e) => results.errors.push(`narrow360:${e.message}`));
      page.on('console', (m) => { if (m.type() === 'error') results.errors.push(`narrow360-console:${m.text()}`); });

      // 1. ORQ-02 combined subtraction + accepted equation wrapping (visual & linear)
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => { document.documentElement.style.fontSize = '32px'; });
      await openChooserAndSelect(page, '[data-practice-type="long-subtract-preview"]');
      await page.locator('.app-visual-view .active-beat-controls button').first().click();
      const subHelpCheckOrder = await page.evaluate(() => {
        const help = document.querySelector('.app-visual-view .active-beat-controls .app-secondary-button');
        const check = document.querySelector('.app-visual-view .active-beat-controls .control-submit-btn');
        return {
          helpText: help?.textContent?.trim(),
          checkText: check?.textContent?.trim(),
          helpBeforeCheck: Boolean(help && check && (help.compareDocumentPosition(check) & Node.DOCUMENT_POSITION_FOLLOWING)),
        };
      });
      if (subHelpCheckOrder.helpText !== 'Need help?' || subHelpCheckOrder.checkText !== 'Check' || !subHelpCheckOrder.helpBeforeCheck) {
        throw new Error(`Combined subtraction Help/Check order mismatch: ${JSON.stringify(subHelpCheckOrder)}`);
      }
      await page.locator('.app-visual-view #operate-fraction-numerator-input').fill('3');
      await page.locator('.app-visual-view #operate-fraction-denominator-input').fill('8');
      await page.locator('.app-visual-view .control-submit-btn').click();
      const successText = (await page.locator('.app-visual-view .house-success').innerText()).trim();
      if (successText !== "That's right.") {
        throw new Error(`ORQ-02 fix failed: expected "That's right.", got ${JSON.stringify(successText)}`);
      }
      const subVisOv = await measureOverflow(page);
      if (subVisOv.scrollWidth > subVisOv.clientWidth + 1) throw new Error(`Combined subtraction visual overflow: ${JSON.stringify(subVisOv)}`);
      await page.locator('.app-view-toggle').click();
      const subLinOv = await measureOverflow(page);
      if (subLinOv.scrollWidth > subLinOv.clientWidth + 1) throw new Error(`Combined subtraction linear overflow: ${JSON.stringify(subLinOv)}`);
      results.orq02CombinedSubtraction = { successText, subHelpCheckOrder, visualOverflow: subVisOv, linearOverflow: subLinOv };

      // 2. Combined addition accepted equation wrapping at 360px / 200% (visual & linear)
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => { document.documentElement.style.fontSize = '32px'; });
      await openChooserAndSelect(page, '[data-practice-type="long-add-preview"]');
      await page.locator('.app-visual-view .active-beat-controls .control-btn').first().click();
      await page.locator('.app-visual-view .control-choice-btn').first().click();
      await page.locator('.app-visual-view #operate-fraction-numerator-input').fill('5');
      await page.locator('.app-visual-view #operate-fraction-denominator-input').fill('7');
      await page.locator('.app-visual-view .control-submit-btn').click();
      const addSuccess = (await page.locator('.app-visual-view .active-beat-prompt').innerText()).trim();
      const addVisOv = await measureOverflow(page);
      await page.locator('.app-view-toggle').click();
      const addLinOv = await measureOverflow(page);
      if (addVisOv.scrollWidth > addVisOv.clientWidth + 1 || addLinOv.scrollWidth > addLinOv.clientWidth + 1) {
        throw new Error(`Combined addition overflow: visual=${JSON.stringify(addVisOv)} linear=${JSON.stringify(addLinOv)}`);
      }
      results.combinedAddition360 = { addSuccess, visualOverflow: addVisOv, linearOverflow: addLinOv };

      // 3. plan113-missing-fraction at 360px / 200% + house-style order + primary Next + Plan 111 stack check
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => { document.documentElement.style.fontSize = '32px'; });
      await openChooserAndSelect(page, '[data-practice-type="plan113-missing-fraction"]');
      const eqLabel = await page.locator('.p107-equation').getAttribute('aria-label');
      // Navigate stages using aria-label equation numbers until 'answer' stage is reached or solve denominator -> rename -> answer
      const solveCurrentMissing = async () => {
        const m = eqLabel.match(/Equation:\s*(blank|(?:\d+ over \d+))\s+(plus|minus)\s+(blank|(?:\d+ over \d+))\s+equals\s+(\d+) over (\d+)/);
        if (!m) throw new Error(`Cannot parse missing eq: ${eqLabel}`);
        const [, leftStr, op, rightStr, eqNStr, eqDStr] = m;
        const firstFrac = leftStr === 'blank' ? rightStr : leftStr;
        const [fn, fd] = firstFrac.match(/(\d+) over (\d+)/).slice(1).map(Number);
        const en = Number(eqNStr);
        const ed = Number(eqDStr);
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const lcm = (fd * ed) / gcd(fd, ed);
        const fScaled = (fn * lcm) / fd;
        const eScaled = (en * lcm) / ed;
        const ansNum = op === 'plus'
          ? eScaled - fScaled
          : leftStr === 'blank'
            ? eScaled + fScaled
            : fScaled - eScaled;
        return { fd, ed, fn, en, lcm, ansNum };
      };
      const mathInfo = await solveCurrentMissing();
      const helpCheckMissing = await page.evaluate(() => {
        const help = document.querySelector('.plan107-staged button.app-secondary-button');
        const check = document.querySelector('.plan107-staged button.control-btn');
        return {
          helpText: help?.textContent?.trim(),
          checkText: check?.textContent?.trim(),
          helpBeforeCheck: Boolean(help && check && (help.compareDocumentPosition(check) & Node.DOCUMENT_POSITION_FOLLOWING)),
        };
      });
      if (helpCheckMissing.helpText !== 'Need help?' || helpCheckMissing.checkText !== 'Check' || !helpCheckMissing.helpBeforeCheck) {
        throw new Error(`Missing fraction Help/Check mismatch: ${JSON.stringify(helpCheckMissing)}`);
      }
      // Stage denominator if needed
      if (await page.getByLabel('Common denominator').count()) {
        await page.getByLabel('Common denominator').fill(String(mathInfo.lcm));
        await page.getByRole('button', { name: 'Check' }).click();
      }
      // Stage rename if needed
      for (const input of await page.locator('.plan107-staged .p107-fixed-stack input').all()) {
        const aria = await input.getAttribute('aria-label');
        const orig = await input.evaluate((node) => {
          const row = node.closest('.p107-rename');
          return row?.textContent || '';
        });
        const fracMatch = orig.match(/(\d+)\s*(\d+)\s*=\s*/);
        const scaled = aria.toLowerCase().includes('first')
          ? (mathInfo.fn * mathInfo.lcm) / mathInfo.fd
          : (mathInfo.en * mathInfo.lcm) / mathInfo.ed;
        await input.fill(String(scaled));
      }
      if (await page.locator('.plan107-staged .p107-fixed-stack input').count()) {
        await page.getByRole('button', { name: 'Check' }).click();
      }
      // Stage answer: verify wrong -> right -> primary Next button
      await page.getByLabel('Numerator').fill('999');
      await page.getByLabel('Denominator').fill(String(mathInfo.lcm));
      await page.getByRole('button', { name: 'Check' }).click();
      const wrongMissing = (await page.locator('#plan107-staged-feedback').innerText()).trim();
      await page.getByLabel('Numerator').fill(String(mathInfo.ansNum));
      await page.getByLabel('Denominator').fill(String(mathInfo.lcm));
      const ovMissingActive = await measureOverflow(page);
      await page.getByRole('button', { name: 'Check' }).click();
      const nextBtn = page.getByRole('button', { name: 'Next problem' });
      await nextBtn.waitFor();
      const nextColor = await nextBtn.evaluate((b) => getComputedStyle(b).backgroundColor);
      if (nextColor !== 'rgb(2, 132, 199)') throw new Error(`Expected primary blue Next, got ${nextColor}`);
      results.missingFractionJourney = { eqLabel, helpCheckMissing, wrongMissing, nextColor, ovMissingActive };

      // 4. Plan 111 1.44x CSS narrow check on plan104-product and plan104-decimal-reverse
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => { document.documentElement.style.fontSize = '32px'; });
      await openChooserAndSelect(page, '[data-practice-type="plan104-product"]');
      results.plan111Narrow360.product = {
        overflow: await measureOverflow(page),
        structuredWidth: await page.locator('.p100-structured').evaluate((e) => e.getBoundingClientRect().width),
      };
      if (results.plan111Narrow360.product.overflow.scrollWidth > results.plan111Narrow360.product.overflow.clientWidth + 1) {
        throw new Error(`Product 360/200% overflow: ${JSON.stringify(results.plan111Narrow360.product)}`);
      }

      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => { document.documentElement.style.fontSize = '32px'; });
      await openChooserAndSelect(page, '[data-practice-type="plan104-decimal-reverse"]');
      await page.locator('input[name="p109-choice"]').first().check();
      await page.getByRole('button', { name: 'Check' }).click();
      results.plan111Narrow360.decimalReverse = {
        overflow: await measureOverflow(page),
        entryWidth: await page.locator('.p101-fraction-entry').evaluate((e) => e.getBoundingClientRect().width),
      };
      if (results.plan111Narrow360.decimalReverse.overflow.scrollWidth > results.plan111Narrow360.decimalReverse.overflow.clientWidth + 1) {
        throw new Error(`Decimal-reverse 360/200% overflow: ${JSON.stringify(results.plan111Narrow360.decimalReverse)}`);
      }

      // 5. Managed Start & Magnitude Session + untouched localStorage
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.locator('[data-session-entry="comparison"]').click();
      await page.locator('.app-episode:not([hidden])').waitFor();
      results.managedStartOk = true;

      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await openChooserAndSelect(page, '[data-session-entry="magnitude"]');
      results.magnitudeSessionOk = true;
      results.localStorageKeysAfterAll = await page.evaluate(() => Object.keys(localStorage));

      await ctx.close();
    }

    if (results.errors.length > 0) {
      throw new Error(`Errors recorded: ${JSON.stringify(results.errors)}`);
    }
    await fs.writeFile(OUT_JSON, JSON.stringify(results, null, 2));
    console.log(JSON.stringify(results, null, 2));
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
