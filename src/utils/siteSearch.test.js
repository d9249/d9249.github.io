const test = require("node:test");
const assert = require("node:assert/strict");
const { createSearchIndex, searchSite } = require("./siteSearch");

const post = (id, title, extra = {}) => ({
  id,
  fields: {
    contentType: "blog-post",
    slug: `/blog/${id}/`,
    category: "agent-systems",
  },
  frontmatter: { title, ...extra },
});

test("finds a project by its display name and normalizes full-width input", () => {
  const project = {
    ...post("avlan", "항공 안전 분석", { projectName: "A-VLAN" }),
    fields: { contentType: "project", slug: "/projects/avlan/" },
  };
  const index = createSearchIndex([project], []);
  assert.deepEqual(
    searchSite(index, "Ａ－ＶＬＡＮ").map((item) => item.fields.slug),
    ["/projects/avlan/"],
  );
});

test("returns every matching entry so the UI can page through all results", () => {
  const index = createSearchIndex(
    Array.from({ length: 25 }, (_, id) => post(String(id), `RAG ${id}`)),
    [],
  );
  assert.equal(searchSite(index, "RAG").length, 25);
});

test("includes navigation pages in site search", () => {
  const index = createSearchIndex(
    [],
    [{ label: "contact", ko: "연락처", to: "/contact/" }],
  );
  assert.equal(searchSite(index, "연락처")[0].fields.slug, "/contact/");
});

test("requires all query tokens and searches tags as well as article text", () => {
  const index = createSearchIndex(
    [
      post("match", "검색 시스템", { tags: ["RAG", "ACL"] }),
      post("partial", "RAG 검색"),
    ],
    [],
  );
  assert.deepEqual(
    searchSite(index, "rag acl").map((item) => item.id),
    ["match"],
  );
});

test("shows a title match before a newer entry that only mentions the term", () => {
  const index = createSearchIndex(
    [
      { ...post("mention", "제품 비교"), rawMarkdownBody: "A-VLAN 연동" },
      post("title", "A-VLAN"),
    ],
    [],
  );
  assert.equal(searchSite(index, "A-VLAN")[0].id, "title");
});

const ids = (index, query) => searchSite(index, query).map((item) => item.id);

test("finds words written with or without the space between them", () => {
  const index = createSearchIndex(
    [
      post("spaced", "영화 추천 시스템"),
      post("joined", "추천시스템 정리"),
      post("other", "검색 순위"),
    ],
    [],
  );
  assert.deepEqual(ids(index, "추천시스템").sort(), ["joined", "spaced"]);
  assert.deepEqual(ids(index, "추천 시스템").sort(), ["joined", "spaced"]);
});

test("does not join short words across a space", () => {
  const index = createSearchIndex(
    [post("agents", "Tools for agents"), post("rag", "RAG 정리")],
    [],
  );
  assert.deepEqual(ids(index, "rag"), ["rag"]);
});

test("reads Korean spellings of product names as the same word", () => {
  const index = createSearchIndex(
    [
      post("mention", "비교", { description: "Claude, Codex, Gemini 비교" }),
      post("code", "Claude Code 설정"),
    ],
    [],
  );
  assert.deepEqual(ids(index, "클로드 코드"), ids(index, "claude code"));
  assert.equal(ids(index, "클로드 코드")[0], "code");
  assert.deepEqual(ids(index, "클로드코드 설정"), ["code"]);
  assert.deepEqual(ids(index, "클로드"), ["code", "mention"]);
  assert.deepEqual(ids(index, "코덱스"), ["mention"]);
  assert.deepEqual(ids(index, "제미나이"), ["mention"]);
});

test("a wider reading only adds results after the exact ones", () => {
  const index = createSearchIndex(
    [
      post("korean", "비교", { description: "클로드 코드 소개" }),
      post("newer", "도구 비교", { description: "Claude Code 소개" }),
      post("title", "Claude Code 사용기"),
      post("older", "도구 정리", { description: "Claude Code 정리" }),
    ],
    [],
  );
  assert.deepEqual(ids(index, "claude code"), [
    "title",
    "newer",
    "older",
    "korean",
  ]);
});

test("a search for the owner starts with the owner's pages", () => {
  const index = createSearchIndex(
    [post("article", "이상민 인터뷰", { author: "Sangmin Lee" })],
    [
      { label: "career", ko: "경력", to: "/#career" },
      { label: "blog", ko: "블로그", to: "/blog/" },
      { label: "portfolio", ko: "포트폴리오", to: "/portfolio/" },
      { label: "contact", ko: "연락처", to: "/contact/" },
    ],
  );
  const own = ["page:/#career", "page:/portfolio/", "page:/contact/"];
  assert.deepEqual(ids(index, "이상민"), [...own, "article"]);
  assert.deepEqual(ids(index, "Sangmin Lee"), [...own, "article"]);
  assert.deepEqual(ids(index, "이상민 포트폴리오"), ["page:/portfolio/"]);
});

test("a page's other name lists the page before articles that contain the letters", () => {
  const index = createSearchIndex(
    [post("article", "정리", { description: "이 논문의 결과" })],
    [{ label: "contact", ko: "연락처", to: "/contact/" }],
  );
  assert.deepEqual(ids(index, "문의"), ["page:/contact/", "article"]);
});
