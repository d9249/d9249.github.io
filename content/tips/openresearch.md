---
title: "OpenResearch: 코딩 에이전트의 실험을 Git 브랜치로 비교하는 법"
date: "2026-12-13T03:31:07"
description: "Claude Code나 Codex로 논문을 재현할 때, 기준 실험에서 조건 하나만 바꿔 보고 어떤 커밋과 로그에서 결과가 나왔는지 추적하는 방법."
author: "Sangmin Lee"
repository: "alphaXiv/OpenResearch"
sourceUrl: "https://github.com/alphaXiv/OpenResearch"
status: "Open source"
license: "MIT"
platforms:
  - "macos-linux"
  - "winos"
tags:
  - "Research Agents"
  - "Experiment Tracking"
  - "Git"
  - "CLI"
highlights:
  - "논문이나 기존 저장소에서 시작해 실험별로 Git 브랜치를 나눈다."
  - "실행 ID로 로그를 찾고 두 실행의 Trackio 지표를 비교한다."
  - "로컬 실행과 유료 컴퓨팅을 구분하고 사용량 전송 설정을 확인한다."
draft: false
---

“학습률을 절반으로 줄였더니 검증 손실이 내려갔다.” 어느 커밋을 돌렸고, 무엇과 비교했을까?

alphaXiv의 **OpenResearch**는 Claude Code나 Codex로 진행한 실험을 한곳에서 관리하는 도구다.[1]
하나의 Git 저장소에서 가설마다 브랜치를 나눈다.[2]
**실험**(Experiment)에는 가설과 실행 명령이, **실행**(Run)에는 그 코드를 돌릴 때마다 나온 로그와 지표가 남는다.[3]

<figure>
  <div class="blog-figure-media" style="overflow-x:auto;overflow-y:hidden;">
    <img src="/images/tips/openresearch-evidence.webp" alt="왼쪽에 논문별 근거와 후속 실험 제안, 오른쪽에 기준 실험의 손실과 초당 토큰 수 그래프가 열린 OpenResearch 화면" style="min-width:728px;max-width:none;width:100%;height:auto;" />
  </div>
  <figcaption>alphaXiv의 nanochat 데모. 왼쪽에는 논문을 근거로 제안한 다음 실험이, 오른쪽에는 기준 실험의 손실과 초당 토큰 수가 보인다.[9] 좁은 화면에서는 좌우로 밀어 보거나 이미지를 눌러 확대할 수 있다.</figcaption>
</figure>

## 첫 실험은 학습률 하나만 바꿔 보기

**New Project**에서 기존 저장소를 열거나 **From a paper**로 alphaXiv 논문을 찾는다.[3]
논문의 공개 코드를 복제하거나 PDF만 담은 빈 프로젝트로 시작할 수 있고, GitHub 동기화는 선택 사항이다.[3]
자료를 더 찾을 때는 채팅 입력창의 **Data sources**에서 alphaXiv와 OpenAlex 등 검색할 곳을 고른다.[12]

새 채팅을 열 때 에이전트와 모델을 고른다.[6] 첫 요청에서는 비교 조건부터 정하고 실행은 잠시 보류한다.

> 기준 실험에서 새 브랜치를 만들고 학습률만 절반으로 바꿔 줘. 데이터 분할, 시드, 학습 스텝과 실행 명령은 그대로 두고 같은 스텝의 검증 손실을 비교할 거야. 코드 차이와 사용할 장치를 먼저 보여 주고 내 확인을 기다려.

자식 실험은 부모의 실행 명령을 물려받으므로, 이 예에서는 새 브랜치의 설정 파일에서 학습률만 바꿔 커밋한다.[10]
**저장만 하고 커밋하지 않은 수정은 실행에 반영되지 않는다.**[3]
로컬에서도 커밋 시점의 코드를 별도 폴더에 풀어 실행하기 때문이다.[13]

<figure style="max-width:432px;margin-left:auto;margin-right:auto;">
  <img src="/images/tips/openresearch-runs.webp" alt="완료된 기준 실험, 실행 중인 학습률 비교, 아직 실행하지 않은 어휘 크기 실험" style="width:100%;height:auto;" />
  <figcaption>공식 데모의 실험 목록. 기준 실험은 완료됐고, 학습률 비교는 진행 중이며, 어휘 크기 실험은 아직 실행 전이다.[9]</figcaption>
</figure>

검증 손실이 오히려 높아졌다면? **예상과 다른 값도 결과**이므로 기존 브랜치를 보존하고 다음 아이디어는 새 브랜치에서 시험한다.[10]
반대로 패키지가 없어 학습을 시작하지도 못했다면 같은 실험에서 고쳐 다시 돌린다.[10]

## 설치와 첫 실행

처음이라면 공식 문서가 권장하는 [데스크톱 앱](https://openresearch.sh/docs/install)으로 시작하자.[5]
이 글은 **v0.2.32** 배포판을 기준으로 한다.[4] 소스 코드는 MIT 라이선스다.[8]

- **macOS**: 11 이상에서 Apple Silicon과 Intel을 모두 지원한다.[5]
- **Windows**: 베타 버전이며 Bash를 쓰려면 Git for Windows가 필요하다.[9] 초기 설정에서 포터블 버전을 설치할 수 있다.[5]
- **Linux**: x86_64·ARM64용 AppImage가 있으며 glibc 2.35 이상이 필요하다.[4][5] FUSE가 없다면 `--appimage-extract-and-run` 옵션을 쓴다.[5]

앱에 포함된 `orx`가 터미널의 PATH에 자동으로 추가되지는 않는다.[5]
Mac에서는 **Settings → Updates → Install the orx command**를 선택한다.[5]
macOS나 Linux에서 앱 없이 CLI만 설치하려면 아래 명령을 쓴다.[5][9]
첫 줄은 내려받은 스크립트를 바로 실행하므로 먼저 내용을 확인하는 편이 안전하다.

```bash
curl -LsSf https://openresearch.sh/install.sh | sh
orx up
```

`orx up`은 기본적으로 `http://127.0.0.1:4791`에 대시보드를 연다.[5]
별도 로그인 없이 에이전트와 터미널을 제어할 수 있으므로 혼자 쓸 때는 로컬 주소를 유지하자.[14]

## 두 실행을 비교하는 명령

먼저 `orx compute status`로 기본 실행 환경을 확인한다.[7]
`orx projects`에서 프로젝트 ID를 찾고, `orx project view PROJECT_ID`로 실험 트리를 확인한다.[14]
코드를 검토한 뒤 내 컴퓨터에서 돌리려면 `orx exp run EXP_ID --backend local`의 `EXP_ID`에 실험 ID를 넣는다.[13]
로컬 실행은 다른 작업과 CPU, 메모리, GPU를 공유하므로 작은 실험에 적합하다.[13]

비교할 때는 **실험 ID 대신 실행 ID**를 쓴다.[3]
아래의 `PROJECT_ID`는 앞에서 찾은 프로젝트 ID로, `RUN_A`와 `RUN_B`는 `orx runs`에 나온 기준 실험과 변경 실험의 실행 ID로 바꾼다.[3]

```bash
orx runs PROJECT_ID
orx logs RUN_A
orx logs RUN_B
orx metrics RUN_A RUN_B --metric loss
```

마지막 명령은 두 실행이 **Trackio에 기록한 지표** 중 이름에 `loss`가 들어간 항목을 차례로 보여 준다.[3][14]
기본 시계열은 처음과 끝을 포함해 지표별로 최대 20개 지점을 보여 준다.[14]
원하는 스텝이 빠졌다면 `--points` 값을 늘려 보자.[14]
손실을 터미널에만 출력했다면 `orx logs`가 알려 주는 로그 파일에서 값을 찾는다.[10]

## 로컬에 저장되는 것과 외부로 나가는 것

- **실험 기록**: 기본 데이터 경로는 `~/.local/share/openresearch`다.[3] 프로젝트와 실행 정보는 SQLite에, 로그와 산출물은 로컬에 남는다.[3]
- **모델 호출**: 앱 자체는 OpenResearch 계정 없이 쓸 수 있지만, 연결한 코딩 에이전트의 구독이나 API 키는 별개다.[2][6] OpenCode에 로컬 모델을 연결해도 논문 검색과 원격 실행은 네트워크를 쓴다.[6]
- **실행 비용**: OpenResearch의 관리형 GPU·CPU를 쓰려면 로그인이 필요하다.[7] 관리형 장비 사용료는 선불 잔액에서 빠지고, 직접 연결한 Modal 같은 서비스는 해당 업체가 청구한다.[11]
- **사용량 전송**: 공식 배포판은 기본적으로 사용 통계와 에이전트 피드백을 보낸다.[9] 앱 설정이나 `orx telemetry off`로 둘 다 끌 수 있다.[5][15]

실험 노트에 “학습률을 절반으로 줄였다”는 말과 함께 **두 실행 ID와 같은 스텝의 검증 손실**을 남겨 보자. 다음 실험을 맡은 사람이 채팅을 처음부터 읽지 않고도 결과를 확인할 수 있다.

## Sources

[1] [alphaXiv/OpenResearch · 공식 저장소](https://github.com/alphaXiv/OpenResearch)

[2] [프로젝트 생성과 계정](https://openresearch.sh/docs)

[3] [실험 브랜치·실행·저장 위치](https://openresearch.sh/docs/experiments)

[4] [v0.2.32 배포 파일](https://github.com/alphaXiv/OpenResearch/releases/tag/v0.2.32)

[5] [플랫폼별 설치와 사용량 설정](https://openresearch.sh/docs/install)

[6] [에이전트 연결과 로컬 모델](https://openresearch.sh/docs/agents)

[7] [실행 위치와 컴퓨팅 환경](https://openresearch.sh/docs/compute)

[8] [MIT 라이선스](https://github.com/alphaXiv/OpenResearch/blob/v0.2.32/LICENSE)

[9] [v0.2.32 README·공식 데모·사용량 분석](https://github.com/alphaXiv/OpenResearch/tree/v0.2.32)

[10] [실험 트리 운용 규칙](https://github.com/alphaXiv/OpenResearch/blob/v0.2.32/agent-skills/orx-experiment-tree/SKILL.md)

[11] [관리형 컴퓨팅 비용과 선불 잔액](https://openresearch.sh/docs/billing)

[12] [논문 검색과 자료 선택](https://openresearch.sh/docs/literature)

[13] [로컬 실행 디렉터리와 실행 명령](https://github.com/alphaXiv/OpenResearch/blob/v0.2.32/agent-skills/orx-compute/references/local.md)

[14] [orx CLI 인수 및 설정](https://github.com/alphaXiv/OpenResearch/blob/v0.2.32/src/main.rs)

[15] [사용량 분석과 피드백 연동](https://github.com/alphaXiv/OpenResearch/blob/v0.2.32/src/commands/feedback.rs)