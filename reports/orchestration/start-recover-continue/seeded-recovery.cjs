// Targeted browser witness. Run from the repository root against the pinned learner dist.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { createStaticServer } = require('../../../scripts/dev/run-route-matrix.js');

async function run() {
  const supplied = process.env.FF_RECOVERY_URL ? new URL(process.env.FF_RECOVERY_URL) : null;
  if (supplied && (supplied.protocol !== 'http:' || supplied.hostname !== '127.0.0.1')) throw new Error('Use a local loopback review URL');
  const server = supplied ? null : createStaticServer();
  if (server) await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = supplied?.href ?? `http://127.0.0.1:${server.address().port}/FractionFlow/`;
  let browser;
  try {
    browser = await chromium.launch({ channel: 'chrome', args: ['--no-proxy-server'] });
    const expectFocus = process.env.FF_EXPECT_ENCOUNTER_FOCUS === '1';
    const scenarios = [[1366, 768, 0], [1280, 768, 0], [1280, 800, 0], [375, 812, 0], [1366, 768, 2]];
    if (expectFocus) scenarios.push([1366, 768, 2, true]);
    for (const [width, height, seed, useLinear = false] of scenarios) {
      const context = await browser.newContext({ viewport: { width, height } });
      try {
        await context.addInitScript(value => {
          const original = crypto.getRandomValues.bind(crypto);
          let pending = true;
          crypto.getRandomValues = array => {
            if (pending && array instanceof Uint32Array && array.length === 1) {
              pending = false;
              array[0] = value;
              return array;
            }
            return original(array);
          };
        }, seed);
        const page = await context.newPage();
        page.setDefaultTimeout(4000);
        await page.goto(base);
        await page.getByRole('button', { name: 'Start a practice session', exact: true }).click();
        const main = page.locator('main:visible');
        const check = page.getByRole('button', { name: 'Check', exact: true });
        await check.waitFor();
        const initial = (await main.innerText()).split('\n').filter(Boolean).slice(0, 9);
        await page.getByRole('radio', { name: 'Less than' }).check();
        await check.click();
        assert.match(await main.innerText(), /That sign does not fit yet/);
        await page.locator('summary:visible').getByText('Need help?', { exact: true }).click();
        const help = (await main.innerText()).split('\n').slice(9, 25);
        assert.ok(await page.getByRole('radio', { name: 'Less than' }).isChecked());
        await page.getByRole('radio', { name: 'Greater than' }).check();
        await check.click();
        assert.match(await main.innerText(), /That[’']s right/);
        await page.getByRole('button', { name: 'Next problem', exact: true }).click();
        const next = (await main.innerText()).split('\n').filter(Boolean);
        const geometry = await page.evaluate(() => ({ viewport: innerWidth, width: document.documentElement.clientWidth, scrollWidth: document.scrollingElement.scrollWidth }));
        assert.ok(geometry.scrollWidth <= geometry.width + 1);
        await page.getByRole('button', { name: 'Read the steps', exact: true }).click();
        const nextLinear = (await main.innerText()).split('\n').filter(Boolean);
        await page.getByRole('button', { name: 'Show the picture', exact: true }).click();
        assert.deepEqual((await main.innerText()).split('\n').filter(Boolean), next);
        let encounterFocus = null;
        if (next.includes('Look at these two fractions.')) {
          if (useLinear) await page.getByRole('button', { name: 'Read the steps', exact: true }).click();
          const target = main.getByRole('button', { name: 'Next', exact: true });
          await target.focus();
          await page.keyboard.press('Enter');
          const focused = () => page.evaluate(() => ({ tag: document.activeElement.tagName, label: document.activeElement.getAttribute('aria-label') || document.activeElement.textContent.trim().slice(0, 60) }));
          const afterEnter = await focused();
          await page.keyboard.press('Tab');
          encounterFocus = { afterEnter, afterTab: await focused() };
          if (expectFocus) {
            assert.match(afterEnter.tag, /^(LEGEND|H[1-6])$/);
            assert.match(afterEnter.label, /different denominator|same amount/);
            assert.match(encounterFocus.afterTab.label, seed === 0 ? /First fraction/ : /Keep new fraction/);
            if (seed === 2) await page.keyboard.press('Tab');
            await page.keyboard.press('Enter');
            const numerator = main.locator('input:visible').first();
            await numerator.fill('8');
            await main.locator('.active-beat-controls .control-submit-btn:visible').click();
            assert.match(await main.innerText(), seed === 0 ? /How much is left/ : /same amount/);
            encounterFocus.correctResponseContinued = true;
          }
        }
        console.log(JSON.stringify({ width, height, seed, useLinear, initial, wrongRetainedAfterHelp: true, help, next, nextLinear, geometry, encounterFocus }));
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser?.close();
    if (server) {
      server.closeAllConnections();
      await new Promise(resolve => server.close(resolve));
    }
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
