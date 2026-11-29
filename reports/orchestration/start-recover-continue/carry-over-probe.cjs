// Replays the comparison/placement/benchmark connection in the ordinary fallback.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { createStaticServer } = require('../../../scripts/dev/run-route-matrix.js');

async function run() {
  const server = createStaticServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({ channel: 'chrome', args: ['--no-proxy-server'] });
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    page.setDefaultTimeout(5000);
    await page.addInitScript(() => {
      const original = crypto.getRandomValues.bind(crypto);
      let pending = true;
      crypto.getRandomValues = array => {
        if (pending && array instanceof Uint32Array && array.length === 1) {
          pending = false;
          array[0] = 1;
          return array;
        }
        return original(array);
      };
    });
    await page.goto(`http://127.0.0.1:${server.address().port}/FractionFlow/`);
    await page.getByRole('button', { name: 'Start a practice session', exact: true }).click();
    const check = page.getByRole('button', { name: 'Check', exact: true });
    const next = page.getByRole('button', { name: 'Next problem', exact: true });
    const visible = () => page.locator('main:visible').innerText();
    await check.waitFor();
    assert.match(await visible(), /3\s+8\s+\?\s+5\s+8/);
    await page.getByRole('radio', { name: 'Less than' }).check();
    await check.click();
    await next.click();
    await page.getByRole('button', { name: /Place leftmost/ }).click();
    for (let step = 0; step < 3; step += 1) {
      assert.match(await visible(), new RegExp(`Step ${step} of 8`));
      await page.getByRole('button', { name: /Move right/ }).click();
    }
    assert.match(await visible(), /Step 3 of 8/);
    await check.click();
    assert.match(await visible(), /3 of 8 equal steps from 0 is 3\/8/);
    await next.click();
    const thirdProblem = await visible();
    assert.match(thirdProblem, /3\s+8\s+\?\s+5\s+9/);
    assert.doesNotMatch(thirdProblem, /3 of 8 equal steps/);
    console.log('Seed 1: comparison 3/8 ? 5/8, placement 3/8, next comparison 3/8 ? 5/9.');
  } finally {
    await browser?.close();
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
