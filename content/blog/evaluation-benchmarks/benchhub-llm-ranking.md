---
title: "BenchHub: 미술관 AI 1위는 조각 전시에서도 1위일까?"
date: "2026-12-27T22:46:07"
description: "한국어 전통예술 해설 평가에서 두 모델의 점수는 79.6%와 79.5%였다. 조각의 비중을 바꿔 순위를 다시 계산하고 공개 문항이 실제로 무엇을 묻는지 확인했다."
author: "Sangmin Lee"
category: "evaluation-benchmarks"
tags:
  - BenchHub
  - LLM Evaluation
  - Korean NLP
  - Qwen3
draft: false
---

한국 전통예술을 소개할 AI 해설사를 고른다고 하자. BenchHub 논문에서 건축·조각·회화를 고르게 평가했을 때 Qwen3-Next는 79.6%, Qwen3-32B는 79.5%를 <span style="white-space:nowrap">받았다.[3]</span>
그런데 다음 기획전의 주제가 조각이라면 어떨까?

논문 부록의 과목별 점수를 그대로 두고 조각에 절반, 건축과 회화에 각각 4분의 1을 배정해 <span style="white-space:nowrap">봤다.[3]</span>
이번에는 <strong>Qwen3-32B가 1.25%포인트 앞섰다.</strong> 모델에 질문을 다시 던진 게 아니라, 어떤 답에 더 큰 비중을 둘지 바꾼 <span style="white-space:nowrap">결과다.[3]</span>

## 사과가 나오는 문제를 음식으로 분류하지 않는 이유

Eunsu Kim과 Haneul Yoo 등은 2026년 10월 개정한 논문에서 10개 언어의 벤치마크 54개, 약 83만 9천 문항을 모은 BenchHub를 <span style="white-space:nowrap">소개했다.[1]</span>
기존 시험을 통째로 선택하는 대신 여러 시험에서 같은 능력을 묻는 문항을 골라 새 평가를 구성할 수 <span style="white-space:nowrap">있다.[2]</span>

논문의 분류 지침은 사과를 세는 문제를 예로 든다. ‘사과’라는 단어가 있어도 답을 구하는 데 필요한 지식은 음식이 아니라 <span style="white-space:nowrap">수학이다.[2]</span>
반대로 도구 사용을 평가하는 ToolBench 안에는 과거 NBA 선수 명단을 알아야 풀 수 있는 문항도 <span style="white-space:nowrap">있다.[2]</span>

BenchHub는 데이터셋마다 과제의 목적, 답변 형식, 외부 도구가 필요한지를 <span style="white-space:nowrap">기록한다.[2]</span>
개별 문항에는 주제, 필요한 역량, 특정 문화권의 지식이 필요한지를 <span style="white-space:nowrap">표시한다.[2]</span>
주제는 6개 대분류와 64개 세부 분야로 나뉘며 한 문항에 여러 주제를 붙일 수 <span style="white-space:nowrap">있다.[2]</span>

연구진은 주제와 역량, 문화적 맥락을 먼저 정하고 가상의 문항이 왜 이 조합에 맞는지 GPT-4o에 설명하게 <span style="white-space:nowrap">했다.[2]</span>
그 설명을 읽고 원래 분류를 맞히도록 Qwen2.5-7B-Instruct를 <span style="white-space:nowrap">학습했다.[2]</span>
이렇게 만든 BenchHub-Cat-7b는 답을 채점하는 모델이 아니라 문항을 분류하는 <span style="white-space:nowrap">모델이다.[5]</span>

실제로 연구진이 영어 문항을 분류해 보니 65.1%가 원래 벤치마크가 내세운 주제 범위 밖에 <span style="white-space:nowrap">있었다.[2]</span>
연구진은 원 논문과 데이터 설명서 등을 읽고 벤치마크별 주제 범위를 정한 뒤 개별 문항의 분류 결과와 <span style="white-space:nowrap">대조했다.[2]</span>
이 비율은 문항의 오류율이 아니다. 새 시험을 만들기 전에 다른 이름으로 묶인 문제에서도 쓸 만한 문항을 찾을 수 있다는 <span style="white-space:nowrap">뜻이다.[2]</span>

## 조각의 비중을 늘리면 1위가 바뀐다

연구진은 가중치가 공개된 모델 15개를 <span style="white-space:nowrap">비교했다.[2]</span>
전체 자료 중 실제 모델 평가에 고른 문항은 영어 32,954개, 한국어 21,<span style="white-space:nowrap">541개다.[2]</span>
세부 주제와 문제 형식의 조합마다 최대 150개를 뽑고, 80개 미만인 작은 범주는 같은 대분류의 기타 항목으로 <span style="white-space:nowrap">합쳤다.[2]</span>

이 가운데 한국어 전통예술 해설용 평가는 건축·조각·회화 세 분야가 고르게 들어가도록 문항을 <span style="white-space:nowrap">뽑았다.[3]</span>
아래는 부록 표 20의 분야별 정확도와 표 23의 해설용 <span style="white-space:nowrap">점수다.[3]</span>
Next는 Qwen3-Next-80B-A3B-Instruct, 32B는 Qwen3-32B를 <span style="white-space:nowrap">가리킨다.[3]</span>

<table aria-label="전통예술 해설 평가에서 두 모델의 분야별 정확도와 종합 점수" style="width:100%;table-layout:auto"><thead><tr><th scope="col" style="min-width:0;white-space:nowrap;text-align:left;font-variant-numeric:tabular-nums;padding:10px 7px">평가 항목</th><th scope="col" style="min-width:0;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums;padding:10px 7px">Next</th><th scope="col" style="min-width:0;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums;padding:10px 7px">32B</th></tr></thead><tbody><tr><td style="min-width:0;white-space:nowrap;text-align:left;font-variant-numeric:tabular-nums;padding:10px 7px">건축</td><td style="min-width:0;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums;padding:10px 7px">65.1%</td><td style="min-width:0;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums;padding:10px 7px">58.4%</td></tr><tr><td style="min-width:0;white-space:nowrap;text-align:left;font-variant-numeric:tabular-nums;padding:10px 7px">조각</td><td style="min-width:0;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums;padding:10px 7px">77.8%</td><td style="min-width:0;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums;padding:10px 7px">83.3%</td></tr><tr><td style="min-width:0;white-space:nowrap;text-align:left;font-variant-numeric:tabular-nums;padding:10px 7px">회화</td><td style="min-width:0;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums;padding:10px 7px">96.0%</td><td style="min-width:0;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums;padding:10px 7px">96.7%</td></tr><tr><td style="min-width:0;white-space:nowrap;text-align:left;font-variant-numeric:tabular-nums;padding:10px 7px">해설용 종합</td><td style="min-width:0;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums;padding:10px 7px">79.6%</td><td style="min-width:0;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums;padding:10px 7px">79.5%</td></tr></tbody></table>

Next는 건축에서 6.7%포인트 앞서지만 조각에서 5.5%포인트, 회화에서 0.7%포인트 <span style="white-space:nowrap">뒤진다.[3]</span>
세 과목의 단순 평균을 소수 첫째 자리까지 구했더니 두 모델뿐 아니라 15개 모델 모두 논문의 해설용 점수와 <span style="white-space:nowrap">일치했다.[3]</span>

이제 조각의 비중만 정하고 남은 점수를 건축과 회화에 반씩 나눠 보자. 조각을 빼면 Next가 3.0%포인트 앞서고, 조각만 보면 32B가 5.5%포인트 <span style="white-space:nowrap">앞선다.[3]</span>
Next 점수에서 32B 점수를 뺀 값이 0이 되는 지점은 조각 비중이 약 35%일 <span style="white-space:nowrap">때다.[3]</span>

<figure id="benchhub-weights" style="width:100%;max-width:100%;min-width:0">
<div class="blog-figure-media" style="min-width:0;width:100%;max-width:100%"><img src="/images/blog/benchhub-llm-ranking-weights.webp" alt="조각 비중을 높이고 건축과 회화에 나머지를 반씩 주면 두 모델의 점수 차가 약 35%에서 0이 되고, 50%에서는 Qwen3-32B가 1.25%포인트 앞선다." style="display:block;width:100%;height:auto;min-width:0;max-width:100%" /></div>
<figcaption>표 20으로 다시 계산한 두 모델의 점수 차다. 선이 0을 지나는 위치는 반올림된 과목별 점수로 <span style="white-space:nowrap">추정했다.[3]</span></figcaption>
</figure>

조각에 절반을 배정해 15개 모델을 다시 정렬하면 32B가 1위, Next가 <span style="white-space:nowrap">2위다.[3]</span>
이 계산은 과목마다 기존 점수를 그대로 썼다. 실제 관람객의 질문을 새로 모아도 같은 지점에서 순위가 바뀐다는 뜻은 아니다.

## 전시 해설을 직접 써 보는 문제도 있을까?

그렇다면 ‘건축’으로 분류된 문제는 어떤 모습일까? 공개된 BenchHub-Ko에서 전통 정원 안으로 바깥 경치를 끌어들이는 차경을 묻는 문제와, 경관을 예측할 때 시설물을 보는 각도를 묻는 문제를 <span style="white-space:nowrap">찾았다.[6]</span>
둘 다 건축으로 분류됐지만, 전통이라는 주제가 함께 붙은 쪽은 차경 <span style="white-space:nowrap">문제다.[6]</span>

BenchHub-Ko의 `00e25e7` 버전에서 137,529행을 읽고 `subject_type` 목록에 건축·조각·회화 중 하나라도 있는 행을 <span style="white-space:nowrap">셌다.[6]</span>
건축 1,002행, 조각 14행, 회화 <span style="white-space:nowrap">189행이었다.[6]</span>
두세 분야에 동시에 걸친 4행을 각각 한 번만 세면 1,200행이 <span style="white-space:nowrap">남는다.[6]</span>

<figure id="benchhub-format" style="width:100%;max-width:100%;min-width:0">
<div class="blog-figure-media" style="min-width:0;width:100%;max-width:100%"><img src="/images/blog/benchhub-llm-ranking-format.webp" alt="한국어 공개 파일에서 건축·조각·회화 중 하나 이상에 해당하는 1,200행을 점으로 그렸다. 객관식 1,199행과 단답형 1행이다." style="display:block;width:100%;height:auto;min-width:0;max-width:100%" /></div>
<figcaption>점 하나가 공개 파일의 한 행이다. 세 주제 중 여러 개에 걸쳐도 한 번만 세었고, 오른쪽 아래 점 하나만 <span style="white-space:nowrap">단답형이다.[6]</span></figcaption>
</figure>

이 중 1,020행은 KMMLU에서 <span style="white-space:nowrap">왔다.[6]</span>
답변 형식을 나타내는 `problem_type`을 세어 보니 객관식 1,199행, 단답형 1행으로 자유 서술형은 <span style="white-space:nowrap">없었다.[6]</span>

공개 파일과 논문의 수록 목록도 완전히 일치하지 않는다. 가령 부록 표 7에는 KoSBi가 있지만 이 파일의 `benchmark_name`에는 <span style="white-space:nowrap">없다.[3][6]</span>
따라서 공개 파일에서 조각 태그를 14번 찾았다고 해서 논문이 조각 점수를 14문항으로 산출했다고 볼 수는 <span style="white-space:nowrap">없다.[3][6]</span>

작품에 쓰인 기법을 보기에서 고르는 일과, 어린 관람객이 이해할 말로 그 기법을 설명하는 일은 다르다. 전시 해설사를 고른다면 앞의 시험으로 지식을 확인한 뒤, 같은 작품을 어린이와 전공자에게 각각 설명하게 하는 평가를 더하겠다.

## 네 가지 추출 방식에서 한국어 1위는 같았다

연구진은 문항 구성의 효과를 보기 위해 1,000문항짜리 시험을 만드는 모의실험을 100회 <span style="white-space:nowrap">반복했다.[2]</span>
무작위로 뽑는 방법과 주제별로 나눠 뽑는 층화 추출을 비교하고, MixEval과 Chatbot Arena의 주제 분포를 각각 따라 뽑아 보기도 <span style="white-space:nowrap">했다.[2]</span>

영어에서 무작위로 뽑으면 Next가 73.4%, Qwen3-30B-A3B-Instruct-2507이 72.6%<span style="white-space:nowrap">였다.[3]</span>
Chatbot Arena의 주제 비율을 따르면 두 모델은 각각 72.7%와 74.4%로 순서가 <span style="white-space:nowrap">뒤집혔다.[3]</span>
여기서 74.4%는 실제 Arena 이용자들의 선호율이 아니라 Arena와 주제 구성을 맞춘 BenchHub 시험의 <span style="white-space:nowrap">점수다.[2][3]</span>

반면 한국어에서는 네 방식 모두 Next가 1위, 32B가 <span style="white-space:nowrap">2위였다.[3]</span>
하지만 한국어 주제별 층화 평가에서 3위였던 Qwen3-30B는 전통예술에 맞춰 평가하면 6위로 내려갔고, Mistral-Small-3.2-24B가 3위에 <span style="white-space:nowrap">올랐다.[2][3]</span>

## 평가를 다시 만들 때 확인할 세 가지

<strong>어떤 문항을 골랐나.</strong> 7개 벤치마크의 영어·한국어 307문항으로 분류기를 검증할 때는 예측한 주제 중 원래 대표 주제가 있으면 정답으로 <span style="white-space:nowrap">봤다.[2]</span>
이 기준에서 주제 정확도는 87.1%<span style="white-space:nowrap">였다.[3]</span>
반면 주제가 여럿인 문항을 따로 뽑아 틀리거나 빠진 주제까지 사람이 확인했을 때 세부 주제 F1은 <span style="white-space:nowrap">0.754였다.[3]</span>
두 수치는 판정 기준부터 다르다.

<strong>어떤 답을 정답으로 인정했나.</strong> 연구진은 객관식과 단답형 등에서 최종 답을 추출해 비교했고, 자유 서술형에는 LLM 심사자가 0점·0.5점·1점을 <span style="white-space:nowrap">매겼다.[3]</span>
부록 표 15에 따르면 한국어 응답에서 답을 찾는 규칙을 개선하자 Gemma 3 4B의 추출 실패율은 97.99%에서 1.14%로 <span style="white-space:nowrap">낮아졌다.[3]</span>
반면 재채점 전후 전체 순위의 스피어만 상관계수는 <span style="white-space:nowrap">0.99였다.[3]</span>
순위가 안정적이어도 개별 모델의 응답을 제대로 읽었는지는 따로 확인할 필요가 있다.

<strong>코드가 의도한 행을 돌려주나.</strong> 공식 저장소에는 문항 필터와 평가 도구가 <span style="white-space:nowrap">있다.[4]</span>
다만 `be63b43` 버전의 주제 필터는 검색어의 마지막 항목만 소문자로 바꾸고 저장된 주제명은 그대로 <span style="white-space:nowrap">비교한다.[7]</span>
이 조건식만 따로 공개 한국어 파일에 적용하면 세 주제에 해당하는 행이 <span style="white-space:nowrap">0개였다.[6][7]</span>
위 집계에서는 `Art & Sports/Architecture`처럼 목록 안의 전체 주제명과 정확히 일치하는지 <span style="white-space:nowrap">확인했다.[6]</span>
평가 예제도 `skill`로 인자를 넘기지만 함수 정의에는 `skill_type`이 있어 그대로는 맞지 <span style="white-space:nowrap">않는다.[8]</span>

벤치마크 점수로 후보를 추릴 때는 1위 옆에 두 가지를 함께 적어 두면 좋다. <strong>어떤 문항에 몇 점을 줬는지, 그리고 그 시험에서 한 번도 시켜 보지 않은 일은 무엇인지.</strong> 미술관이라면 조각의 배점과 함께 관람객에게 직접 설명하는 과제가 있었는지까지 적는 것이다.

<style>.article-shell:has(#benchhub-weights) > .aside:has(.post-source-list a:target) { position: static; }</style>

## Sources

[1] [Kim 외 · BenchHub 논문과 개정 이력](https://arxiv.org/abs/2506.00482)

[2] [BenchHub v2 · 문항 분류 방법과 실험 결과](https://arxiv.org/html/2506.00482v2)

[3] [BenchHub v2 · 순위 변화와 부록 원표](https://arxiv.org/pdf/2506.00482v2)

[4] [BenchHub · 공식 저장소와 공개 범위](https://github.com/rladmstn1714/BenchHub/tree/be63b4332536599312c0c6ebb0d2c75c4980f5b2)

[5] [BenchHub-Cat-7b · 문항 분류 모델 카드](https://huggingface.co/BenchHub/BenchHub-Cat-7b/blob/d753cbc420a3a679f5a1eaff91730bfa54ef7fa8/README.md)

[6] [BenchHub-Ko · 집계에 사용한 한국어 데이터 원본](https://huggingface.co/datasets/BenchHub/BenchHub-Ko/blob/00e25e76ee1dfb248b7cee61ee158577fabf02f9/data.jsonl)

[7] [BenchHub · 주제와 역량 필터 구현](https://github.com/rladmstn1714/BenchHub/blob/be63b4332536599312c0c6ebb0d2c75c4980f5b2/evaluation/dataset_loader.py)

[8] [BenchHub · 평가 함수와 호출 예제](https://github.com/rladmstn1714/BenchHub/blob/be63b4332536599312c0c6ebb0d2c75c4980f5b2/evaluation/evaluate.py)
