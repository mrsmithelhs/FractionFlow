import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const DIST_DIR = path.resolve('dist');
const OUT_JSON = path.resolve('reports/development/plan-112-integrate-ready-problem-banks/ordinary-admission-verify.json');
const PLAN112_BANK_IDS = [
  'unlike-denominator-subtraction',
  'mixed-number-addition-with-regrouping',
  'mixed-number-subtraction-without-decomposition',
  'mixed-number-subtraction-with-decomposition',
  'plan104-product',
  'plan104-set',
  'plan104-decimal-forward',
  'plan104-decimal-reverse',
  'plan104-improper',
  'plan104-benchmark',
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

async function openChooserAndSelect(page, bankId) {
  const chooser = page.locator('[data-entry-chooser]');
  if ((await chooser.getAttribute('aria-expanded')) === 'false') {
    await chooser.click();
  }
  await page.locator(`[data-practice-type="${bankId}"]`).click();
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
    chooserCount: 0,
    chooserGroupCount: 0,
    uniqueChooserIds: 0,
    layoutSweeps: [],
    benchmarkVisit: null,
    journeys: {},
    managedStartOk: false,
    localStorageKeysAfterAll: [],
    errors: [],
  };

  try {
    // 1. Chooser verification + 4-config sweep across all 10 Plan 112 banks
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
      const chooser = page.locator('[data-entry-chooser]');
      await chooser.click();
      const chooserMeta = await page.evaluate(() => {
        const groups = document.querySelectorAll('.app-chooser-group');
        const buttons = [...document.querySelectorAll('.app-practice-list [data-practice-type]')];
        return {
          groupCount: groups.length,
          ids: buttons.map((b) => b.getAttribute('data-practice-type')),
        };
      });
      results.chooserCount = chooserMeta.ids.length;
      results.chooserGroupCount = chooserMeta.groupCount;
      results.uniqueChooserIds = new Set(chooserMeta.ids).size;
      if (results.chooserCount !== 22 || results.uniqueChooserIds !== 22 || results.chooserGroupCount !== 5) {
        throw new Error(`Unexpected chooser metadata: ${JSON.stringify(chooserMeta)}`);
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

      const bankChecks = [];
      for (const bankId of PLAN112_BANK_IDS) {
        await page.goto(baseUrl, { waitUntil: 'networkidle' });
        if (cfg.text200) {
          await page.evaluate(() => { document.documentElement.style.fontSize = '32px'; });
        }
        await openChooserAndSelect(page, bankId);
        const ov = await measureOverflow(page);
        const ok = ov.scrollWidth <= ov.clientWidth + 1;
        if (!ok) {
          throw new Error(`Horizontal overflow in ${bankId} at ${cfg.name}: ${JSON.stringify(ov)}`);
        }
        bankChecks.push({ bankId, ...ov });
      }
      if (pageErrors.length) results.errors.push(...pageErrors.map((x) => `${cfg.name}:${x}`));
      results.layoutSweeps.push({ config: cfg.name, bankCount: bankChecks.length, maxOverflowDelta: Math.max(...bankChecks.map((b) => b.scrollWidth - b.clientWidth)) });
      await ctx.close();
    }

    // 2. Full 6-item plan104-benchmark visit + wrong->right + Help + Back to start + fresh re-entry draw
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await ctx.newPage();
      page.on('pageerror', (e) => results.errors.push(`benchmark:${e.message}`));
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await openChooserAndSelect(page, 'plan104-benchmark');

      const seenExpressions = [];
      for (let i = 0; i < 6; i += 1) {
        const exprLabel = await page.locator('.p103-expression').getAttribute('aria-label');
        seenExpressions.push(exprLabel);
        const match = exprLabel.match(/(\d+) over (\d+) plus (\d+) over (\d+)/);
        if (!match) throw new Error(`Could not parse benchmark expression: ${exprLabel}`);
        const [, an, ad, bn, bd] = match.map(Number);
        const left = an * bd + bn * ad;
        const right = ad * bd;
        const correctVal = left < right ? 'less' : left === right ? 'equal' : 'greater';
        const wrongVal = correctVal === 'less' ? 'greater' : 'less';

        if (i === 0) {
          // Help toggle + wrong-answer recovery check on item 0
          await page.getByRole('button', { name: 'Help' }).click();
          await page.locator('.p103-help').waitFor();
          await page.getByRole('button', { name: 'Hide help' }).click();

          await page.locator(`input[name="p103-choice"][value="${wrongVal}"]`).check();
          await page.getByRole('button', { name: 'Check' }).click();
          const wrongMsg = await page.locator('.p103-status').textContent();
          if (!wrongMsg.includes('Try again')) throw new Error(`Expected wrong recovery message, got: ${wrongMsg}`);
        }

        await page.locator(`input[name="p103-choice"][value="${correctVal}"]`).check();
        await page.getByRole('button', { name: 'Check' }).click();
        const rightMsg = await page.locator('.p103-status').textContent();
        if (!rightMsg.includes("That's right")) throw new Error(`Expected right message, got: ${rightMsg}`);

        if (i < 5) {
          await page.getByRole('button', { name: 'Next problem' }).click();
        } else {
          const nextCount = await page.getByRole('button', { name: 'Next problem' }).count();
          if (nextCount !== 0) throw new Error('Expected Next problem absent on 6th item');
          await page.getByRole('button', { name: 'Back to start' }).click();
          await page.locator('.app-entry-page:not([hidden])').waitFor();
        }
      }

      // Re-entry and verify fresh draw
      await openChooserAndSelect(page, 'plan104-benchmark');
      const secondRunExpressions = [];
      for (let i = 0; i < 2; i += 1) {
        const exprLabel = await page.locator('.p103-expression').getAttribute('aria-label');
        secondRunExpressions.push(exprLabel);
        const match = exprLabel.match(/(\d+) over (\d+) plus (\d+) over (\d+)/);
        const [, an, ad, bn, bd] = match.map(Number);
        const left = an * bd + bn * ad;
        const right = ad * bd;
        const correctVal = left < right ? 'less' : left === right ? 'equal' : 'greater';
        await page.locator(`input[name="p103-choice"][value="${correctVal}"]`).check();
        await page.getByRole('button', { name: 'Check' }).click();
        if (i === 0) await page.getByRole('button', { name: 'Next problem' }).click();
      }
      if (new Set(seenExpressions).size !== 6) {
        throw new Error(`Expected 6 unique benchmark expressions, got: ${JSON.stringify(seenExpressions)}`);
      }
      if (seenExpressions[0] === secondRunExpressions[0] && seenExpressions[1] === secondRunExpressions[1]) {
        throw new Error(`Re-entry repeated identical prefix: ${JSON.stringify(secondRunExpressions)}`);
      }
      results.benchmarkVisit = {
        completedItems: seenExpressions.length,
        uniqueItems: new Set(seenExpressions).size,
        firstRunSample: seenExpressions.slice(0, 2),
        reentrySample: secondRunExpressions,
      };
      await ctx.close();
    }

    // 3. Representative journeys: product, set, decimal-forward, decimal-reverse, improper, managed Start
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await ctx.newPage();
      page.on('pageerror', (e) => results.errors.push(`journeys:${e.message}`));

      // plan104-product
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await openChooserAndSelect(page, 'plan104-product');
      await page.getByRole('button', { name: 'Read the steps' }).click();
      await page.getByRole('button', { name: 'Show the picture' }).click();
      const prodAria = await page.locator('.reference').getAttribute('aria-label');
      const pm = prodAria.match(/One length is (\d+) of (\d+) equal parts of one meter\. There are (\d+) equal lengths\./);
      const [, pa, pb, pq] = pm.map(Number);
      const totalNum = pa * pq;
      const whole = Math.floor(totalNum / pb);
      const rem = totalNum % pb;
      if (whole > 0) await page.getByLabel('Whole number').fill(String(whole));
      if (rem > 0) {
        await page.getByLabel('Top (numerator)').fill(String(rem));
        await page.getByLabel('Bottom (denominator)').fill(String(pb));
      }
      await page.getByRole('button', { name: 'Check' }).click();
      await page.getByRole('button', { name: 'Next problem' }).waitFor();
      results.journeys.product = { aria: prodAria, solved: `${whole} ${rem}/${pb}` };

      // plan104-set
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await openChooserAndSelect(page, 'plan104-set');
      await page.getByRole('button', { name: 'Group counters' }).click();
      const setMeta = await page.evaluate(() => {
        const text = document.querySelector('.app-visual-view').textContent;
        const circleCount = document.querySelectorAll('.app-visual-view svg circle').length;
        const stacked = [...document.querySelectorAll('.app-visual-view .stacked-fraction, .app-visual-view .fraction-inline, .app-visual-view [aria-label*="over"]')]
          .map((el) => el.getAttribute('aria-label') || el.textContent);
        const h1 = document.querySelector('.app-visual-view h1')?.getAttribute('aria-label') || document.querySelector('.app-visual-view h1')?.textContent;
        return { text, circleCount, stacked, h1 };
      });
      // Parse "a over b of q" or digits from SVG/title
      const setPrompt = `${setMeta.h1} ${setMeta.stacked.join(' ')} ${setMeta.text}`;
      let sNum, sDen, sQty;
      const smAria = setPrompt.match(/(\d+)\s+over\s+(\d+)/);
      const smSlash = setPrompt.match(/(\d+)\s*\/\s*(\d+)/);
      if (smAria) [, sNum, sDen] = smAria.map(Number);
      else if (smSlash) [, sNum, sDen] = smSlash.map(Number);
      else {
        const nums = [...document.querySelectorAll('.app-visual-view .fraction-num, .app-visual-view .fraction-den')];
        throw new Error(`Could not parse set prompt: ${JSON.stringify(setMeta)}`);
      }
      sQty = setMeta.circleCount;
      const setAns = (sNum * sQty) / sDen;
      await page.getByLabel('How many counters?').fill(String(setAns));
      await page.getByRole('button', { name: 'Check' }).click();
      await page.getByRole('button', { name: 'Next problem' }).waitFor();
      results.journeys.set = { count: sQty, frac: `${sNum}/${sDen}`, solved: setAns };

      // plan104-decimal-forward (Enter + shell view toggle; handles both 3-stage rename and direct decimal items)
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await openChooserAndSelect(page, 'plan104-decimal-forward');
      const fracAria = await page.locator('.app-visual-view p [aria-label*="over"], .app-visual-view p .symbolic-fraction').first().evaluate((el) => {
        const own = el.getAttribute('aria-label');
        if (own) return own;
        const spans = [...el.querySelectorAll('span')].map((s) => s.textContent.trim()).filter(Boolean);
        return spans.join(' ');
      });
      const dfNums = fracAria.match(/(\d+)\D+(\d+)/);
      const dfN = Number(dfNums[1]);
      const dfD = Number(dfNums[2]);
      const chosenDen = 10 % dfD === 0 ? 10 : 100;
      const renamedNum = (dfN * chosenDen) / dfD;
      const decimalStr = chosenDen === 10
        ? `0.${renamedNum}`
        : `0.${String(renamedNum).padStart(2, '0')}`;

      const viewToggle = page.locator('.app-view-toggle');
      const toggleLabelBefore = (await viewToggle.textContent()).trim();
      await viewToggle.click();
      await viewToggle.click();

      const hasChoiceStage = (await page.locator('input[name="p109-choice"]').count()) > 0;
      if (hasChoiceStage) {
        await page.locator(`input[name="p109-choice"][value="${chosenDen}"]`).check();
        await page.getByRole('button', { name: 'Check' }).click();

        const numField = page.getByLabel('Numerator');
        await numField.fill(String(renamedNum));
        await numField.press('Enter');
      }

      const decField = page.getByLabel('Decimal');
      await decField.fill(decimalStr);
      await decField.press('Enter');
      await page.getByRole('button', { name: 'Next problem' }).waitFor();
      results.journeys.decimalForward = { source: `${dfN}/${dfD}`, chosenDen, hasChoiceStage, decimalStr, viewToggleLabel: toggleLabelBefore };

      // plan104-decimal-reverse
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await openChooserAndSelect(page, 'plan104-decimal-reverse');
      const decText = (await page.locator('.app-visual-view h1 + p').textContent()).trim();
      const decDigits = decText.split('.')[1];
      const unitChoice = decDigits.length === 1 ? 'tenths' : 'hundredths';
      const revDen = decDigits.length === 1 ? 10 : 100;
      const revNum = Number(decDigits);
      await page.locator(`input[name="p109-choice"][value="${unitChoice}"]`).check();
      await page.getByRole('button', { name: 'Check' }).click();
      await page.getByLabel('Numerator').fill(String(revNum));
      await page.getByLabel('Denominator').fill(String(revDen));
      await page.getByRole('button', { name: 'Check' }).click();
      await page.getByRole('button', { name: 'Next problem' }).waitFor();
      results.journeys.decimalReverse = { source: decText, unitChoice, answer: `${revNum}/${revDen}` };

      // plan104-improper
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await openChooserAndSelect(page, 'plan104-improper');
      const impAria = await page.locator('.p102-source').getAttribute('aria-label');
      const impTitle = await page.locator('.app-visual-view h1').textContent();
      const dMap = { halves: 2, thirds: 3, fourths: 4, fifths: 5, sixths: 6, eighths: 8 };
      let impAns;
      const wholeAndMatch = impAria.match(/^(\d+) and (\d+)\/(\d+)$/);
      if (wholeAndMatch) {
        const [, iw, ir, id] = wholeAndMatch.map(Number);
        impAns = iw * id + ir;
      } else {
        const iw = Number(impAria);
        const unitName = Object.keys(dMap).find((u) => impTitle.includes(u));
        impAns = iw * dMap[unitName];
      }
      await page.locator('.p102-fraction input').fill(String(impAns));
      await page.getByRole('button', { name: 'Check' }).click();
      await page.getByRole('button', { name: 'Show text only' }).click();
      await page.getByRole('button', { name: 'Show picture' }).click();
      await page.getByRole('button', { name: 'Next problem' }).waitFor();
      results.journeys.improper = { source: impAria, numeratorAnswer: impAns };

      // Managed Start ("Start a practice session")
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.locator('[data-session-entry="comparison"]').click();
      await page.locator('.app-episode:not([hidden])').waitFor();
      results.managedStartOk = true;

      results.localStorageKeysAfterAll = await page.evaluate(() => Object.keys(localStorage));
      await ctx.close();
    }

    if (results.errors.length > 0) {
      throw new Error(`Console/page errors detected: ${JSON.stringify(results.errors)}`);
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
