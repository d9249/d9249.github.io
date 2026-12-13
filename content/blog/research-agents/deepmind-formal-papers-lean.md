---
title: "DeepMind Formal Papers: AI가 옮긴 수학 논문, Lean은 어디까지 검증할까?"
date: "2026-12-13T11:12:21"
description: "세 명씩 팀을 짜는 문제와 그래프 이론 논문을 따라가며, 원문과 같은 명제를 옮겼는지, 무엇을 증명했고 무엇을 가정했는지 구분해 본다."
author: "Sangmin Lee"
category: "research-agents"
tags:
  - Formal Papers
  - Lean 4
  - PaperLib
  - Formal Verification
  - AI for Mathematics
draft: false
---

수학 논문에는 ‘일곱 명 이상’이라고 적혀 있는데, AI가 이를 ‘여덟 명 이상’으로 옮겼다고 해 보자. 옮긴 명제의 증명이 완벽해도 정작 일곱 명일 때 성립하는지는 알 수 없다.

Google DeepMind의 **Formal Papers**는 AI가 수학·컴퓨터과학 문헌을 Lean 4로 옮긴 결과와, 그 과정에서 만든 공용 라이브러리 PaperLib을 공개한 프로젝트다.[1]
Lean은 주어진 가정에서 코드에 적힌 결론이 따라오는지 검사한다.[3]
**그 가정과 결론이 원문과 같은지**는 사람이 따로 확인해야 한다.[2]

프로젝트 팀은 형식화한 코드와 해설 모두 AI가 만든 실험적 연구 자료라며, 번역 과정에 오류가 있을 것으로 예상한다고 밝혔다.[3]
실제로 공개한 자료를 보면 정리 한 줄이 원문과 얼마나 잘 맞는지 직접 비교할 수 있다.[2]

## 일곱 명이라는 조건이 중요한 이유

Hao Huang과 Yi Zhang의 논문에 나오는 교차 집합족을 세 명씩 팀을 짜는 문제로 바꿔 보자.[10]
팀을 여러 개 만들되 똑같은 세 명을 두 번 뽑을 수 없고, **어떤 두 팀을 골라도 적어도 한 명은 겹쳐야 한다**.[10]
이 조건에서 어느 두 사람을 고르든 적어도 두 번은 같은 팀이 되도록 할 수 있을까?

여섯 명이라면 가능하다. 아래 왼쪽처럼 열 팀을 만들면 1번과 2번은 A팀과 F팀에서 만난다.[12]
다른 쌍도 빠짐없이 두 번씩 만난다.[10]

<figure>
  <div class="blog-figure-media" style="overflow-x:auto;overflow-y:hidden;">
    <img src="/images/blog/deepmind-formal-papers-lean-teams.webp" alt="6명과 7명의 세 명짜리 팀 구성표. 1번과 2번은 각각 두 팀과 한 팀을 함께한다." style="min-width:620px;max-width:none;width:100%;height:auto;" />
  </div>
  <figcaption>한 행은 한 팀, 큰 점은 팀원이다. 1번과 2번이 함께한 팀을 초록색으로 표시했다.[12] 모바일에서는 옆으로 밀어 보거나 그림을 눌러 확대할 수 있다.</figcaption>
</figure>

일곱 명으로 구성한 오른쪽 예시에서는 모든 쌍이 정확히 한 번씩 만난다.[12]
팀을 다르게 짜서 모두 두 번씩 만나게 할 수는 없을까? 논문의 정리 1.1에 따르면 불가능하다.[10]

팀 크기를 `k`, 함께 등장하는지 살필 사람 수를 `d`, 전체 인원을 `n`이라고 하자. 정리의 조건은 `k > d ≥ 2`와 `n ≥ 2k + 2d − 3`이다.[10]
`k = 3`, `d = 2`를 넣으면 인원 하한은 `2 × 3 + 2 × 2 − 3 = 7`이다.[10]
결론의 이항계수는 `n − 3`명 중 0명을 고르는 경우의 수, 즉 1이 된다.[8][10]

따라서 일곱 명부터는 어떤 식으로 팀을 짜도 **함께한 횟수가 한 번 이하인 쌍이 적어도 하나** 있다.[10]
모든 쌍이 한 번 이하로 만난다는 뜻은 아니다. 여섯 명의 예시는 인원 조건을 한 명만 낮춰도 결론이 깨진다는 반례다.[12]

## 같은 파일 안에서도 정리와 추측은 다르다

[공식 탐색기의 조합론 논문](https://google-deepmind.github.io/formal-papers/#/abs/2407.14091)을 열면 원문과 대응하는 Lean 선언을 비교할 수 있다.[2]
`MainTheorem.lean`에서 `hn`은 인원 하한, `hsz`는 팀 크기, `hint`는 두 팀이 항상 겹친다는 가정이다.[8]
결론의 `minDegreeAt`은 모든 `d`명 조합 중 함께한 팀 수의 최솟값이다.[6][8]

<figure>
  <div class="blog-figure-media" style="overflow-x:auto;overflow-y:hidden;">
    <img src="/images/blog/deepmind-formal-papers-lean-atlas.webp" alt="공식 탐색기에서 원문 정리의 인원 하한과 Lean 선언의 hn 조건을 나란히 보여 주는 화면" style="min-width:728px;max-width:none;width:100%;height:auto;" />
  </div>
  <figcaption>정리 1.1의 인원 조건(왼쪽)과 hn(오른쪽)은 부등호 방향과 양변의 순서만 다르다.[2][8] 모바일에서는 옆으로 밀어 보거나 그림을 눌러 확대할 수 있다.</figcaption>
</figure>

같은 논문의 추측 4.1은 인원 조건을 `n ≥ 2k + 1`로 낮출 수 있느냐고 묻는다.[10]
`d = 2`일 때는 두 식 모두 `2k + 1`이다.[8]
하지만 네 명씩 팀을 짜서 세 명의 동시 참여를 세면 정리는 11명부터, 추측은 9명부터다.[10]

코드에는 추측도 등장한다. 다만 `def MinDegreeEkrConjecture : Prop`은 그 추측이 **무슨 뜻인지 정의**한 줄이다.[8]
바로 뒤에 나오는 `theorem` 중 이름이 `_def`로 끝나는 것은 정의를 풀어 쓴 식이 원래 정의와 동치임을 보인다.[8]
이 파일에서 추측 자체를 증명한 경우는 `d = 0`과 `d = 2`다.[6]
파일이 검사에 통과해도 모든 `d`에 대한 추측을 풀었다는 뜻은 아니다.[8]

## 증명에 빈칸이 없으면 가정도 없을까

Formal Papers는 증명을 비워 두는 표시인 `sorry` 없이 Lean 4 검사를 통과한 코드를 공개한다고 설명한다.[3]
앞의 조합론 논문은 `sorry`가 나오면 경고를 내고, 경고가 있으면 빌드가 실패하도록 설정했다.[9]

그런데 조합론 논문과 그래프 이론 논문의 `formalization.yaml`을 비교해 보면 `sorry_count`는 둘 다 0인데 공리 목록은 다르다.[7][13]
표에서 추가 가정은 검사기가 기본으로 허용하는 `propext`, `Classical.choice`, `Quot.sound` 외의 공리를 뜻한다.[4][23]

<table aria-label="두 논문 패키지의 증명 생략 횟수와 표준 공리 외 가정" style="width:100%;min-width:0;table-layout:fixed;">
<thead><tr><th scope="col" style="min-width:0;padding:9px 4px;white-space:normal;width:42%;">논문</th><th scope="col" style="min-width:0;padding:9px 4px;white-space:normal;width:23%;text-align:center;">sorry 수</th><th scope="col" style="min-width:0;padding:9px 4px;white-space:normal;text-align:center;">추가 가정</th></tr></thead>
<tbody><tr><td style="min-width:0;padding:9px 4px;white-space:normal;width:42%;">교차 집합족</td><td style="min-width:0;padding:9px 4px;white-space:normal;width:23%;text-align:center;">0</td><td style="min-width:0;padding:9px 4px;white-space:normal;text-align:center;">없음</td></tr>
<tr><td style="min-width:0;padding:9px 4px;white-space:normal;width:42%;">그래프의 경로</td><td style="min-width:0;padding:9px 4px;white-space:normal;width:23%;text-align:center;">0</td><td style="min-width:0;padding:9px 4px;white-space:normal;text-align:center;">투테 정리</td></tr>
</tbody></table>

두 논문 모두 Gemini 4가 옮겼고, 검토 상태는 `agent-reviewed`다.[7][13]
두 문서 모두 원저자에게 연락하지 않았다고 밝혔다.[7][13]
따라서 이 표시는 원저자의 검토나 승인을 뜻하지 않는다.

이미 문헌에 알려진 정리라도 Lean으로 증명하려면 라이브러리에 없는 배경 이론부터 쌓아야 할 수 있다.[1]
PaperLib은 이런 정리를 **megatheorem**으로 표시하고, 내부적으로는 그 명제를 공리로 가정해 후속 증명에 쓸 수 있게 한다.[3]

검사기는 등록한 정리의 이름과 타입, 실제로 연결된 공리까지 대조한다.[4][23]
어떤 가정에 의존하는지는 알 수 있지만, 가정으로 쓴 정리 자체를 잘못 옮겼다면 이 검사로는 잡아내지 못한다.[3]

### 같은 정리가 버전에 따라 달라진다

Renzo Gómez와 Juan Gutiérrez의 그래프 논문은 4-연결 평면 그래프에서 가장 긴 경로가 왜 중심 경로인지 설명할 때 투테의 정리를 인용한다.[18]
투테의 정리에 따르면 이런 그래프에는 모든 꼭짓점을 한 번씩 지나는 순환이 있다.[14]
순환에서 간선 하나를 빼면 모든 꼭짓점을 지나는 경로가 남는다. 그러니 최장 경로는 모두 꼭짓점 전체를 지나며, 경로 밖에 남는 꼭짓점이 없다.[17][18]

[그래프 논문의 탐색기 화면](https://google-deepmind.github.io/formal-papers/#/abs/2202.02599)에는 추가 가정이 하나 표시된다.[2][13]
`LongestPlanar.lean`에서 실제로 호출하는 것은 투테 정리에서 모든 꼭짓점을 지나는 경로의 존재를 이끌어 낸 따름정리다.[14][17]

- **논문이 고정한 버전**인 PaperLib `v4.36.0`의 커밋은 `73c76b4`다.[16]
  이 버전의 `Tutte.lean`은 해당 정리를 `megatheorem`으로 선언한다.[14]
- **개발판** `6fbdced`를 열면 같은 가정과 결론에 `theorem`과 `:= by`로 시작하는 증명 본문이 붙어 있다.[15]

개발판에 증명 코드가 생겨도 기존 논문 패키지가 불러오는 버전은 그대로다.[15][16]
추가 가정이 실제로 사라졌는지 확인하려면 의존성을 바꾼 환경에서 다시 빌드하고 공리 목록을 검사해야 한다.[3]

## 24,807건은 무엇을 센 숫자인가

2026년 12월 12일에 생성된 공식 공개 색인에는 42개 시기별 저장소의 항목 24,807건이 있다.[11][20]
공용 라이브러리인 PaperLib의 모듈 43,507개는 이와 별도다.[20]
전체 공개 목록과 분할 파일 16개를 대조해 보니 항목과 순서가 모두 일치했다.[11][19]

이 중 `megatheorem_count`가 1 이상인 항목은 <strong>214건(0.86%)</strong>이었다.[19][20]
논문별 공리 목록은 모든 파일에서 쓰인 공리를 합친 값이다.[3]
부록에서만 쓴 가정도 포함되므로 214편의 주정리가 모두 추가 가정에 의존한다는 뜻은 아니다.[3]

나머지 24,593건도 원문과의 일치가 보장된다는 뜻은 아니다.[3][19]
운영진은 명제가 원문과 달라 수정을 위해 보류하거나, 논문별 코드를 PaperLib으로 옮기면서 공개 목록이 달라질 수 있다고 설명했다.[21]
색인에는 공개 대상으로 선정된 항목만 들어 있다.[11]
그래서 이 숫자로 AI가 형식화를 시도한 논문 전체의 성공률을 계산할 수는 없다.

## 직접 확인하려면

공용 저장소에는 여러 논문에서 재사용할 수 있는 정의와 정리가 들어 있다.[1]
예를 들어 첫 논문은 교차 집합족을 분석할 때 PaperLib의 `JohnsonIncidence` 모듈에서 최소 차수의 정의와 스펙트럼 계산에 필요한 결과를 가져온다.[6]
특정 논문을 살펴볼 때는 시기별 저장소의 해당 폴더에서 시작하는 편이 빠르다.[3]

- <strong>원문 버전과 범위:</strong> `formalization.yaml`의 원문 버전과 `README.md`의 대응표를 확인한다.[7][6]
  번역 메모는 그 버전을 옮기며 겪은 문제이지, 원 논문의 오류 판정이 아니다.[3][5]
- <strong>공리의 범위:</strong> 논문 폴더에서 `lake build`로 빌드한 뒤 `lake exe axioms --root Papers`로 공리 목록을 확인한다.[3][23]
  개별 정리는 모듈을 불러온 뒤 `#print axioms`에 선언 이름을 붙인다.[3]

이번에는 두 패키지의 메타데이터를 공식 스키마 검사기로 확인하고, 원문과 Lean 선언 및 버전별 소스를 대조했다. Lean 패키지 자체를 다시 빌드하지는 않았다.

### 여섯 명과 일곱 명을 전수조사한 결과

첫 사례의 숫자는 Python으로 직접 확인했다. 사람 번호를 구별하고, 똑같은 세 명으로 팀을 두 번 만들지 않으며, 순서만 다른 팀 목록은 한 번만 센다. 팀 하나를 고를 때마다 그 뒤에 있는 후보 중 방금 고른 팀과 겹치는 것만 남기는 방식이다.

```python
from itertools import combinations
from collections import Counter


def count(n):
    pairs = list(combinations(range(n), 2))
    teams = list(map(set, combinations(range(n), 3)))
    hist = Counter()

    def visit(pool, seen):
        for i, team in enumerate(pool):
            hits = [v + (a in team and b in team)
                    for (a, b), v in zip(pairs, seen)]
            hist[min(hits)] += 1
            rest = [t for t in pool[i+1:] if t & team]
            if rest:
                visit(rest, hits)

    visit(teams, [0] * len(pairs))
    return sum(hist.values()), max(hist)


for n in (6, 7):
    print(n, *count(n))
```

첫 열은 인원, 둘째 열은 조건을 만족하는 비어 있지 않은 팀 모음의 수, 마지막 열은 가장 적게 만난 쌍의 횟수를 최대화한 값이다.

- 여섯 명: 59,048가지 중 최댓값은 **2회**
- 일곱 명: 1,278,685가지 중 최댓값은 **1회**

전수조사로 확인한 범위는 여섯 명과 일곱 명뿐이다. 임의의 인원에 대한 증명은 논문 정리 1.1과 그에 대응하는 Lean 코드에 있다.[10][8]

AI가 옮긴 증명을 재사용한다면 먼저 원문의 ‘일곱 명’이 코드에도 남아 있는지 살펴보자. 그다음에는 추측을 정의한 줄과 실제로 증명한 줄을 구분하고, 내 증명에 함께 따라오는 가정까지 확인하면 된다.

그림 출처: Hao Huang·Yi Zhang, <em>On a d-degree Erdős–Ko–Rado Theorem</em> (2024, CC BY 4.0).[10][22]
첫 그림은 두 예시의 사람 번호를 1부터 매겨 팀 구성표로 다시 그렸고, 둘째는 The Formal Papers Authors의 공식 탐색기에서 정리 대조 부분만 잘라 담았다.[12][2] 저장소의 코드와 문서는 Apache-2.0으로 공개됐다.[1]

## Sources

[1] [Google DeepMind · Formal Papers와 PaperLib](https://github.com/google-deepmind/formal-papers)

[2] [Formal Papers · 공식 논문 탐색기](https://google-deepmind.github.io/formal-papers)

[3] [공식 설명서 · 검증 범위와 논문별 확인 절차](https://github.com/google-deepmind/formal-papers/blob/6fbdced1be1cb1154052f19f5ca64052e32dc819/README.md)

[4] [공리 검사기 · 허용 목록과 의존성 추적](https://github.com/google-deepmind/formal-papers/blob/6fbdced1be1cb1154052f19f5ca64052e32dc819/scripts/Axioms.lean)

[5] [기여 지침 · 원문 대조와 검증 절차](https://github.com/google-deepmind/formal-papers/blob/6fbdced1be1cb1154052f19f5ca64052e32dc819/CONTRIBUTING.md)

[6] [예제 논문 · 형식화한 범위와 번역 메모](https://github.com/google-deepmind/formal-papers-2024/blob/ddfd8d4fc6153b3db68d4d48a269a10cba85e6a3/arxiv/2407.14091/README.md)

[7] [예제 논문 · 버전과 공리 목록](https://github.com/google-deepmind/formal-papers-2024/blob/ddfd8d4fc6153b3db68d4d48a269a10cba85e6a3/arxiv/2407.14091/formalization.yaml)

[8] [주정리의 Lean 선언과 증명](https://github.com/google-deepmind/formal-papers-2024/blob/ddfd8d4fc6153b3db68d4d48a269a10cba85e6a3/arxiv/2407.14091/Papers/arxiv_2407_14091/MainTheorem.lean)

[9] [예제 논문 · 빌드 대상과 PaperLib 버전](https://github.com/google-deepmind/formal-papers-2024/blob/ddfd8d4fc6153b3db68d4d48a269a10cba85e6a3/arxiv/2407.14091/lakefile.toml)

[10] [Hao Huang·Yi Zhang · 교차 집합족 논문 v1](https://arxiv.org/pdf/2407.14091v1)

[11] [공식 탐색기 · 공개 색인 메타데이터](https://google-deepmind.github.io/formal-papers/data/manifest.json)

[12] [원소 7개인 예시 · Witnesses.lean](https://github.com/google-deepmind/formal-papers-2024/blob/ddfd8d4fc6153b3db68d4d48a269a10cba85e6a3/arxiv/2407.14091/Papers/arxiv_2407_14091/Witnesses.lean)

[13] [그래프 논문 · PaperLib 공리가 포함된 기록](https://github.com/google-deepmind/formal-papers-2022/blob/a21e82040a1aeee5094971a08c6eac4fb58fe3d4/arxiv/2202.02599/formalization.yaml)

[14] [PaperLib v4.36.0 · 투테 정리의 선언](https://raw.githubusercontent.com/google-deepmind/formal-papers/73c76b4ba5589d4214cc55baeacc7d3984d29c86/PaperLib/Combinatorics/SimpleGraph/PlanarHamiltonian/Tutte.lean)

[15] [PaperLib 개발판 · 투테 정리의 증명 본문](https://github.com/google-deepmind/formal-papers/blob/6fbdced1be1cb1154052f19f5ca64052e32dc819/PaperLib/Combinatorics/SimpleGraph/PlanarHamiltonian/Tutte.lean)

[16] [그래프 논문 · 실제로 고정한 PaperLib 커밋](https://github.com/google-deepmind/formal-papers-2022/blob/a21e82040a1aeee5094971a08c6eac4fb58fe3d4/arxiv/2202.02599/lake-manifest.json)

[17] [그래프 논문의 평면 그래프 부분 · 투테 정리 사용처](https://github.com/google-deepmind/formal-papers-2022/blob/a21e82040a1aeee5094971a08c6eac4fb58fe3d4/arxiv/2202.02599/Papers/arxiv_2202_02599/LongestPlanar.lean)

[18] [Renzo Gómez·Juan Gutiérrez · Path eccentricity of graphs v1](https://arxiv.org/pdf/2202.02599v1)

[19] [공식 공개 목록 · 항목별 megatheorem 수 원자료](https://google-deepmind.github.io/formal-papers/data/catalog/opensource.json)

[20] [공식 통계 · PaperLib 모듈과 시기별 저장소](https://google-deepmind.github.io/formal-papers/data/overview.json)

[21] [저장소 관리자의 설명 · 공개 목록이 달라지는 이유](https://github.com/google-deepmind/formal-papers/issues/59)

[22] [원문 그림과 예시의 이용 조건 · CC BY 4.0](https://creativecommons.org/licenses/by/4.0)

[23] [논문이 고정한 PaperLib의 공리 검사 코드](https://raw.githubusercontent.com/google-deepmind/formal-papers/73c76b4ba5589d4214cc55baeacc7d3984d29c86/scripts/Axioms.lean)
