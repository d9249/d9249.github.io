import { test } from "node:test";
import assert from "node:assert/strict";
import { browserFixture, go } from "./browserFixture.mjs";
const withPage = browserFixture();

test("the large-screen masthead and footer stay aligned across pages", () =>
  withPage(
    async (page) => {
      const paths = [
        "/",
        "/projects/",
        "/portfolio/",
        "/blog/",
        "/contact/",
        "/competitions/",
        "/404/",
      ];
      for (const [width, height, scale] of [
        [3840, 2160, 2.4],
        [2160, 3840, 1.5],
      ]) {
        await page.setViewportSize({ width, height });
        let home;
        for (const path of paths) {
          await go(page, path);
          const bar = await page.evaluate(async () => {
            await document.fonts.ready;
            const box = (s) =>
              document.querySelector(s).getBoundingClientRect();
            const links = [...document.querySelectorAll(".nav a")];
            const footer = getComputedStyle(document.querySelector(".footer"));
            const rule = getComputedStyle(
              document.querySelector(".footer-meta"),
            );
            return {
              footerZoom: Number(footer.zoom),
              ruleWidth: parseFloat(rule.borderTopWidth) * Number(footer.zoom),
              footerLeft: box(".footer").left,
              footerRight: box(".footer").right,
              height: box(".masthead").height,
              left: box(".wordmark-name").left,
              right: box(".theme-toggle").right,
              oneRow: links.every((a) => a.offsetTop === links[0].offsetTop),
              fits:
                box(".wordmark-name").right < box(".nav").left &&
                box(".nav").right < box(".header-actions").left,
            };
          });
          home ??= bar;
          assert.deepEqual(bar, home, path);
          assert.ok(Math.abs(bar.height - (44 * scale + 1)) < 1);
          assert.ok(Math.abs(bar.left + bar.right - width) < 1);
          assert.equal(bar.footerZoom, scale);
          assert.ok(Math.abs(bar.ruleWidth - 1) < 0.01);
          assert.ok(Math.abs(bar.footerLeft - bar.left) < 1);
          assert.ok(Math.abs(bar.footerRight - bar.right) < 1);
          assert.ok(bar.oneRow && bar.fits);
        }
      }
    },
    { deviceScaleFactor: 1, isMobile: false, hasTouch: false },
  ));

test("site search finds projects", () =>
  withPage(async (page) => {
    await go(page, "/projects/");
    await page.getByRole("button", { name: "검색 열기", exact: true }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("searchbox").fill("A-VLAN");
    const result = dialog
      .getByRole("link")
      .filter({ hasText: "A-VLAN" })
      .first();
    await result.waitFor();
    assert.match(
      await result.getAttribute("href"),
      /\/projects\/avlan-aviation-ground-safety\//,
    );
  }));

test("site search exposes more than its first result batch", () =>
  withPage(async (page) => {
    await go(page, "/blog/");
    await page.getByRole("button", { name: "검색 열기", exact: true }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("searchbox").fill("RAG");
    await dialog.getByRole("button", { name: /결과 더 보기/ }).click();
    assert.equal(await dialog.locator(".search-result").count(), 24);
  }));

test("the search index is fetched when search opens, and can be retried", () =>
  withPage(async (page) => {
    const requests = [];
    let release;
    const gate = new Promise((resolve) => {
      release = resolve;
    });
    await page.route("**/search-index.json", async (route) => {
      requests.push(route.request().url());
      if (requests.length === 1) return route.abort();
      await gate;
      return route.continue();
    });
    await go(page, "/projects/");
    await page.waitForLoadState("networkidle");
    assert.equal(requests.length, 0);
    await page.getByRole("button", { name: "검색 열기", exact: true }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("searchbox").fill("A-VLAN");
    await dialog.getByRole("button", { name: "다시 시도" }).click();
    await dialog.getByText("글 목록을 불러오는 중").waitFor();
    assert.equal(await dialog.getByText("검색 결과가 없습니다").count(), 0);
    release();
    await dialog.locator(".search-result").first().waitFor();
    assert.equal(requests.length, 2);
  }));

test("the owner's name in Korean finds the owner's pages first", () =>
  withPage(async (page) => {
    await go(page, "/blog/");
    await page.getByRole("button", { name: "검색 열기", exact: true }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByText("최근 글과 팁").waitFor();
    await dialog.getByRole("searchbox").fill("이상민");
    const links = await dialog
      .locator(".search-result")
      .evaluateAll((items) =>
        items.slice(0, 3).map((item) => item.getAttribute("href")),
      );
    assert.deepEqual(links, ["/#career", "/portfolio/", "/contact/"]);
  }));

test("a mobile evidence dialog keeps reverse tab focus inside", () =>
  withPage(async (page) => {
    await go(page, "/competitions/");
    await page
      .getByRole("button", { name: "수료증 →", exact: true })
      .first()
      .click();
    await page.getByRole("button", { name: "증빙 팝업 닫기" }).focus();
    await page.keyboard.press("Shift+Tab");
    assert.equal(
      await page.evaluate(() =>
        Boolean(document.activeElement.closest("dialog[open]")),
      ),
      true,
    );
  }));

test("the mobile menu hides reel controls", () =>
  withPage(async (page) => {
    await go(page, "/");
    await page.getByRole("button", { name: "메뉴 열기", exact: true }).click();
    assert.equal(await page.locator(".reel .hud").isVisible(), false);
  }));

test("newsroom reports an empty search", () =>
  withPage(async (page) => {
    await go(page, "/newsroom/");
    await page
      .getByRole("searchbox", { name: "Newsroom 그래프 검색" })
      .fill("zzzz-no-such-paper-928374");
    await page
      .getByRole("status")
      .filter({ hasText: "검색 결과가 없습니다" })
      .waitFor();
    assert.equal(
      await page
        .getByRole("button", { name: "검색어 지우기", exact: true })
        .isVisible(),
      true,
    );
  }));

test("mobile tip metadata links have usable touch areas", () =>
  withPage(async (page) => {
    await go(page, "/tips/");
    const links = page.locator(".tip-row-links a");
    assert.ok(await links.count());
    for (const link of await links.all()) {
      const bounds = await link.boundingBox();
      assert.ok(bounds.height >= 43.9 && bounds.width >= 43.9);
    }
  }));
