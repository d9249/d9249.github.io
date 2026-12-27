---
title: "구글 CALLIOPE는 왜 대화를 묶기 전에 주제부터 정할까?"
date: "2026-12-27T22:11:58"
description: "CALLIOPE는 키워드 통계로 주제를 만들고 대화 요약으로 분류한다. 이 방식이 보호하는 정보의 범위와 사람 평가에서 나온 76%의 의미를 짚었다."
author: "Sangmin Lee"
category: "safety-privacy"
tags: ["CALLIOPE", "Differential Privacy", "Topic Modeling", "Google Research"]
draft: false
---

‘결혼식에서 오래 서 있어도 발이 편한 신발’과 ‘결혼식에 맬 넥타이’는 같은 검색 의도일까?
신발 매장에서는 다르지만, 결혼식에 갈 때 필요한 물건을 찾는 사람을 이해하려면 한데 묶는 편이 유용하다.
실제로 구글 쇼핑은 검색 의도를 분류할 때 신발 같은 상품명보다 ‘결혼식에 입고 갈 옷 고르기’ 같은 상황에 초점을 <span style="white-space:nowrap">맞춘다.[4]</span>

이런 분류 기준을 수많은 대화에서 어떻게 찾아낼까?
구글 연구진이 제안한 CALLIOPE는 비슷한 문서를 먼저 모아 이름을 붙이던 순서를 <span style="white-space:nowrap">뒤집었다.[1][2]</span>
<strong>키워드 통계로 주제 후보를 먼저 만들고</strong>, 개별 대화의 요약을 읽어 들어갈 곳을 <span style="white-space:nowrap">고른다.[3]</span>

## 분류표를 만드는 모델에 무엇을 보여줄까

앞선 연구인 Urania는 대화 요약을 벡터로 바꾸고, 차등 프라이버시를 적용해 가까운 벡터끼리 <span style="white-space:nowrap">묶는다.[6][7]</span>
그런 다음 묶음별로 키워드 출현 횟수에 잡음을 더해 흔한 단어를 추리고, 이 단어들만 언어 모델에 보여줘 이름을 짓게 <span style="white-space:nowrap">한다.[7]</span>
CALLIOPE에서는 키워드 집계가 문서를 묶는 기준 자체를 <span style="white-space:nowrap">정한다.[3]</span>

첫 단계에서는 대화마다 짧은 요약과 키워드를 한 번씩 <span style="white-space:nowrap">만든다.[2]</span>
부록의 프롬프트는 TV 두 대를 비교하는 대화라면 ‘소니 A80J와 LG C1의 입력 지연 비교’처럼 모델명과 비교 항목을 요약에 남기도록 <span style="white-space:nowrap">한다.[2]</span>
키워드나 짧은 구절은 다섯 개를 <span style="white-space:nowrap">요청한다.[2]</span>

주제 후보를 만들 때 쓰는 재료는 현재 상위 주제와 그 안에서 집계한 키워드의 상대 <span style="white-space:nowrap">빈도다.[2]</span>
개별 요약은 주제 후보가 나온 뒤 배정 단계에서 <span style="white-space:nowrap">읽는다.[3]</span>
가장 잘 맞는 주제 하나를 고르고, 어디에도 맞지 않으면 ‘기타’로 <span style="white-space:nowrap">보낸다.[2]</span>
각 갈래에서 후보 만들기와 배정을 반복하면 아래처럼 분류표가 <span style="white-space:nowrap">자란다.[2]</span>

<figure id="calliope-tree" style="width:100%;max-width:100%;min-width:0">
<div class="blog-figure-media" style="width:100%;max-width:100%;min-width:0"><img src="/images/blog/calliope-private-topic-discovery-tree.webp" alt="Banking77 분류표 일부. 카드 서비스 아래에는 발급과 PIN 관리가, 결제와 이체 아래에는 청구서 납부와 해외 이체가 있다." style="display:block;width:100%;max-width:100%;min-width:0;height:auto" /></div>
<figcaption>부록 F.3의 은행 문의 분류표에서 두 갈래를 골라 옮겼다. 선은 상하 관계를 나타내며 문의 건수와는 <span style="white-space:nowrap">무관하다.[2][3]</span></figcaption>
</figure>

가령 ‘해외로 보낸 돈이 아직 도착하지 않았다’는 문의를 ‘결제와 이체’로 보냈다면, 다음 단계에서는 ‘해외 이체’가 후보에 오른다.
반대로 처음부터 ‘카드 서비스’로 보냈다면 그 아래에서는 ‘해외 이체’를 고를 수 <span style="white-space:nowrap">없다.[2]</span>
상위 주제를 잘못 고르면 다음 단계에서 선택할 수 있는 답도 달라진다.

## 주제 이름이 있어도 실제 수요가 있다는 뜻은 아니다

논문에서 차등 프라이버시(DP)를 설명할 때 비교하는 대상은 문서 한 건만 차이 나는 두 <span style="white-space:nowrap">데이터셋이다.[2]</span>
그 한 건을 빼도 특정 결과가 나올 확률이 크게 달라지지 않도록 <span style="white-space:nowrap">제한한다.[2]</span>
그림에 적힌 ε는 이때 허용하는 영향의 크기를 조절하는 값이다. 다른 조건이 같으면 ε가 작을수록 보장이 <span style="white-space:nowrap">엄격하다.[2]</span>

CALLIOPE는 먼저 문서 하나가 집계에 보탤 수 있는 키워드 수에 상한을 <span style="white-space:nowrap">둔다.[2]</span>
그다음 각 키워드의 출현 횟수에 일정 범위 안에서 뽑은 이산 라플라스 잡음을 <span style="white-space:nowrap">더한다.[3]</span>
잡음을 더한 건수가 문턱값을 넘은 키워드 중 빈도가 높은 것만 <span style="white-space:nowrap">남긴다.[3]</span>

상대 빈도를 계산할 때 분모인 그룹 크기에도 잡음을 <span style="white-space:nowrap">넣는다.[2]</span>
모델이 이 통계만 보고 주제명을 지으면 원문을 다시 들여다볼 필요가 <span style="white-space:nowrap">없다.[3]</span>
이처럼 보호된 결과만 가공하면 같은 보장이 유지된다. 이를 DP의 후처리 성질이라고 <span style="white-space:nowrap">한다.[3]</span>

그런데 문턱을 넘은 키워드가 하나도 없어도 모델은 사전 지식만으로 하위 주제를 제안할 수 <span style="white-space:nowrap">있다.[2]</span>
<strong>‘해외 이체’라는 항목이 생겼다는 사실과 해외 이체 문의가 많았다는 주장은 별개다.</strong>
건수까지 공개하려면 그 통계 역시 잡음으로 보호해야 <span style="white-space:nowrap">한다.[2]</span>

이 논문에서 DP로 보호하는 출력은 공개할 주제 <span style="white-space:nowrap">계층이다.[3]</span>
어떤 대화가 어디에 배정됐는지 보여주는 목록은 공개 대상이 <span style="white-space:nowrap">아니다.[2]</span>
한 사람이 남긴 대화 전체를 한꺼번에 보호하거나 외부 모델이 원문을 처리하는 과정까지 보장하지도 <span style="white-space:nowrap">않는다.[3]</span>
민감한 자료로 산출한 품질 점수를 공개하는 데도 별도 보호가 <span style="white-space:nowrap">필요하다.[2]</span>

## 사람이 고른 76%는 정답률이 아니다

연구진은 은행 문의부터 영화 리뷰까지 여섯 데이터셋에서 직접 구현한 Urania와 Clio를 비교 대상으로 <span style="white-space:nowrap">삼았다.[2]</span>
세 방법 모두 언어 모델로 Gemini 3.5 Flash를 썼고, Urania와 Clio는 요약을 벡터로 바꿀 때 gemini-embedding-001을 <span style="white-space:nowrap">썼다.[2]</span>
논문 제목의 ‘임베딩 없이’는 CALLIOPE가 문서를 묶는 방식을 <span style="white-space:nowrap">가리킨다.[1]</span>
결과를 평가할 때는 요약의 임베딩으로 실루엣 점수 등도 <span style="white-space:nowrap">계산했다.[3]</span>

문서를 잘 묶는 것과 묶음에 이름을 잘 붙이는 것도 다른 문제다.
같은 그룹의 요약 다섯 개에 섞인 다른 그룹의 요약 하나를 찾는 과제에서 CALLIOPE와 Urania는 대체로 <span style="white-space:nowrap">비슷했다.[2]</span>
반면 요약 다섯 개를 보고 알맞은 그룹 이름을 고르는 과제에서는 CALLIOPE가 더 나았다고 연구진은 <span style="white-space:nowrap">보고했다.[3]</span>
두 과제 모두 그룹 크기에 따라 난이도가 달라져서 연구진은 평균 그룹 크기를 가로축에 놓고 결과를 <span style="white-space:nowrap">비교했다.[2]</span>

사람에게는 같은 문서들을 두 방식으로 나눈 결과를 나란히 <span style="white-space:nowrap">보여줬다.[2]</span>
이름이 내용을 잘 나타내는지, 주제별로 잘 갈리는지 판단하는 <span style="white-space:nowrap">과제다.[2]</span>
기준 문서와 같은 그룹에 들어간 문서가 양쪽에서 완전히 같으면 표본을 다시 <span style="white-space:nowrap">뽑았다.[2]</span>
<strong>두 방식이 다르게 묶은 사례를 골라 어느 쪽이 더 나은지 물은 셈이다.</strong>

그림 1에서 의도 분류 데이터인 CLINC-OOS의 ε = 0.1 행을 보면, 사람의 응답은 CALLIOPE 76%, 무승부 6%, Urania 18%<span style="white-space:nowrap">였다.[2]</span>
은행 문의인 Banking77에서는 50%, 7%, 43%로 차이가 작았고, 저자들이 통계적으로 유의한 선호라고 표시하지 <span style="white-space:nowrap">않았다.[2]</span>

<figure id="calliope-judges" style="width:100%;max-width:100%;min-width:0">
<div class="blog-figure-media" style="width:100%;max-width:100%;min-width:0"><img src="/images/blog/calliope-private-topic-discovery-judges.webp" alt="CALLIOPE 선택률. Banking77은 사람 50%, 심사 모델 81–97%, CLINC-OOS는 76%와 93–97%, MASSIVE는 60%와 78–97%다." style="display:block;width:100%;max-width:100%;min-width:0;height:auto" /></div>
<figcaption>그림 1과 11에서 데이터별로 두 방법의 설정이 일치하는 행을 대조했다. 가로선은 심사 모델 네 개의 최솟값과 최댓값을 <span style="white-space:nowrap">잇는다.[2][3]</span></figcaption>
</figure>

같은 Banking77 설정에서 Gemini, DeepSeek, Phi-4, Qwen이 CALLIOPE를 고른 비율은 차례로 97%, 86%, 81%, 97%<span style="white-space:nowrap">였다.[2]</span>
가장 낮은 값도 사람보다 31%포인트 <span style="white-space:nowrap">높다.[2][3]</span>
그림 1과 11에서 설정을 맞춰 비교했지만, 두 집계만으로는 사람과 모델이 개별 사례마다 어떻게 엇갈렸는지 알 수 없다.

그림을 읽을 때는 <strong>같은 ε가 적혀 있어도 두 방법의 총 프라이버시 예산은 다르다</strong>는 점도 <span style="white-space:nowrap">중요하다.[2]</span>
연구진은 확률 차이에 추가로 허용하는 여유분인 δ를 두 방법 모두 100만분의 1로 설정했지만, ε를 배분하는 방식은 <span style="white-space:nowrap">달랐다.[2]</span>

CALLIOPE는 표시된 ε를 전체 깊이에 나눠 쓰고, 각 층에서는 키워드 집계와 그룹 크기 추정에 절반씩 <span style="white-space:nowrap">쓴다.[3]</span>
반면 Urania는 군집화와 키워드 집계에 각각 표시된 ε를 <span style="white-space:nowrap">쓴다.[2]</span>
그래서 그림에 0.1로 적힌 조건에서 실제 총 ε는 CALLIOPE가 0.1, Urania가 <span style="white-space:nowrap">0.2다.[2]</span>

## 임베딩을 뺀 자리에 남은 비용

분류표를 한 층 더 내려갈 때마다 각 요약을 어느 갈래로 보낼지 모델에 다시 물어야 <span style="white-space:nowrap">한다.[2]</span>
연구진이 가장 비싼 단계로 꼽은 작업도 이 배정 <span style="white-space:nowrap">과정이다.[3]</span>

아래는 부록 G의 표 1에서 두 방법의 토큰 수를 백만 단위로 옮기고 CALLIOPE를 Urania로 나눈 <span style="white-space:nowrap">값이다.[2]</span>
앞선 ε = 0.1 실험과 달리, DP를 적용하지 않고 데이터셋별 실험에서 가장 깊은 분류표를 만든 <span style="white-space:nowrap">조건이다.[3]</span>

<table aria-label="부록 G의 토큰 사용량 비교, 단위 백만 토큰" style="width:100%;table-layout:auto;font-size:clamp(13px,3.4vw,15px)"><thead><tr><th scope="col" style="min-width:0;padding:10px 4px;text-align:left;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">자료</th><th scope="col" style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">Urania</th><th scope="col" style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">CALLIOPE</th><th scope="col" style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">배율</th></tr></thead><tbody><tr><td style="min-width:0;padding:10px 4px;text-align:left;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">Banking77</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">2.22</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">7.98</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">3.59배</td></tr><tr><td style="min-width:0;padding:10px 4px;text-align:left;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">CLINC-OOS</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">3.28</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">8.99</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">2.74배</td></tr><tr><td style="min-width:0;padding:10px 4px;text-align:left;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">MASSIVE</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">123</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">576</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">4.68배</td></tr><tr><td style="min-width:0;padding:10px 4px;text-align:left;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">Reuters</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">20.9</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">55.3</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">2.65배</td></tr><tr><td style="min-width:0;padding:10px 4px;text-align:left;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">Emotion</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">3.81</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">14.5</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">3.81배</td></tr><tr><td style="min-width:0;padding:10px 4px;text-align:left;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">IMDB</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">25.4</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">58.1</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">2.29배</td></tr></tbody></table>

다국어 발화 자료인 MASSIVE에서는 토큰 사용량이 <span style="white-space:nowrap">4.68배였다.[2]</span>
같은 모델로 이 자료를 처리할 때 저자들이 추산한 비용은 Urania 약 40달러, CALLIOPE 약 <span style="white-space:nowrap">175달러다.[3]</span>
토큰 수만으로 비용이 정확히 같은 배율로 늘어난다고 볼 수는 없다.

## 구글 쇼핑은 분류표를 만드는 일과 쓰는 일을 나눴다

구글 쇼핑에서는 대형 언어 모델이 분류표를 만들고, 실제 검색어 수억 건에 항목을 붙이는 일은 지식 증류로 훈련한 경량 모델이 <span style="white-space:nowrap">맡는다.[4]</span>
상품명만 있어 상황을 모르면 ‘알 수 없음’으로 남기고, 분류표를 판매자에게 보여주기 전에 정책에 어긋나는 항목도 <span style="white-space:nowrap">걸러낸다.[4]</span>
키워드 빈도에 넣은 잡음도 논문의 이산 라플라스 분포와 달리 이산 가우스 분포를 <span style="white-space:nowrap">썼다.[2][4]</span>

판매자 센터에서 볼 수 있는 것은 주요 검색 의도와 <span style="white-space:nowrap">추세다.[5]</span>
공식 도움말 기준으로 미국·호주·캐나다·인도·뉴질랜드 계정의 영어 검색어가 대상이며, 유료 광고 유입은 <span style="white-space:nowrap">제외된다.[5]</span>
구글은 개별 검색어에 붙은 이름보다 주제별 비중이 얼마나 정확한지에 <span style="white-space:nowrap">주목했다.[4]</span>
평가 지표도 이 비중의 오차를 재는 대칭 평균 절대 백분율 오차(SMAPE)<span style="white-space:nowrap">다.[4]</span>

논문 부록에는 단계별 프롬프트가 실려 있지만 논문과 구글 쇼핑 글에서 실험용 공식 코드 링크는 찾지 <span style="white-space:nowrap">못했다.[2][4]</span>
여기서는 공개된 벡터 그래프의 막대 길이를 PDF의 수치와 대조하고 토큰 배율을 다시 계산했다. 모델 실행이나 사람 평가는 재현하지 않았다.

처음의 결혼식 예로 돌아가 보자. 신발과 넥타이를 ‘결혼식 준비’로 묶으면 상품별 통계에서는 보이지 않던 구매 목적이 드러난다.
하지만 그 이름만 보고 결혼식 수요가 늘었다며 재고를 늘릴 수는 없다. 그 결정에는 같은 기준으로 집계한 지난달과 이번 달의 비중이 필요하다.

<style>.article-shell:has(#calliope-tree) > .aside:has(.post-source-list a:target) { position: static; }</style>

## Sources

[1] [Cohen 외 · CALLIOPE 논문 개요와 제출 이력](https://arxiv.org/abs/2610.28797)

[2] [CALLIOPE v1 · 알고리즘, 평가 설계와 부록](https://arxiv.org/pdf/2610.28797v1)

[3] [CALLIOPE v1 · 본문과 실험 그림](https://arxiv.org/html/2610.28797v1)

[4] [Google Research · Google 쇼핑에 적용한 CALLIOPE](https://research.google/blog/embedding-free-topic-discovery-in-google-shopping)

[5] [Google 판매자 센터 · AI 실적 분석 보고서의 범위](https://support.google.com/merchants/answer/17200695)

[6] [Liu 외 · Urania 논문 개요](https://arxiv.org/abs/2506.04681)

[7] [Google Research · Urania의 비공개 집계 방식](https://research.google/blog/a-differentially-private-framework-for-gaining-insights-into-ai-chatbot-use)
