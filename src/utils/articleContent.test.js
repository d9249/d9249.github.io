const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const matter = require("gray-matter");
const remark = require("remark");
const gfm = require("remark-gfm");
const { getPostSources } = require("./articleSources");
const { getTagPosts, getTagSummaries } = require("./tags");

test("tag counts and lists include each post once per URL", () => {
  const posts = [
    { frontmatter: { tags: ["Fine-tuning", "Fine tuning"] } },
    { frontmatter: { tags: ["fine tuning"] } },
    { frontmatter: { tags: ["Finetuning"] } },
  ];
  const [tag] = getTagSummaries(posts);
  assert.deepEqual(tag, {
    label: "Fine-tuning",
    slug: "fine-tuning",
    count: 2,
  });
  assert.deepEqual(getTagPosts(posts, tag.slug), posts.slice(0, 2));
});

test("posts have valid sources, emphasis and table columns", () => {
  const parser = remark().use(gfm);
  for (const dir of ["blog", "tips"]) {
    const root = path.join(__dirname, "../../content", dir);
    for (const file of fs.readdirSync(root, { recursive: true })) {
      if (!file.endsWith(".md")) continue;
      const { content, data } = matter(
        fs.readFileSync(path.join(root, file), "utf8"),
      );
      for (const note of data.highlights || []) {
        assert.doesNotMatch(note, /\*\*/, file);
      }
      const sources = dir === "blog" ? getPostSources(content) : [];
      const numbered =
        sources.length && /^## Sources\s+\[\d+\]/im.test(content);

      function check(node) {
        if (node.type === "text") {
          assert.doesNotMatch(node.value, /\*\*/, file + ": " + node.value);
          if (numbered) {
            for (const [marker, n] of node.value.matchAll(/\[(\d+)\]/g)) {
              assert.ok(+n > 0 && +n <= sources.length, file + ": " + marker);
            }
          }
        }
        if (node.type === "table") {
          for (const row of node.children) {
            assert.ok(row.children.length <= node.align.length, file);
          }
        }
        node.children?.forEach(check);
      }
      check(parser.parse(content));
    }
  }
});
