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

for (const [width, height, deviceScaleFactor, colorScheme = "light"] of [
  [1108, 1556, 2, "dark"],
  [390, 844],
  [844, 390],
  [768, 1024],
  [1280, 720],
  [1440, 900],
  [1920, 1080, 2],
  [2560, 1440, 1.5],
  [3440, 1440, 1],
  [3840, 2000, 1],
  [3840, 2160, 1],
  [3840, 2160, 1, "dark"],
  [2160, 3840, 1],
]) {
  const desktop = deviceScaleFactor && {
    deviceScaleFactor,
    colorScheme,
    isMobile: false,
    hasTouch: false,
  };
  test(`only the selected shot fills the viewport at ${width}×${height} ${colorScheme}`, () =>
    withPage(async (page) => {
      await openHome(page, width, height);
      await expectShot(page, 1);
      if (width === 1108) {
        const panel = await page.locator(".panel--hook").boundingBox();
        const tree = await page.locator("#hookCanvas").boundingBox();
        assert.ok(panel.y < height * 0.2 && panel.y + panel.height < tree.y);
        assert.ok(tree.height > height * 0.4 && tree.y + tree.height < height);
      }
      if (width > 1440) {
        const expected =
          width < height
            ? width - (48 * width) / 1120
            : 1200 * Math.min(width / 1440, height / 900);
        for (const selector of [".hud-in", ".pkgs", ".mosaic"]) {
          const box = await page.locator(selector).boundingBox();
          assert.ok(Math.abs(box.width - expected) < 1, selector);
        }
        const menu = await page.locator(".masthead-inner").boundingBox();
        for (const selector of ["#career", "#latest", ".footer"]) {
          const box = await page.locator(selector).boundingBox();
          assert.ok(Math.abs(box.x - menu.x) < 1, selector);
          assert.ok(Math.abs(box.width - menu.width) < 1, selector);
        }
        assert.equal(await page.locator("#latest .post-row").count(), 6);
        const zoom = (selector) =>
          page.locator(selector).evaluate((el) => getComputedStyle(el).zoom);
        assert.equal(await zoom("#latest"), await zoom("#career"));
        assert.ok(
          await page
            .locator(".qa li:not(.qa-h)")
            .evaluateAll((rows) =>
              rows.every(
                (row) =>
                  row.querySelector(".val").getBoundingClientRect().right <
                  row.querySelector(".src").getBoundingClientRect().left,
              ),
            ),
        );
        assert.ok(
          await page
            .locator(".case-in")
            .evaluateAll((bodies) =>
              bodies.every(
                (body) =>
                  body.scrollHeight <= body.clientHeight &&
                  body.scrollWidth <= body.clientWidth,
              ),
            ),
        );
      }
      assert.equal(await page.locator("#tc").textContent(), "00:00:00:00");
      for (const i of [2, 3, 4, 5, 6, 7, 8, 7, 2, 1]) {
        await page
          .locator("#rail button")
          .nth(i - 1)
          .press("Enter");
        await expectShot(page, i);
        if (i === 2 && width > 1440) {
          const links = await page.locator("#pins .pin").evaluateAll((pins) =>
            pins.map((pin) => {
              const { x, y, width, height } = pin.getBoundingClientRect();
              return document
                .elementFromPoint(x + width / 2, y + height / 2)
                ?.closest("a")?.href;
            }),
          );
          assert.deepEqual(
            links,
            await page
              .locator(".rp-list a")
              .evaluateAll((rows) => rows.map((row) => row.href)),
          );
        }
        assert.equal(
          await page
            .locator("[data-shot] [data-in]")
            .nth(i - 1)
            .textContent(),
          "TC " + (await page.locator("#tc").textContent()),
        );
      }
      assert.equal(await page.evaluate(() => scrollY), 0);
    }, desktop));
}

test("resizing between laptop and 4K keeps the selected shot and time", () =>
  withPage(
    async (page) => {
      await openHome(page, 1440, 900);
      await page.locator("#rail button").nth(6).click();
      await expectShot(page, 7);
      const time = await page.locator("#tc").textContent();
      for (const [width, height, pixels] of [
        [3840, 2160, 1280],
        [1440, 900, 720],
      ]) {
        await page.setViewportSize({ width, height });
        await page.waitForFunction((px) => {
          const image = document.querySelector(".case.on .case-img");
          return image && (image.naturalWidth ?? image.width) === px;
        }, pixels);
        await expectShot(page, 7);
        assert.equal(await page.locator("#tc").textContent(), time);
      }
    },
    { deviceScaleFactor: 1, isMobile: false, hasTouch: false },
  ));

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

test("every project and paper detail stays above the playback bar", () =>
  withPage(
    async (page) => {
      await openHome(page, 1440, 900);
      await page.locator("#rail button").nth(1).press("Enter");
      await expectShot(page, 2);
      for (const [width, height] of [
        [1440, 720],
        [1440, 900],
        [1440, 992],
        [1024, 720],
        [1024, 882],
        [800, 740],
        [800, 842],
      ]) {
        await page.setViewportSize({ width, height });
        await page.waitForFunction(() => {
          const { top, bottom } = document
            .querySelector("#run")
            .getBoundingClientRect();
          return Math.abs(top) < 1 && Math.abs(bottom - innerHeight) < 1;
        });
        const overlaps = await page.evaluate(() => {
          const bar = document
            .querySelector(".hud")
            .getBoundingClientRect().top;
          return [...document.querySelectorAll("#rList a, #pList a")]
            .filter((link) => {
              link.dispatchEvent(new Event("focus"));
              return [...document.querySelectorAll("#pDetail *")].some(
                (el) => el.getBoundingClientRect().bottom > bar,
              );
            })
            .map((link) => link.textContent.trim());
        });
        assert.deepEqual(overlaps, [], `${width}x${height}`);
      }
    },
    { deviceScaleFactor: 1, isMobile: false, hasTouch: false },
  ));
