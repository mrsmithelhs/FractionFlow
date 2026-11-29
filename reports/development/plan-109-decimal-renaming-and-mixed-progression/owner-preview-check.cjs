const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const path = require('node:path');

async function run() {
  const base = new URL(process.argv[2]);
  if (base.protocol !== 'http:' || base.hostname !== '127.0.0.1') throw new Error('Use the pinned local preview.');
  const browser = await chromium.launch({ channel: 'chrome', args: ['--no-proxy-server'] });
  try {
    const page = await browser.newPage({ viewport: { width: 360, height: 740 } });
    page.setDefaultTimeout(5000);
    const main = page.locator('main:visible');
    async function open(route, sample) {
      const url = new URL(base);
      url.searchParams.set('review-wave', route);
      url.searchParams.set('sample', String(sample));
      await page.goto(url.href, { waitUntil: 'domcontentloaded' });
      await page.getByRole('button', { name: 'Check', exact: true }).waitFor();
    }
    const check = page.getByRole('button', { name: 'Check', exact: true });
    const help = page.getByRole('button', { name: 'Help', exact: true });
    const decimal = page.getByRole('textbox', { name: 'Decimal', exact: true });
    await open('109-fd', 20);
    assert.match(await main.innerText(), /Write a decimal/);
    assert.doesNotMatch(await main.innerText(), /0\.35/);
    assert.match(await page.getByRole('img').first().getAttribute('aria-label'), /20 equal|twentieth/);
    await help.click();
    assert.doesNotMatch(await main.innerText(), /0\.35/);
    assert.match(await main.innerText(), /[Mm]ultiply.*(?:4|five|5).*hundredths/);
    assert.doesNotMatch(await main.ariaSnapshot(), /35 (?:of|shaded|hundredths)/i);
    await decimal.fill('0.36');
    await check.click();
    assert.match(await main.getByRole('status').innerText(), /Not quite|Try again/);
    assert.equal(await decimal.inputValue(), '0.36');
    await decimal.fill('0.35');
    await check.click();
    assert.match(await main.getByRole('status').innerText(), /That[’']s right/);
    await page.getByRole('button', { name: 'Next problem', exact: true }).click();
    assert.doesNotMatch(await main.innerText(), /0\.35/);

    for (const [numerator, denominator] of [['3', '4'], ['75', '100']]) {
      await open('109-df', 13);
      const num = page.getByRole('textbox', { name: 'Numerator', exact: true });
      const den = page.getByRole('textbox', { name: 'Denominator', exact: true });
      await num.fill(numerator);
      await den.fill(denominator);
      await check.click();
      assert.match(await main.getByRole('status').innerText(), /That[’']s right/);
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));

    for (const [width, height, scale] of [[1366, 768, 100], [360, 740, 200]]) {
      await page.setViewportSize({ width, height });
      await open('109-fd', 20);
      if (scale === 200) await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
      await help.focus();
      await page.keyboard.press('Enter');
      assert.match(await main.innerText(), /A different example/);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), `No horizontal overflow at ${width}×${height}, text ${scale}%`);
      await page.screenshot({ path: path.join(__dirname, `independent-forward-${width}-${scale}.png`), fullPage: true });
    }
    console.log('Plan 109 browser checks passed: grouped forward case, Help, wrong and correct Check, Next, both reverse equivalents, keyboard and narrow enlarged text.');
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
