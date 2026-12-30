const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createRequire } = require("node:module");

const root = path.join(__dirname, "..", "..");
const projectsDir = path.join(root, "content", "projects");
const remarkRequire = createRequire(
  require.resolve("gatsby-transformer-remark/package.json")
);
const Remark = remarkRequire("remark");
const visit = remarkRequire("unist-util-visit");

const projects = fs
  .readdirSync(projectsDir)
  .filter((file) => file.endsWith(".md"))
  .map((file) => ({
    file,
    markdown: fs.readFileSync(path.join(projectsDir, file), "utf8"),
  }));

function findRawBold(markdown) {
  const body = markdown.replace(/^---\n[\s\S]*?\n---\n/, "");
  const tree = new Remark()
    .data("settings", { commonmark: true, footnotes: true, gfm: true })
    .parse(body);
  const found = [];
  visit(tree, ["text", "html"], (node) => {
    found.push(...(node.value.match(/.{0,30}\*\*.{0,30}/g) || []));
  });
  return found;
}

test("finds bold marks that Markdown leaves on screen", () => {
  assert.equal(findRawBold("**모델(Model)**은 구조입니다.").length, 1);
  assert.deepEqual(findRawBold("**모델**은 `a ** b`입니다."), []);
});

test("project posts leave no raw bold marks on screen", () => {
  for (const { file, markdown } of projects) {
    assert.deepEqual(findRawBold(markdown), [], file);
  }
});

test("project posts only reference images that exist", () => {
  for (const { file, markdown } of projects) {
    for (const [, src] of markdown.matchAll(/["(](\/images\/[^")\s]+)/g)) {
      assert.ok(fs.existsSync(path.join(root, "static", src)), `${file}: ${src}`);
    }
  }
});
