// Turns src/data/career.json (exported from the career database) into the shapes the pages read.

const PAPER_TYPES = {
  SCIE: "SCIE Journal",
  KCI: "KCI Journal",
  학위: "Master's Thesis",
  국제학회: "International Conference",
  국내학회: "Domestic Conference",
};

const splitList = (value) =>
  String(value || "")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

const paperLinkLabel = (url) => {
  if (url.includes("doi.org")) return "DOI";
  if (url.includes("dcollection")) return "dCollection";
  return undefined;
};

const toPaperItems = (papers) =>
  papers.map((paper) => {
    const type = PAPER_TYPES[paper.grade];
    if (!type) {
      throw new Error(`Unknown paper grade "${paper.grade}" (${paper.id})`);
    }
    const linkLabel = paper.url && paperLinkLabel(paper.url);

    return {
      type,
      title: paper.title,
      venue: paper.venue,
      year: String(paper.year),
      description: paper.about,
      authors: splitList(paper.authors),
      facts: [
        ...splitList(paper.tags),
        ...(paper.first_author === 1 ? ["1st author"] : []),
      ],
      ...(paper.pdf ? { pdfHref: paper.pdf } : {}),
      ...(paper.url ? { href: paper.url } : {}),
      ...(linkLabel ? { linkLabel } : {}),
    };
  });

// "2025-04-24" → "2025.04", "2022" → "2022"
const formatPeriod = (dated) => dated.split("-").slice(0, 2).join(".");

const toAwardItems = (awards) =>
  awards.map((award) => ({
    id: award.id,
    category: award.given_to === "본인" ? "research" : "product",
    title: award.title,
    result: award.result,
    period: formatPeriod(award.dated),
    description: award.about,
    facts: splitList(award.tags),
    links: award.links,
  }));

// a paper picked by the conference, listed with the awards but not counted as one
const isSelection = ({ result }) => result.endsWith("선정");

const isDaconContest = ({ id }) =>
  id.startsWith("dacon-") || id === "sign-language";

const toDaconItems = (contests) =>
  contests.filter(isDaconContest).map((contest) => ({
    title: contest.title,
    result:
      contest.rank == null ? "참가" : `${contest.rank} / ${contest.field}`,
    period: contest.year == null ? "구형 기록" : String(contest.year),
    description: contest.about,
    facts: splitList(contest.tags),
    ...(contest.url ? { href: contest.url } : {}),
    ...(contest.board === "마감 뒤" ? { note: "마감 뒤 연습 제출" } : {}),
  }));

// DACON contests with a final ranking inside the top `percent` %
const countTopPercent = (contests, percent) =>
  contests.filter(
    (contest) =>
      isDaconContest(contest) &&
      contest.board === "최종" &&
      contest.rank * 100 <= percent * contest.field,
  ).length;

// first and last year of the DACON list, e.g. "2020 - 2025"
const daconPeriod = (contests) => {
  const years = contests
    .filter((contest) => isDaconContest(contest) && contest.year != null)
    .map((contest) => contest.year);
  return `${Math.min(...years)} - ${Math.max(...years)}`;
};

module.exports = {
  toPaperItems,
  toAwardItems,
  isSelection,
  toDaconItems,
  countTopPercent,
  daconPeriod,
};
