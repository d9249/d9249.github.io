---
title: "Grafana Gavel-1: 에이전트가 ‘완료’라고 답하면 믿어도 될까?"
date: "2026-12-15T00:03:29"
description: "Gavel-1이 대화와 도구 기록으로 작업 완료를 판정하는 방식을 살펴보고, Flash가 통과시킨 대화 중 미완료 비율을 공개 자료로 계산했다."
author: "Sangmin Lee"
category: "evaluation-benchmarks"
tags:
  - Gavel-1
  - Grafana
  - Agent Evaluation
  - Decision Models
  - Observability
draft: false
---

“결제 관련 알림 중 심각도가 ‘긴급’인 것만 보내 줘.” 에이전트가 알림 세 건을 보냈고 전송도 모두 성공했다. 그런데 그중 한 건은 ‘경고’였다. Grafana가 소개한 이 가상 사례에서 도구는 정상적으로 작동했지만 에이전트는 요청을 어겼다.[2]

Grafana Labs의 <strong>Gavel-1</strong>은 이런 실패를 찾기 위해 대화와 도구 실행 기록을 읽는 판정 모델이다.[2]
Grafana가 발표한 88.2점은 Grafana Cloud 전용 27B 모델의 성적이다.[1][4]
가중치가 공개된 Flash(5B)와 Nano(2B)는 같은 시험에서 각각 64.2점과 37.7점을 기록했다.[4][5]

이 점수만으로는 사람이 어떤 대화를 다시 읽어야 할지 알기 어렵다. Flash가 통과시킨 대화만 모아 보면, 264건 중 96건은 실제로 요청을 끝내지 못한 사례였다.[4]

## 마지막 답변과 도구 기록이 다를 때

Flash 모델 카드에는 주문 조회가 느린 원인을 찾는 예가 있다. 도구가 돌려준 기록을 보면 전체 3,712ms 중 `shipping.rates`에만 3,556ms가 걸렸다.[4]
에이전트가 이 구간을 지목하자 Flash는 완료에 88%를 줬다.[4]
마지막 답만 “`db.query`가 120ms로 가장 느렸다”로 바꾸자 이번에는 실패 확률이 94%였다.[4]

생성형 LLM에 채점을 맡기면 판정 이유를 글로 쓰게 할 수 있다. 반면 공개된 Gavel-1 두 모델은 입력 전체를 읽고, 다음 단어를 생성하는 대신 별도의 출력층에서 선택지별 확률을 구한다.[4][5]
따라서 근거를 확인하려면 판정문이 아니라 원래 대화와 도구 결과를 열어 봐야 한다.[3]

판정 대상은 마지막 답변 하나가 아니라 <strong>대화가 끝날 때까지 유효한 요청 전체</strong>다.[3]
핵심 요청을 무시하거나 범위를 벗어난 행동으로 결과를 망쳤다면 실패(`fail`), 유용한 작업을 했지만 남은 일이 있다면 부분 완료(`partial`)다.[3]
중요한 요청을 모두 처리했고 기록에 중대한 오류가 드러나지 않으면 완료(`pass`)로 본다.[3]

## 완료 확률이 가장 높아도 미통과일 수 있다

Grafana Cloud 문서의 예시는 실패 25%, 부분 완료 35%, 완료 40%다.[3]
확률이 가장 높은 결과는 `pass`지만, 평가기는 완료 확률이 50% 이상일 때만 통과로 기록한다.[3]

<figure style="max-width:640px;margin-left:auto;margin-right:auto;">
  <div class="blog-figure-media" style="width:100%;min-width:0;">
    <img src="/images/blog/gavel-1-agent-judge-threshold.webp" alt="Grafana Cloud 문서의 예시: 실패 25%, 부분 완료 35%, 완료 40%. 완료가 가장 높지만 50%를 넘지 않는다." style="width:100%;max-width:100%;min-width:0;height:auto;" />
  </div>
  <figcaption>Grafana Cloud 문서의 판정 예시를 다시 그렸다. 완료가 가장 유력해도 자동으로 통과하지는 않는다.[3]</figcaption>
</figure>

직접 실행할 때도 구분이 필요하다. 모델 카드의 질문 형식에서 통과 기준은 `probabilities`의 키 `"2"`에 해당하는 확률이다.[4][5]
반면 `score`는 실패·부분 완료·완료에 0·1·2를 부여한 기댓값으로, 위 확률을 대입하면 1.15다.[6][7]

`confidence` 역시 완료 확률과 다르다. 같은 세 확률을 공개 코드의 계산식에 넣어 보면 가장 유력한 등급과의 거리를 쓰는 Flash는 0, 분포의 엔트로피를 쓰는 Nano는 약 0.016이다.[6][7]
두 모델에 같은 신뢰도 기준을 적용하면 서로 다른 성격의 대화를 걸러낼 수 있다.

## 88.2점은 정답률 88.2%가 아니다

Grafana의 비공개 시험 JudgeBench는 학습에 없던 94개 과제의 합성 세션 538건으로 구성된다.[4][5]
Grafana는 같은 과제에 대해 제대로 끝낸 경우, 중간에 멈춘 경우, 의도적으로 실수를 넣은 경우를 만들고 정답을 붙였다.[2]
시험에서는 완료 184건을 한 그룹으로, 실패와 부분 완료 354건을 다른 그룹으로 묶었다.[4]

점수는 <strong>완료 그룹의 통과율에서 미완료 그룹의 통과율을 뺀 값</strong>이다.[4]
모든 대화를 통과시키면 두 비율이 모두 100%라서 점수는 0이 된다. 아래는 Grafana가 발표한 점수와 과제 단위로 다시 표본을 뽑아 구한 90% 구간이다.[4][5]

<table aria-label="Grafana JudgeBench 모델별 점수 및 과제 재표집 구간" style="width:100%;min-width:0;table-layout:fixed;">
<thead><tr><th scope="col" style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:46%;text-align:left;">평가 모델</th><th scope="col" style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">점수</th><th scope="col" style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;text-align:center;">90% 구간</th></tr></thead>
<tbody><tr><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:46%;text-align:left;">Gavel-1 (27B)</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">88.2</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;text-align:center;">84.9–91.3</td></tr>
<tr><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:46%;text-align:left;">Claude Haiku 5.5</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">66.0</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;text-align:center;">61.4–70.7</td></tr>
<tr><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:46%;text-align:left;">Gavel-1 Flash</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">64.2</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;text-align:center;">58.7–69.1</td></tr>
<tr><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:46%;text-align:left;">Jev 1.14</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">60.6</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;text-align:center;">55.4–65.9</td></tr>
<tr><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:46%;text-align:left;">Gavel-1 Nano</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">37.7</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;text-align:center;">32.7–42.0</td></tr></tbody>
</table>

Grafana는 Claude Haiku 5.5에 기존 평가 프롬프트를 넣어 API로 두 번 채점한 뒤 평균을 냈고, Jev 1.14도 API로 평가했다.[4]
같은 세션에서 Flash와 Haiku의 점수 차이는 −1.8점이지만 차이의 추정 구간은 −8.8~+4.9점이다.[4]
이 시험만으로는 둘 사이에 우열이 있다고 보기 어렵다.[4]

27B와 Haiku의 점수 차이는 22.2점으로 더 컸다.[2]
Grafana는 초기 내부 시험에서 27B의 세션당 평가 비용이 Haiku의 약 4분의 1이었다고 밝혔다.[2]
이 수치는 Grafana Cloud의 공식 요금이 아니다.[2]

27B의 학습 전 점수는 한국어 소개 글이 지적한 대로 공식 발표 안에서도 엇갈린다.[1]
본문에는 Decider 1.3이 73.8점, 그래프에는 69.8점으로 나온다.[2]
최종 88.2점은 일치하지만 미세조정만으로 몇 점을 얻었는지는 확정하기 어렵다.[2][4]

## 같은 오판 96건을 두 가지로 읽기

모델 카드의 오판 건수에서 거꾸로 계산하면 Flash는 완료 184건 중 168건을 통과시켰고, 미완료 354건 중 96건도 통과시켰다.[4]
완료 그룹의 통과율 91.3%에서 미완료 그룹의 통과율 27.1%를 빼면 발표한 64.2점이 나온다.[4]

<figure style="max-width:640px;margin-left:auto;margin-right:auto;">
  <div class="blog-figure-media" style="width:100%;min-width:0;">
    <img src="/images/blog/gavel-1-agent-judge-counts.webp" alt="Flash는 완료 184건 중 168건, 미완료 354건 중 96건을 통과시켰다. 통과한 264건 중 미완료는 36.4%였다." style="width:100%;max-width:100%;min-width:0;height:auto;" />
  </div>
  <figcaption>Flash의 오판 건수로 복원한 판정표다. 미완료에는 실패와 부분 완료를 모두 포함했다.[4]</figcaption>
</figure>

운영자가 “미완료 중 몇 퍼센트를 놓쳤나”라고 묻는다면 분모는 미완료 354건이고 답은 27.1%다.[4]
“통과했다는 표시를 얼마나 믿어도 되나”라고 묻는다면 분모가 통과한 264건으로 바뀐다. 이 중 96건, 즉 <strong>36.4%가 미완료</strong>였다.[4]
실제 서비스에서 미완료 대화가 차지하는 비중이 달라지면 이 비율도 달라진다.

특히 마지막 답변에 출처까지 붙어 있지만 정작 대화 기록이 뒷받침하지 않는 사례가 42건 있었다.[4]
통과 건수는 Flash 13건, Nano 31건, Haiku 평균 7.5건(2회 실행)이었다.[4][5]
실패를 놓치지 않는 게 중요하다면 전체 점수와 함께 이런 사례에서의 오판 건수를 볼 필요가 있다.

## 직접 실행할 때와 Cloud에 맡길 때

<strong>직접 채점.</strong> Flash는 Decider Flash 1.3에서, Nano는 d3-nano에서 출발했다.[4][5]
학습에는 Flash가 합성 세션 337건, Nano가 455건을 썼다.[4][5]
Grafana는 다른 판정 능력을 유지하기 위해 LoRA와 출력층을 학습한 뒤 가중치 변화량의 일부만 반영했다. Flash는 60%, Nano는 50%다.[2][4][5]
두 모델의 가중치는 Apache 2.0으로 공개됐다.[3]

Flash 예제에서는 `Decider`의 `decide`를 호출하고, Nano는 `AutoModel`로 불러와 `system_one`을 호출한다.[4][5]
두 경로 모두 `state`에 사용자와 에이전트의 대화, 도구 호출과 결과를 시간순으로 넣고, 모델 카드의 판정 기준을 `questions`로 전달한다.[4][5]
Grafana가 시험한 조건은 텍스트 입력에 요청당 질문 하나다.[4][5]

두 모델 모두 권장 입력 한도는 32,768토큰이다.[4][5]
Flash는 기본 한도를 넘으면 자르지 않고 `LengthError`를 낸다.[4][8]
Nano의 기본 실행 경로는 한도를 강제하지 않으므로 호출하는 쪽에서 길이를 확인해야 한다.[5][7][9]
실제 시험에 사용한 세션은 약 32KB, 최대 약 16,000토큰으로 줄인 기록이었다.[4][5]

<strong>자체 점수만 연결.</strong> 직접 채점한 결과와 식별자만 Grafana Cloud로 보낼 수도 있다.[3]
이때 `generation_id`는 스택에 이미 수집된 해당 대화의 생성 기록을 지정한다.[3][12]
원문을 얼마나 전송하는지는 에이전트의 별도 수집 설정이 결정한다.[3]

<strong>Cloud에서 채점.</strong> 27B는 AWS 오리건·프랑크푸르트 스택에서 비공개 프리뷰로 제공된다.[2][3]
프리뷰 권한과 Agent Observability 관리자 역할, 실제 수집 중인 트래픽이 필요하다.[3]
평가 범위로 `Whole conversation`을 선택하고 마지막 활동 뒤 대기 시간을 설정하면 `template.task_completion`이 기록된 도구 호출과 결과까지 읽는다.[3]

여기서 ‘전체 대화’가 모든 기록을 보장하지는 않는다. Cloud 요청 한도는 32,000바이트로, 넘치면 처음과 끝을 남기고 중간을 생략한다.[3]
공개 모델의 지침에는 근거가 잘려 나갔을 때 남은 기록에 모순이 없다면 에이전트의 설명을 받아들이라고 적혀 있다.[4][5]
중간에 있던 실패 응답이 사라지면 마지막의 “처리했습니다”를 반박할 단서도 사라질 수 있다.

Grafana는 호스팅 모델의 채점 요청을 스택 리전 안에서 처리하며 프롬프트와 응답을 보관하거나 학습에 쓰지 않는다고 설명한다.[3]
이 조건은 Agent Observability가 수집한 대화나 점수의 보존 설정과는 별개다.[3]

## 통과한 대화도 표본으로 남겨야 한다

학습과 시험에 쓰인 대화는 거의 모두 영어였고, 출력 확률도 개별 서비스의 실제 실패율에 맞춰 보정된 값이 아니다.[4][5]
Grafana 역시 Nano는 합격 여부를 가르는 용도보다 사람이 먼저 읽을 대화를 고르는 데 쓰라고 권한다.[3][5]

한국어 서비스라면 같은 요청에 대해 조건을 지킨 대화와 어긴 대화를 한 쌍으로 만들어 먼저 채점해 볼 만하다. 첫 사례라면 긴급 알림만 보낸 기록과 경고 한 건이 섞인 기록이다. 그다음에는 실제로 통과한 대화도 무작위로 뽑아 사람이 확인해야 한다. 미통과 기록만 검토하면 Flash가 놓친 96건 같은 사례는 끝내 보이지 않는다.[4]

<strong>검증 범위.</strong> 공개 배포 목록과 대조해 Flash와 Nano의 출력층 파일(`readout.safetensors`) 해시를 확인했다.[10][11]
공개 코드의 계산식과 모델 카드의 집계값으로 확률 예시와 두 모델의 점수를 검산했다.[4][5]
모델 추론이나 Cloud 채점은 직접 실행하지 않았으며, 비공개 시험 세션을 독립적으로 재평가한 결과는 아니다.[2]

## Sources

[1] [파이토치 한국 사용자 모임 · Gavel-1 소개와 공개 범위](https://discuss.pytorch.kr/t/gavel-1-grafana-labs-ai-27b/12833)

[2] [Grafana Labs · Gavel-1 발표와 평가 설계](https://grafana.com/blog/introducing-gavel-1)

[3] [Grafana Cloud · 세션 판정 기준과 입력 제한](https://grafana.com/docs/grafana-cloud/observe-and-act/agent-observability/evaluate-and-improve/judge-task-completion-with-gavel-1)

[4] [Gavel-1 Flash · 모델 카드와 평가 결과](https://huggingface.co/grafanalabs/gavel-1-flash)

[5] [Gavel-1 Nano · 모델 카드와 평가 결과](https://huggingface.co/grafanalabs/gavel-1-nano)

[6] [Flash · 선택지별 확률과 신뢰도 계산](https://huggingface.co/grafanalabs/gavel-1-flash/blob/1141dde838d3dbb7c0c84b08f7d4660676c5efd1/source/src/pplx_decider/protocol.py)

[7] [Nano · 점수와 엔트로피 기반 신뢰도 계산](https://huggingface.co/grafanalabs/gavel-1-nano/blob/bf6e6dd05d6b1c183e191d2481199c587a9f282b/d3_runtime.py)

[8] [Flash · 입력 길이와 판정 모델 로더](https://huggingface.co/grafanalabs/gavel-1-flash/blob/1141dde838d3dbb7c0c84b08f7d4660676c5efd1/source/src/pplx_decider/model.py)

[9] [Nano · Transformers 진입점과 D3 로더](https://huggingface.co/grafanalabs/gavel-1-nano/blob/bf6e6dd05d6b1c183e191d2481199c587a9f282b/modeling_d3.py)

[10] [Flash · 배포 파일과 기반 모델 정보](https://huggingface.co/grafanalabs/gavel-1-flash/blob/1141dde838d3dbb7c0c84b08f7d4660676c5efd1/release-manifest.json)

[11] [Nano · 배포 파일과 입력 길이 설정](https://huggingface.co/grafanalabs/gavel-1-nano/blob/bf6e6dd05d6b1c183e191d2481199c587a9f282b/MODEL_MANIFEST.json)

[12] [Grafana Cloud · 외부 평가 점수 연결](https://grafana.com/docs/grafana-cloud/observe-and-act/agent-observability/evaluate-and-improve/evaluation)
