---
title: "Claude Opus 5.6 프롬프팅: 답이 잘린 걸까, 조건을 빠뜨린 걸까?"
date: "2026-12-27T21:00:19"
description: "공지 요약에서 예외 조항이 빠졌을 때, Claude API의 종료 사유를 보고 출력 한도와 프롬프트 중 무엇을 바꿀지 판단하는 법."
author: "Sangmin Lee"
repository: "Anthropic Claude Platform Docs"
sourceUrl: "https://platform.claude.com/docs/ko/build-with-claude/prompt-engineering/prompting-claude-opus-5-6"
status: "Official documentation"
license: "Anthropic Commercial Terms"
platforms:
  - "macos-linux"
  - "winos"
tags:
  - "Claude API"
  - "Prompt Engineering"
  - "Anthropic"
  - "Python"
highlights:
  - "종료 사유로 출력 한도와 내용 누락을 구분한다."
  - "같은 공지에 두 가지 지시를 적용하고 예외와 날짜가 남는지 비교한다."
  - "문서 검색, 코딩, 시각 작업에 맞춰 지시를 넣을 위치와 비용을 확인한다."
draft: false
---

“7월 1일부터 신규 가입은 유료지만 학교 계정은 제외한다.”
이 공지를 요약했는데 학교 계정 얘기가 쏙 빠졌다면, “더 자세히 써 줘”를 붙이기 전에 응답의 `stop_reason`부터 확인하자.[2]

Anthropic은 Opus 5.5에서 잘 쓰던 프롬프트를 그대로 두고, 5.6에서 실제로 문제가 생긴 부분만 고치라고 권한다.[1]
이 가이드는 Claude API를 직접 호출하는 앱을 위한 것이다.[1]
Claude Code는 자체적으로 요청을 구성하므로 아래 지시를 별도로 추가할 필요가 없다.[1]

## 한도에 걸렸나, 다 썼다고 판단했나

| 종료 사유 | 먼저 할 일 |
| --- | --- |
| `max_tokens` | 출력 한도를 높일지 검토한다. |
| `end_turn` | 원문과 대조해 빠진 항목을 찾는다. |
| `refusal` | 요약 대신 거부로 표시한다. |

`max_tokens`는 생성 한도에 도달했다는 뜻이다.[2]
Opus 5.6은 화면에 보이지 않는 사고 토큰도 이 한도에 포함한다.[3]
Anthropic이 128,000토큰과 스트리밍을 권하는 대상은 짧은 공지 요약이 아니라 에이전트 코딩이다.[1][3]

`end_turn`은 모델이 자연스럽게 답변을 끝냈다는 뜻이지, 원문의 조건을 모두 담았다는 보증은 아니다.[2]
이때는 답을 길게 쓰라고 하기보다 <strong>짧게 써도 빼면 안 되는 항목</strong>을 지정해 보자.[1]

`refusal`도 일반 응답으로 올 수 있다. 요청이 성공했더라도 거부된 답을 요약문으로 내보내지 않는다.[1][2]

## 같은 공지로 두 가지 지시 비교하기

Anthropic은 요약을 짧게 쓰더라도 본문에서 세부 사항을 생략하지 않도록 지시하라고 권한다.[1]
아래는 그 원칙을 공지 요약에 적용한 한국어 예제다.

Python 3.10 이상에서 `pip install anthropic`으로 SDK를 설치하고, API 키는 코드에 넣지 말고 `ANTHROPIC_API_KEY` 환경 변수로 전달한다.[6]
모델 ID와 4,096토큰 한도는 공식 마이그레이션 예제를 따랐다.[5]
5.6에서는 `thinking`을 생략해도 적응형 사고가 켜지며 `temperature` 같은 샘플링 옵션은 빼야 한다.[5]

```python
from anthropic import Anthropic

rule = (
    "변경점을 한 줄로 요약해.\n"
    "대상·예외·시행일은 따로 써.\n"
    "없으면 '미기재'라고 써."
)
note = (
    "7월 1일부터 신규 가입은 유료. "
    "단, 학교 계정은 제외."
)
msg = {
    "role": "user",
    "content": note,
}
api = Anthropic()
r = api.messages.create(
    model="claude-opus-5-6",
    max_tokens=4096,
    output_config={
        "effort": "medium"
    },
    system=rule,
    messages=[msg],
)
print(r.stop_reason, r.usage)
if r.stop_reason == "end_turn":
    for b in r.content:
        if b.type == "text":
            print(b.text)
```

`rule`의 첫 줄만 썼을 때와 전체를 썼을 때를 각각 새 대화에서 비교한다.[1][8]
두 답에 ‘신규 가입’, ‘학교 계정 제외’, ‘7월 1일’이 모두 남았는지 본다.
이번에는 원문에서 날짜를 지우고 두 번째 지시로 다시 요청한다. 시행일에 ‘7월 1일’이 아닌 ‘미기재’가 나와야 한다.

프롬프트를 정한 뒤에는 `output_config.effort`만 기본값인 `medium`에서 `low`로 바꿔 본다.[3]
같은 설정이라도 5.5와 5.6의 사고량이 같지는 않다.[4]
항목별 누락 여부와 함께 `usage`의 토큰 수, 작업당 비용을 비교하자.[1][6]

이 예제는 Python SDK 2.25.0을 기준으로 작성했다.[7]
두 프롬프트와 두 노력 수준을 조합한 요청 본문 네 개를 전송 직전까지 확인했으며, 유료 API 호출이나 응답 품질 측정은 하지 않았다.

## 증상에 따라 지시를 넣을 위치가 다르다

**자료를 너무 많이 읽을 때**는 코딩이 아닌 조사 작업에 한해 시스템 프롬프트 앞에 다음처럼 적어 본다.[1]

> 먼저 필요한 부분만 읽고, 근거가 부족할 때만 검색 범위를 넓혀.

Anthropic의 실험에서 공식 예시 문구는 문서·조사 비용을 10–33% 줄였지만 웹 조사와 워크플로 평가 점수는 소폭 하락했다.[1]
세부 사항을 생략하지 말라는 지시를 넣자 법률 검토는 더 충실해졌지만 법률·조사 업무의 비용은 15–25% 늘었다.[1]
두 실험 모두 Anthropic의 원문 지시를 사용했으므로 한국어로 바꾼 예시에도 같은 효과가 난다고 볼 수는 없다.[1]

**코딩 에이전트가 말없이 도구부터 쓸 때**는 시스템 프롬프트에 진행 상황을 언제 알릴지 적는다.[1]

> 시작 전에 계획을 한두 문장으로 말해 줘. 다음 단계로 넘어가거나 계획을 바꿀 때, 오래 걸리는 작업을 시작할 때는 짧게 알려 줘.

공식 실험에서는 계획을 먼저 공유하는 대신 출력 토큰을 약 10% 더 썼다.[1]

**화면이나 삽화가 너무 단순할 때**는 해당 작업의 사용자 메시지에만 `Make visuals look better.`를 붙여 본다.[1]
시각 작업 실험에서는 출력 토큰이 약 15–40% 늘고 대기 시간도 길어졌다.[1]

## 운영 중인 대화에는 바로 덮어쓰지 않기

이전 사고 블록을 다시 보낼 때 그 앞의 시스템 프롬프트나 도구, 메시지를 바꾸면 Opus 5.6의 접두사 검사에서 기본적으로 HTTP 400 오류가 날 수 있다.[4]
새 시스템 프롬프트는 새 대화에 적용하고, 진행 중인 대화는 기존 기록을 그대로 보낸 뒤 새 메시지로 지침을 추가한다.[8]

실제 고객 문서를 쓰기 전에는 조직의 데이터 보존 조건도 확인해야 한다.[10]
Claude API에서 Opus 5.6은 제로 데이터 보존 자격이 있는 조직을 제외하면 30일 보존을 요구한다.[4]
기존에 제로 데이터 보존 계약이 있어도 이 모델에 자동으로 적용되는 것은 아니다.[10]

여기서 macOS·Linux·Windows는 모델이 아니라 API 클라이언트를 실행하는 환경이다.[6]
공식 Python SDK는 Apache 2.0으로 배포되지만 API 이용에는 별도 서비스 약관과 요금이 적용된다.[7][9][11]

## Sources

[1] [Anthropic · Claude Opus 5.6 프롬프팅 가이드](https://platform.claude.com/docs/ko/build-with-claude/prompt-engineering/prompting-claude-opus-5-6)

[2] [Anthropic · Messages API의 응답 종료 사유](https://platform.claude.com/docs/ko/build-with-claude/handling-stop-reasons)

[3] [Anthropic · Opus 5.6의 노력 수준과 출력 한도](https://platform.claude.com/docs/ko/build-with-claude/effort)

[4] [Anthropic · Opus 5.5와 달라진 데이터 보존·대화 기록 검사](https://platform.claude.com/docs/ko/models/opus-5-6/whats-new-opus-5-6)

[5] [Anthropic · Opus 5.6으로 옮길 때의 요청 규칙과 예제](https://platform.claude.com/docs/ko/models/opus-5-6/migration-guide)

[6] [Anthropic · Python SDK 설치와 환경 변수](https://platform.claude.com/docs/ko/cli-sdks-libraries/sdks/python)

[7] [PyPI · anthropic 2.25.0 배포 정보](https://pypi.org/project/anthropic/2.25.0/)

[8] [Anthropic · 진행 중인 대화에서 지침을 바꾸는 법](https://platform.claude.com/docs/ko/build-with-claude/preserved-thinking/change-tools-or-instructions)

[9] [Anthropic 상업용 서비스 약관](https://www.anthropic.com/legal/commercial-terms)

[10] [Anthropic · Claude API 데이터 보존과 Legacy ZDR 자격](https://platform.claude.com/docs/ko/manage-claude/api-and-data-retention)

[11] [Anthropic · Claude Opus 5.6 모델 ID와 요금](https://platform.claude.com/docs/ko/models/opus-5-6/overview)
