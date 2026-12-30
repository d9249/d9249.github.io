const categories = require("../data/categories.json");
const platforms = require("../data/tipCategories.json");

const normalize = (value) =>
  String(value || "")
    .normalize("NFKC")
    .toLocaleLowerCase();
const categoryLabels = new Map(
  categories.map((item) => [item.slug, item.label]),
);
const platformLabels = new Map(
  platforms.map((item) => [item.slug, item.label]),
);
const sectionLabels = { "blog-post": "블로그", tip: "팁", project: "프로젝트" };

// Spellings of one name. Longer names come first: "claude code" is read before "claude".
const SAME_WORDS = [
  ["이상민", "sangmin lee"],
  ["클로드 코드", "claude code"],
  ["클로드", "claude"],
  ["코덱스", "codex"],
  ["제미나이", "제미니", "gemini"],
  ["챗지피티", "챗gpt", "chatgpt"],
  ["오픈에이아이", "오픈ai", "openai"],
  ["앤트로픽", "앤스로픽", "anthropic"],
  ["커서", "cursor"],
  ["깃허브", "github"],
  ["허깅페이스", "hugging face", "huggingface"],
  ["엔비디아", "nvidia"],
  ["랭체인", "langchain"],
  ["랭그래프", "langgraph"],
  ["라마", "llama"],
  ["딥시크", "deepseek"],
  ["큐웬", "qwen"],
  ["미스트랄", "mistral"],
  ["파이썬", "python"],
  ["도커", "docker"],
  ["쿠버네티스", "kubernetes"],
  ["노션", "notion"],
  ["옵시디언", "obsidian"],
  ["피그마", "figma"],
];
const OWNER = SAME_WORDS[0];
// The owner's own pages, in the order a search for the owner lists them.
const OWNER_PAGES = [
  "/#career",
  "/portfolio/",
  "/contact/",
  "/projects/",
  "/research/",
  "/awards/",
];
const PAGE_WORDS = {
  "/#career": "이력 이력서",
  "/contact/": "문의 이메일 메일",
};

const createSearchIndex = (nodes, pages) => {
  const entries = nodes.map((post) => {
    const frontmatter = post.frontmatter;
    const title = frontmatter.projectName || frontmatter.title;
    const categoryLabel =
      post.fields.contentType === "tip"
        ? (frontmatter.platforms || [])
            .map((name) => platformLabels.get(name) || name)
            .join(", ")
        : categoryLabels.get(post.fields.category) || frontmatter.category;
    const sectionLabel = sectionLabels[post.fields.contentType];
    return {
      id: post.id,
      fields: { slug: post.fields.slug },
      frontmatter: {
        title,
        description: frontmatter.description || post.excerpt,
        date: frontmatter.date,
        tags: frontmatter.tags,
      },
      sectionLabel,
      categoryLabel,
      searchText: normalize(
        [
          title,
          frontmatter.title,
          sectionLabel,
          categoryLabel,
          frontmatter.description,
          frontmatter.author,
          frontmatter.repository,
          frontmatter.status,
          frontmatter.license,
          ...(frontmatter.tags || []),
          ...(frontmatter.highlights || []),
          post.excerpt,
          post.rawMarkdownBody,
        ].join(" "),
      ),
    };
  });
  return entries.concat(
    pages.map((page) => ({
      id: `page:${page.to}`,
      fields: { slug: page.to },
      frontmatter: { title: page.ko, description: `${page.ko} 페이지로 이동` },
      sectionLabel: "페이지",
      searchText: normalize(
        [
          page.ko,
          page.label,
          page.to,
          PAGE_WORDS[page.to],
          ...(OWNER_PAGES.includes(page.to) ? OWNER : []),
        ].join(" "),
      ),
    })),
  );
};

const words = (text) => text.split(/\s+/).filter(Boolean);
const withoutSpaces = (text) => text.replace(/\s+/g, "");

const spellings = SAME_WORDS.flatMap((group) =>
  group.map((name) => ({
    group,
    pattern: new RegExp(`(^|\\s)${words(name).join("\\s*")}(?=\\s|$)`),
  })),
);

// "클로드코드 설치" → the group [클로드 코드, claude code] and the plain word "설치"
const readQuery = (query) => {
  let rest = query;
  const groups = [];
  spellings.forEach(({ group, pattern }) => {
    const found = rest.match(pattern);
    if (!found) return;
    rest = rest.replace(pattern, " ");
    groups.push({ group, typed: found[0].trim() });
  });
  return { groups, plain: words(rest) };
};

// Spaces are ignored only for words long enough not to turn up across two others: "rag" is inside
// "for agents" once its space is gone.
const canJoin = (word) =>
  /[가-힣].*[가-힣].*[가-힣]/.test(word) || word.length >= 8;

const joinedText = new WeakMap();
const hasJoined = (item, word) => {
  if (!canJoin(word)) return false;
  if (!joinedText.has(item))
    joinedText.set(item, withoutSpaces(item.searchText));
  return joinedText.get(item).includes(word);
};

const searchSite = (items, query) => {
  const normalized = normalize(query).trim();
  const tokens = words(normalized);
  if (!tokens.length) return items;

  const { groups, plain } = readQuery(normalized);
  const typedJoined = withoutSpaces(normalized);
  const hasAll = (text, name) => words(name).every((w) => text.includes(w));
  const matches = (item) =>
    plain.every(
      (word) => item.searchText.includes(word) || hasJoined(item, word),
    ) &&
    groups.every(
      ({ group, typed }) =>
        hasAll(item.searchText, typed) ||
        group.some((name) => hasAll(item.searchText, name)),
    );
  const asksForOwner = groups.some(({ group }) => group === OWNER);

  // Exact matches keep their old order; what only the wider reading finds comes after them.
  const rank = (item) => {
    const ownerPage = asksForOwner ? OWNER_PAGES.indexOf(item.fields.slug) : -1;
    if (ownerPage >= 0) return ownerPage - OWNER_PAGES.length;
    if (words(PAGE_WORDS[item.fields.slug] || "").includes(normalized))
      return 0;
    const title = normalize(item.frontmatter.title);
    if (title.includes(normalized)) return 0;
    if (
      (canJoin(typedJoined) && withoutSpaces(title).includes(typedJoined)) ||
      (groups.length &&
        plain.every((word) => title.includes(word)) &&
        groups.every(({ group }) => group.some((name) => title.includes(name))))
    )
      return 1;
    return tokens.every((token) => item.searchText.includes(token)) ? 2 : 3;
  };

  return items
    .filter(matches)
    .map((item) => ({ item, rank: rank(item) }))
    .sort((left, right) => left.rank - right.rank)
    .map(({ item }) => item);
};

module.exports = { createSearchIndex, searchSite };
