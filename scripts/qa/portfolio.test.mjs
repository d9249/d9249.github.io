import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { browserFixture, go } from "./browserFixture.mjs";

const withPage = browserFixture();
const { slides } = JSON.parse(
  readFileSync(
    new URL("../../src/data/portfolioSlides.json", import.meta.url),
    "utf8",
  ),
);
const byName = (page, name) => page.getByRole("button", { name, exact: true });

async function checkSlide(page, slide) {
  const image = page.locator(".deck-image");
  await image.evaluate((node) => node.decode());
  assert.equal(await image.getAttribute("src"), slide.src);
  assert.equal(await page.locator(".deck-heading h1").innerText(), slide.title);
  assert.equal(
    await page.getByText("텍스트로 읽기", { exact: true }).count(),
    0,
  );
  const textId = await image.getAttribute("aria-describedby");
  assert.ok(textId);
  assert.equal(
    await page.locator(".deck-frame").getAttribute("aria-describedby"),
    textId,
  );
  const text = page.locator("#" + textId);
  assert.equal(await text.textContent(), slide.text);
  assert(
    await text.evaluate(
      (node) =>
        node.classList.contains("visually-hidden") && node.tabIndex === -1,
    ),
  );
}

test("portfolio contents follow project jumps and stay in view when reopened", () =>
  withPage(async (page) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await go(page, "/portfolio/");
    assert.equal(await byName(page, "확대해서 읽기").innerText(), "확대");
    const list = page.locator(".deck-contents");
    assert.equal(await list.getByRole("button").count(), slides.length);
    for (const group of ["ONDOKS", "Harmony", "Fovea-KG", "대회"]) {
      const slide = slides.find((item) => item.title.startsWith(group));
      await page
        .getByLabel("주제 바로가기")
        .selectOption({ label: group + " · " + slide.index + "장" });
      await checkSlide(page, slide);
    }
    await byName(page, "목차").click();
    await page.keyboard.press("End");
    await checkSlide(page, slides.at(-1));
    await byName(page, "목차").click();
    const active = list.locator("[aria-current]");
    assert.equal(await active.getAttribute("title"), slides.at(-1).title);
    assert(
      await active.evaluate(
        (row) =>
          row.getBoundingClientRect().bottom <=
          row.closest("nav").getBoundingClientRect().bottom + 1,
      ),
    );
    await page.keyboard.press("Home");
    await checkSlide(page, slides[0]);
  }));

test("narrow portfolio contents and magnification preserve place and restore focus", () =>
  withPage(async (page) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await go(page, "/portfolio/");
    const toggle = byName(page, "목차");
    await page.keyboard.press("End");
    await toggle.tap();
    const sheet = page.getByRole("dialog", { name: "포트폴리오 목차" });
    const current = sheet.locator("[aria-current]");
    assert(
      await current.evaluate(
        (row) => row.getBoundingClientRect().bottom <= innerHeight,
      ),
    );
    await page.keyboard.press("Escape");
    await sheet.waitFor({ state: "detached" });
    assert(await toggle.evaluate((el) => el === document.activeElement));
    const zoom = byName(page, "확대해서 읽기");
    await page.setViewportSize({ width: 390, height: 844 });
    assert.equal(await zoom.innerText(), "");
    assert(await zoom.locator("svg").isVisible());
    const { width, height } = await zoom.boundingBox();
    assert(width >= 44 && height >= 44);
    await page.setViewportSize({ width: 320, height: 700 });
    await zoom.tap();
    const dialog = page.getByRole("dialog", { name: "이미지 뷰어" });
    await dialog
      .locator(".image-viewer-thumbnails [aria-current]:enabled")
      .waitFor();
    assert(
      await dialog
        .locator("[aria-current]")
        .evaluate((el) => el.getBoundingClientRect().right <= innerWidth),
    );
    await byName(page, "이전 이미지").tap();
    assert.equal(
      await dialog.evaluate(
        (node) => node.ariaDescribedByElements.at(-1).textContent,
      ),
      slides.at(-2).text,
    );
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "detached" });
    await checkSlide(page, slides.at(-2));
    assert(await zoom.evaluate((el) => el === document.activeElement));
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }));

test("a horizontal swipe advances the slide without opening magnification", () =>
  withPage(async (page, context) => {
    await go(page, "/portfolio/");
    const cdp = await context.newCDPSession(page);
    const { x, y, width, height } = await page
      .locator(".deck-image")
      .boundingBox();
    for (const [type, fraction] of [
      ["touchStart", 0.8],
      ["touchMove", 0.2],
      ["touchEnd", null],
    ]) {
      await cdp.send("Input.dispatchTouchEvent", {
        type,
        touchPoints:
          fraction === null
            ? []
            : [{ x: x + width * fraction, y: y + height / 2, id: 1 }],
      });
    }
    await page
      .getByRole("heading", { name: slides[1].title, exact: true })
      .waitFor();
    await checkSlide(page, slides[1]);
    assert.equal(await page.getByRole("dialog").count(), 0);
  }));

test("revealing presentation controls does not zoom and Escape works on the slider", () =>
  withPage(async (page) => {
    await page.addInitScript(() => {
      Element.prototype.requestFullscreen = () =>
        Promise.reject(new Error("Fullscreen unavailable"));
    });
    await go(page, "/portfolio/");
    const enter = byName(page, "전체화면");
    await enter.tap();
    await page
      .locator(".is-fallback-fullscreen:not(.is-controls-visible)")
      .waitFor();
    await page.locator(".deck-image").tap();
    await page.locator(".is-fallback-fullscreen.is-controls-visible").waitFor();
    assert.equal(await page.getByRole("dialog").count(), 0);
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.getByRole("slider", { name: "슬라이드 위치" }).press("Escape");
    await enter.waitFor();
    assert.equal(await page.locator(".is-fallback-fullscreen").count(), 0);
  }));

test("the address names the slide without piling up history", () =>
  withPage(async (page) => {
    const base = process.env.UI_BASE_URL || "http://127.0.0.1:9000";
    const hash = (value) =>
      page.waitForFunction((want) => window.location.hash === want, value);
    await go(page, "/blog/");
    await go(page, "/portfolio/");
    await checkSlide(page, slides[0]);
    assert.equal(page.url(), base + "/portfolio/");
    for (let i = 0; i < 14; i += 1) await page.keyboard.press("ArrowRight");
    await hash("#15");
    await checkSlide(page, slides[14]);
    await page.reload();
    await page.waitForFunction(
      (src) =>
        document.querySelector(".deck-image")?.getAttribute("src") === src,
      slides[14].src,
    );
    assert.equal(await page.evaluate(() => window.location.hash), "#15");
    // a new number typed into the address
    await page.evaluate(() => {
      window.location.hash = "#10";
    });
    await page
      .getByRole("heading", { name: slides[9].title, exact: true })
      .waitFor();
    await page.goBack();
    await page
      .getByRole("heading", { name: slides[14].title, exact: true })
      .waitFor();
    await page.goBack();
    await page.waitForURL("**/blog/");
    for (const wrong of ["#0", "#999"]) {
      await go(page, "/blog/");
      await go(page, "/portfolio/" + wrong);
      await hash("");
      await checkSlide(page, slides[0]);
    }
  }));
