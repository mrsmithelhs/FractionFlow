const assert = require('node:assert/strict');
const { chromium } = require('playwright');

async function run() {
  const base = new URL(process.argv[2]);
  if (base.protocol !== 'http:' || base.hostname !== '127.0.0.1') throw new Error('Use the pinned loopback preview.');
  const browser = await chromium.launch({ channel: 'chrome', args: ['--no-proxy-server'] });
  try {
    const page = await browser.newPage({ viewport: { width: 360, height: 740 } });
    page.setDefaultTimeout(6000);
    const episode = page.locator('.app-episode:visible');
    const feedback = episode.getByRole('status').filter({ visible: true }).last();
    const numerator = episode.getByRole('textbox', { name: 'Numerator', exact: true });
    const denominator = episode.getByRole('textbox', { name: 'Denominator', exact: true });
    const lengths = episode.getByRole('textbox', { name: 'Lengths', exact: true });
    async function open(mode, sample) {
      const url = new URL(base);
      url.search = new URLSearchParams({ 'review-plan108': '1', mode, sample: String(sample) });
      await page.goto(url.href, { waitUntil: 'domcontentloaded' });
      await episode.getByRole('button', { name: 'Check', exact: true }).waitFor();
      assert.ok(await episode.getByRole('button', { name: 'Back to start', exact: true }).isVisible());
    }

    await open('share', 3);
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    assert.match(await episode.innerText(), /2 people share 3 meters/);
    await numerator.fill('2');
    await denominator.fill('3');
    await denominator.press('Enter');
    assert.match(await feedback.innerText(), /try again/i);
    await episode.getByRole('button', { name: 'Help', exact: true }).click();
    assert.equal(await numerator.inputValue(), '2');
    assert.equal(await denominator.inputValue(), '3');
    assert.doesNotMatch(await episode.ariaSnapshot(), /3 over 2|6 over 4/);
    await episode.getByRole('button', { name: 'Read the steps', exact: true }).click();
    assert.equal(await denominator.inputValue(), '3');
    assert.ok(await episode.getByRole('button', { name: 'Close help', exact: true }).isVisible());
    await numerator.fill('6');
    await denominator.fill('4');
    await denominator.press('Enter');
    assert.match(await feedback.innerText(), /That[’']s right/);
    assert.match(await episode.innerText(), /meters per person/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    await episode.getByRole('button', { name: 'Show the picture', exact: true }).click();
    assert.ok(await episode.getByRole('img').last().isVisible());

    await open('share', 5);
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    await numerator.fill('8');
    await denominator.fill('6');
    await denominator.press('Enter');
    const rows = await episode.locator('.p108-row').evaluateAll(elements => elements.map(row => ({
      labelSize: Number.parseFloat(getComputedStyle(row.querySelector('.p108-row-label')).fontSize),
      widths: [...row.querySelectorAll('.p108-parts')].map(part => part.getBoundingClientRect().width),
      filled: row.querySelectorAll('.filled').length,
    })));
    assert.equal(rows.length, 3);
    for (const row of rows) {
      assert.ok(row.labelSize >= 24);
      assert.equal(row.filled, 4);
      assert.ok(Math.abs(row.widths[0] - row.widths[1]) <= 1);
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));

    await open('measure', 1);
    assert.match(await episode.innerText(), /lengths fit in 3 meters/);
    await lengths.fill('3');
    await lengths.press('Enter');
    assert.match(await feedback.innerText(), /try again/i);
    assert.equal(await lengths.inputValue(), '3');
    await lengths.fill('12');
    await lengths.press('Enter');
    assert.match(await feedback.innerText(), /That[’']s right/);
    assert.match(await episode.ariaSnapshot(), /12 lengths/);
    assert.match(await episode.locator('.p108-result').ariaSnapshot(), /math "1 over 4"/);
    await episode.getByRole('button', { name: 'Next problem', exact: true }).click();
    await lengths.waitFor();
    assert.equal(await lengths.inputValue(), '');
    console.log('Pinned Plan 108 checks: share above one, equivalent answer, wrong and corrected Checks, Help and view continuity, measuring count and Next.');
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
