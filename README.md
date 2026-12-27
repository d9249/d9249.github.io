# ideal

`d9249.github.io`는 이상민의 AI 연구, 제품 개발 경험, 프로젝트 증거를
정리하는 Gatsby 기반 개인 기술 블로그이자 포트폴리오 사이트입니다.

배포 주소: https://d9249.github.io

## What This Site Contains

- 홈 쇼릴: 연구(뿌리) → 프로젝트(가지·잎) → 성과(열매)를 8개 샷으로 보여주는 스크롤 릴
- RAG, Document AI, multi-agent, 추천 시스템 중심 프로젝트 아카이브
- 논문, 수상, 대회, 기술 스택, 경력 타임라인
- Markdown 기반 기술 블로그와 프로젝트 사례
- 발표용 포트폴리오 슬라이드 뷰어
- 출처·라이선스를 밝힌 프롬프트 라이브러리와 프롬프트 빌더 (`/prompts/`)

주요 화면은 `src/pages/` 아래에 있으며 홈, 프로젝트, 연구, 수상, 대회,
포트폴리오, 블로그, 팁, 프롬프트, 뉴스룸, 연락처 페이지로 구성됩니다. 색·타입·컴포넌트 규칙은
[`DESIGN.md`](DESIGN.md)에 있습니다.

## Tech Stack

- Gatsby 5
- React 18
- MarkdownRemark 기반 블로그/프로젝트 사례
- Busuanzi 호환 카운터 API 기반 방문자/글 조회수 표시
- GitHub Pages 배포
- Prettier formatting

## Project Structure

```text
content/blog/<category>/<post>.md        Markdown blog posts
content/projects/<project>.md            Markdown project case studies
content/prompts/*.json                   Prompt library data (see content/prompts/README.md)
src/components/                          Shared React components
src/data/profile.js                      Profile, career, awards, papers, competitions data
src/data/categories.json                 Blog category navigation and generated category pages
src/data/portfolioSlides.json            Portfolio slide manifest (order, titles, alt text)
src/pages/                               Gatsby page routes
src/templates/                           Blog and project templates
src/components/ui/                       Shared UI primitives (Button, Card, Chip, Label)
src/components/Showreel.js               Home showreel (markup + engine in src/components/showreel/)
src/data/showreel.json                   Showreel content: research, projects, skills, cases
src/styles/tokens.css                    Design tokens — the only place colours/sizes are defined
src/styles/components.css                Shared primitives (label, button, chip, filter, card)
src/styles/legacy.css · site.css         Page layouts and proven edge cases
src/styles/showreel.css                  Home reel, scoped under .reel
static/showreel/tree/                    Tree sprite atlases for the reel
scripts/showreel/                        Tree render (Blender) + atlas build — see its README
src/utils/tags.js                        Blog tag slug helpers
static/portfolio/slides/<edition>/       Portfolio slide images, one folder per edition
static/evidence/                         Public evidence files
scripts/portfolio/export-keynote.js      Optional: new edition from a Keynote file
scripts/prompts/                         Prompt import, issue-form parser, and tests
.github/workflows/github-pages.yml       GitHub Pages deployment workflow
```

## Setup

Node.js 20 is used in the GitHub Actions build.

```bash
npm ci
npm run develop
```

Local development runs on Gatsby's default development server, usually
`http://localhost:8000`.

## Commands

```bash
npm run develop          # Start local Gatsby development server
npm run build            # Build static site into public/
npm run serve            # Serve the built Gatsby site locally
npm run clean            # Clear Gatsby cache and generated artifacts
npm run format           # Format JS, JSON, Markdown, CSS, and YAML files
npm run portfolio:export # Export a Keynote file as a new slide edition
```

## View Counter

사이트 하단에는 전체 방문자 수와 전체 페이지뷰가 표시되고, 각 블로그 글의
`Post Info`에는 해당 글의 조회수가 표시됩니다.

정적 GitHub Pages는 런타임에 자체적으로 카운트를 저장할 수 없으므로
Busuanzi 호환 API를 사용합니다. 기본 엔드포인트는
`https://bsz.saop.cc/api`이며, 프로덕션 도메인(`d9249.github.io`)에서만
실제 카운트가 증가합니다. 로컬 개발 서버에서는 기존 값을 읽기만 해서 테스트
중 조회수가 오염되지 않습니다.

필요하면 빌드 환경 변수로 교체할 수 있습니다.

```bash
GATSBY_VIEW_COUNTER_ENDPOINT=https://your-counter.example/api npm run build
GATSBY_COUNTER_SITE_URL=https://your-domain.example npm run build
```

## Content Editing

Most profile-style content lives in `src/data/profile.js`.

Update this file when changing:

- hero links and profile highlights
- career timeline
- activities on the competitions page
- skill groups

Papers, awards and DACON records are not edited by hand. They come from
`src/data/career.json`, an export of the career database: replace the file with a
new export and `src/utils/career.js` turns it into the page data. The home reel
(`showreel.json`, `showreel/markup.js`) repeats a few of those numbers, and
`npm test` fails when they no longer match.

Project summary cards and detailed project pages are generated from Markdown
files in `content/projects/`.

## Blog Posts

Blog posts are Markdown files under `content/blog/<category>/`.

The route is derived from the directory and filename:

```text
content/blog/agent-systems/example-post.md
-> /blog/agent-systems/example-post/
```

Use this frontmatter shape:

```md
---
title: "Post title"
date: "2026-03-30"
description: "Short summary for cards and metadata."
author: "Sangmin Lee"
category: "agent-systems"
tags:
  - RAG
  - Agents
draft: false
---
```

Set `draft: true` to keep a post out of generated blog pages. When adding a new
top-level blog category that should appear in navigation and receive a category
page, also add it to `src/data/categories.json`.

## Newsroom Knowledge Graph

`/newsroom/`은 발행된 모든 Blog·Tips 글을 노드로, 태그 관계를 엣지로 그린
인터랙티브 지식 그래프입니다 (`src/pages/newsroom.js`,
`src/utils/newsroom.js`, `src/components/NewsroomGraph.js`).

- 새 글은 빌드 시점에 자동으로 그래프에 합류합니다. 별도 설정이 필요 없습니다.
- 엣지는 공유 태그(희귀 태그일수록 강하게)로 계산되고, 노드당 상위 5개로
  제한되어 코퍼스가 커져도 읽기 좋은 밀도를 유지합니다.
- 클러스터 색과 라벨은 `src/data/categories.json`과
  `src/data/tipCategories.json` 순서를 따르므로 새 카테고리를 뒤에 추가해도
  기존 색이 바뀌지 않습니다.
- 선택 항목으로 frontmatter에 `related`를 적으면 태그와 무관하게 항상
  유지되는 명시적 연결이 됩니다:

```md
related:

- /blog/agent-systems/example-post/
- /tips/example-tip/
```

QA: `npm run build && npx gatsby serve` 후
`node scripts/qa/verify-newsroom-graph.mjs`.

## Project Case Studies

Project pages are Markdown files under `content/projects/`.

The route is derived from the filename:

```text
content/projects/harmony-multitenant-ai.md
-> /projects/harmony-multitenant-ai/
```

Use this frontmatter shape:

```md
---
title: "Project title"
period: "Organization / 2026.01 - 2026.03"
description: "Short summary for cards and metadata."
metrics:
  - "Metric"
stack:
  - "Python"
details:
  - "Execution note for cards and the detail page."
order: 10
draft: false
---
```

Set `draft: true` to keep a project out of generated project pages. Lower
`order` values appear earlier in the project list.

## Portfolio Slides

`src/pages/portfolio.js` shows every slide listed in
`src/data/portfolioSlides.json`, in that order. The images live in one folder per
edition, `static/portfolio/slides/<edition>/slide-001.jpeg` and so on.

To publish a new deck:

1. Put the images (1920×1080 JPEG) in a new edition folder, e.g. `2027-01`. A new
   folder gives the images new addresses, so browsers do not show cached old ones.
2. Update `src/data/portfolioSlides.json`: `src`, `title`, `alt`, `width`,
   `height` and `text` for each slide, and the edition and slide count in `source`.
3. Delete the old edition folder and commit everything together.

The current deck was not made in Keynote. If a new one is, this command does steps
1 and 2 on macOS:

```bash
PORTFOLIO_EDITION=2027-01 PORTFOLIO_KEYNOTE_PATH=/path/to/Portfolio.key npm run portfolio:export
```

It stops without changing anything when either variable is missing or the edition
folder already exists. A successful run replaces the manifest but leaves the older
edition folders alone. Set `PORTFOLIO_IMAGE_QUALITY` to change the JPEG quality
(default `0.92`).

## Deployment

Pushes to `main` trigger `.github/workflows/github-pages.yml`.

The workflow:

1. installs dependencies with `npm ci`
2. builds Gatsby with `npm run build`
3. creates `public/.nojekyll`
4. uploads `public/` as a GitHub Pages artifact
5. deploys to GitHub Pages

Manual deployment is also available through the workflow dispatch button in
GitHub Actions.

## Verification

Before merging content or UI changes, run:

```bash
npm run build
```

For formatting-only checks or broad content edits, run:

```bash
npm run format
```

There is no separate test suite in this repository yet; the production build is
the main verification gate.
