---
title: "DeepSeek V4.1 Flash 1214, GPT-6.2 Sol을 얼마나 따라잡았나"
date: "2026-12-15T03:00:10"
description: "일반 터미널 작업에서 0.4%p였던 격차는 과학 연구 과제에서 20.6%p로 벌어졌다. 작업별 성공률과 소요 시간, 입력까지 합친 API 비용을 비교했다."
author: "Sangmin Lee"
category: "foundation-models"
tags:
  - DeepSeek
  - Open Weights
  - Coding Agents
  - Computer Use
  - Tool Calling
draft: false
---

DeepSeek의 Terminal-Bench 4.1 평가에서 V4.1 Flash 1214는 61.1%, GPT-6.2 Sol은 61.5%를 기록했다.[3]
격차는 0.4%p에 불과했다. 하지만 터미널에서 과학 연구 절차를 수행하는 별도 평가에서는 1214가 Sol에 20.6%p 뒤졌다.[3][20]

스레드에는 1214를 두고 ‘Sol급’ 모델의 가중치가 공개됐다는 글이 올라왔다.[1]
실제로 코드에서 버그를 직접 찾아 고치는 평가에서는 1214가 Sol을 앞섰다.[3][8]
다만 DeepSeek가 강조한 또 다른 변화는 <strong>에이전트가 도구의 응답을 기다리는 시간이 줄었다는 점</strong>이다.[2]

## 답변 길이는 비슷한데 왜 더 빨리 끝날까

오류를 조사하는 에이전트는 로그와 설정 파일을 동시에 읽을 수 있다. 반면 수정한 코드를 테스트하려면 먼저 수정을 마쳐야 한다. 병렬 호출로 줄일 수 있는 시간은 첫 번째 경우의 대기 시간이다.

DeepSeek는 12월 14일 공개한 1214가 10월 17일 버전인 1017과 비슷한 양의 토큰을 출력하면서도 병렬 도구 호출로 왕복 횟수를 줄였다고 설명한다.[3][4]
공식 그래프의 가로축은 초당 생성 토큰 수가 아니라 작업을 시작해 끝낼 때까지 걸린 시간이다.[23]

<figure style="max-width:640px;margin-left:auto;margin-right:auto;">
  <div class="blog-figure-media" style="width:100%;min-width:0;">
    <img src="/images/blog/deepseek-v4-1-flash-1214-time.webp" alt="DeepSWE에서 1017 최대 강도는 약 48분, 1214 낮은 강도는 약 14분이었다. 터미널 평가에서는 각각 약 88분과 40분이다." style="width:100%;max-width:100%;min-width:0;height:auto;" />
  </div>
  <figcaption>DeepSeek가 공개한 그래프에서 버전별로 한 설정씩 골랐다. 시간과 1회 성공률은 눈금에서 읽은 근삿값이다.[3][23]</figcaption>
</figure>

DeepSWE v1.1에서 1017은 추론 강도를 최대로 높였을 때 약 48분, 1214는 낮게 설정했을 때 약 14분이 걸렸다.[23]
두 지점 모두 한 번에 과제를 해결한 비율이 80–81% 수준이었다.[3][23]
Terminal-Bench 4.1에서는 1214의 낮은 설정이 1017의 최대 설정보다 더 짧은 시간에 더 많은 과제를 풀었다.[23]

공개 인코더에서 `low`는 50, `high`는 75, `max`는 100에 해당한다.[13]
그렇다면 1214에서도 강도를 높일 이유가 있을까? DeepSWE에서는 약 19분을 쓴 `high`와 약 21분을 쓴 `max`의 성공률이 모두 83% 안팎이었다.[23]
반면 Terminal-Bench에서는 `high`에서 `max`로 올리자 작업 시간이 약 50분에서 58분으로 늘고 성공률도 약 51%에서 61%로 올랐다.[23]

## 61.1%와 61.5%가 설명하지 못하는 것

아래 표는 DeepSeek가 발표한 평가별 점수(%)에서 두 Flash 버전과 Sol을 추린 것이다.[3]
DeepSeek는 1214의 코딩 평가에서 도구 호출과 실행을 관리하는 프로그램으로 Claude Code를 썼다.[4]
모든 비교 모델을 같은 프로그램과 시간 제한으로 다시 시험한 표라고 보기는 어렵다.[3]

<table aria-label="DeepSeek가 발표한 Flash 1017, 1214와 GPT-6.2 Sol의 평가별 점수" style="width:100%;min-width:0;table-layout:fixed;">
<thead><tr><th scope="col" style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:43%;text-align:left;">평가</th><th scope="col" style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">1017</th><th scope="col" style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;font-weight:750;">1214</th><th scope="col" style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">Sol</th></tr></thead>
<tbody><tr><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:43%;text-align:left;">Terminal-Bench 4.1</td><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">39.2</td><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;font-weight:750;">61.1</td><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">61.5</td></tr>
<tr><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:43%;text-align:left;">Terminal-Bench Science 0.1</td><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">11.3</td><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;font-weight:750;">46.5</td><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">67.1</td></tr>
<tr><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:43%;text-align:left;">SWE-sweep</td><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">4.9</td><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;font-weight:750;">13.1</td><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">11.6</td></tr>
<tr><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:43%;text-align:left;">OSWorld V2.1</td><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">74.9</td><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;font-weight:750;">83.3</td><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">75.5</td></tr>
<tr><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:43%;text-align:left;">THU-ResearchMath</td><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">42.7</td><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;font-weight:750;">65.7</td><td style="min-width:0;padding:10px 3px;word-break:normal;overflow-wrap:normal;line-height:1.38;font-variant-numeric:tabular-nums;white-space:normal;width:19%;text-align:center;">86.2</td></tr></tbody>
</table>

다섯 평가에서 모두 1214가 1017을 앞섰다. 다만 Terminal-Bench 4.1에서 Kimi K3.1 Pro(68.2%)와 Opus 5.5(66.4%)는 1214보다 점수가 높았다.[3]

표에서 비교 기준으로 삼은 1017의 터미널 점수는 39.2%다.[3]
10월 모델 카드에 적힌 42.3%는 Terminal-Bench 4.0의 결과다.[15]
채점 방식이 바뀐 4.1끼리 비교하면 1214가 21.9%p 앞선다.[3][9]

과학 분야는 물리·지구과학·수학·공학 등을 아우르는 연구 작업 70개를 모은 별도 평가다.[20]
1214는 1017보다 35.2%p 올라 다섯 항목 중 개선 폭이 가장 컸지만, 여전히 Sol보다 20.6%p 낮았다.[3]
칭화대의 비공개 연구 수학 문제 65개에서도 두 모델의 차이는 20.5%p였다.[3]

반대로 SWE-sweep은 1214가 13.1%, Sol이 11.6%, Claude Opus 5.5가 10.1%였다.[3]
에이전트는 버그의 위치나 종류를 모른 채 문제를 찾아야 한다.[8]
점수의 분모는 저장소 수가 아니라 <strong>전체 버그 수</strong>다.[8]
기존에 통과하던 테스트가 새로 실패하면 해당 과제는 0점을 받는다.[8]

SWE-sweep 운영팀의 별도 순위표에는 `mini-SWE-agent`로 측정한 Opus 5.5의 점수가 3.6%로 나온다.[21]
두 점수의 차이만으로 Opus 자체의 성능이 달라졌다고 볼 수는 없다.[3][21]

## 컴퓨터 조작 점수는 어떤 화면에서 나왔나

OSWorld V2.1에서 1214는 Sol보다 7.8%p 높았다.[3]
두 Flash 버전과 Sol, Opus 5.5의 수치는 인터넷을 끊은 공식 과제 82개에서 측정했다.[3]
반면 같은 표의 Kimi K3.1 Pro와 MiniMax M4 점수는 각 개발사의 발표에서 가져왔다.[3]

DeepSeek의 [공식 시연 영상](https://api-docs.deepseek.com/img/v4.1_261214_demo1.mp4)에서는 실내 사진을 바탕으로 Blender에서 거실을 모델링한 뒤, 렌더링한 이미지를 Photoshop으로 옮겨 포스터를 만든다.[2][24]
영상에서 확인할 수 있는 건 두 앱 사이의 작업 흐름이다. 같은 지시를 반복했을 때 몇 번이나 끝까지 성공하는지는 알 수 없다.

<figure style="max-width:640px;margin-left:auto;margin-right:auto;">
  <div class="blog-figure-media" style="width:100%;min-width:0;">
    <img src="/images/blog/deepseek-v4-1-flash-1214-desktop.webp" alt="위는 Blender에서 렌더링한 거실, 아래는 Photoshop에서 같은 거실 이미지에 문구와 도형을 얹은 포스터다." style="width:100%;max-width:100%;min-width:0;height:auto;" />
  </div>
  <figcaption>DeepSeek의 컴퓨터 사용 시연에서 두 장면을 발췌해 배치했다. 시각은 영상 속 위치이며, 작업에 걸린 시간이 아니다.[2][24]</figcaption>
</figure>

화면을 읽고 다음 클릭이나 입력을 결정하는 쪽은 모델이고, 실제로 실행해 다음 화면을 돌려주는 쪽은 사용자 컴퓨터의 클라이언트다.[7]
DeepSeek Harness에서는 이 기능이 기본으로 꺼져 있다.[7]
macOS에서는 손쉬운 사용과 화면 기록 권한이 필요하고, 제어할 앱도 승인해야 한다.[7]

## 출력 단가 8분의 1과 작업 비용은 다르다

2026년 12월 15일 기준으로 DeepSeek API의 `deepseek-flash`는 1214를 가리킨다.[4][5]
요청 형식과 가격은 그대로지만, 같은 이름을 쓴 10월 로그와 지금의 호출이 같은 모델을 뜻하지는 않는다.[4]

100만 토큰당 DeepSeek의 피크 시간 요금은 캐시 미적중 입력 0.30달러, 캐시 적중 입력 0.006달러, 출력 1.20달러다.[5]
한국 시각 기준 피크 시간은 평일 10:00–13:00, 15:00–19:00다. 중국 공휴일과 그 밖의 시간에는 요금이 절반이다.[5]
GPT-6.2 Sol의 표준 요금은 같은 단위로 입력 2달러, 출력 10달러다.[6]
다만 입력이 27만 2천 토큰을 넘으면 요청 전체에 입력 단가의 두 배, 출력 단가의 1.5배가 적용된다.[25]

피크 시간에 출력만 비교하면 1214의 단가는 Sol의 12%로, 스레드에서 말한 ‘약 8분의 1’에 가깝다.[1][5][6]
캐시를 쓰지 않고 입력 10만 토큰에 출력 1만 토큰을 더하면 어떨까? 1214는 피크 시간 0.042달러, 그 외 0.021달러이고 Sol은 0.30달러다.[5][6]
입력까지 포함하니 피크 시간 비용은 Sol의 14%가 된다.[5][6]

DeepSeek의 검색과 웹 문서 가져오기는 별도 과금이므로 이 계산에서 뺐다.[5]
실제 절감액을 구할 때는 실패 후 재시도까지 포함해 업무 한 건을 끝낸 비용을 비교해야 한다.

## 가중치를 받으면 어디까지 직접 돌릴 수 있나

1214의 코드와 모델 가중치는 MIT 라이선스로 공개됐다.[3]
복제본이나 실질적인 분량을 재배포할 때는 저작권 고지와 허가문을 함께 넣어야 한다.[11]

9월에 나온 V4.1 기술 보고서에서 552B는 모델 본체의 파라미터 수를 뜻한다.[10]
짧은 토큰 조합을 표에서 찾는 Engram에는 별도로 196B가 쓰인다.[10]
인코더가 만든 정보를 재사용해 입력 대부분이 디코더 전체를 거치지 않도록 했고, 토큰당 활성 파라미터는 입력 처리 때 8B, 생성 때 16B다.[10]

이 구조는 1214에서 처음 등장한 것이 아니다.[10]
두 버전의 `config.json`을 대조하니 내용이 같았다.[16][22]
반면 이름이 같은 가중치 파일 48쌍은 모두 SHA-256 식별자가 달랐다.[14][26]

1214의 가중치 파일 48개는 Hugging Face 목록 기준으로 총 510.30GB다.[14][17]
ModelScope에 올라온 같은 이름의 48개 파일도 크기와 SHA-256 식별자가 모두 일치했다.[14][19]
이는 두 배포처의 목록을 대조한 값이지, 전체 가중치를 내려받아 해시를 다시 계산한 결과는 아니다.

공식 추론 예제는 텐서 병렬 처리를 위해 가중치를 여덟 부분으로 나눠 변환한다.[12]
개발팀은 이를 운영용 서버가 아닌 참고 구현으로 소개한다.[12]

가중치가 필요 없는 인코딩 테스트 47개는 로컬에서 모두 통과했다.[13][18]
예를 들어 사용자가 특수 토큰을 직접 입력해도 대화 형식을 정하는 제어 토큰으로 처리하지 않는지 확인하는 테스트가 있다.[18]
모델 추론이나 벤치마크는 직접 실행하지 않았다.

## 3.57배 빨라진 것은 무엇인가

DeepSeek는 학습에 NVIDIA GPU와 Ascend 950DT를 함께 썼다.[4][24]
Ascend 950DT용 연산 커널을 작성하는 내부 시험에서 1회 통과율은 1017의 50.0%에서 1214의 65.3%로 올랐다.[2]
같은 커널 평가에서 DeepSeek가 발표한 1017 대비 속도 향상은 기하평균 <strong>3.57배</strong>다.[2]
모델이 코드를 적는 속도나 전체 학습 속도를 측정한 값은 아니다.[2]

에이전트 도입을 검토한다면 먼저 자주 맡기는 일을 골라 같은 도구와 같은 제한 시간으로 비교해 볼 만하다. 특히 독립적인 조회가 많은 작업과, 앞 단계가 끝나야 다음 단계로 넘어갈 수 있는 작업을 나눠 보면 병렬 호출이 실제로 얼마나 기다림을 줄이는지 알 수 있다.

## Sources

[1] [CHOI · DeepSeek 1214와 Sol을 비교한 한국어 소개](https://www.threads.com/@choi.openai/post/Dg7hkVYI-HR)

[2] [DeepSeek · 12월 14일 공식 발표와 소요 시간 비교](https://api-docs.deepseek.com/news/news261214)

[3] [DeepSeek · 1214 모델 카드와 평가 조건](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)

[4] [DeepSeek · 버전별 변경 내역](https://api-docs.deepseek.com/updates)

[5] [DeepSeek · API 모델과 토큰 요금](https://api-docs.deepseek.com/quick_start/pricing)

[6] [OpenAI · 표준 API 토큰 요금](https://developers.openai.com/api/docs/pricing)

[7] [DeepSeek · 컴퓨터 조작 도구와 실행 환경](https://api-docs.deepseek.com/guides/computer_use)

[8] [Meta 연구팀 · SWE-sweep 과제와 채점 방식](https://github.com/facebookresearch/swe-sweep)

[9] [Terminal-Bench 개발팀 · 4.1의 변경 사항](https://www.tbench.ai/news/terminal-bench-4-1)

[10] [DeepSeek · 9월 V4.1 기술 보고서](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash/blob/314113f8a7dadb388215396ba5fbee2c610a04d6/DeepSeek_V41_Tech_Report.pdf)

[11] [DeepSeek · 1214 배포판 MIT 라이선스](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/blob/1589ebaad349c28fa53ee02584ff0b48c1728522/LICENSE)

[12] [DeepSeek · 공개 추론 예제의 실행 요건](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/blob/1589ebaad349c28fa53ee02584ff0b48c1728522/inference/README.md)

[13] [DeepSeek · 대화와 도구 호출 인코딩 형식](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/blob/1589ebaad349c28fa53ee02584ff0b48c1728522/encoding/README.md)

[14] [DeepSeek · 1214 공개 파일 목록과 가중치](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/tree/1589ebaad349c28fa53ee02584ff0b48c1728522)

[15] [DeepSeek · 1017 모델 카드](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017)

[16] [DeepSeek · 1214 모델 구조와 양자화 설정](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/blob/1589ebaad349c28fa53ee02584ff0b48c1728522/config.json)

[17] [DeepSeek · 1214 가중치 인덱스](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/blob/1589ebaad349c28fa53ee02584ff0b48c1728522/model.safetensors.index.json)

[18] [DeepSeek · 1214 인코딩 테스트](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/blob/1589ebaad349c28fa53ee02584ff0b48c1728522/encoding/test_encoding.py)

[19] [ModelScope · 1214 모델 배포 파일](https://modelscope.cn/models/deepseek-ai/DeepSeek-V4.1-Flash-1214/files)

[20] [Terminal-Bench 개발팀 · 과학 작업 평가의 구성](https://www.tbench.ai/news/terminal-bench-science-0-1)

[21] [SWE-sweep · 공식 리더보드와 에이전트별 결과](https://swesweep.com)

[22] [DeepSeek · 1017 모델 구조 설정](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017/blob/08c8657f02291e11b6f6b63e0e16014f8e748518/config.json)

[23] [DeepSeek · 작업별 소요 시간과 1회 성공률 원본 그래프](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/blob/1589ebaad349c28fa53ee02584ff0b48c1728522/assets/dsv41_pareto.png)

[24] [DeepSeek · 컴퓨터 조작 시연의 단계별 설명](https://api-docs.deepseek.com/zh-cn/news/news261214)

[25] [OpenAI · GPT-6.2 Sol의 표준 요금 및 장문 조건](https://developers.openai.com/api/docs/models/gpt-6.2-sol)

[26] [DeepSeek · 1017 가중치 파일과 버전별 식별자](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017/tree/08c8657f02291e11b6f6b63e0e16014f8e748518)
