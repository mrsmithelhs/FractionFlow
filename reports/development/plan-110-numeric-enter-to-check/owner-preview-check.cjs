const assert = require('node:assert/strict');
const { chromium } = require('playwright');

async function run() {
  const base = new URL(process.argv[2]);
  if (base.protocol !== 'http:' || base.hostname !== '127.0.0.1') throw new Error('Use the pinned loopback preview.');
  const browser = await chromium.launch({ channel: 'chrome', args: ['--no-proxy-server'] });
  try {
    const page = await browser.newPage({ viewport: { width: 360, height: 740 } });
    page.setDefaultTimeout(5000);
    const main = page.locator('main:visible');
    async function open(query, hash = '') {
      const url = new URL(base);
      url.search = query;
      url.hash = hash;
      await page.goto(url.href, { waitUntil: 'domcontentloaded' });
    }
    async function holdEnter(input) {
      await input.focus();
      await page.keyboard.down('Enter');
      await page.keyboard.down('Enter');
      await page.keyboard.down('Enter');
      await page.keyboard.up('Enter');
    }

    await open('?review-wave=100-product');
    const productHeading = await main.getByRole('heading', { level: 1 }).innerText();
    await page.getByRole('textbox', { name: 'Whole number' }).fill('0');
    await page.getByRole('textbox', { name: 'Top (numerator)' }).fill('3');
    await holdEnter(page.getByRole('textbox', { name: 'Bottom (denominator)' }));
    assert.match(await main.getByRole('status').innerText(), /answer|numbers/i);
    const denominator = page.getByRole('textbox', { name: 'Bottom (denominator)' });
    await denominator.fill('4');
    await holdEnter(denominator);
    assert.equal(await main.getByRole('heading', { level: 1 }).innerText(), productHeading);
    const next = main.getByRole('button', { name: 'Next problem' });
    assert.ok(await next.isVisible());
    assert.equal(await next.evaluate(button => button === document.activeElement), true);
    await page.keyboard.press('Enter');
    assert.notEqual(await main.getByRole('heading', { level: 1 }).innerText(), productHeading);

    await open('?review-wave=100-set');
    await page.getByRole('textbox', { name: 'How many counters?' }).fill('8');
    await holdEnter(page.getByRole('textbox', { name: 'How many counters?' }));
    assert.match(await main.getByRole('status').innerText(), /try again/i);
    assert.equal(await page.getByRole('textbox', { name: 'How many counters?' }).inputValue(), '8');
    await page.getByRole('textbox', { name: 'How many counters?' }).fill('9');
    await holdEnter(page.getByRole('textbox', { name: 'How many counters?' }));
    assert.ok(await main.getByRole('button', { name: 'Next problem' }).isVisible());

    await open('', '#mixed-number-subtraction-with-decomposition');
    await main.getByRole('button', { name: 'Rename one whole' }).click();
    const helpField = main.getByRole('textbox', { name: /how many eighths/ });
    await helpField.fill('9');
    await holdEnter(helpField);
    assert.match(await main.innerText(), /Count all the eighths and try again/);
    await helpField.fill('10');
    await holdEnter(helpField);
    assert.ok(await main.getByRole('heading', { name: 'Renamed starting amount' }).isVisible());
    assert.ok(await main.getByRole('button', { name: 'Check', exact: true }).isVisible());
    assert.doesNotMatch(await main.innerText(), /That[’']s right/);
    console.log('Pinned Chromium verified held Enter, fresh Next Enter, draft retention in set practice, and isolated Plan 82 Help.');
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
