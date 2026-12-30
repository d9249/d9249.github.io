const test = require("node:test");
const assert = require("node:assert/strict");
const { createResolvers } = require("../../plugins/article-media/gatsby-node");
const config = require("../../gatsby-config");
const redirects = require("../data/legacy-redirects.json");

test("article images retain markup and use local dimensions without fetching remote images", async () => {
  let resolve;
  createResolvers({
    createResolvers: (fields) => {
      resolve = fields.MarkdownRemark.html.resolve;
    },
  });
  const text =
    "<pre>&lt;img src=&quot;example&quot;&gt;</pre>" + "본문".repeat(500);
  const html =
    '<img src="/images/blog/share.png" alt="A &amp; B" />' +
    text +
    '<img src="https://example.invalid/image.png">' +
    '<img src="/images/other.png" width="32" height="16">';
  const result = await resolve(null, {}, {}, { originalResolver: () => html });
  assert.equal(
    result,
    '<img src="/images/blog/share.png" alt="A &amp; B" width="1200" height="630" loading="eager">' +
      text +
      '<img src="https://example.invalid/image.png" loading="lazy">' +
      '<img src="/images/other.png" width="32" height="16" loading="lazy">',
  );
});

test("sitemap excludes only the legacy paths and keeps their destinations", () => {
  const { excludes } = config.plugins.find(
    (plugin) => plugin.resolve === "gatsby-plugin-sitemap",
  ).options;
  assert.deepEqual(
    excludes,
    redirects.map(({ from }) => from),
  );
  for (const { to } of redirects) assert.ok(!excludes.includes(to));
});

test("demo autoplay waits for visibility and honors reduced motion", (t) => {
  const { onRouteUpdate } = require("../../plugins/article-media/gatsby-browser");
  const video = { currentTime: 0, play: t.mock.fn(async () => {}) };
  const motion = { matches: true };
  let intersect;
  const unobserve = t.mock.fn();
  global.document = { querySelectorAll: () => [video] };
  global.window = {
    matchMedia: () => motion,
    IntersectionObserver: class {
      constructor(callback) {
        intersect = (isIntersecting) =>
          callback([{ target: video, isIntersecting }], { unobserve });
      }
      observe() {}
    },
  };
  t.after(() => {
    delete global.window;
    delete global.document;
  });
  onRouteUpdate();
  assert.equal(intersect, undefined);
  motion.matches = false;
  onRouteUpdate();
  intersect(false);
  assert.equal(video.play.mock.callCount(), 0);
  intersect(true);
  assert.equal(video.muted, true);
  assert.equal(video.play.mock.callCount(), 1);
  assert.equal(unobserve.mock.callCount(), 1);
});
