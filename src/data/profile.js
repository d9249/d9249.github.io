import career from "./career.json";
import {
  countTopPercent,
  daconPeriod,
  toAwardItems,
  toDaconItems,
  toPaperItems,
} from "../utils/career";

export const heroLinks = [
  {
    label: "Email",
    href: "mailto:dodo9249@gmail.com",
  },
  {
    label: "GitHub",
    href: "https://github.com/d9249",
  },
  {
    label: "Google Scholar",
    href: "https://scholar.google.co.kr/citations?hl=ko&user=JcGG1pMAAAAJ",
  },
  {
    label: "ORCID",
    href: "https://orcid.org/0000-0002-7720-8622",
  },
];

export const timelineItems = [
  {
    date: "2025.07 - now",
    title: "AsianaIDT, AI/ML Engineer & Researcher",
    description:
      "사내 지식 관리부터 산업안전 RAG, 시장 인텔리전스, 문서 OCR, 영상·멀티모달 관제까지 — 엔터프라이즈 AI 제품을 리서치에서 배포까지 직접 설계하고 구축합니다.",
    bullets: [
      "기업용 AI 플랫폼 AIO의 설계와 백엔드를 맡아 그래프 검색과 Agent Builder를 확장했습니다. 사내 해커톤에서는 공용 지식을 승인하고 권한에 따라 검색하는 Harmony를 시연했습니다.",
      "Plan2Do에서 현장 이미지·문서와 산업안전 법령 corpus를 Qdrant 검색·LangGraph workflow로 엮어 위험성평가를 자동 생성하는 산업안전 RAG API를 제품화 — 행정안전부 장관상을 받은 AI 산업안전 플랫폼의 핵심 기능으로 탑재됐습니다.",
      "Jeani에서 RFP를 넣으면 market·competitor·tech 에이전트가 병렬로 조사하고 synthesizer가 리포트를 합성하는 멀티에이전트 시장조사 시스템을 구축 — 기본 검색어에 RFP 내용을 더해 사업마다 조사 계획을 세웁니다. 5명 팀에서 제안서 화면과 BFF 13개, RFP 분석 에이전트의 Lambda 전환과 병렬 실행, 조사 에이전트의 Terraform 배포를 맡았습니다.",
      "ONDOKS(온독스)에서 표 구조 복원과 PDF 문서 조립을 중심으로 템플릿 추출·검수·대용량 비동기 처리를 통합 — 페이지별 결과 조회·수정, Word·검색 가능한 PDF 내보내기, API·MCP 연동과 온프레미스 보호 납품까지 구축했습니다.",
      "A-VLAN 팀에서 항공조업 영상 안전 분석 에이전트의 핵심 개발을 맡았습니다. 지상조업 객체 14종 탐지 모델을 직접 학습하고, 목표에 맞는 스킬 선택과 조합, 끝낼지 판단하는 조건, 자동 분석 연결을 개발했습니다. 특허 2건을 출원했습니다.",
      "BEV에서 단일 카메라 주기장 영상으로 미터 단위 조감도를 만들어 장비 사이 거리를 재는 방법을 연구·구현했습니다. 바퀴가 땅에 닿는 점을 찾아 Homography로 옮깁니다. 공개 합성 데이터에서 사람 사이 거리 오차의 중앙값은 0.113m였고, 특허를 출원했습니다.",
    ],
  },
  {
    date: "2024.07 - 2025.07",
    title: "ArtygenSpace, AI/ML Engineer",
    description:
      "AI 기반 콘텐츠 제품의 모델 설계, 추천, 생성, 편집 워크플로를 담당하며 5명 팀에서 CES 2025 수상 제품의 AI를 직접 구현하고 배포까지 했습니다.",
    bullets: [
      "웅진씽크빅과 공동 개발한 독서 AI 제품 booxTory에서 본문 찾기와 읽는 순서, 배경음과 효과음, 퀴즈 음성 요청 처리, 독서 챗봇을 맡았습니다. 퀴즈·교정·번역·낭독 음성 합성은 팀과 함께 만들었습니다. booxTory는 CES 2025 최고혁신상을, booxTory의 AI 엔진 arti는 혁신상을 받았습니다.",
      "StoryMate, Booxedit, KOCCA AI 콘텐츠 지원 사업, AI 바우처 공급기업 프로젝트를 수행했습니다.",
      "콘텐츠 생성, 사용자 선호 기반 추천, 편집 자동화 기능을 제품 요구사항에 맞춰 연결했습니다.",
    ],
  },
  {
    date: "2022 - 2024",
    title: "Kyonggi University, Computer Science M.S.",
    description:
      "추천 시스템에서 그래프 콘볼루션 네트워크 최적화 방법을 연구하고 LightGCN, WF-GCN, 의료영상 딥러닝 논문을 발표했습니다.",
    bullets: [
      "석사 논문: 추천 시스템에서 그래프 콘볼루션 네트워크 최적화 방법.",
      "석사 GPA 4.25/4.5, 학부 GPA 3.62/4.5, ABEEK 공학인증.",
      "APIC-IST 2022 우수 논문으로 선정되었습니다.",
    ],
  },
];

export const paperItems = toPaperItems(career.papers);

export const awardItems = toAwardItems(career.awards);

export const daconCompetitionItems = toDaconItems(career.contests);

const daconCount = daconCompetitionItems.length;
const [top1, top5, top10] = [1, 5, 10].map((percent) =>
  countTopPercent(career.contests, percent),
);

const findContest = (id) => career.contests.find((item) => item.id === id);
const lgAimers = findContest("lg-aimers-4");
const hdPreliminary = findContest("dacon-236158");
const hdFinal = findContest("hd-ai-final");
const lgAimersF1 = Number(lgAimers.score).toFixed(4);

export const competitionItems = [
  {
    title: "LG Aimers 4기",
    score: { value: lgAimersF1, label: "최종 F1-score" },
    result: "팀리더",
    period: "2024.01 - 2024.02",
    description: `MQL 데이터 기반 B2B 영업 기회 창출 예측 모델을 개발했습니다. 데이터 정규화, 비즈니스 영역 매핑, XGBoost 모델, 임계값 최적화를 통해 F1-score를 개선했습니다. 최종 순위는 ${lgAimers.field}팀 중 ${lgAimers.rank}위입니다.`,
    facts: [
      "MQL Prediction",
      `${lgAimers.rank} / ${lgAimers.field}팀`,
      "Team Leader",
    ],
    links: [
      {
        label: "수료증",
        href: "/evidence/competitions/lg-aimers-4th-certificate.pdf",
      },
    ],
    href: "https://github.com/d9249/LG_Aimers",
  },
  {
    title: "HD현대 AI Challenge",
    score: {
      value: `${hdPreliminary.rank}위`,
      label: `예선 ${hdPreliminary.field}팀`,
    },
    result: `예선 ${hdPreliminary.rank}위 · 본선 ${hdFinal.board} ${hdFinal.rank}위`,
    period: "2023",
    description: `예선에서는 선박 대기시간을 예측해 ${hdPreliminary.field}팀 중 ${hdPreliminary.rank}위(MAE ${hdPreliminary.score})를 기록했습니다. 본선에서는 건설기계 작업 중량을 예측해 ${hdFinal.board} ${hdFinal.field}팀 중 ${hdFinal.rank}위(${hdFinal.metric} ${hdFinal.score}, 낮을수록 좋음)를 기록했고, 시계열 Transformer와 맞춤형 손실 함수로 성능을 끌어올렸습니다.`,
    facts: [
      `예선 ${hdPreliminary.rank} / ${hdPreliminary.field}팀`,
      `본선 ${hdFinal.board} ${hdFinal.rank} / ${hdFinal.field}팀`,
      "Time Series Transformer",
    ],
    links: [
      {
        label: "증빙서",
        href: "/evidence/competitions/hd-hyundai-ai-challenge-certificate.pdf",
      },
    ],
    href: "https://github.com/d9249/HDAIChallenge",
  },
  {
    title: "DACON 경진대회",
    score: { value: String(daconCount), label: "대회 참가" },
    result: `${daconCount}개 대회 참여`,
    period: daconPeriod(career.contests),
    description:
      "컴퓨터 비전, 정형 데이터 분류, 시계열, 추천 시스템 등 다양한 AI 경진대회에 참여하며 데이터 분석과 모델링 경험을 축적했습니다.",
    facts: [`Top 5% ${top5}`, `Top 10% ${top10}`],
    href: "/competitions/dacon/",
  },
  {
    title: "가짜연구소 6기",
    result: "그래프로 설득하기 팀원",
    period: "2022.09 - 2022.11",
    description:
      "Graph Neural Network를 주제로 한 비영리 AI 연구 활동에 참여했습니다. GraphGym 기반 실험 환경을 구축하고 GCN, GIN, Virtual Node, Aggregation 방식별 성능을 비교했습니다.",
    facts: ["GNN", "GraphGym", "Team 8"],
  },
  {
    title: "DIYA",
    result: "AI 연구 및 대회 참여 커뮤니티",
    period: "2021.03 - 2023.02",
    description:
      "Computer Vision Team과 ML/GNN Team에서 논문 리뷰, PyTorch 기반 모델 구현, DACON 대회 참여, 학술발표대회 논문 발표를 수행했습니다.",
    facts: ["Computer Vision", "GNN", "Paper Review"],
    links: [
      {
        label: "DIYA 4기 증빙",
        href: "/evidence/competitions/diya-4th-sangmin-lee.pdf",
      },
    ],
    href: "https://doityourselfai.notion.site/DIYA-cbbd248d5e7a43cf9f5b0b39bc6ccd82",
  },
  {
    title: "산업인공지능 단기집중교육",
    result: "교육과정 수료",
    period: "2021.07",
    description:
      "한국생산성본부와 전자부품연구원의 산업인공지능 단기집중 교육과정(일반공통)을 수료했습니다.",
    facts: ["Industrial AI", "KPC", "KETI"],
    links: [
      {
        label: "수료증",
        href: "/evidence/competitions/industrial-ai-intensive-course-certificate-2021.jpg",
      },
    ],
  },
];

// DACON 공개 프로필에서 2026-12-26에 확인한 값
const daconProfile = { ranking: "70 / 10", members: "173,260명" };

export const daconStats = [
  { label: "총 참가 대회", value: String(daconCount) },
  { label: "현재 / 최고 랭킹", value: daconProfile.ranking },
  { label: "전체 인원", value: daconProfile.members },
  { label: "상위 1% 성과", value: String(top1) },
  { label: "상위 5% 성과", value: String(top5) },
  { label: "상위 10% 성과", value: String(top10) },
];

export const daconDomainSummary = [
  {
    title: "컴퓨터 비전",
    count: "16개 대회",
    description:
      "이미지 분류, 객체 탐지, 이상치 탐지, 손동작 인식까지 다양한 비전 문제를 다뤘습니다.",
  },
  {
    title: "정형 데이터 분류",
    count: "8개 대회",
    description:
      "전화 해지, 항공편 지연, 법원 판결 예측처럼 피처 해석과 분류 성능이 중요한 문제를 풀었습니다.",
  },
  {
    title: "정형 데이터 회귀",
    count: "6개 대회",
    description:
      "전력 사용량, 제주 특산물 가격, 선박 대기시간처럼 수치 예측 과제를 수행했습니다.",
  },
  {
    title: "자연어 처리",
    count: "4개 대회",
    description:
      "뉴스 기사, 법원 판결, 생성형 AI 활용 과제에서 텍스트 이해와 프롬프트 전략을 실험했습니다.",
  },
  {
    title: "시계열 분석",
    count: "4개 대회",
    description:
      "시간 흐름이 있는 데이터에서 패턴 추출, 검증 전략, 모델 안정성을 함께 다뤘습니다.",
  },
  {
    title: "추천 시스템",
    count: "2개 대회",
    description:
      "웹 기사와 도서 추천 과제에서 사용자-아이템 관계와 랭킹 품질을 모델링했습니다.",
  },
];
