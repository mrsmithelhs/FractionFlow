import assert from "node:assert/strict";
async function runHouseMigration({ browser, base }) {
  for (const spec of [{ width: 860, scale: 1, view: "visual" }, { width: 360, scale: 1, view: "visual" }, { width: 360, scale: 2, view: "visual" }, { width: 360, scale: 2, view: "linear" }]) {
    const page = await browser.newPage({ viewport: { width: spec.width, height: 790 } }), errors = [];
    page.setDefaultTimeout(6e3);
    page.on("pageerror", (e) => errors.push(e.message));
    async function open(type, sample = 1) {
      await page.goto(`${base}?review-plan113=1&review-house-migration=1&sample=${sample}`);
      if (spec.scale === 2) await page.evaluate(() => document.documentElement.style.fontSize = "200%");
      const chooser = page.locator("[data-entry-chooser]");
      if (await chooser.getAttribute("aria-expanded") === "false") await chooser.click();
      await page.locator(`[data-entry-role=browse][data-practice-type="${type}"]`).click();
      assert.equal(await page.locator(".app-episode").getAttribute("data-house-migration-preview"), type);
      if (spec.view === "linear") await page.locator(".app-view-toggle").click();
      return page.locator(`.app-${spec.view}-view`);
    }
    async function before(a, b) {
      assert.ok(await a.evaluate((x, y) => Boolean(x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING), await b.elementHandle()));
    }
    async function fit(area2, label) {
      const x = await area2.evaluate((el) => {
        const vp = document.documentElement.clientWidth;
        return { vp, doc: document.documentElement.scrollWidth, bad: [...el.querySelectorAll("button,summary,.symbolic-expression > *")].filter((n) => n.getClientRects().length && (!n.closest("details:not([open])") || n.tagName === "SUMMARY")).flatMap((n) => {
          const r = n.getBoundingClientRect();
          return r.left >= -1 && r.right <= vp + 1 && (!["BUTTON", "SUMMARY"].includes(n.tagName) || (r.height >= 44 || n.classList.contains("completed-beats-summary-toggle")) && n.scrollWidth <= n.clientWidth + 2) ? [] : [[n.className, r.left, r.right, r.height, n.scrollWidth, n.clientWidth]];
        }) };
      });
      assert.ok(x.doc <= x.vp && !x.bad.length, `${label}/${JSON.stringify(spec)} ${JSON.stringify(x)}`);
    }
    async function primary(button) {
      await page.mouse.move(1, 1);
      const element = await button.elementHandle();
      await page.waitForFunction(
        (node) => getComputedStyle(node).backgroundColor === "rgb(2, 132, 199)",
        element,
        { timeout: 1500 },
      );
      assert.equal(await button.evaluate((e) => getComputedStyle(e).backgroundColor), "rgb(2, 132, 199)");
    }
    async function toggle(area2) {
      const help = area2.getByRole("button", { name: "Need help?", exact: true }), check = area2.getByRole("button", { name: "Check", exact: true });
      await before(help, check);
      await help.focus();
      await page.keyboard.press("Space");
      const close = area2.getByRole("button", { name: "Close help", exact: true });
      await close.waitFor();
      assert.equal(await close.getAttribute("aria-expanded"), "true");
      await before(close, check);
      await close.click();
      assert.equal(await help.getAttribute("aria-expanded"), "false");
    }
    async function result(area2, type) {
      const next = area2.getByRole("button", { name: "Next problem", exact: true });
      await next.waitFor();
      await primary(next);
      await fit(area2, type);
      const old = await page.locator(".app-episode").getAttribute("data-current-item-id");
      await next.click();
      assert.notEqual(await page.locator(".app-episode").getAttribute("data-current-item-id"), old);
    }
    async function fraction(area2, n, d) {
      const fields = area2.locator(".active-beat-controls input[type=number]");
      assert.equal(await fields.count(), 2);
      await fields.nth(0).fill(String(n));
      await fields.nth(1).fill(String(d));
      await area2.getByRole("button", { name: "Check", exact: true }).click();
    }
    let area = await open("like-denominator-addition");
    await area.locator(".active-beat-controls .control-btn").first().click();
    await area.locator(".control-choice-btn").first().click();
    await toggle(area);
    await fraction(area, 4, 7);
    await area.locator('.recovery-feedback').waitFor();
    await fraction(area, 5, 7);
    await area.getByText("That's right.", { exact: true }).first().waitFor();
    await result(area, "like addition");
    area = await open("like-denominator-subtraction");
    await area.getByRole("button", { name: "Take away", exact: true }).click();
    await toggle(area);
    await fraction(area, 2, 8);
    await area.locator('.recovery-feedback').waitFor();
    await fraction(area, 3, 8);
    await area.getByText("That's right.", { exact: true }).first().waitFor();
    await result(area, "like subtraction");
    area = await open("unlike-denominator-subtraction");
    await area.locator(".active-beat-controls .control-btn").first().click();
    await toggle(area);
    for (const n of [5, 2]) {
      const input = area.locator(".active-beat-controls input[type=number]").first();
      await input.fill(String(n));
      await input.press("Enter");
    }
    await toggle(area);
    await fraction(area, 2, 10);
    await area.locator('.recovery-feedback').waitFor();
    await fraction(area, 3, 10);
    await area.getByText("That's right.", { exact: true }).first().waitFor();
    await result(area, "unlike subtraction");
    area = await open("fraction-distance");
    let summary = area.locator("summary.plan45-help-summary");
    assert.equal(await summary.innerText(), "Need help?");
    await summary.click();
    await area.getByText("Close help", { exact: true }).waitFor();
    await summary.click();
    await area.locator('input[type=radio][value=">"]').check();
    await area.getByRole("button", { name: "Check", exact: true }).click();
    await area.locator('.plan45-recovery').waitFor();
    await area.locator('input[type=radio][value="<"]').check();
    await area.getByRole("button", { name: "Check", exact: true }).click();
    summary = area.locator("summary.plan45-help-summary");
    const distanceCheck = area.getByRole("button", { name: "Check", exact: true });
    await before(summary, distanceCheck);
    await summary.click();
    await area.getByText("Close help", { exact: true }).waitFor();
    await summary.click();
    const inputs = area.locator(".plan51-field input");
    await inputs.nth(0).fill("4");
    await inputs.nth(1).fill("8");
    await distanceCheck.click();
    await area.getByText("That's right.", { exact: true }).waitFor();
    await before(area.locator(".plan51-result"), area.locator(".plan51-success"));
    if (spec.view === 'visual') {
      const widths = await area.locator('.plan45-model-track').evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().width));
      assert.equal(widths.length, 2);
      assert.ok(Math.abs(widths[0] - widths[1]) <= 1, `Distance wholes differ in width: ${widths}`);
    }
    await result(area, "distance");
    area = await open("number-line-collection");
    await toggle(area);
    for (const [id, n] of [["a", 6], ["b", 4], ["c", 4]]) {
      await area.locator(`button.plan50-member[data-member-id=${id}]`).click();
      if (spec.view === "linear") await area.locator("select").selectOption(`step-${n}`);
      else {
        const axis = area.locator(".plan50-axis"), box = await axis.boundingBox();
        await axis.click({ position: { x: box.width * n / 8, y: box.height / 2 } });
      }
    }
    await area.getByRole("button", { name: "Check", exact: true }).click();
    const outcome = area.locator(".plan50-success");
    assert.equal(await outcome.innerText(), "That's right.");
    assert.equal(await outcome.evaluate(node => document.activeElement === node), true);
    assert.match(await area.locator(".plan50-member-list").innerText(), /of 8/);
    await before(area.locator(".plan50-member-list"), outcome);
    await result(area, "collection");
    assert.deepEqual(errors, []);
    console.log("MIGRATED PASS", spec.width, spec.scale, spec.view);
    await page.close();
  }
}
export {
  runHouseMigration
};
