import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { browserFixture, go } from "./browserFixture.mjs";

const withPage = browserFixture();
const moving = { reducedMotion: "no-preference" };
const desktop = {
  ...moving,
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  isMobile: false,
  hasTouch: false,
};
const phone = { ...moving, viewport: { width: 390, height: 844 } };
const top = (page) => page.evaluate(() => Math.round(scrollY));
const settled = (page) => page.waitForTimeout(1500);

// separate contexts in one browser
describe("navigation and layout", { concurrency: 3 }, () => {
  for (const [name, options] of [
    ["desktop", desktop],
    ["phone", phone],
  ]) {
    test(`a new page starts at the top and Back returns to the same place (${name})`, () =>
      withPage(async (page) => {
        await go(page, "/blog/");
        for (let round = 0; round < 3; round += 1) {
          const link = page
            .locator('main a[href="/blog/page/2/"]:visible')
            .last();
          await link.scrollIntoViewIfNeeded();
          await settled(page);
          const left = await top(page);
          assert.ok(left > 500);
          await link.click();
          await page.waitForURL("**/blog/page/2/");
          await settled(page);
          assert.equal(await top(page), 0);
          await page.goBack();
          await page.waitForURL("**/blog/");
          await settled(page);
          assert.ok(Math.abs((await top(page)) - left) < 3);
        }
      }, options));

    test(`the skills link fills the screen with its shot (${name})`, () =>
      withPage(async (page) => {
        await go(page, "/blog/");
        await page
          .locator('.nav a[href="/#skills"]')
          .evaluate((link) => link.click());
        await page.locator("#skills").waitFor();
        await settled(page);
        const { y } = await page.locator("#skills").boundingBox();
        assert.ok(Math.abs(y) < 2, `skills at ${y}px`);
      }, options));

    test(`the career link stands on the career section from another page (${name})`, () =>
      withPage(async (page) => {
        const onCareer = async () => {
          await page.locator("#rail button").last().waitFor({
            state: "attached",
          });
          await settled(page);
          const { y } = await page.locator("#career").boundingBox();
          assert.ok(y >= 0 && y < 200, `career at ${y}px`);
        };
        await go(page, "/blog/");
        await page.locator('.footer a[href="/#career"]').click();
        await onCareer();
        await go(page, "/#career");
        await onCareer();
      }, options));
  }

  test("wide tables in tips and projects scroll and take focus only while they overflow", () =>
    withPage(async (page) => {
      for (const path of [
        "/tips/everos/",
        "/projects/degenerative-arthritis-specialist-ensemble/",
        "/blog/inference-systems/glm-5-2-b300-kernel-mtp-serving/",
      ]) {
        await page.setViewportSize({ width: 390, height: 844 });
        await go(page, path);
        const box = page.locator(".article-table-wrap[tabindex='0']").first();
        await box.waitFor();
        assert.ok(await box.getAttribute("aria-label"), path);
        await box.focus();
        await page.keyboard.press("ArrowRight");
        await page.waitForFunction(
          () => document.activeElement.scrollLeft > 0,
          null,
          { timeout: 3000 },
        );
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.waitForFunction(() =>
          [...document.querySelectorAll(".article-table-wrap, main pre")].every(
            (el) => (el.tabIndex === 0) === el.scrollWidth > el.clientWidth + 1,
          ),
        );
      }
    }));

  test("the reel's hidden research pins stay out of the tab order", () =>
    withPage(async (page) => {
      await go(page, "/");
      await page.locator("#pins .pin").first().waitFor({ state: "attached" });
      const pins = await page
        .locator("#pins a")
        .evaluateAll((links) => links.map((link) => link.tabIndex));
      assert.ok(pins.length > 6 && pins.every((index) => index === -1));
      const rows = await page
        .locator("#rList a")
        .evaluateAll((links) => links.map((link) => link.tabIndex));
      assert.ok(rows.length >= 6 && rows.every((index) => index === 0));
    }));

  test("text on the reel's colour chips reads at 4.5:1", () =>
    withPage(async (page) => {
      await go(page, "/");
      await page.locator(".case-pk .on").first().waitFor({ state: "attached" });
      const low = await page.evaluate(() => {
        const light = (hex) => {
          const [r, g, b] = [1, 3, 5].map((i) => {
            const v = parseInt(hex.slice(i, i + 2), 16) / 255;
            return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
          });
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        return [...document.querySelectorAll(".case-pk .on, .pkg")].flatMap(
          (el) => {
            const read = (name) => el.style.getPropertyValue(name).trim();
            const pair = [
              light(read("--c")),
              light(read("--on") || read("--oc")),
            ];
            const ratio =
              (Math.max(...pair) + 0.05) / (Math.min(...pair) + 0.05);
            return ratio < 4.5 ? [`${el.textContent} ${ratio.toFixed(2)}`] : [];
          },
        );
      });
      assert.deepEqual(low, []);
    }));

  test("the prompt sheet stays above the library tabs at tablet widths", () =>
    withPage(async (page) => {
      for (const width of [390, 740, 761, 768, 834, 900, 980]) {
        await page.setViewportSize({ width, height: 1024 });
        await go(page, "/prompts/");
        const gap = await page.evaluate(
          () =>
            document.querySelector(".prompt-rail").getBoundingClientRect().top -
            document.querySelector(".prompt-sheet").getBoundingClientRect()
              .bottom,
        );
        const covered = await page.evaluate(() => {
          const sheet = document.querySelector(".prompt-sheet");
          const end = Math.max(
            ...[...sheet.querySelectorAll("*")].map(
              (el) => el.getBoundingClientRect().bottom,
            ),
          );
          return (
            end >
            document.querySelector(".prompt-rail").getBoundingClientRect().top
          );
        });
        assert.ok(gap >= 0 && !covered, `${width}px`);
      }
    }));

  test("contact details are never cut off", () =>
    withPage(async (page) => {
      for (const width of [360, 390, 768, 980, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await go(page, "/contact/");
        const cut = await page
          .locator(".channel-row-value, .contact-focus-copy > span")
          .evaluateAll((els) =>
            els
              .filter(
                (el) =>
                  el.scrollWidth > el.clientWidth + 1 ||
                  el.scrollHeight > el.clientHeight + 1,
              )
              .map((el) => el.textContent),
          );
        assert.deepEqual(cut, [], `${width}px`);
      }
    }));
});
