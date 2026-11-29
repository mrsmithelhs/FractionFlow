import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright';
import {
  PLAN104_PRODUCTS,
  PLAN104_SETS,
  PLAN104_DECIMALS,
  PLAN104_IMPROPER,
  PLAN104_BENCHMARK,
} from '../../../src/content/plan104-banks.js';

const banks = {
  product: PLAN104_PRODUCTS,
  set: PLAN104_SETS,
  'decimal-forward': PLAN104_DECIMALS.filter(record => record.direction === 'fraction-to-decimal'),
  'decimal-reverse': PLAN104_DECIMALS.filter(record => record.direction === 'decimal-to-fraction'),
  improper: PLAN104_IMPROPER,
  benchmark: PLAN104_BENCHMARK,
};
const base = process.env.PLAN104_PREVIEW_URL ?? 'http://127.0.0.1:5199/FractionFlow/';
const evidence = process.env.PLAN104_EVIDENCE_DIR;
if (evidence) await mkdir(evidence, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAN104_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  args: ['--no-proxy-server'],
});

async function openItem(page, type, sample, scale) {
  await page.goto(base + `?review-plan104=1&sample=${sample}`);
  if (scale === 2) await page.addStyleTag({ content: 'html{font-size:200%}' });
  await page.getByRole('button', { name: 'Choose what to practice' }).click();
  await page.locator(`button[data-practice-type="plan104-${type}"]`).click();
  const episode = page.locator('.app-episode');
  const view = episode.locator('.review-wave');
  const check = view.getByRole('button', { name: 'Check', exact: true });
  await check.waitFor({ timeout: 5000 });
  const record = banks[type][sample - 1];
  assert.equal(await episode.getAttribute('data-current-item-id'), record.itemId ?? record.id);
  return { episode, view, check, record };
}

async function fillAnswer(view, type, record) {
  const field = name => view.getByLabel(name, { exact: true });
  switch (type) {
    case 'product':
      await field('Top (numerator)').fill(String(record.a * record.quantity));
      await field('Bottom (denominator)').fill(String(record.b));
      break;
    case 'set':
      await view.getByRole('button', { name: 'Group counters' }).click();
      await field('How many counters?').fill(String(record.a * record.quantity / record.b));
      break;
    case 'decimal-forward': {
      const { numerator, denominator } = record.source;
      const digits = String(numerator).padStart(denominator === 10 ? 1 : 2, '0');
      await field('Decimal').fill(`0.${digits}`);
      break;
    }
    case 'decimal-reverse': {
      const digits = record.source.decimal.split('.')[1];
      await field('Numerator').fill(String(Number(digits)));
      await field('Denominator').fill(String(10 ** digits.length));
      break;
    }
    case 'improper': {
      const { whole, remainder = 0 } = record.source;
      await view.getByRole('textbox').fill(String(whole * record.denominator + remainder));
      break;
    }
    case 'benchmark': {
      const [left, right] = record.operands;
      const numerator = left.numerator * right.denominator + right.numerator * left.denominator;
      const denominator = left.denominator * right.denominator;
      const choice = numerator < denominator ? 'Less than 1' : numerator > denominator ? 'Greater than 1' : 'Equal to 1';
      await field(choice).check();
      break;
    }
    default:
      throw new Error(`Unknown verification type ${type}`);
  }
}

async function assertFit(page) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
}

try {
  for (const [width, scale, dpr] of [[360, 1, 1], [360, 2, 1], [1093, 1, 1.25], [1280, 1, 1]]) {
    const page = await browser.newPage({ viewport: { width, height: width === 1093 ? 614 : 740 }, deviceScaleFactor: dpr });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const [type, bank] of Object.entries(banks)) {
      for (const sample of [1, 30]) {
        const { episode, view, check, record } = await openItem(page, type, sample, scale);
        const capture = evidence && width === 360 && scale === 1 && sample === 1;
        await assertFit(page);
        if (capture) await episode.screenshot({ path: join(evidence, `${type}-initial.png`) });
        if (sample === 1 && type === 'product') {
          const whole = view.getByLabel('Whole number', { exact: true });
          await whole.fill('4');
          await episode.getByRole('button', { name: 'Try this problem again', exact: true }).click();
          assert.equal(await whole.inputValue(), '0');
          assert.equal(await episode.getAttribute('data-current-item-id'), record.itemId);
        }
        await fillAnswer(view, type, record);
        await check.click();
        await view.getByText(/^That.s right\.$/).waitFor({ timeout: 5000 });
        await assertFit(page);
        if (capture) await episode.screenshot({ path: join(evidence, `${type}-success.png`) });
        if (sample === 1) {
          await view.getByRole('button', { name: 'Next problem', exact: true }).click();
          await check.waitFor();
          assert.equal(await episode.getAttribute('data-current-item-id'), bank[1].itemId ?? bank[1].id,
            `${type} ${width}px ${scale * 100}% at ${page.url()}: ${await episode.innerText()}`);
        } else {
          const back = episode.getByRole('button', { name: 'Back to start', exact: true });
          assert.equal(await back.count(), 1);
          await episode.getByText(/tried every problem in this set/i).waitFor();
          await back.click();
          await page.getByRole('button', { name: 'Choose what to practice' }).waitFor();
          assert.equal(await episode.isVisible(), false);
        }
      }
    }
    assert.deepEqual(errors, []);
    console.log(`Six shared entry/last-item journeys passed at ${width}px, ${100 * scale}% text`);
    await page.close();
  }

  const maxUnitGroups = Math.max(...banks.set.filter(record => record.quantity === record.b).map(record => record.b));
  for (const [name, find] of [
    ['30 counters', record => record.quantity === 30 && record.b === 2],
    ['30 counters in three groups', record => record.quantity === 30 && record.b === 3],
    ['one per group', record => record.quantity === record.b && record.b === maxUnitGroups],
  ]) {
    const sample = banks.set.findIndex(find) + 1;
    assert.ok(sample > 0, name);
    const page = await browser.newPage({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce' });
    const { episode, view, check, record } = await openItem(page, 'set', sample, 2);
    const picture = view.getByRole('img');
    const group = view.getByRole('button', { name: 'Group counters' });
    const count = view.getByLabel('How many counters?');
    assert.equal(await picture.locator('circle').count(), record.quantity);
    assert.equal(await group.getAttribute('aria-pressed'), 'false');
    await assertFit(page);
    if (evidence) await episode.screenshot({ path: join(evidence, `set-${sample}-scattered.png`) });
    await count.fill(String(record.quantity + 1));
    await check.click();
    await group.focus();
    await page.keyboard.press('Enter');
    assert.equal(await group.getAttribute('aria-pressed'), 'true');
    assert.ok(await group.evaluate(element => element === document.activeElement));
    assert.equal(await picture.getAttribute('aria-label'), `${record.b} equal groups, ${record.quantity / record.b} ${record.quantity === record.b ? 'counter' : 'counters'} in each group.`);
    assert.equal(await picture.evaluate(element => element.getAnimations({ subtree: true }).length), 0);
    assert.equal(await view.locator('.group.selected').count(), 0);
    const geometry = await picture.evaluate(svg => {
      const { width, height } = svg.viewBox.baseVal;
      const dots = Array.from(svg.querySelectorAll('circle'), dot => ({
        x: dot.cx.baseVal.value, y: dot.cy.baseVal.value, r: dot.r.baseVal.value,
      }));
      return { width, height, dots };
    });
    for (const [index, dot] of geometry.dots.entries()) {
      assert.ok(dot.x - dot.r >= 0 && dot.x + dot.r <= geometry.width);
      assert.ok(dot.y - dot.r >= 0 && dot.y + dot.r <= geometry.height);
      for (const other of geometry.dots.slice(0, index)) {
        assert.ok(Math.hypot(dot.x - other.x, dot.y - other.y) >= dot.r + other.r, 'grouped dots overlap');
      }
    }
    await assertFit(page);
    if (evidence) await episode.screenshot({ path: join(evidence, `set-${sample}-grouped.png`) });
    await view.getByRole('button', { name: 'Read the steps' }).click();
    assert.equal(await picture.count(), 0);
    await view.getByRole('button', { name: 'Show the picture' }).click();
    assert.equal(await group.getAttribute('aria-pressed'), 'true');
    assert.equal(await count.inputValue(), String(record.quantity + 1));
    assert.match(await view.getByRole('status').innerText(), /try again/i);
    await group.click();
    assert.equal(await group.getAttribute('aria-pressed'), 'false');
    assert.equal(await picture.locator('circle').count(), record.quantity);
    await page.close();
    console.log(`Set sample ${sample}, ${name}: grouping, text toggle, draft and reduced motion passed at 360px / 200%`);
  }

  for (const type of ['decimal-forward', 'decimal-reverse']) {
    const sample = banks[type].findIndex(record => type === 'decimal-forward'
      ? record.source.numerator === 6 && record.source.denominator === 100
      : record.source.decimal === '0.06') + 1;
    assert.ok(sample > 0);
    const page = await browser.newPage({ viewport: { width: 360, height: 740 } });
    const { episode, view, check, record } = await openItem(page, type, sample, 2);
    assert.equal(await view.getByRole('img').count(), type === 'decimal-forward' ? 1 : 0);
    const help = view.getByRole('button', { name: 'Help', exact: true });
    await help.focus();
    await page.keyboard.press('Enter');
    const example = view.getByRole('region', { name: 'Help' });
    assert.match(await example.innerText(), /0\.01/);
    assert.doesNotMatch(await example.innerText(), /0\.06/);
    assert.equal(await example.locator('.shade').count(), 1);
    if (evidence) await episode.screenshot({ path: join(evidence, `${type}-hundredths-help.png`) });
    await fillAnswer(view, type, record);
    await check.click();
    await view.getByText(/^That.s right\.$/).waitFor();
    assert.equal(await view.getByRole('img').locator('.shade').count(), 6);
    await assertFit(page);
    await page.close();
    console.log(`${type} sample ${sample}: different-value Help and the six-hundredths success model passed`);
  }

  const page = await browser.newPage();
  await page.goto(base + '#plan104-set');
  await page.getByRole('button', { name: 'Choose what to practice' }).click();
  assert.equal(await page.locator('button[data-practice-type^="plan104-"]').count(), 0);
  await page.getByRole('button', { name: 'Start a practice session', exact: true }).click();
  await page.locator('.app-episode').waitFor();
  assert.equal(await page.locator('.app-episode .review-wave').count(), 0);
  console.log('Default chooser, direct Start and guessed hash omit review types');
} finally {
  await browser.close();
}
