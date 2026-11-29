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
    const numerator = episode.getByRole('textbox', { name: 'Numerator', exact: true });
    const denominator = episode.getByRole('textbox', { name: 'Denominator', exact: true });
    const feedback = episode.getByRole('status').filter({ visible: true });
    async function open(sample) {
      const url = new URL(base);
      url.search = new URLSearchParams({ 'review-plan107': '1', sample: String(sample) });
      await page.goto(url.href, { waitUntil: 'domcontentloaded' });
      await numerator.waitFor();
      assert.ok(await episode.getByRole('button', { name: 'Back to start', exact: true }).isVisible());
    }
    async function answer(top, bottom) {
      await numerator.fill(top);
      await denominator.fill(bottom);
      await denominator.press('Enter');
    }

    await open(1);
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    await answer('1', '2');
    assert.match(await feedback.last().innerText(), /try again/i);
    await episode.getByRole('button', { name: 'Help', exact: true }).click();
    assert.match(await episode.innerText(), /same denominator/i);
    assert.equal(await numerator.inputValue(), '1');
    assert.equal(await denominator.inputValue(), '2');
    assert.doesNotMatch(await episode.ariaSnapshot(), /7 over 12|14 over 24/i);
    await answer('14', '24');
    assert.match(await feedback.last().innerText(), /That[’']s right/);
    assert.match(await episode.ariaSnapshot(), /14 over 24/i);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    await episode.getByRole('button', { name: 'Next problem', exact: true }).click();
    await numerator.waitFor();
    assert.equal(await numerator.inputValue(), '');

    await open(5);
    await answer('', '');
    assert.match(await feedback.last().innerText(), /numerator and denominator/i);
    await answer('0', '0');
    assert.match(await feedback.last().innerText(), /denominator.*0/i);
    await answer('0', '');
    assert.match(await feedback.last().innerText(), /That[’']s right/);
    assert.match(await episode.ariaSnapshot(), /equation.{0,15}(?:zero|0) plus/i);

    await open(6);
    await answer('5', '4');
    assert.match(await feedback.last().innerText(), /try again/i);
    await answer('1', '4');
    assert.match(await feedback.last().innerText(), /That[’']s right/);
    console.log('Pinned Plan 107 checks: equivalent input, Help/draft, enlarged text, Next, standalone zero and missing subtrahend.');
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
