import assert from "node:assert/strict";
import { chromium } from "playwright";
const base = process.argv[2];
const migration = process.argv.includes('--migration');
if (!base || !/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\/FractionFlow\/$/.test(base)) throw new Error("Pass a local Vite base URL ending in /FractionFlow/");
const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--no-proxy-server"] });
const migrationDebt = [];
const pairing = "&review-house-pair=1";
async function start(page, id, sample, withPair = true) {
  await page.goto(base + "?review-plan113=1&sample=" + sample + (withPair ? pairing : ""));
  const chooser = page.locator("[data-entry-chooser]");
  if (await chooser.getAttribute("aria-expanded") === "false") await chooser.click();
  await page.locator(`[data-entry-role=browse][data-practice-type="${id}"]`).click();
}
function host(page, view2) {
  return page.locator(".app-" + view2 + "-view");
}
async function view(page, target) {
  const targetHost = host(page, target);
  if (!await targetHost.isVisible()) await page.locator(".app-view-toggle").click();
  return targetHost;
}
async function precedes(first, second) {
  assert.equal(await first.evaluate((e, other) => Boolean(e.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_FOLLOWING), await second.elementHandle()), true);
}
async function primary(page, ctl) {
  await page.mouse.move(1, 1);
  await page.waitForTimeout(160);
  assert.equal(await ctl.evaluate((e) => getComputedStyle(e).backgroundColor), "rgb(2, 132, 199)");
}
async function geometry(page, area, where) {
  const dims = await area.evaluate((e) => {
    const vp = document.documentElement.clientWidth, doc = document.documentElement.scrollWidth;
    const nodes = [...e.querySelectorAll("button,summary,.house-success,.symbolic-expression > *, .plan45-model-track")].filter((x) => x.getClientRects().length && (!x.closest("details:not([open])") || x.tagName === "SUMMARY"));
    return { vp, doc, out: nodes.flatMap((x) => {
      const r = x.getBoundingClientRect();
      return r.left >= -1 && r.right <= vp + 1 && (!["BUTTON", "SUMMARY"].includes(x.tagName) || (r.height >= 44 || x.classList.contains("completed-beats-summary-toggle")) && x.scrollWidth <= x.clientWidth + 2) ? [] : [[x.className, x.textContent.trim().slice(0, 70), r.left, r.right, r.height, x.scrollWidth, x.clientWidth]];
    }) };
  });
  assert.ok(dims.doc <= dims.vp && dims.out.length === 0, `${where}: ${JSON.stringify(dims)}`);
  return dims;
}
async function record(page, area, family, stage, spec) {
  await geometry(page, area, `${family}/${stage}/${spec.width}/${spec.scale}/${spec.view}`);
}
async function successPanel(area) {
  const outcome = area.locator(".house-success");
  const metrics = await outcome.evaluate((element) => {
    const parent = element.parentElement;
    const style = getComputedStyle(parent);
    return {
      alignment: getComputedStyle(element).textAlign,
      direction: getComputedStyle(element).direction,
      width: element.getBoundingClientRect().width,
      available: parent.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
    };
  });
  assert.ok(metrics.alignment === "left" || (metrics.alignment === "start" && metrics.direction === "ltr"), `Success panel is not left-aligned: ${JSON.stringify(metrics)}`);
  assert.ok(Math.abs(metrics.width - metrics.available) <= 2, `Success panel is not full-column: ${JSON.stringify(metrics)}`);
}
async function fill(area, value) {
  const input = area.locator(".active-beat-controls input[type=number]");
  assert.equal(await input.count(), 1);
  await input.fill(String(value));
  return input;
}
const help = (area) => area.getByText("Need help?", { exact: true });
const close = (area) => area.getByText("Close help", { exact: true });
const check = (area) => area.locator("button.control-submit-btn");
const progression = (area, label = "Next problem") => area.getByRole("button", { name: label, exact: true });
async function auditOtherRoutes() {
  for (const spec of [{ width: 860, view: "visual" }, { width: 360, view: "linear" }]) {
    const page = await browser.newPage({ viewport: { width: spec.width, height: 790 } });
    page.setDefaultTimeout(5e3);
    const open = async (type, query = "") => {
      await page.goto(base + query);
      const chooser = page.locator("[data-entry-chooser]");
      if (await chooser.getAttribute("aria-expanded") === "false") await chooser.click();
      await page.locator(`[data-entry-role=browse][data-practice-type="${type}"]`).click();
      return view(page, spec.view);
    };
    const exercise = async (area2, label, wrong, correct) => {
      const help2 = area2.getByRole("button", { name: "Need help?", exact: true });
      const check3 = area2.getByRole("button", { name: "Check", exact: true });
      const helpBeforeCheck = await help2.evaluate((e, other) => Boolean(e.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_FOLLOWING), await check3.elementHandle());
      if (label !== "equal-sharing") assert.equal(helpBeforeCheck, true, `${label}: Help must precede Check`);
      await primary(page, check3);
      await help2.focus();
      await page.keyboard.press("Space");
      const close2 = area2.getByRole("button", { name: "Close help", exact: true });
      await close2.waitFor();
      assert.equal(await close2.getAttribute("aria-expanded"), "true");
      await close2.click();
      await wrong();
      await area2.getByText(/try again|does not fit yet|Check both amounts|Check the marked placements/i).first().waitFor();
      await correct();
      const next = area2.getByRole("button", { name: "Next problem", exact: true });
      await next.waitFor();
      const outcome = area2.locator(".plan50-success, .house-success").first();
      await outcome.waitFor();
      const copy = (await outcome.innerText()).trim();
      const color = await next.evaluate((e) => getComputedStyle(e).backgroundColor);
      const expectedCopy = label === "collection" ? ["All placed correctly.", "That's right."] : ["That's right."];
      const expectedColors = label === "equal-sharing" ? ["rgb(234, 241, 255)", "rgb(2, 132, 199)"] : ["rgb(2, 132, 199)"];
      assert.ok(expectedCopy.includes(copy), `${label}: unexpected success copy ${copy}`);
      assert.ok(expectedColors.includes(color), `${label}: unexpected Next background ${color}`);
      const gaps = [];
      if (!helpBeforeCheck) gaps.push("Help follows Check");
      if (copy !== "That's right.") gaps.push(`success copy: ${copy}`);
      if (color !== "rgb(2, 132, 199)") gaps.push(`Next background: ${color}`);
      if (gaps.length) console.log(`MIGRATION DEBT ${label} ${spec.width}/${spec.view}: ${gaps.join("; ")}`);
      migrationDebt.push(...gaps.map((gap) => `${label} ${spec.width}/${spec.view}: ${gap}`));
      await geometry(page, area2, `${label}/success/${spec.width}/${spec.view}`);
      const episode = page.locator(".app-episode");
      const previousId = await episode.getAttribute("data-current-item-id");
      await next.click();
      if (previousId) assert.notEqual(await episode.getAttribute("data-current-item-id"), previousId, `${label}: Next did not advance`);
    };
    let area = await open("mixed-number-addition-without-regrouping", "?review-plan113=1&sample=1");
    const mixed = async (w, p) => {
      await area.locator("[data-field=whole]").fill(String(w));
      await area.locator("[data-field=pieces]").fill(String(p));
      await area.getByRole("button", { name: "Check", exact: true }).click();
    };
    await exercise(area, "mixed-addition", () => mixed(2, 1), () => mixed(2, 2));
    area = await open("number-line-collection", "?review-plan113=1&sample=1");
    const place = async (id, n) => {
      await area.locator(`button.plan50-member[data-member-id=${id}]`).click();
      if (spec.view === "linear") await area.locator("select").selectOption(`step-${n}`);
      else {
        const axis = area.locator(".plan50-axis");
        const box = await axis.boundingBox();
        await axis.click({ position: { x: box.width * n / 8, y: box.height / 2 } });
      }
    };
    const check2 = () => area.getByRole("button", { name: "Check", exact: true }).click();
    await exercise(area, "collection", async () => {
      await place("a", 2);
      await place("b", 4);
      await place("c", 4);
      await check2();
    }, async () => {
      await place("a", 6);
      await check2();
    });
    await page.goto(base + "?review-plan108=1&mode=share&sample=1");
    area = (await view(page, spec.view)).locator(".plan108-division");
    const share = async (n, d) => {
      const inputs = area.locator("input[inputmode=numeric]");
      await inputs.nth(0).fill(String(n));
      await inputs.nth(1).fill(String(d));
      await area.getByRole("button", { name: "Check", exact: true }).click();
    };
    await exercise(area, "equal-sharing", () => share(1, 4), () => share(3, 4));
    await page.close();
  }
}
try {
  for (const spec of [{ width: 860, scale: 1, view: "visual" }, { width: 360, scale: 1, view: "visual" }, { width: 360, scale: 2, view: "visual" }, { width: 360, scale: 2, view: "linear" }]) {
    const page = await browser.newPage({ viewport: { width: spec.width, height: 790 } });
    page.setDefaultTimeout(5e3);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const scenario = async (target = spec.view) => {
      if (spec.scale === 2) await page.evaluate(() => document.documentElement.style.fontSize = "200%");
      return view(page, target);
    };
    await start(page, "symbolic-fraction-comparison", 11);
    let area = await scenario();
    assert.equal(await page.locator(".app-episode").getAttribute("data-current-item-id"), "plan45-compare-13");
    assert.equal(await area.locator(".plan45-model-pair").count(), 0);
    const compareCheck = () => area.locator(".plan45-check-button");
    await primary(page, compareCheck());
    if (spec.width === 860) {
      await compareCheck().evaluate((e) => e.style.setProperty("background-color", "rgb(255, 0, 0)", "important"));
      await assert.rejects(() => primary(page, compareCheck()), /Expected values/);
      await compareCheck().evaluate((e) => e.style.removeProperty("background-color"));
      await primary(page, compareCheck());
      console.log("Computed-color canary caught by normal assertion");
    }
    await precedes(help(area), compareCheck());
    await record(page, area, "comparison", "initial", spec);
    assert.equal(await help(area).evaluate(e => e.tagName), "SUMMARY");
    await help(area).focus();
    await page.keyboard.press("Space");
    await close(area).waitFor();
    assert.equal(await close(area).evaluate((e) => e.parentElement.open && e === document.activeElement), true);
    await area.getByRole("button", { name: "Reasoning tip" }).click();
    await record(page, area, "comparison", "help", spec);
    if (spec.width === 860) {
      await area.getByRole("button", { name: "Use the same denominator" }).click();
      const helperInput = area.locator("[data-plan49-primary]");
      await helperInput.fill("10");
      await helperInput.press("Enter");
      await area.locator(".plan49-helper-recovery").waitFor();
      assert.equal(await area.locator(".plan45-verification").count(), 0);
    }
    await close(area).click();
    await area.locator('input[type=radio][value="="]').check();
    await compareCheck().click();
    await area.locator(".plan45-recovery").waitFor();
    assert.equal(await area.locator('input[value="="]').isChecked(), true);
    await record(page, area, "comparison", "retry", spec);
    await area.locator('input[type=radio][value=">"]').check();
    await compareCheck().click();
    const outcome = area.locator(".house-success");
    assert.match(await outcome.innerText(), /That.s right/);
    await successPanel(area);
    const models = area.locator(spec.view === "visual" ? ".plan45-model-pair" : ".plan45-linear-model-pair");
    await precedes(models, outcome);
    if (spec.view === "visual") {
      const tracks = area.locator(".plan45-model-track");
      const widths = await tracks.evaluateAll((es) => es.map((e) => Math.round(e.getBoundingClientRect().width)));
      assert.equal(widths.length, 2);
      assert.ok(Math.abs(widths[0] - widths[1]) <= 1);
      assert.equal(await area.locator(".plan45-model-part.is-shaded").first().evaluate((e) => getComputedStyle(e).backgroundColor), "rgb(2, 132, 199)");
    }
    await primary(page, progression(area));
    if (spec.width === 860) {
      const next = progression(area);
      await next.evaluate((e) => e.style.setProperty("background-color", "rgb(128, 128, 128)", "important"));
      await assert.rejects(() => primary(page, next), /Expected values/);
      await next.evaluate((e) => e.style.removeProperty("background-color"));
      await primary(page, next);
      console.log("Resolved Next canary caught by normal assertion");
    }
    await record(page, area, "comparison", "success", spec);
    await progression(area).click();
    assert.notEqual(await page.locator(".app-episode").getAttribute("data-current-item-id"), "plan45-compare-13");
    await start(page, "sum-under-one", 1);
    area = await scenario();
    assert.equal(await page.locator(".app-episode").getAttribute("data-current-item-id"), "two-thirds-plus-one-fourth");
    await area.locator(".active-beat-controls .control-btn").first().click();
    await precedes(help(area), check(area));
    assert.equal(await check(area).innerText(), "Check");
    await primary(page, check(area));
    await record(page, area, "addition", "initial", spec);
    await fill(area, 7);
    assert.equal(await help(area).evaluate(e => e.tagName), "BUTTON");
    await help(area).focus();
    await page.keyboard.press("Space");
    await close(area).waitFor();
    assert.equal(await close(area).getAttribute("aria-expanded"), "true");
    await precedes(close(area), check(area));
    assert.equal(await check(area).innerText(), "Check");
    let input = await fill(area, 2);
    if (spec.width === 860) {
      area = await view(page, "linear");
      assert.equal(await close(area).getAttribute("aria-expanded"), "true");
      assert.equal(await area.locator(".active-beat-controls input[type=number]").inputValue(), "2");
      area = await view(page, "visual");
      assert.equal(await area.locator(".active-beat-controls input[type=number]").inputValue(), "2");
      input = area.locator(".active-beat-controls input[type=number]");
    }
    await input.press("Enter");
    await area.getByText(/That number does not make the same size parts/).waitFor();
    assert.equal(await area.locator(".house-success").count(), 0);
    await record(page, area, "addition", "help", spec);
    await close(area).click();
    assert.equal(await help(area).getAttribute("aria-expanded"), "false");
    assert.equal(await area.locator(".active-beat-controls input[type=number]").inputValue(), "7");
    await check(area).click();
    await area.locator(".recovery-feedback").waitFor();
    await record(page, area, "addition", "retry", spec);
    await (await fill(area, 8)).press("Enter");
    await (await fill(area, 3)).press("Enter");
    await (await fill(area, 11)).press("Enter");
    assert.match(await area.locator(".house-success").innerText(), /That.s right/);
    await successPanel(area);
    await primary(page, progression(area));
    await record(page, area, "addition", "success", spec);
    await progression(area).click();
    assert.notEqual(await page.locator(".app-episode").getAttribute("data-current-item-id"), "two-thirds-plus-one-fourth");
    assert.deepEqual(errors, []);
    console.log(spec.width, spec.scale, spec.view, "paired complete states PASS");
    await page.close();
  }
  await auditOtherRoutes();
  if (migration) await (await import('./test-house-migration.mjs')).runHouseMigration({browser, base});
  if (process.env.FF_HOUSE_STYLE_STRICT === "1") assert.deepEqual(migrationDebt, [], `House-style migration debt:
${migrationDebt.join("\n")}`);
} finally {
  await browser.close();
}
