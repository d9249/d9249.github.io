const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const career = require("../data/career.json");
const {
  toPaperItems,
  toAwardItems,
  isSelection,
  toDaconItems,
  countTopPercent,
  daconPeriod,
} = require("./career");

const paper = (extra = {}) => ({
  id: "p",
  title: "Title",
  venue: "Venue",
  year: 2024,
  grade: "SCIE",
  first_author: 1,
  authors: "Sangmin Lee, Namgi Kim",
  about: "설명",
  url: "https://doi.org/10.1/x",
  pdf: "/evidence/papers/x.pdf",
  tags: "SCIE(Q2), CMC",
  ...extra,
});

const award = (extra = {}) => ({
  id: "a",
  title: "상 이름",
  result: "결과",
  dated: "2025-12",
  given_to: "제품",
  about: "설명",
  tags: "Plan2Do, AI Safety",
  links: [{ label: "뉴스", href: "https://example.com" }],
  ...extra,
});

const contest = (extra = {}) => ({
  id: "dacon-1",
  title: "대회",
  year: 2023,
  rank: 4,
  field: 330,
  board: "최종",
  about: "설명",
  tags: "정형, 회귀",
  url: "https://dacon.io/competitions/official/1/overview/",
  ...extra,
});

test("turns a paper row into the shape the research page reads", () => {
  assert.deepEqual(toPaperItems([paper()]), [
    {
      type: "SCIE Journal",
      title: "Title",
      venue: "Venue",
      year: "2024",
      description: "설명",
      authors: ["Sangmin Lee", "Namgi Kim"],
      facts: ["SCIE(Q2)", "CMC", "1st author"],
      pdfHref: "/evidence/papers/x.pdf",
      href: "https://doi.org/10.1/x",
      linkLabel: "DOI",
    },
  ]);
});

test("maps every paper grade to the page type and rejects an unknown one", () => {
  const types = ["SCIE", "KCI", "학위", "국제학회", "국내학회"].map(
    (grade) => toPaperItems([paper({ grade })])[0].type,
  );
  assert.deepEqual(types, [
    "SCIE Journal",
    "KCI Journal",
    "Master's Thesis",
    "International Conference",
    "Domestic Conference",
  ]);
  assert.throws(() => toPaperItems([paper({ grade: "SCI" })]), /SCI/);
});

test("adds no author mark for a co-author and no link or PDF that is missing", () => {
  const [item] = toPaperItems([
    paper({ first_author: 0, url: null, pdf: null }),
  ]);
  assert.deepEqual(item.facts, ["SCIE(Q2)", "CMC"]);
  assert.ok(!("pdfHref" in item));
  assert.ok(!("href" in item));
  assert.ok(!("linkLabel" in item));
});

test("names a dCollection link", () => {
  const [item] = toPaperItems([
    paper({ url: "http://www.dcollection.net/handler/kyonggi/000000057783" }),
  ]);
  assert.equal(item.linkLabel, "dCollection");
});

test("only an award given to the person counts as research", () => {
  assert.deepEqual(
    ["본인", "제품", "팀"].map(
      (given_to) => toAwardItems([award({ given_to })])[0].category,
    ),
    ["research", "product", "product"],
  );
});

test("shows award dates as year.month, or the year alone", () => {
  assert.deepEqual(
    ["2025-04-24", "2025-12", "2022"].map(
      (dated) => toAwardItems([award({ dated })])[0].period,
    ),
    ["2025.04", "2025.12", "2022"],
  );
});

test("keeps the award text, facts and links", () => {
  assert.deepEqual(toAwardItems([award()]), [
    {
      id: "a",
      category: "product",
      title: "상 이름",
      result: "결과",
      period: "2025.12",
      description: "설명",
      facts: ["Plan2Do", "AI Safety"],
      links: [{ label: "뉴스", href: "https://example.com" }],
    },
  ]);
});

test("puts only DACON and sign-language contests on the DACON page", () => {
  const items = toDaconItems(
    ["dacon-1", "sign-language", "lg-aimers-4", "hd-ai-final"].map((id) =>
      contest({ id, title: id }),
    ),
  );
  assert.deepEqual(
    items.map((item) => item.title),
    ["dacon-1", "sign-language"],
  );
});

test("writes a DACON result as rank / entrants", () => {
  assert.deepEqual(toDaconItems([contest()]), [
    {
      title: "대회",
      result: "4 / 330",
      period: "2023",
      description: "설명",
      facts: ["정형", "회귀"],
      href: "https://dacon.io/competitions/official/1/overview/",
    },
  ]);
});

test("marks a submission made after the deadline", () => {
  const [item] = toDaconItems([contest({ board: "마감 뒤" })]);
  assert.equal(item.note, "마감 뒤 연습 제출");
});

test("keeps an old record without year or rank as 구형 기록 / 참가", () => {
  const [item] = toDaconItems([
    contest({ year: null, rank: null, field: null, board: null, url: null }),
  ]);
  assert.equal(item.period, "구형 기록");
  assert.equal(item.result, "참가");
  assert.ok(!("href" in item));
});

test("counts top percentages from final rankings only, boundary included", () => {
  const list = [
    contest({ rank: 1, field: 100 }),
    contest({ rank: 5, field: 100 }),
    contest({ rank: 6, field: 100 }),
    contest({ rank: 1, field: 1000, board: "마감 뒤" }),
    contest({ id: "lg-aimers-4", rank: 1, field: 1000 }),
    contest({ rank: null, field: null, board: null }),
  ];
  assert.deepEqual(
    [1, 5, 10].map((percent) => countTopPercent(list, percent)),
    [1, 2, 3],
  );
});

test("the exported data has 1 / 7 / 13 contests in the top 1% / 5% / 10%", () => {
  assert.deepEqual(
    [1, 5, 10].map((percent) => countTopPercent(career.contests, percent)),
    [1, 7, 13],
  );
});

// The home reel and the award sheet are static markup, so hold them to the data.
const read = (file) =>
  fs.readFileSync(path.join(__dirname, "..", file), "utf8");

test("the home reel states the same DACON counts as the data", () => {
  const total = toDaconItems(career.contests).length;
  const top5 = countTopPercent(career.contests, 5);
  const period = daconPeriod(career.contests).replace(" - ", "–");
  const reel = read("components/showreel/markup.js");
  const data = read("data/showreel.json");

  assert.ok(reel.includes(`DACON ${total}개 대회`));
  assert.ok(reel.includes(`${total}개 대회 참여`));
  assert.ok(reel.includes(`<b>DACON 상위 5%</b>`));
  assert.ok(reel.includes(`<span class="val">${top5}회</span>`));
  assert.ok(reel.includes(`Top 5% ×${top5}<`));
  assert.ok(reel.includes(`경진대회 · ${period}<`));
  assert.ok(data.includes(`DACON ${total}개 대회`));
  assert.ok(data.includes(`경진대회 ${total}개`));
  assert.ok(data.includes(`Top 5% ×${top5}"`));
  assert.ok(data.includes(`"years": "${period}",\n      "line": "DACON`));
});

test("the home reel states the same conference papers and HD Hyundai result as the data", () => {
  const papers = career.papers.filter(
    (item) => item.grade === "국제학회" && item.first_author === 1,
  ).length;
  const final = career.contests.find(({ id }) => id === "hd-ai-final");

  assert.ok(
    JSON.parse(read("data/showreel.json")).trunk.out.includes(
      `국제학회 ${papers} `,
    ),
  );
  assert.ok(
    read("components/showreel/markup.js").includes(
      `본선 ${final.board} ${final.field}팀 중 ${final.rank}위 · ${final.metric} ${final.score}<`,
    ),
  );
});

// Wording that misstated an award, a role or a result once already.
test("the home, lists and slides keep the corrected career wording", () => {
  const banned =
    /논문상 2|Best Paper|최우수 논문|전신|이전 버전|리드 아키텍트|기술 리드|운영한 AI|운영 루프|그래프 컨볼루션 네트워크 최적화 방법|0\.9506|0\.9702|160여 개|DB 5종|암호화|CATS|정확도\(R2\)|전처리 결과다/;
  for (const file of [
    "components/showreel/markup.js",
    "components/AwardSheet.js",
    "data/showreel.json",
    "data/career.json",
    "data/profile.js",
    "data/portfolioSlides.json",
    "pages/projects.js",
    "pages/awards.js",
    "pages/research.js",
  ]) {
    assert.equal(read(file).match(banned)?.[0], undefined, file);
  }
});

test("the best-of-innovation stamp names booxTory alone", () => {
  for (const file of [
    "components/showreel/markup.js",
    "components/AwardSheet.js",
  ]) {
    assert.match(
      read(file),
      />INNOVATION<\/text>(?:\\n|\s)*<text[^>]*>booxTory<\/text>/,
      file,
    );
  }
});

test("only the DACON page tiles single out the top 1%", () => {
  for (const file of ["components/showreel/markup.js", "data/showreel.json"]) {
    assert.doesNotMatch(read(file), /Top 1%|상위 1%/, file);
  }
  assert.doesNotMatch(read("data/profile.js"), /`Top 1% /);
});

test("the field counts add up to the number of DACON contests", () => {
  const counts = [
    ...read("data/profile.js").matchAll(/count: "(\d+)개 대회"/g),
  ];
  assert.equal(
    counts.reduce((sum, [, count]) => sum + Number(count), 0),
    toDaconItems(career.contests).length,
  );
});

test("gives the first and last year of the DACON list", () => {
  assert.equal(
    daconPeriod([
      contest({ year: 2023 }),
      contest({ year: null }),
      contest({ year: 2020 }),
      contest({ year: 2025 }),
      contest({ id: "lg-aimers-4", year: 2030 }),
    ]),
    "2020 - 2025",
  );
});

test("the 2021 KIIT award is not called a best paper", () => {
  for (const file of [
    "components/showreel/markup.js",
    "components/AwardSheet.js",
    "data/showreel.json",
    "data/profile.js",
  ]) {
    assert.doesNotMatch(
      read(file),
      /KIIT[^<"·]{0,12}Best Paper|KIIT 2021 · BEST|KIIT 최우수/i,
      file,
    );
  }
});

test("the APIC-IST 2022 paper is a selection, not an award", () => {
  assert.deepEqual(
    career.awards.filter(isSelection).map(({ id }) => id),
    ["apicist-2022"],
  );
  for (const file of [
    "components/showreel/markup.js",
    "components/AwardSheet.js",
    "data/career.json",
    "data/portfolioSlides.json",
    "data/profile.js",
    "data/showreel.json",
    "pages/awards.js",
  ]) {
    assert.doesNotMatch(read(file), /Best Paper|최우수/i, file);
  }
});

test("every project on the tree has a post, and the reel's first paint counts them", () => {
  const { stages } = JSON.parse(read("data/showreel.json"));
  const reel = read("components/showreel/markup.js");
  const two = (n) => String(n).padStart(2, "0");

  for (const { name, href } of stages) {
    const post = path.join(
      __dirname,
      "../../content",
      href.replace(/\/$/, ".md"),
    );
    assert.ok(fs.existsSync(post), `${name}: ${href}`);
  }
  assert.ok(reel.includes(`— / ${two(stages.length)}<`));
  assert.ok(reel.includes(`${two(stages.length + 1)} · 다음 프로젝트`));
});
