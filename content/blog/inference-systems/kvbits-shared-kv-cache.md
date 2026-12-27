---
title: "KVBits로 169개 요청을 동시에 처리하면 한 사람은 얼마나 빠를까?"
date: "2026-12-27T21:27:51"
description: "KVBits가 여러 층의 KV 캐시를 토큰당 2KB로 줄이는 원리를 살펴보고, 공개 로그로 배치 전체 처리량과 요청당 생성 속도를 나눠 계산했다."
author: "Sangmin Lee"
category: "inference-systems"
tags:
  - KVBits
  - KV Cache
  - LLM Serving
  - Quantization
draft: false
---

24GB짜리 NVIDIA L4 한 장에 32,000토큰짜리 대화 169개를 올리면, 대화 하나에는 초당 몇 토큰이 돌아올까?
Qwen3-4B에 KVBits를 적용한 실험에서 배치 전체는 초당 95.9토큰을 <span style="white-space:nowrap">생성했다.[9]</span>
169개 요청으로 나누면 <strong>한 요청당 초당 약 0.57토큰</strong><span style="white-space:nowrap">이다.[7][9]</span>

이 숫자는 긴 대화를 얼마나 많이 메모리에 담을 수 있는지와 사용자가 답을 얼마나 빨리 읽게 되는지가 다른 문제임을 보여준다.
KVBits는 여러 층에 흩어진 정보를 토큰마다 하나의 코드로 묶고, 압축을 전부 풀지 않은 채 다음 토큰을 <span style="white-space:nowrap">계산한다.[1][3]</span>

## 토큰 하나에 2KB만 쓰는 방법

언어 모델은 새 토큰을 만들 때 앞선 토큰의 키와 값(KV)을 다시 사용한다.
Qwen3-4B는 36개 층마다 키와 값을 각각 8개 헤드에 128개씩 <span style="white-space:nowrap">저장한다.[3]</span>
값 하나에 2바이트인 bf16을 쓰면 토큰당 147,456바이트, 32,000토큰이면 대화 하나에 KV 캐시만 약 4.72GB가 <span style="white-space:nowrap">든다.[3][24]</span>

KVBits는 한 토큰에 속한 모든 층의 키와 값을 4비트 숫자 4,096개로 <span style="white-space:nowrap">압축한다.[3]</span>
이 코드 한 벌이 논문 제목에 나오는 2KB, 정확히는 2,<span style="white-space:nowrap">048바이트다.[2][3]</span>
여러 사용자가 대화 내용을 공유하는 게 아니라, <strong>한 토큰의 코드를 여러 층이 공유</strong><span style="white-space:nowrap">한다.[6]</span>

각 층은 공통으로 쓰는 256개와 층마다 위치가 바뀌는 1,280개만 골라 <span style="white-space:nowrap">읽는다.[6]</span>
인접한 층끼리는 읽는 부분이 많이 <span style="white-space:nowrap">겹친다.[3]</span>
선택한 값은 한 층당 768바이트 분량으로, 토큰 하나를 저장하는 데 드는 2,048바이트와 구분해야 <span style="white-space:nowrap">한다.[3][6]</span>

<figure style="width:100%;max-width:100%;min-width:0">
<div class="blog-figure-media" style="width:100%;max-width:100%;min-width:0"><img src="/images/blog/kvbits-shared-kv-cache-sectors.webp" alt="Qwen3-4B에서 여섯 층이 같은 4,096개 값 중 공통 256개와 층마다 위치가 다른 1,280개를 읽는 모습" style="display:block;width:100%;max-width:100%;min-width:0;height:auto" /></div>
<figcaption>각 행은 같은 토큰을 읽는 서로 다른 층이다. 30번 층은 오른쪽 끝에 닿으면 공통 구간 바로 뒤로 <span style="white-space:nowrap">돌아간다.[3][6]</span></figcaption>
</figure>

압축한 과거 토큰을 매번 키와 값으로 되돌리면 이점이 줄어든다.
KVBits는 지금 찾고 싶은 정보를 나타내는 질의 벡터를 압축 코드에 맞게 한 번 <span style="white-space:nowrap">변환한다.[3]</span>
이후 각 토큰의 중요도에 따라 코드를 가중합하고, 그 결과만 값 벡터로 <span style="white-space:nowrap">바꾼다.[3]</span>

Qwen3-4B에서 요청 하나의 36개 층 어텐션을 따로 잰 실험이 이 차이를 <span style="white-space:nowrap">보여준다.[3][21]</span>
토큰당 같은 2KB 예산에서 층마다 키와 값을 복원하는 비교 방식은 115.91ms, KVBits는 13.21ms가 <span style="white-space:nowrap">걸렸다.[21]</span>
<strong>8.77배</strong>라는 차이는 이 두 경로를 비교한 결과다. 압축하지 않은 bf16 어텐션은 <span style="white-space:nowrap">18.28ms였다.[3][21]</span>

## 128배 압축해도 GPU 메모리는 128배 줄지 않는다

원래 층이 많은 모델일수록 같은 2KB 코드로 바꿨을 때 절약하는 양이 <span style="white-space:nowrap">크다.[3]</span>
오래된 토큰 하나를 기준으로 Qwen3-4B는 72배, 64층인 Qwen3-32B는 128배 차이가 <span style="white-space:nowrap">난다.[3][4]</span>

하지만 첫 4토큰과 최근 128토큰은 원래 정밀도로 <span style="white-space:nowrap">남긴다.[6]</span>
이 132개를 포함해 32,000토큰 전체의 KV 데이터 크기를 계산하면 압축비는 각각 55.7배와 84.0배가 <span style="white-space:nowrap">된다.[3]</span>
실제 구현은 최대 길이만큼 코드 공간을 미리 잡고, 원본을 담는 버퍼도 따로 <span style="white-space:nowrap">둔다.[6]</span>

모델 가중치도 그대로 있고 압축과 읽기를 맡는 코덱이 <span style="white-space:nowrap">추가된다.[3][4]</span>
L4의 Qwen3-4B 단일 요청에서 그래프 캡처 직전 PyTorch가 할당한 메모리는 bf16 12.87GB, KVBits <span style="white-space:nowrap">8.69GB였다.[7][9]</span>
이 값은 실행 중 최고 사용량이나 GPU 전체 메모리 사용량과도 <span style="white-space:nowrap">다르다.[8]</span>

## 64개에서 169개로 달라진 이유

arXiv 초판은 L4 한 장에서 최대 64개를 <span style="white-space:nowrap">보고했다.[2]</span>
이후 저자는 이전 캐시가 메모리에 남던 참조를 수정했다. 같은 64개 조건에서 측정한 할당량은 19.02GB에서 14.34GB로 <span style="white-space:nowrap">줄었다.[22]</span>

기존 두 단계 디코더로 다시 한계를 찾았을 때는 160개까지 <span style="white-space:nowrap">들어갔다.[23]</span>
개정판의 CUDA 커널은 어텐션 점수 전체를 임시 행렬에 적지 않고, 작은 묶음마다 가중치와 합계를 <span style="white-space:nowrap">갱신한다.[3]</span>
이 방식으로 저자가 별도 프로세스에서 확인한 성공 지점은 169개, 메모리가 부족해진 지점은 <span style="white-space:nowrap">170개다.[8][18]</span>

여기서 측정한 것은 문서 169개를 처음부터 읽고 답을 완성하는 시간이 <span style="white-space:nowrap">아니다.[7][8]</span>
임의의 값으로 캐시를 채운 뒤 실제 모델이 다음 토큰 하나를 생성하는 연산을 CUDA 그래프로 <span style="white-space:nowrap">반복했다.[7]</span>
16토큰씩 압축하는 시간은 따로 재서 한 단계에 해당하는 비용을 <span style="white-space:nowrap">더했다.[7]</span>

<figure style="width:100%;max-width:100%;min-width:0">
<div class="blog-figure-media" style="width:100%;max-width:100%;min-width:0"><img src="/images/blog/kvbits-shared-kv-cache-batch.webp" alt="L4에서 Qwen3-4B의 배치가 4에서 169로 늘면 전체 처리량은 초당 51.9에서 95.9토큰으로 늘고 요청당 속도는 약 12.98에서 0.57토큰으로 줄어든다" style="display:block;width:100%;max-width:100%;min-width:0;height:auto" /></div>
<figcaption>전체 처리량은 96개일 때 가장 높았다. 오른쪽은 공개된 초당 토큰 수를 배치 크기로 나눈 <span style="white-space:nowrap">값이다.[7][9]</span></figcaption>
</figure>

요청을 3개씩 묶으면 bf16은 초당 33.0토큰, KVBits는 43.7토큰을 <span style="white-space:nowrap">처리했다.[9]</span>
요청 4개에서 bf16은 메모리가 부족했다. KVBits는 96개에서 초당 97.9토큰으로 최고치를 <span style="white-space:nowrap">냈다.[9]</span>
169개에서는 본 실험이 95.9토큰, 별도 재측정이 97.1토큰으로 어느 쪽이든 요청당 초당 1토큰을 <span style="white-space:nowrap">밑돌았다.[9][27]</span>

예를 들어 채팅 한 건에 초당 10토큰이 필요하다면 어떨까?
공개된 측정점에서는 요청 4개일 때 약 12.98토큰, 8개일 때 약 <span style="white-space:nowrap">8.58토큰이다.[9]</span>
이 조건이라면 169개를 운영 기준으로 삼기보다, 측정에서 빠진 5개부터 7개까지 실제 대화로 시험하는 편이 낫다.

GPU와 모델을 바꾸면 속도 차이의 방향도 바뀐다.
96GiB RTX PRO 6000 Blackwell에서 Qwen3-32B로 요청 하나를 처리할 때는 bf16이 초당 18.4토큰, KVBits가 <span style="white-space:nowrap">15.8토큰이었다.[10]</span>
요청 4개에서도 전체 처리량은 55.9 대 48.9로 bf16이 <span style="white-space:nowrap">앞섰다.[10]</span>
KVBits의 최고 처리량이 2.87배라는 결과는 배치 크기가 다를 때 나온다. KVBits는 320개에서 초당 160.3토큰, bf16은 4개에서 55.9토큰이 <span style="white-space:nowrap">최고였다.[8][10]</span>

## 평균 점수 99%가 가리는 차이

코덱을 학습할 때는 언어 모델을 고정하고 원본 캐시를 쓸 때의 다음 토큰 확률 분포를 따라가도록 인코더와 디코더만 <span style="white-space:nowrap">조정했다.[3]</span>
따라서 압축한 코드로 곧바로 어텐션을 계산할 수 있다는 말과, 원본을 손실 없이 복원한다는 말은 다르다.

저자는 LongBench 8개 과제에서 과제별 50개씩, 조건당 400개 입력을 <span style="white-space:nowrap">평가했다.[3][11]</span>
질의응답의 F1, 요약의 ROUGE-L, 코드 유사도처럼 서로 다른 지표가 섞여 <span style="white-space:nowrap">있다.[12][13]</span>
아래는 과제별 점수를 다시 평균한 결과다. 마지막 열은 KVBits 평균을 같은 모델의 bf16 평균으로 나눈 비율이지 정답률이 <span style="white-space:nowrap">아니다.[3][11]</span>

<table aria-label="LongBench 8개 과제 평균 점수" style="width:100%;table-layout:auto;font-size:clamp(13px,3.4vw,15px)"><thead><tr><th scope="col" style="min-width:0;padding:10px 4px;text-align:left;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">모델</th><th scope="col" style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">bf16</th><th scope="col" style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">KVBits</th><th scope="col" style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">평균 비율</th></tr></thead><tbody><tr><td style="min-width:0;padding:10px 4px;text-align:left;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">Qwen3-4B</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">57.31</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">56.91</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">99.30%</td></tr><tr><td style="min-width:0;padding:10px 4px;text-align:left;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">Llama 3.1 8B</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">59.08</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">58.39</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">98.83%</td></tr><tr><td style="min-width:0;padding:10px 4px;text-align:left;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">Qwen3-32B</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">49.33</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">49.62</td><td style="min-width:0;padding:10px 4px;text-align:right;white-space:nowrap;font-size:inherit;font-variant-numeric:tabular-nums">100.59%</td></tr></tbody></table>

Qwen3-4B는 여러 분야의 문서에 답하는 MultiFieldQA 영어 과제에서 4.80점 떨어졌지만, 코드 완성 과제 LCC에서는 2.61점 <span style="white-space:nowrap">올랐다.[12][13]</span>
Llama 3.1 8B Instruct도 논문 질의응답 과제 Qasper에서는 3.17점 하락하고 LCC에서는 3.21점 <span style="white-space:nowrap">올랐다.[14][15]</span>
평균이 더 높은 Qwen3-32B조차 여러 문서를 연결해야 하는 2WikiMQA에서는 52.04점에서 49.59점으로 <span style="white-space:nowrap">떨어졌다.[16][17]</span>

긴 문맥에서 정보를 찾는 RULER 실험도 전체 13개 중 4개 과제만 <span style="white-space:nowrap">다뤘다.[18]</span>
Qwen3-4B의 두 방식 모두 숨겨 둔 정보를 찾는 세 과제에서 30문제를 전부 <span style="white-space:nowrap">맞혔다.[19][20]</span>
반면 변수의 값을 다섯 단계에 걸쳐 추적하는 문제는 bf16이 10개 중 5개, KVBits가 4개를 <span style="white-space:nowrap">맞혔다.[19][20]</span>

## 도입 전에 잴 것

긴 문서 여러 건을 밤새 처리한다면 GPU 한 장이 시간당 끝내는 문서 수가 중요하다.
반면 대화형 서비스라면 실제 입력을 읽고 첫 토큰이 나올 때까지의 시간과, 이후 토큰 사이의 간격을 함께 재야 한다.
입력을 한꺼번에 읽는 단계에서는 위 디코딩 실험보다 더 많은 메모리가 필요할 수 <span style="white-space:nowrap">있다.[8]</span>

저장소에는 Transformers 연동 코드가 있고, GitHub 릴리스는 세 모델용 코덱을 따로 <span style="white-space:nowrap">제공한다.[1][4]</span>
Hugging Face의 세 코덱은 파일 크기와 공개된 SHA-256 값이 릴리스 정보와 <span style="white-space:nowrap">일치했다.[24][25][26]</span>
라이선스는 일반 MIT가 아니라 Anthropic과 Claude 관련 사용 및 저장소 내용 제공을 제한하는 MITNC-<span style="white-space:nowrap">1.0이다.[5]</span>

여기서 직접 확인한 범위는 공개 파일 정보, 배치별 시간과 처리량의 관계, 과제별 점수와 평균이다.
모델을 GPU에서 다시 실행하거나 개별 답변을 재채점하지는 않았다.

## Sources

[1] [KVBits · 프로젝트 개요와 공개 수치](https://github.com/hashgrid-labs/kvbits)

[2] [Lucian Bicsi · The 2KB Token, arXiv 최초 제출본](https://arxiv.org/abs/2612.40502)

[3] [Lucian Bicsi · 저장소 개정 논문, 방법·실험·부록](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/paper/main.tex)

[4] [KVBits · v0.1.0 코덱 파일과 대상 모델](https://github.com/hashgrid-labs/kvbits/releases/tag/v0.1.0)

[5] [KVBits · MITNC-1.0 이용 조건](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/LICENSE)

[6] [KVBitsCache · 원본 버퍼와 코드 저장 방식](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/kvbits/cache.py)

[7] [KVBits · 디코딩 속도 측정과 인코딩 비용 계산](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/scripts/bench_batch.py)

[8] [KVBits · L4와 Blackwell의 배치 한계 실험](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/results/capacity/README.md)

[9] [Qwen3-4B · L4 배치별 시간과 처리량](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/results/Qwen3-4B/bench_batch_sector1536_long_S32000.json)

[10] [Qwen3-32B · Blackwell 배치별 시간과 처리량](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/results/Qwen3-32B/bench_batch_sector1536_long_S32000.json)

[11] [KVBits · LongBench 표본 추출과 채점 방식](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/scripts/eval_longbench.py)

[12] [Qwen3-4B · LongBench bf16 과제별 점수](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/results/Qwen3-4B/longbench_bf16_n50.json)

[13] [Qwen3-4B · LongBench KVBits 과제별 점수](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/results/Qwen3-4B/longbench_kvbits_sector1536_long_n50_online.json)

[14] [Llama-3.1-8B-Instruct · LongBench bf16 과제별 점수](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/results/Llama-3.1-8B-Instruct/longbench_bf16_n50.json)

[15] [Llama-3.1-8B-Instruct · LongBench KVBits 과제별 점수](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/results/Llama-3.1-8B-Instruct/longbench_kvbits_sector1536_long_n50_online.json)

[16] [Qwen3-32B · LongBench bf16 과제별 점수](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/results/Qwen3-32B/longbench_bf16_n50.json)

[17] [Qwen3-32B · LongBench KVBits 과제별 점수](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/results/Qwen3-32B/longbench_kvbits_sector1536_long_n50_online.json)

[18] [Lucian Bicsi · RULER 평가 범위와 초판 이후 변경점](https://github.com/hashgrid-labs/kvbits/issues/1)

[19] [Qwen3-4B · RULER bf16 평가 기록](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/results/Qwen3-4B/ruler_bf16_ctx32000.json)

[20] [Qwen3-4B · RULER KVBits 평가 기록](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/results/Qwen3-4B/ruler_kvbits_sector1536_long_ctx32000_online.json)

[21] [Qwen3-4B · 복원 경로와 직접 계산 경로의 어텐션 시간](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/results/Qwen3-4B/bench_materialize_S32000.json)

[22] [KVBits · 캐시 참조 수정 후 메모리 재측정](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/results/cache-lifetime/README.md)

[23] [KVBits · 기존 두 단계 디코더의 한계 실험](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/results/two-pass/capacity/README.md)

[24] [Qwen3-4B · Hugging Face 코덱 파일](https://huggingface.co/lucianbicsi/kvbits-qwen3-4b/tree/e9079d0346cc36db22990ec7cb5aec31fea9d110)

[25] [Llama-3.1-8B-Instruct · Hugging Face 코덱 파일](https://huggingface.co/lucianbicsi/kvbits-llama-3.1-8b-instruct/tree/a38931b4e1e7fcb0a30b5306255e45cfe820d974)

[26] [Qwen3-32B · Hugging Face 코덱 파일](https://huggingface.co/lucianbicsi/kvbits-qwen3-32b/tree/7785c718b4a8bf78fb0b62700f13d6b779195f54)

[27] [Qwen3-4B · L4 169개 배치의 별도 프로세스 재측정](https://github.com/hashgrid-labs/kvbits/blob/fd8edc93deec715adad8ef2fa9a6d7a0d4bf284d/results/capacity/Qwen3-4B/timed.json)
