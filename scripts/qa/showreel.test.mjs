import { test } from "node:test";
import assert from "node:assert/strict";
import { browserFixture, go } from "./browserFixture.mjs";

const withPage = browserFixture();

async function openHome(page, width, height) {
  await page.setViewportSize({ width, height });
  await go(page, "/");
  await page.waitForFunction(
    () => document.querySelectorAll("#rail button").length === 8,
  );
  await page.evaluate(() => document.fonts.ready);
}

test("a tall window shows the real research and project rows below the centered opening", () =>
  withPage(async (page) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await openHome(page, 1108, 1556);
    await page.waitForFunction(
      () =>
        getComputedStyle(document.querySelector("#pList li")).opacity === "1",
    );
    const rect = (selector) => page.locator(selector).first().boundingBox();
    const panel = await rect(".panel--hook");
    const tree = await rect("#hookCanvas");
    const grow = await rect("#run");
    const first = await rect("#pList li");
    const hud = await rect(".reel .hud");
    assert.ok(panel.x + panel.width < tree.x);
    assert.ok(
      Math.abs(panel.y + panel.height / 2 - tree.y - tree.height / 2) < 2,
    );
    assert.ok(tree.y + tree.height < grow.y);
    assert.ok(grow.y < first.y && first.y + first.height < hud.y);
    assert.equal(await page.locator("#tc").textContent(), "00:00:00:00");
    for (const i of [1, 2, 3, 4, 5, 6, 7, 8, 7, 2, 1]) {
      const button = page.locator("#rail button").nth(i - 1);
      await button.press("Enter");
      await page.waitForFunction(
        (n) =>
          document
            .querySelectorAll("#rail button")
            [n - 1].getAttribute("aria-current") === "step",
        i,
      );
      assert.equal(await page.locator("#rail [aria-current]").count(), 1);
      assert.equal(
        await page
          .locator("[data-shot] [data-in]")
          .nth(i - 1)
          .textContent(),
        "TC " + (await page.locator("#tc").textContent()),
      );
    }
    assert.equal(await page.evaluate(() => scrollY), 0);
  }));

test("the growth tree survives the mobile boundary and the narrowest rail fits", () =>
  withPage(async (page) => {
    await openHome(page, 320, 568);
    const last = await page.locator("#rail button").last().boundingBox();
    assert.ok(last.x + last.width <= 320);
    await page.locator("#rail button").nth(1).click();
    for (const width of [759, 760, 761]) {
      await page.setViewportSize({ width, height: 1024 });
      await page.waitForFunction((w) => {
        const c = document.querySelector("#runCanvas");
        const pin = document
          .querySelector("#pins .pin:not(.pin-r)")
          .getBoundingClientRect();
        if (c.width !== w * Math.min(2, devicePixelRatio) || pin.width < 10)
          return false;
        const ctx = c.getContext("2d");
        const x = ((pin.x + pin.width / 2) / w) * c.width;
        const y =
          ((pin.y + pin.height / 2 - c.getBoundingClientRect().top) /
            c.clientHeight) *
          c.height;
        return ctx
          .getImageData(x - 15, y - 15, 30, 30)
          .data.some((v, i) => i % 4 === 3 && v > 128);
      }, width);
      assert.ok(Math.abs((await page.locator("#run").boundingBox()).y) < 6);
    }
  }));

test("pausing a transition keeps the current frame until playback resumes", () =>
  withPage(async (page) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    const time = new Date("2026-01-01T00:00:00Z");
    await page.clock.install({ time });
    await openHome(page, 1108, 1556);
    await page.clock.pauseAt(new Date(+time + 60000));
    const play = page.locator("#playBtn");
    await play.dispatchEvent("click");
    await page.clock.fastForward(2400);
    await page.clock.runFor(576);
    await play.dispatchEvent("click");
    const paused = await page.evaluate(() => scrollY);
    assert.ok(
      paused > 0 && paused < (await page.locator("#hook").boundingBox()).height,
    );
    await page.clock.runFor(900);
    assert.equal(await page.evaluate(() => scrollY), paused);
    await play.dispatchEvent("click");
    await page.clock.runFor(1200);
    assert.ok(Math.abs((await page.locator("#run").boundingBox()).y) < 4);
  }));
