const assert = require('node:assert/strict');
const { chromium } = require('playwright');

async function run() {
  const base = new URL(process.argv[2]);
  if (base.protocol !== 'http:' || base.hostname !== '127.0.0.1') throw new Error('Use the pinned loopback preview.');
  const browser = await chromium.launch({ channel: 'chrome', args: ['--no-proxy-server'] });
  try {
    const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
    page.setDefaultTimeout(6000);
    const episode = page.locator('.app-episode:visible');
    const check = episode.getByRole('button', { name: 'Check', exact: true });
    const text = () => episode.innerText();
    async function open(direction, sample) {
      const url = new URL(base);
      url.search = new URLSearchParams({ 'review-plan109': '1', direction, sample: String(sample) });
      await page.goto(url.href, { waitUntil: 'domcontentloaded' });
      await check.waitFor();
      assert.ok(await episode.getByRole('button', { name: 'Back to start', exact: true }).isVisible());
    }
    async function choose(name) {
      await episode.getByRole('radio', { name, exact: true }).check();
      await check.click();
    }
    async function enter(name, value) {
      const field = episode.getByRole('textbox', { name, exact: true });
      await field.fill(value);
      await field.press('Enter');
    }

    for (const [denominator, numerator, decimal] of [['10', '4', '0.4'], ['100', '40', '0.40']]) {
      await open('fd', 5);
      await choose(denominator);
      await enter('Numerator', numerator);
      await enter('Decimal', decimal);
      assert.match(await text(), /That[’']s right/);
      assert.ok(await episode.getByRole('button', { name: 'Next problem', exact: true }).isVisible());
    }

    await page.setViewportSize({ width: 360, height: 740 });
    await open('fd', 20);
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    await choose('10');
    assert.ok(await episode.getByRole('radio', { name: '10', exact: true }).isChecked());
    await episode.getByRole('button', { name: 'Help', exact: true }).click();
    assert.match(await text(), /multiple of 20/);
    assert.doesNotMatch(await episode.ariaSnapshot(), /35 (?:of|shaded|hundredths)|0\.35/i);
    await choose('100');
    await enter('Numerator', '34');
    assert.equal(await episode.getByRole('textbox', { name: 'Numerator', exact: true }).inputValue(), '34');
    await episode.getByRole('button', { name: 'Help', exact: true }).click();
    assert.match(await text(), /20\s*×\s*5\s*=\s*100/);
    await episode.getByRole('button', { name: 'Read the steps', exact: true }).click();
    assert.equal(await episode.getByRole('textbox', { name: 'Numerator', exact: true }).inputValue(), '34');
    assert.match(await text(), /20 equal parts/);
    assert.match(await text(), /20\s*×\s*5\s*=\s*100/);
    await enter('Numerator', '35');
    const decimalField = episode.getByRole('textbox', { name: 'Decimal', exact: true });
    await decimalField.fill('0.35');
    await decimalField.focus();
    await page.keyboard.down('Enter');
    await page.keyboard.down('Enter');
    await page.keyboard.down('Enter');
    await page.keyboard.up('Enter');
    assert.match(await text(), /That[’']s right/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    await episode.getByRole('button', { name: 'Next problem', exact: true }).click();
    assert.doesNotMatch(await text(), /That[’']s right/);

    for (const [numerator, denominator] of [['3', '4'], ['75', '100']]) {
      await open('df', 13);
      await choose('hundredths');
      await episode.getByRole('textbox', { name: 'Numerator', exact: true }).fill(numerator);
      await enter('Denominator', denominator);
      assert.match(await text(), /That[’']s right/);
    }
    await open('df', 8);
    await choose('tenths');
    assert.ok(await episode.getByRole('radio', { name: 'tenths', exact: true }).isChecked());
    await choose('hundredths');
    assert.ok(await episode.getByRole('textbox', { name: 'Numerator', exact: true }).isVisible());
    console.log('Plan 109 pinned review: both 2/5 paths, 7/20 retry and view continuity, narrow enlarged text, reverse equivalents, and 0.40 place value.');
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
