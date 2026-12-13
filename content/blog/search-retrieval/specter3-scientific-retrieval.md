---
title: "SPECTER3: 논문 검색 벡터를 128바이트로 줄여도 될까?"
date: "2026-12-13T11:53:14"
description: "Ai2의 논문·특허 검색 모델 SPECTER3를 살펴보고, 문서 벡터를 4,096바이트에서 128바이트로 줄였을 때 상위 100건에 남는 관련 문서의 비율을 비교했다."
author: "Sangmin Lee"
category: "search-retrieval"
tags:
  - SPECTER3
  - SPECTER-Bench
  - Text Embeddings
  - Retrieval
  - Ai2
draft: false
---

“이 방법을 쓴 논문을 찾아줘.” 여기에 “기존 방법보다 낫다는 근거가 어느 문단에 있는지도 알려줘”를 덧붙이면 검색 대상이 달라진다. 첫 질문에는 제목과 초록이 유용하지만, 두 번째 질문에는 본문의 특정 구절이 필요하다.[1]

Ai2가 공개한 <strong>SPECTER3</strong>는 논문과 특허를 검색하는 임베딩 모델 네 종이다.[1]
함께 나온 <strong>SPECTER-Bench</strong>는 논문 한 편을 찾는 일과 근거 구절을 찾는 일을 별도 과제로 평가한다.[2]

Ai2는 SPECTER3-base로 만든 문서 벡터의 크기를 4,096바이트에서 128바이트로 줄여 봤다.[2][15]
벡터 크기는 32분의 1이 됐지만 상위 100건의 평균 재현율은 82.4%에서 80.2%로 2.2%포인트 낮아졌다.[2]
그렇다면 32바이트까지 줄여도 될까?

## 관련 논문과 근거 구절을 어떻게 구별하나

SPECTER-Bench에는 연구 도우미 Asta의 사용자가 데이터 제공에 동의한 검색 기록이 들어 있다.[3]
`paper`는 질문에 맞는 논문 초록을, `quote`는 답변에서 인용한 구절을 찾는다.[2]
특허 인용 과제는 한 특허와 인용 관계에 있는 특허나 학술 논문을 찾고, PatentMatch는 청구항을 보고 심사관이 선행기술로 인용한 특허의 구절을 찾는다.[2][11]

SPECTER2에서는 검색 유형에 맞춰 어댑터를 골랐다.[2]
SPECTER3는 질문으로 문서를 찾을 때 `Instruct: 지시문` 다음 줄에 `Query: 질문`을 넣는다.[7][17]
예를 들어 논문을 찾을 때는 제목과 초록을, 구절을 찾을 때는 관련 문단을 검색하라고 지정한다.[11]
문서에는 지시문을 붙이지 않으며, 논문끼리 인용 관계를 찾을 때는 양쪽 모두 생략한다.[7]

덕분에 같은 초록을 검색 목적별로 여러 번 저장할 필요는 없다.[7]
다만 문단 단위로 결과를 돌려주려면 그 문단도 후보로 준비해야 한다.

## 클릭하지 않은 논문도 정답일 수 있다

사용자가 검색 결과에서 논문 한 편을 열었다고 해서 바로 아래 논문이 틀린 답이 되지는 않는다. 그런데 클릭 기록으로 학습 데이터를 만들면 열지 않은 논문은 일단 오답 후보가 된다.[2]
관련 있는 문서를 그대로 오답으로 학습하면 질문에 맞는 자료를 오히려 검색 결과에서 밀어낸다.[2]

Ai2는 학습 과제 11개 중 저자 식별을 뺀 10개에 ModernBERT 필터를 썼다.[2][21]
정답보다 관련성이 낮다고 보기 어려운 후보를 걸러내자 PatentMatch에서는 오답 후보의 35.3%가 빠졌다.[2]

이어서 질의와 문서를 함께 읽는 `zerank-2`가 후보별로 매긴 점수를 임베딩 모델이 따라 배우게 했다. 이를 지식 증류라고 한다.[2]
구절 검색, 개체 연결, 저자 식별은 증류를 적용하자 개발 세트 성적이 오히려 낮아져 최종 학습에서는 증류를 뺐다.[2]

개발·테스트 세트에서는 GPT-6.1이 기존 정답과 오답 후보를 비교해, 정답이 명확히 더 나을 때만 그 후보를 오답으로 남겼다.[2][3]
전체 문서 검색에서는 정답만큼 관련 있다고 판정한 후보도 정답에 포함했다.[2]
반면 판정을 받지 못한 문서는 관련이 없는 것으로 계산한다.[2]
따라서 재현율의 분모는 세상에 존재하는 관련 논문 전부가 아니라 이 절차로 정한 관련 문서다.

## 후보 정렬과 전체 검색, 평균의 분모가 다르다

**후보 정렬**은 질문마다 미리 정한 후보를 보여 주고, 관련 문서가 상위 10개 안에서 앞쪽에 오는지 `nDCG@10`으로 잰다.[2][12]
과학 32개와 특허 22개 세트에 같은 가중치를 준다.[2]
이 중 17개는 학습한 과제의 테스트 세트, 9개는 학습에는 쓰지 않았지만 개발 때 참고한 과제, 28개는 테스트에서만 쓴 세트다.[11]

**전체 검색**에서는 해당 세트의 문서 전체에서 후보를 직접 찾아야 한다.[2]
`Recall@100`은 관련 문서 중 상위 100건에 들어온 비율이다.[12]
문서가 1,000건 넘는 48개 세트만 평균에 넣었다.[2][18]
규모가 작은 나머지 6개는 부록 표 19에 따로 실었다.[2]

<table aria-label="모델별 후보 정렬 nDCG@10 및 문서 검색 Recall@100" style="width:100%;min-width:0;table-layout:fixed;">
<thead><tr><th scope="col" style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:48%;">모델</th><th scope="col" style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:26%;text-align:center;">정렬</th><th scope="col" style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;text-align:center;">검색</th></tr></thead>
<tbody><tr><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:48%;">SPECTER2</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:26%;text-align:center;">0.721</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;text-align:center;">0.671</td></tr>
<tr><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:48%;">harrier-0.6B</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:26%;text-align:center;">0.792</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;text-align:center;">0.796</td></tr>
<tr><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:48%;">Octen 4B</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:26%;text-align:center;">0.822</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;text-align:center;">0.817</td></tr>
<tr><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:48%;">SPECTER3-small</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:26%;text-align:center;">0.802</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;text-align:center;">0.800</td></tr>
<tr><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:48%;">SPECTER3-base</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:26%;text-align:center;">0.828</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;text-align:center;">0.824</td></tr>
<tr><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:48%;">SPECTER3-large</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;width:26%;text-align:center;">0.845</td><td style="min-width:0;padding:9px 4px;font-variant-numeric:tabular-nums;white-space:normal;text-align:center;">0.838</td></tr>
</tbody></table>

SPECTER2는 질의와 문서 양쪽에 proximity 어댑터를 쓴 결과다.[2] 표의 정렬 열은 nDCG@10, 검색 열은 Recall@100이다. Ai2의 결과 탐색기와 보고서 표 6·7에서 같은 조건의 값만 골랐다.[2][5]

SPECTER3-small과 base의 출발점은 각각 harrier-270M과 harrier-0.6B다.[6][7]
두 모델의 출력은 각각 640차원과 1,024차원이다.[17]
large는 Octen-Embedding-4B에서 출발해 2,560차원 벡터를 만든다.[8]
세 모델은 모두 마지막 토큰의 표현을 정규화해 문서당 벡터 하나를 만든다.[7]
학습 입력은 최대 4,096토큰이지만, 평가에서는 최대 32K 토큰의 논문 본문도 처리했다.[2]

후보 정렬에서 large의 0.845는 `zerank-2`의 0.850, `pplx-decider`의 0.871에 못 미쳤다.[2][15]
두 모델은 임베딩을 따로 만들지 않고 질의와 후보를 한 쌍씩 읽어 재정렬한다.[2]
처음부터 모든 문서를 이렇게 채점하기보다 임베딩으로 후보를 줄인 뒤 순서를 다듬는 편이 자연스럽다.

네 번째 모델인 <strong>SPECTER3-late</strong>는 토큰마다 128차원 벡터를 남긴다.[2]
질의 토큰별로 가장 유사한 문서 토큰을 찾고 그 점수의 평균을 낸다.[9]

입력 한도가 8,192토큰이라 긴 문서·질의 등을 뺀 공통 50개 세트에서 비교했다.[2][9]
토큰별 벡터를 보관하는 late의 정렬 점수는 0.830으로, 벡터 하나를 쓰는 base의 0.833과 비슷했다.[15]

### 공개 점수를 다시 평균해 보니

저자 저장소의 `expected.json`에는 작은 세트까지 54개 모두에 검색 점수가 있다.[10]
base의 Recall@100을 모두 평균하면 0.842지만, `deep`이 참인 세트만 고르면 0.823875가 나온다.[10][18]
다음은 공식 저장소 루트에서 PyYAML로 실행할 수 있는 검산 코드다.[4][11]

```python
import json
from pathlib import Path
from statistics import mean
import yaml

root = Path("configs/eval")
sets = yaml.safe_load((root / "sets.yaml").read_text())
results = json.loads((root / "expected.json").read_text())
base = results["specter3-base"]
deep = [s["name"] for s in sets["test"] if s["retrieval"]["deep"]]
recall = [base["retrieval"][key]["recall@100"] for key in deep]
print(len(deep), mean(recall))
```

세 모델 모두 정렬·검색 평균이 표와 소수점 셋째 자리까지 일치했다.[10][15]
저자들의 점수를 재집계했을 뿐, 전체 벤치마크를 독립적으로 재현한 것은 아니다.

## 검색 조건을 길게 적으면 큰 모델이 유리할까

연구 도우미는 사용자의 질문을 보고 검색 조건을 더 구체적으로 적어 넣을 수 있다. Ai2는 Paper Finder가 뽑아낸 조건을 원래 질문 뒤에 붙여 긴 질의 세트를 만들었다.[2]

<figure style="max-width:640px;margin-left:auto;margin-right:auto;">
  <div class="blog-figure-media" style="width:100%;min-width:0;">
    <img src="/images/blog/specter3-scientific-retrieval-queries.webp" alt="긴 질의로 구절을 찾을 때는 base 0.840, large 0.816이고 논문을 찾을 때는 base 0.741, large 0.762다." style="width:100%;max-width:100%;min-width:0;height:auto;" />
  </div>
  <figcaption>보고서 표 12의 후보 정렬 결과를 다시 그렸다. 한 행 안에서 두 모델을 비교해야 한다.[2][15]</figcaption>
</figure>

긴 질의로 구절을 찾을 때는 base가 0.840으로 large의 0.816보다 높았다.[10]
논문을 찾을 때는 large가 0.762로 base의 0.741을 앞섰다.[15]
다만 구절 검색은 기본 질의 531개와 긴 질의 225개로 평가 표본이 달랐다.[2]
같은 질문을 길게 바꿔서 성능이 얼마나 변했는지는 이 표로 알 수 없다.[2]

학습 기준 시점인 2025년 10월 전후로 특허 인용 과제를 나누면 base의 정렬 점수는 0.709에서 0.663으로 떨어졌다.[2][15]
청구항으로 선행기술 구절을 찾는 PatentMatch에서는 base가 0.468, large가 0.490이었다.[10][11]
반면 제목이나 발명의 효과 등으로 특허를 찾는 PatenTEB 8개 세트에서 base의 평균은 0.960이었다.[2][15]
특허 검토 도구를 만든다면 최신 출원과 실제 청구항을 따로 모아, 심사관이 인용한 문헌을 첫 후보 목록에서 놓치는지부터 확인할 만하다.

## 128바이트와 32바이트의 차이

첫 번째 방법은 벡터의 뒷부분을 잘라 내는 것이다. SPECTER3-base는 앞에서부터 256·512·1,024개 좌표를 써서 구한 손실을 평균한다.[2][13]
이렇게 여러 길이로 학습하는 Matryoshka 방식 덕분에 앞부분만 잘라 다시 정규화해도 검색에 쓸 수 있다.[7]
또 다른 방법은 각 좌표의 부호만 1비트로 남기고, 서로 다른 비트 수인 해밍 거리로 순위를 매기는 것이다.[7]

<figure style="max-width:640px;margin-left:auto;margin-right:auto;">
  <div class="blog-figure-media" style="width:100%;min-width:0;">
    <img src="/images/blog/specter3-scientific-retrieval-compression.webp" alt="SPECTER3-base의 1,024차원 이진 벡터는 문서당 128바이트로 검색 재현율 0.802를 기록했다. 256차원 이진 벡터는 32바이트에 0.714다." style="width:100%;max-width:100%;min-width:0;height:auto;" />
  </div>
  <figcaption>보고서 표 23·24를 문서 벡터의 용량과 함께 정리했다. 정렬은 54개 세트, 검색은 48개 세트의 평균이다.[2][15]</figcaption>
</figure>

<strong>차원을 유지하고 정밀도를 낮춘 쪽이 용량도 작고 재현율도 높았다.</strong> 256차원을 32비트 실수로 저장하면 1,024바이트에 Recall@100이 0.792다.[15]
반면 1,024차원의 부호만 남기면 128바이트에 0.802였다.[2]
이때 바이트 수는 벡터 값만 센 것이다.[15]
문서 ID, 원문, 검색 인덱스의 연결 정보까지 같은 비율로 줄어든다는 뜻은 아니다.

두 방법을 동시에 써서 256비트, 즉 32바이트까지 내리면 Recall@100은 0.714로 낮아졌다.[15]
문서는 이진 벡터로 두고 질의는 실수 벡터로 다시 채점하면 0.763까지 회복했다.[2]
다음 단계에서 아무리 정교하게 순위를 매겨도 첫 100건에 들지 못한 근거를 되살릴 수는 없다.

## 직접 확인한 두 가지: 검색 예제와 학습 파일

<strong>로컬 추론.</strong> 모델 카드의 예제대로 과학 문서 임베딩의 대조학습에 관한 영어 질의와 논문 두 편의 제목·축약 초록을 `small`에 넣었다.[6][23]
서로 길이가 다른 입력을 묶을 때 기본 어텐션에서 잘못된 벡터가 나올 수 있어, 공식 평가 설정대로 `eager`를 지정했다.[6][17]

CPU에서 32비트 실수로 실행한 결과, 640차원 벡터의 코사인 유사도는 SPECTER 논문이 0.361, 이미지 인식용 ResNet 논문이 0.131이었다. 이 영어 예제 한 건으로 한국어 논문이나 국내 특허의 검색 품질을 판단할 수는 없다.

<strong>학습 파일 검산.</strong> 기술 보고서에는 고유 학습 행이 약 82만 8천 개, 데이터 카드 요약에는 실제 학습에 쓴 행이 약 68만 4천 개로 적혀 있다.[2][3]
두 수치를 대조하기 위해 v1.2 배포 목록의 체크섬과 일치하는 `training_rows.parquet` 파일 11개를 확인했다.[19]
파일에 담긴 행은 총 825,612개였다.[20]

오답 후보가 10개 미만인 행은 인용 과제 12,111개, 검색 과제 4,227개였다.[19][20]
공개 로더는 base 설정에서 이런 행을 건너뛴다.[13][22]
반대로 구절 검색에서는 33,539개 행을 한 번 더 뽑아 쓴다.[13]
파일 행 수와 학습 중 모델이 본 예시 수는 구별해야 한다. 이 차이만으로 보고서와 카드의 수치가 왜 다른지까지는 알 수 없다.

### 데이터 이용 조건

코드 저장소와 모델 카드에는 Apache 2.0이 명시돼 있다.[4][7]
Ai2는 네 모델 모두 연구와 교육에 쓰도록 권장한다.[6][8][9]

데이터는 원자료마다 조건이 달라 PatenTEB 등은 비상업적 용도로만 쓸 수 있다.[16]
원문 대신 식별자만 제공하는 자료는 원 출처에서 복원해야 한다.[14]
예컨대 BELB를 복원하려면 별도의 UMLS 라이선스가 필요하다.[3]

논문 검색 서비스를 만든다면 우선 같은 질의로 1,024차원 실수 벡터와 128바이트 이진 벡터를 비교해 보겠다. 읽을 논문을 찾았는지, 그 안에서 인용할 구절까지 찾았는지 따로 기록하면 어느 쪽에 저장 공간을 더 쓸지 결정할 수 있다.

## Sources

[1] [Ai2 · SPECTER3 발표와 연구 검색 사례](https://huggingface.co/blog/allenai/specter3)

[2] [Singh 외 · SPECTER3 기술 보고서](https://allenai.org/papers/specter3)

[3] [SPECTER-Bench · 데이터 구성과 이용 조건](https://huggingface.co/datasets/allenai/specter-bench)

[4] [Ai2 · 학습과 평가 코드](https://github.com/allenai/specter3)

[5] [SPECTER3 Results · 실험별 결과 탐색기](https://huggingface.co/spaces/allenai/specter3-results)

[6] [SPECTER3-small · 모델 카드와 사용법](https://huggingface.co/allenai/specter3-small)

[7] [SPECTER3-base · 모델 카드와 사용법](https://huggingface.co/allenai/specter3-base)

[8] [SPECTER3-large · 모델 카드와 사용법](https://huggingface.co/allenai/specter3-large)

[9] [SPECTER3-late · 모델 카드와 사용법](https://huggingface.co/allenai/specter3-late)

[10] [공식 평가 기준값 · 세트별 점수](https://github.com/allenai/specter3/blob/cd80c771f5ef4bbc6a6a5798ca99f2688bf1254b/configs/eval/expected.json)

[11] [평가 대상과 데이터 분할](https://github.com/allenai/specter3/blob/cd80c771f5ef4bbc6a6a5798ca99f2688bf1254b/configs/eval/sets.yaml)

[12] [정렬·검색 지표 계산 코드](https://github.com/allenai/specter3/blob/cd80c771f5ef4bbc6a6a5798ca99f2688bf1254b/src/specter3/eval/metrics.py)

[13] [base 최종 학습 설정](https://github.com/allenai/specter3/blob/cd80c771f5ef4bbc6a6a5798ca99f2688bf1254b/configs/train/specter3-base.yaml)

[14] [배포 데이터와 원문 복원 가이드](https://github.com/allenai/specter3/blob/cd80c771f5ef4bbc6a6a5798ca99f2688bf1254b/docs/datasets.md)

[15] [결과 탐색기 · 공개 실험 원자료](https://huggingface.co/spaces/allenai/specter3-results/raw/dc141bc275ed87d7b5afebea197ecd0d1949d21a/index.html)

[16] [SPECTER-Bench · 원자료별 권리 고지](https://huggingface.co/datasets/allenai/specter-bench/blob/7bdefaee40448feaf3f5d322e9a3b404a849cde3/NOTICE)

[17] [모델별 평가 설정 · 프롬프트와 어텐션](https://github.com/allenai/specter3/blob/cd80c771f5ef4bbc6a6a5798ca99f2688bf1254b/configs/eval/models.yaml)

[18] [평가 스크립트 · 검색 세트와 집계 기준](https://github.com/allenai/specter3/blob/cd80c771f5ef4bbc6a6a5798ca99f2688bf1254b/scripts/evaluate.py)

[19] [SPECTER-Bench v1.2 · 배포 파일과 체크섬](https://huggingface.co/datasets/allenai/specter-bench/resolve/7bdefaee40448feaf3f5d322e9a3b404a849cde3/release_manifest.json)

[20] [배포본 파일 목록 · 과제별 training_rows.parquet](https://huggingface.co/datasets/allenai/specter-bench/tree/7bdefaee40448feaf3f5d322e9a3b404a849cde3)

[21] [Ai2 · ModernBERT 오답 후보 필터](https://huggingface.co/allenai/false-negative-filter)

[22] [학습 데이터 로더 · 오답 후보가 부족한 행의 처리](https://github.com/allenai/specter3/blob/cd80c771f5ef4bbc6a6a5798ca99f2688bf1254b/src/specter3/data_train.py)

[23] [SPECTER3-small · 검산에 사용한 가중치 리비전](https://huggingface.co/allenai/specter3-small/tree/8a5075f072373099637dddf69e66e4d9c1ab5e16)
