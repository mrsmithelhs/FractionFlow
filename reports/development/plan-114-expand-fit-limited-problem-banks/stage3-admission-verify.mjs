import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { PLAN37_BAR_TO_LINE_BRIDGE_RECORDS_V2 } from '../../../src/content/data/plan37-bar-to-line-bridge-records.js';
import { PLAN53_RECORDS_V2 } from '../../../src/content/data/plan53-two-whole-location-records.js';
import { PLAN58_RECORDS_V2 } from '../../../src/content/data/plan58-whole-plus-fraction-records.js';
import { PLAN84_RECORDS_V2 } from '../../../src/content/plan84-mixed-improper-task.js';
import { PLAN106_RECORDS_V2 } from '../../../src/content/plan106-line-notation-task.js';
import {
  MEASURE_CURATED_V4,
  SHARING_CONTEXTS,
  SHARING_PROTOTYPE,
} from '../../../src/content/plan108-measure-prototype.js';
import { divisionAnswer } from '../../../src/math/plan108-division.js';
import { measurePrototypeProjection } from '../../../src/math/plan108-measure-prototype.js';

const DIST_DIR = path.resolve('dist');
const OUT_JSON = path.resolve('reports/development/plan-114-expand-fit-limited-problem-banks/stage3-admission-verify.json');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.json': 'application/json',
};

const VIEWPORTS = [
  { name: '1280x800', width: 1280, height: 800, scale: 1 },
  { name: '1093x614', width: 1093, height: 614, scale: 1 },
  { name: '360x740', width: 360, height: 740, scale: 1 },
  { name: '360x740-200pct', width: 360, height: 740, scale: 2 },
];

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

async function applyTextScale(page, scale) {
  if (scale === 2) {
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
    });
  }
}

async function openChooserAndSelect(page, selector) {
  const chooser = page.locator('[data-entry-chooser]');
  if ((await chooser.getAttribute('aria-expanded')) === 'false') {
    await chooser.click();
  }
  await page.locator(selector).click();
  await page.locator('.app-episode:not([hidden])').waitFor();
}

async function checkNoOverflow(page, label) {
  const metrics = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  assert.ok(
    metrics.scrollWidth <= metrics.clientWidth,
    `${label}: horizontal overflow scrollWidth=${metrics.scrollWidth} > clientWidth=${metrics.clientWidth}`,
  );
  return metrics;
}

const { server, baseUrl } = await startDistServer();
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--no-proxy-server'] });

const report = {
  baseUrl,
  viewports: [],
  chooserCounts: null,
  measuringChecks: [],
  sharingChecks: [],
  plan106Checks: [],
  lineWholeChecks: [],
  sessionsChecked: [],
  errors: [],
};

try {
  // 1. Chooser & Stage 3 activity sweep across all 4 viewports
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    page.on('pageerror', (e) => report.errors.push(`${vp.name} pageerror: ${e.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') report.errors.push(`${vp.name} console.error: ${msg.text()}`);
    });

    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await applyTextScale(page, vp.scale);
    await checkNoOverflow(page, `${vp.name}/entry`);

    const chooser = page.locator('[data-entry-chooser]');
    await chooser.click();
    const counts = await page.evaluate(() => ({
      practiceButtons: document.querySelectorAll('[data-entry-role="browse"][data-practice-type]:not([data-practice-type^="long-"])').length,
      longArithmeticButtons: document.querySelectorAll('[data-entry-role="browse"][data-practice-type^="long-"]').length,
      sessionButtons: document.querySelectorAll('.app-practice-list [data-session-entry="magnitude"]').length,
      groupCount: document.querySelectorAll('.app-chooser-group').length,
      numberLinesCount: [...document.querySelectorAll('.app-chooser-group')]
        .find((g) => g.textContent.includes('Number lines'))
        ?.querySelectorAll('button').length ?? 0,
      morePracticeCount: [...document.querySelectorAll('.app-chooser-group')]
        .find((g) => g.textContent.includes('More fraction practice'))
        ?.querySelectorAll('button').length ?? 0,
      localStorageKeys: window.localStorage.length,
    }));
    assert.equal(counts.practiceButtons, 26, `${vp.name}: expected 26 practice types`);
    assert.equal(counts.longArithmeticButtons, 2, `${vp.name}: expected 2 combined arithmetic runs`);
    assert.equal(counts.sessionButtons, 1, `${vp.name}: expected 1 browse magnitude session`);
    assert.equal(counts.groupCount, 5, `${vp.name}: expected 5 chooser groups`);
    assert.equal(counts.numberLinesCount, 5, `${vp.name}: expected 5 Number lines entries`);
    assert.equal(counts.morePracticeCount, 9, `${vp.name}: expected 9 More fraction practice entries`);
    assert.equal(counts.localStorageKeys, 0, `${vp.name}: localStorage must remain untouched`);
    if (!report.chooserCounts) report.chooserCounts = counts;
    report.viewports.push({ name: vp.name, entry: await checkNoOverflow(page, `${vp.name}/chooser`) });

    // Exercise Measuring (division-measure) through the 6-item draw until wide (>12 cell) non-unit reveal
    await page.locator('[data-entry-role="browse"][data-practice-type="division-measure"]').click();
    await page.locator('.app-episode:not([hidden])').waitFor();
    let verifiedWideMeasure = false;
    for (let step = 0; step < 6; step += 1) {
      const itemId = await page.locator('.app-episode').getAttribute('data-current-item-id');
      const task = MEASURE_CURATED_V4.find((x) => x.itemId === itemId);
      assert.ok(task, `Unknown measuring itemId: ${itemId}`);
      const proj = measurePrototypeProjection(task);

      const helpBtn = page.locator('.p108-scene button[data-focus="help"]');
      const checkBtn = page.locator('.p108-scene button', { hasText: 'Check' });
      const precedes = await helpBtn.evaluate(
        (el, other) => Boolean(el.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_FOLLOWING),
        await checkBtn.elementHandle(),
      );
      assert.equal(precedes, true, `${vp.name}/measure: Need help? must precede Check`);

      if (step === 0) {
        await helpBtn.click();
        assert.equal(await helpBtn.getAttribute('aria-expanded'), 'true');
        await page.locator('.p108-scene section[aria-label="Help"]').waitFor();
        await helpBtn.click();
        // Wrong check first
        await page.locator('.p108-scene input').fill('999');
        await checkBtn.click();
        await page.locator('.p108-scene #p108-feedback', { hasText: 'Try again.' }).waitFor();
      }

      await page.locator('.p108-scene input').fill(String(proj.count));
      await checkBtn.click();
      await page.locator('.p108-scene .plan50-success', { hasText: "That's right." }).waitFor();
      await checkNoOverflow(page, `${vp.name}/measure/${itemId}`);

      if (proj.cells > 12 && task.numerator > 1) {
        const stripState = await page.evaluate(() => {
          const cont = document.querySelector('.p108-strip-continuous');
          const stacked = document.querySelector('.p108-strip-stacked');
          const rows = document.querySelectorAll('.p108-strip-stacked .p108-strip-row');
          return {
            contDisplay: cont ? getComputedStyle(cont).display : null,
            stackedDisplay: stacked ? getComputedStyle(stacked).display : null,
            rowCount: rows.length,
            altCells: document.querySelectorAll('.p108-cell.alt-group').length,
            groupEnds: document.querySelectorAll('.p108-cell.group-end').length,
          };
        });
        if (vp.width <= 480) {
          assert.equal(stripState.contDisplay, 'none', `${vp.name}: continuous strip should be hidden`);
          assert.equal(stripState.stackedDisplay, 'block', `${vp.name}: stacked strip should be visible`);
          assert.equal(stripState.rowCount, task.total, `${vp.name}: stacked rows must match meter count`);
        } else {
          assert.notEqual(stripState.contDisplay, 'none', `${vp.name}: continuous strip should be visible`);
          assert.equal(stripState.stackedDisplay, 'none', `${vp.name}: stacked strip should be hidden on wide viewport`);
        }
        assert.ok(stripState.altCells > 0, `${vp.name}: alternating fills expected`);
        assert.ok(stripState.groupEnds > 0, `${vp.name}: heavy length borders expected`);

        // Toggle to text view and back
        await page.locator('.app-view-toggle').click();
        await page.locator('.app-linear-view .p108-scene').waitFor();
        await checkNoOverflow(page, `${vp.name}/measure/${itemId}/text`);
        await page.locator('.app-view-toggle').click();

        verifiedWideMeasure = true;
        report.measuringChecks.push({ viewport: vp.name, itemId, cells: proj.cells, ...stripState });
        break;
      }

      const nextBtn = page.locator('.p108-scene .p108-result + button');
      const nextBg = await nextBtn.evaluate((el) => getComputedStyle(el).backgroundColor);
      assert.equal(nextBg, 'rgb(2, 132, 199)', `${vp.name}/measure: Next button should be primary blue`);
      await nextBtn.click();
    }
    assert.equal(verifiedWideMeasure, true, `${vp.name}: expected wide non-unit measuring problem in 6-item draw`);

    // Return to entry and test Equal Sharing (division-share)
    await page.locator('.app-return-button').click();
    await page.locator('.app-entry-page:not([hidden])').waitFor();
    await openChooserAndSelect(page, '[data-entry-role="browse"][data-practice-type="division-share"]');
    {
      const itemId = await page.locator('.app-episode').getAttribute('data-current-item-id');
      const task = SHARING_PROTOTYPE.find((x) => x.itemId === itemId);
      assert.ok(task, `Unknown sharing itemId: ${itemId}`);
      const ans = divisionAnswer(task);

      const promptText = await page.locator('.p108-scene > p').first().textContent();
      const matchedContext = SHARING_CONTEXTS.find((ctx) => promptText.includes(ctx.phrase));
      assert.ok(matchedContext, `${vp.name}/share: expected approved starting-setup context in "${promptText}"`);

      const helpBtn = page.locator('.p108-scene button[data-focus="help"]');
      const checkBtn = page.locator('.p108-scene button', { hasText: 'Check' });
      assert.equal(
        await helpBtn.evaluate((el, other) => Boolean(el.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_FOLLOWING), await checkBtn.elementHandle()),
        true,
        `${vp.name}/share: Need help? must precede Check`,
      );
      await helpBtn.click();
      const helpText = await page.locator('.p108-scene section[aria-label="Help"] p').textContent();
      assert.ok(helpText.includes('meters') && !helpText.includes(matchedContext.phrase), `${vp.name}/share: help must stay in meters`);
      await helpBtn.click();

      const inputs = page.locator('.p108-scene input[inputmode="numeric"]');
      await inputs.nth(0).fill('9');
      await inputs.nth(1).fill('10');
      await checkBtn.click();
      await page.locator('.p108-scene #p108-feedback', { hasText: 'Try again.' }).waitFor();

      await inputs.nth(0).fill(ans.numerator);
      await inputs.nth(1).fill(ans.denominator);
      await checkBtn.click();
      await page.locator('.p108-scene .plan50-success', { hasText: "That's right." }).waitFor();
      const resultText = await page.locator('.p108-scene .p108-result').textContent();
      assert.ok(resultText.includes('meters per person') && !resultText.includes(matchedContext.phrase));
      const nextBtn = page.locator('.p108-scene .p108-result + button');
      assert.equal(await nextBtn.evaluate((el) => getComputedStyle(el).backgroundColor), 'rgb(2, 132, 199)');
      await checkNoOverflow(page, `${vp.name}/share/${itemId}`);
      report.sharingChecks.push({ viewport: vp.name, itemId, contextId: matchedContext.id });
    }

    // Return to entry and test Plan 106 (plan106-line-notation) in the house app shell
    await page.locator('.app-return-button').click();
    await page.locator('.app-entry-page:not([hidden])').waitFor();
    await openChooserAndSelect(page, '[data-entry-role="browse"][data-practice-type="plan106-line-notation"]');
    {
      let checkedDense106 = false;
      for (let step = 0; step < 6; step += 1) {
        const itemId = await page.locator('.app-episode').getAttribute('data-current-item-id');
        const rec = PLAN106_RECORDS_V2.find((x) => x.id === itemId);
        assert.ok(rec, `Unknown Plan 106 itemId: ${itemId}`);
        if (rec.endpoint === 3) assert.ok([2, 3, 4, 5].includes(rec.denominator));

        assert.equal(await page.locator('.plan106-scene [data-focus="view"]').count(), 0, `${vp.name}/106: no duplicate internal view button`);
        if (step === 0) {
          const helpBtn = page.locator('.plan106-scene [data-focus="help"]');
          const checkBtn = page.locator('.plan106-scene button[type="submit"]');
          assert.equal(
            await helpBtn.evaluate((el, other) => Boolean(el.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_FOLLOWING), await checkBtn.elementHandle()),
            true,
            `${vp.name}/106: Need help? must precede Check`,
          );
          await helpBtn.click();
          assert.equal(await helpBtn.textContent(), 'Close help');
          await page.locator('.app-view-toggle').click();
          await page.locator('.app-linear-view .plan106-scene').waitFor();
          await checkNoOverflow(page, `${vp.name}/106/linear`);
          await page.locator('.app-view-toggle').click();
          await page.locator('.app-visual-view .plan106-scene').waitFor();
          await page.locator('.plan106-scene input').fill('0');
          await checkBtn.click();
          await page.locator('.plan106-scene [data-focus="feedback"]', { hasText: 'Try again.' }).waitFor();
        }

        await page.locator('.plan106-scene input').fill(String(rec.pointIndex));
        await page.locator('.plan106-scene button[type="submit"]').click();
        await page.locator('.plan106-scene .plan50-success', { hasText: "That's right." }).waitFor();
        await checkNoOverflow(page, `${vp.name}/106/${itemId}`);
        if (rec.denominator >= 8) {
          assert.equal(rec.endpoint, 2);
          const svgBox = await page.locator('.plan106-scene svg').boundingBox();
          assert.ok(svgBox && svgBox.width > 200 && svgBox.width <= vp.width, `${vp.name}/106: SVG bounding box out of range`);
          checkedDense106 = true;
          report.plan106Checks.push({ viewport: vp.name, itemId, endpoint: rec.endpoint, denominator: rec.denominator, svgWidth: svgBox.width });
          break;
        }
        const nextBtn = page.locator('.plan106-scene [data-focus="next"]');
        assert.equal(await nextBtn.evaluate((el) => getComputedStyle(el).backgroundColor), 'rgb(2, 132, 199)');
        await nextBtn.click();
      }
      assert.equal(checkedDense106, true, `${vp.name}/106: expected dense eighth/tenth 0-2 problem in draw`);
    }

    // Exercise the 4 expanded line/whole banks on 360x740-200pct and 1280x800
    if (vp.name === '1280x800' || vp.name === '360x740-200pct') {
      // bar-to-line-same-amount
      const retBtn = page.locator('.app-return-button');
      if (await retBtn.isVisible()) await retBtn.click();
      else await page.locator('.plan106-scene [data-focus="next"]').click();
      await page.locator('.app-entry-page:not([hidden])').waitFor();
      await openChooserAndSelect(page, '[data-entry-role="browse"][data-practice-type="bar-to-line-same-amount"]');
      const bId = await page.locator('.app-episode').getAttribute('data-current-item-id');
      const bRec = PLAN37_BAR_TO_LINE_BRIDGE_RECORDS_V2.find((x) => x.itemId === bId);
      assert.ok(bRec);
      const targetPartId = `partition-${bRec.sourceForm.numerator}-of-${bRec.sourceForm.denominator}`;
      await page.locator(`.app-visual-view .plan39-candidate-point[data-candidate-id="${targetPartId}"]`).click();
      await page.locator('.app-visual-view .plan39-check-position').click();
      await page.locator('.app-visual-view .plan39-accepted-header', { hasText: 'That’s right.' }).waitFor();
      report.lineWholeChecks.push({ viewport: vp.name, bank: 'bar-to-line-same-amount', itemId: bId, targetPartId, ...await checkNoOverflow(page, `${vp.name}/bar-to-line`) });

      // two-whole-location
      await page.locator('.app-return-button').click();
      await page.locator('.app-entry-page:not([hidden])').waitFor();
      await openChooserAndSelect(page, '[data-entry-role="browse"][data-practice-type="two-whole-location"]');
      const tId = await page.locator('.app-episode').getAttribute('data-current-item-id');
      const tRec = PLAN53_RECORDS_V2.find((x) => x.itemId === tId);
      assert.ok(tRec && ['2', '3', '4', '6'].includes(tRec.form.denominator), `Invalid two-whole v2 item: ${tId}`);
      const axisBox = await page.locator('.app-visual-view .plan53-axis').boundingBox();
      const tRatio = Number(tRec.form.numerator) / (2 * Number(tRec.form.denominator));
      await page.locator('.app-visual-view .plan53-axis').click({
        position: { x: Math.max(1, Math.min(axisBox.width - 1, axisBox.width * tRatio)), y: axisBox.height / 2 },
      });
      await page.locator('.app-visual-view .plan53-location button', { hasText: 'Check' }).click();
      await page.locator('.app-visual-view .plan53-location .plan50-success', { hasText: "That's right." }).waitFor();
      report.lineWholeChecks.push({ viewport: vp.name, bank: 'two-whole-location', itemId: tId, denominator: tRec.form.denominator, ...await checkNoOverflow(page, `${vp.name}/two-whole`) });

      // whole-plus-fraction-construction
      await page.locator('.app-return-button').click();
      await page.locator('.app-entry-page:not([hidden])').waitFor();
      await openChooserAndSelect(page, '[data-entry-role="browse"][data-practice-type="whole-plus-fraction-construction"]');
      const wId = await page.locator('.app-episode').getAttribute('data-current-item-id');
      const wRec = PLAN58_RECORDS_V2.find((x) => x.itemId === wId);
      assert.ok(wRec);
      const n = Number(wRec.form.numerator);
      const d = Number(wRec.form.denominator);
      await page.locator('.app-visual-view .plan58-construction input[data-field="whole"]').fill(String(Math.floor(n / d)));
      await page.locator('.app-visual-view .plan58-construction input[data-field="pieces"]').fill(String(n % d));
      await page.locator('.app-visual-view .plan58-construction button', { hasText: 'Check' }).click();
      await page.locator('.app-visual-view .plan58-construction .plan50-success', { hasText: "That's right." }).waitFor();
      report.lineWholeChecks.push({ viewport: vp.name, bank: 'whole-plus-fraction-construction', itemId: wId, denominator: wRec.form.denominator, ...await checkNoOverflow(page, `${vp.name}/whole-plus`) });

      // mixed-to-improper-bridge
      await page.locator('.app-return-button').click();
      await page.locator('.app-entry-page:not([hidden])').waitFor();
      await openChooserAndSelect(page, '[data-entry-role="browse"][data-practice-type="mixed-to-improper-bridge"]');
      const mId = await page.locator('.app-episode').getAttribute('data-current-item-id');
      const mRec = PLAN84_RECORDS_V2.find((x) => x.itemId === mId);
      assert.ok(mRec && mId !== 'plan84-04', `Unexpected mixed-to-improper v2 item: ${mId}`);
      const targetNum = String(Number(mRec.mixed[0]) * Number(mRec.mixed[2]) + Number(mRec.mixed[1]));
      const correctIdx = mRec.options.findIndex((o) => o[0] === targetNum && o[1] === mRec.mixed[2]);
      await page.locator(`.app-visual-view .plan84-options input[value="${correctIdx}"]`).check();
      await page.locator('.app-visual-view .plan84-bridge button[data-focus-key="check"]').click();
      await page.locator('.app-visual-view .plan84-bridge .plan50-success', { hasText: "That's right." }).waitFor();
      report.lineWholeChecks.push({ viewport: vp.name, bank: 'mixed-to-improper-bridge', itemId: mId, denominator: mRec.mixed[2], ...await checkNoOverflow(page, `${vp.name}/mixed-bridge`) });
    }

    // Verify Plan 92 managed Start & Plan 60 magnitude session still launch on 1280x800 & 1093x614
    if (vp.name === '1280x800' || vp.name === '1093x614') {
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.locator('[data-session-entry="comparison"]').click();
      await page.locator('.app-episode:not([hidden])').waitFor();
      report.sessionsChecked.push({ viewport: vp.name, session: 'comparison-managed', ...await checkNoOverflow(page, `${vp.name}/comparison-managed`) });

      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await openChooserAndSelect(page, '.app-practice-list [data-session-entry="magnitude"]');
      report.sessionsChecked.push({ viewport: vp.name, session: 'magnitude', ...await checkNoOverflow(page, `${vp.name}/magnitude`) });
    }

    assert.equal(await page.evaluate(() => window.localStorage.length), 0, `${vp.name}: localStorage mutated`);
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}

await fs.writeFile(OUT_JSON, JSON.stringify(report, null, 2) + '\n', 'utf8');
assert.equal(report.errors.length, 0, `Errors detected: ${JSON.stringify(report.errors)}`);
console.log(JSON.stringify({
  ok: true,
  chooserCounts: report.chooserCounts,
  measuringChecks: report.measuringChecks.length,
  sharingChecks: report.sharingChecks.length,
  plan106Checks: report.plan106Checks.length,
  lineWholeChecks: report.lineWholeChecks.length,
  sessionsChecked: report.sessionsChecked.length,
  errors: report.errors,
}, null, 2));
