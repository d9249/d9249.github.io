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

async function expectShot(page, number) {
  await page.waitForFunction(
    (i) =>
      document
        .querySelectorAll("#rail button")
        [i - 1].getAttribute("aria-current") === "step",
    number,
  );
  const visible = await page.locator("[data-shot]").evaluateAll((shots) =>
    shots.flatMap((shot, i) => {
      const { top, bottom } = shot.getBoundingClientRect();
      return top < innerHeight - 1 && bottom > 1 ? [i + 1] : [];
    }),
  );
  assert.deepEqual(visible, [number]);
  assert.equal(await page.locator("#rail [aria-current]").count(), 1);
}

for (const [width, height] of [
  [1108, 1556],
  [390, 844],
  [844, 390],
  [768, 1024],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
  [3440, 1440],
]) {
  test(`only the selected shot fills the viewport at ${width}×${height}`, () =>
    withPage(async (page) => {
      if (width === 1108) await page.emulateMedia({ colorScheme: "dark" });
      await openHome(page, width, height);
      await expectShot(page, 1);
      if (width === 1108) {
        const panel = await page.locator(".panel--hook").boundingBox();
        const tree = await page.locator("#hookCanvas").boundingBox();
        assert.ok(panel.y < height * 0.2 && panel.y + panel.height < tree.y);
        assert.ok(tree.height > height * 0.4 && tree.y + tree.height < height);
      }
      assert.equal(await page.locator("#tc").textContent(), "00:00:00:00");
      for (const i of [2, 3, 4, 5, 6, 7, 8, 7, 2, 1]) {
        await page
          .locator("#rail button")
          .nth(i - 1)
          .press("Enter");
        await expectShot(page, i);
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
}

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

test("small scrolls settle both ways and a long case is read before its successor", () =>
  withPage(async (page) => {
    await openHome(page, 844, 390);
    await page.mouse.wheel(0, 100);
    await page.waitForFunction(
      () =>
        Math.abs(document.querySelector("#run").getBoundingClientRect().top) <
        1,
    );
    await expectShot(page, 2);
    await page.keyboard.press("ArrowUp");
    await page.waitForFunction(() => scrollY === 0);
    await expectShot(page, 1);

    await page.locator("#rail button").nth(6).press("Enter");
    await expectShot(page, 7);
    const body = page.locator(".case-in").first();
    const distance = await body.evaluate(
      (el) => el.scrollHeight - el.clientHeight,
    );
    assert.ok(distance > 0);
    await page.mouse.wheel(0, distance);
    await page.waitForFunction(() => {
      const el = document.querySelector(".case-in");
      return el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
    });
    assert.equal(await page.locator("#flipNo").textContent(), "CASE 01 / 05");
    await page.mouse.wheel(0, 150);
    await page.waitForFunction(
      () => document.querySelector("#flipNo").textContent === "CASE 02 / 05",
    );
    await expectShot(page, 7);
  }));

test("reduced motion still holds the growth shot during playback", () =>
  withPage(async (page) => {
    const time = new Date("2026-01-01T00:00:00Z");
    await page.clock.install({ time });
    await openHome(page, 1108, 1556);
    await page.clock.pauseAt(new Date(+time + 60000));
    await page.locator("#playBtn").dispatchEvent("click");
    await page.clock.fastForward(2500);
    await page.clock.runFor(250);
    assert.ok(Math.abs((await page.locator("#run").boundingBox()).y) < 1);
    await page.clock.runFor(1000);
    assert.ok(Math.abs((await page.locator("#run").boundingBox()).y) < 1);
  }));
