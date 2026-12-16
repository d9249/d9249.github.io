---
title: "OpenOCRv2 한국어 150장 재채점: 더 많이 맞힌 쪽이 왜 졌을까"
date: "2026-12-16T18:54:03"
description: "한국어 이미지에서 AR은 CTC보다 정답 문자를 161자 더 맞혔지만 Micro F1은 2.04점 낮았다. 공개된 예측 2,550건을 다시 채점해 두 인식기의 차이를 살펴봤다."
author: "Sangmin Lee"
category: "document-intelligence"
tags:
  - OpenOCRv2
  - OCR
  - Korean OCR
  - Text Spotting
  - CC-OCR
draft: false
---

한국어 간판에 ‘서울 부산’이라고 쓰여 있는데 OCR이 ‘부산 서울’이라고 읽었다. 이 답은 몇 점일까? OpenOCRv2 논문의 한국어 평가에 쓰인 두 지표로는 모두 100점이다.[10][11][18]

푸단대의 OpenOCRv2는 글자 위치를 찾고 두 인식기 중 하나로 내용을 읽는다.[1][2]
연구진은 정확도를 우선할 때는 한 글자씩 읽는 AR을, 속도가 중요할 때는 여러 위치를 한꺼번에 읽는 CTC를 권한다.[6]
그런데 논문 표 17에서 한국어 점수는 어떤 지표를 보느냐에 따라 두 모델의 순위가 바뀐다.[3]

## 한국어에서 CTC가 앞선 이유

CC-OCR 한국어 150장의 정답과 17개 모델의 예측을 짝지었다.[8][12][17]
2,550건을 재채점하니 두 지표 모두 공개값과 소수점 둘째 자리까지 일치했다.[10][11][16]
두 인식기를 한국어 Micro F1 1위인 OpenOCR-MLT와 비교했다.[3][16]

<table style="table-layout:fixed;width:100%;min-width:0;font-size:clamp(13px,3.4vw,15px);" aria-label="CC-OCR 한국어 문자 Micro F1과 NSES 비교">
<thead><tr><th style="width:47%;text-align:left;padding:10px 3px;min-width:0;white-space:normal;word-break:normal;line-height:1.45;">모델</th><th style="width:26.5%;text-align:center;padding:10px 3px;min-width:0;white-space:normal;word-break:normal;line-height:1.45;">Micro F1</th><th style="width:26.5%;text-align:center;padding:10px 3px;min-width:0;white-space:normal;word-break:normal;line-height:1.45;">NSES</th></tr></thead>
<tbody>
<tr><td style="width:47%;text-align:left;padding:10px 3px;min-width:0;white-space:normal;word-break:normal;line-height:1.45;">OpenOCRv2 AR</td><td style="width:26.5%;text-align:center;padding:10px 3px;min-width:0;white-space:normal;word-break:normal;line-height:1.45;">83.39</td><td style="width:26.5%;text-align:center;padding:10px 3px;min-width:0;white-space:normal;word-break:normal;line-height:1.45;font-weight:800;">86.88</td></tr>
<tr><td style="width:47%;text-align:left;padding:10px 3px;min-width:0;white-space:normal;word-break:normal;line-height:1.45;">OpenOCRv2 CTC</td><td style="width:26.5%;text-align:center;padding:10px 3px;min-width:0;white-space:normal;word-break:normal;line-height:1.45;">85.43</td><td style="width:26.5%;text-align:center;padding:10px 3px;min-width:0;white-space:normal;word-break:normal;line-height:1.45;">85.26</td></tr>
<tr><td style="width:47%;text-align:left;padding:10px 3px;min-width:0;white-space:normal;word-break:normal;line-height:1.45;">OpenOCR-MLT</td><td style="width:26.5%;text-align:center;padding:10px 3px;min-width:0;white-space:normal;word-break:normal;line-height:1.45;font-weight:800;">88.93</td><td style="width:26.5%;text-align:center;padding:10px 3px;min-width:0;white-space:normal;word-break:normal;line-height:1.45;">71.83</td></tr>
</tbody>
</table>

한국어 Micro F1은 공백을 없앤 뒤 이미지마다 각 문자가 몇 번 나왔는지 센다.[10]
정답에 ‘서’가 두 번, 예측에 세 번 나왔다면 두 번만 맞은 것으로 본다. 그런 다음 전체 이미지의 일치 수를 두 배로 늘려 정답 문자 수와 예측 문자 수의 합으로 나눈다.[10]

한국어 세트의 정답은 이 규칙으로 15,534자였다. 숫자와 영문도 포함한다.[10][17]
AR이 출력한 16,464자 가운데 정답과 일치한 문자는 13,342자였고, CTC가 출력한 15,323자 가운데 일치한 문자는 13,181자였다.[10][12][17]

<figure style="margin:1.8rem 0;">
  <div class="blog-figure-media" style="min-width:0;width:100%;max-width:100%;">
    <img src="/images/blog/openocrv2-text-spotting-counts.webp" alt="AR은 정답 중 2,192자를 놓치고 예측 중 3,122자가 남았다. CTC는 각각 2,353자와 2,142자였다." style="display:block;width:100%;max-width:100%;min-width:0;height:auto;" loading="lazy" />
  </div>
  <figcaption>CC-OCR 한국어 150장에서 정답과 예측을 한 글자씩 짝지은 뒤 양쪽에 남은 문자 수다.[10][12][17]</figcaption>
</figure>

AR은 CTC보다 161자를 더 맞혔다. 하지만 정답과 짝을 찾지 못한 문자도 980자 더 출력했다.[10][12][17]
이 차이로 <strong>AR은 더 많이 맞히고도 Micro F1에서 2.04점 뒤졌다.</strong>[16]
짝이 없는 문자에는 다른 글자를 잘못 읽은 경우도 포함되므로 전부 없는 글자를 지어냈다고 볼 수는 없다.

## 낱말을 보존했는지 물으면 순위가 바뀐다

다른 지표인 NSES는 정답을 공백으로 나눈 다음, 각 조각과 가장 비슷한 연속 문자열을 예측에서 찾는다.[11][18]
한 글자를 고치면 두 글자짜리 정답에서는 절반을, 네 글자짜리에서는 4분의 1을 깎는다. 이렇게 조각별 점수를 평균한 뒤 이미지별 점수를 같은 비중으로 평균한다.[11][13]

<figure style="margin:1.8rem 0;">
  <div class="blog-figure-media" style="min-width:0;width:100%;max-width:100%;">
    <img src="/images/blog/openocrv2-text-spotting-order.webp" alt="서울 부산의 단어 순서만 바꾸면 두 점수 모두 100점, 단어 안의 글자를 바꾸면 F1은 100점, NSES는 50점이다." style="display:block;width:100%;max-width:100%;min-width:0;height:auto;" loading="lazy" />
  </div>
  <figcaption>공개 채점 규칙에 맞춰 만든 예시다. 실제 모델 출력은 아니다. 두 점수가 모두 만점이어도 읽기 순서는 다를 수 있다.[10][11][18]</figcaption>
</figure>

‘울서 산부’처럼 낱말 안의 글자를 뒤집으면 문자별 개수는 그대로라 Micro F1은 만점이다. 반면 ‘서울’과 ‘부산’은 온전히 남아 있지 않아 NSES는 50점으로 떨어진다.[10][11]
‘서울 부산 부산’처럼 한 낱말을 반복하면 이번에는 NSES가 중복을 놓친다.[11]

실제 한국어 세트에서 NSES는 AR 86.88점, CTC 85.26점이었다.[3]
글자 순서 외에 문서 길이에 따른 가중치도 달라진다.[10][11]
예컨대 OpenOCR-MLT는 전체 문자를 합산하면 F1이 88.93이지만, 이미지마다 F1을 구해 평균하면 74.37이었다.[10][12][17]

읽기 순서까지 보려고 한 가지를 더 셌다. Micro F1과 똑같이 공백과 대소문자 등을 정리하되, 이번에는 문자 순서까지 정답과 완전히 같은지 비교했다.[10]
150장 중 AR은 16장, CTC는 11장이 일치했다.[12][17]
이는 논문의 공식 지표가 아니라 한 글자만 달라도 틀린 것으로 보는 별도 집계다.

## 읽지 못한 글자도 위치 학습에는 쓴다

이런 차이를 이해하려면 글자를 찾는 일과 읽는 일을 나눠 볼 필요가 있다. OpenOCRv2의 학습 데이터를 만드는 단계에서는 OpenOCR, PP-OCRv6, HunyuanOCR이 같은 이미지를 읽는다.[3]
세 모델을 매번 실행하는 건 학습용 정답을 만들 때다. 실제 서비스에서는 검출기 하나와 선택한 인식기 하나만 쓴다.[5][6]

먼저 예측한 다각형이 얼마나 겹치는지, 한 영역이 다른 영역을 포함하는지 따져 같은 글자 영역을 묶는다.[3]
같은 모델이 한 영역을 여러 번 찾아도 한 번만 센다.[3]
문자 폭과 대소문자, 공백, 문장 부호를 정리한 뒤 후보마다 다른 문자열들과의 평균 편집 유사도를 계산한다.[3]
둘 이상의 모델이 참여했고 최고 평균이 0.8 이상이면 해당 후보의 원문을 학습에 쓴다.[2]

여기서 중요한 결정은 <strong>문자열에 합의하지 못해도 글자의 위치까지 버리지는 않는다는 것</strong>이다.[3]
유효한 영역은 검출기의 정답으로 남길 수 있지만, 인식기는 합의를 통과한 영역만 잘라 학습한다.[3]
이렇게 이미지 12,324,498장에서 검출용 이미지 8,886,741장과 인식용 조각 67,260,266개를 얻었다.[3]
기존 자료까지 합친 훈련 규모는 각각 약 940만 장과 9,060만 개다.[3]

약 940만 개의 파라미터를 가진 검출기는 위치마다 계수 14개를 예측해 글자 외곽선을 복원한다.[3][6]
그 윤곽을 감싸는 직사각형을 반듯하게 펴서 인식기에 넘긴다.[3]
인식기의 파라미터 수는 AR이 약 3,670만 개, CTC가 약 2,200만 개다.[6]

AR은 2차원 특징을 보면서 앞서 읽은 문자에 이어 다음 문자를 고른다.[3]
CTC는 높이 방향의 특징을 평균 내고 가로 위치별로 문자를 동시에 예측한 뒤, 연속된 같은 기호를 합치고 빈 기호를 지운다.[3]
두 인식기는 인코더 설계는 같지만 가중치는 따로 학습했다. 점수 차이를 디코딩 방식 하나만의 효과로 보기는 어렵다.[3][6]

## 35개 과제에서 한국어는 예외였다

연구진이 비교한 전용 OCR은 두 버전의 OpenOCRv2와 기존 시스템 8개다.[2]
공개 점수 350개를 과제별로 다시 정렬하면 AR과 CTC 모두 35개 중 29개에서 3위 안에 든다.[3][16]
두 버전끼리 비교하면 AR이 24개에서 앞섰고, 반대로 CTC가 가장 큰 차이로 이긴 과제가 한국어였다.[16]

CC-OCR 원본에는 문서 구조 분석과 핵심 정보 추출도 들어 있다.[21]
이번 논문은 그중 여러 장면과 언어에서 글자를 읽는 23개 하위 집합만 썼다.[3][8]
Micro F1의 단순 평균은 AR 78.11점, CTC 76.75점으로 한국어와 반대다.[13][16]

글자의 위치도 맞혀야 하는 ICDAR에서는 정답과 예측 영역의 교집합을 합집합으로 나눈 값이 0.5를 넘어야 한다.[13]
영문 대소문자를 구분하지 않고 양끝의 문장 부호를 처리한 뒤 문자열도 일치해야 한다.[13]
다섯 데이터셋에서 각각 정밀도와 재현율의 조화평균을 구해 평균하면 AR 56.07점, CTC 55.51점이었다.[3]
별도 비교에 포함된 시각언어모델 HunyuanOCR-1.5는 60.89점으로 둘보다 높았다.[2]

OCRBench v2에서는 2,000개 표본 중 800개가 이미 잘라 놓은 영어 글자 이미지라 전용 OCR은 검출기를 거치지 않는다.[3][13]
전체 평균은 AR 72.80점, PP-OCRv6 Medium 67.09점이지만 영어 페이지 전체를 읽는 과제에서는 각각 79.11점과 81.50점으로 역전됐다.[3]
연구진도 두 단의 문장이 섞이거나 같은 영역을 두 번 읽는 사례를 보고했다.[2]

## 한국어 문서에 적용하기 전 확인할 것

먼저 문자 사전이다. 두 인식기는 10개 문자 체계의 229개 언어를 지원한다고 명시한다.[5]
배포된 두 문자 목록에서 특수 기호와 공백을 분리하면 공통 사전 19,683개 항목과 일치한다.[22][23][24]
이 중 ‘가’부터 ‘힣’까지의 완성형 한글 음절은 1,758개다.[22]
한국어 150장의 정답에 등장한 서로 다른 완성형 음절 711개 중 12개는 이 사전에 없었다.[17][22]
이 숫자는 사전의 범위를 보여 줄 뿐, 모델의 한글 오인식률은 아니다.

다음은 문서 배치다. 공개 코드의 기본 읽기 순서는 `top_left`이고 추가 중복 제거는 꺼져 있다.[14]
다단 문서라면 `reading_order="layout"`과 `deduplicate=True`를 하나씩 바꿔 가며 열 순서와 중복 행을 확인할 수 있다.[5][14]
단어 위치가 필요한 과제에서는 줄 안의 글자 수를 기준으로 좌표를 추정하므로, 글자 폭이 고르지 않으면 경계가 어긋날 수 있다.[2]

마지막은 장비다. 검출부터 인식까지 RTX 3090에서 이미지당 평균 시간은 AR 452.88ms, CTC 256.39ms였다.[3]
같은 비교에서 Xeon Gold 6326의 물리 코어 4개를 쓰면 각각 3,464.19ms와 3,117.65ms였다.[2][13]
CTC가 줄인 시간은 GPU에서 43.4%, CPU에서는 10.0%다.[3]
이미지 디코딩을 마친 뒤 340장을 한 장씩 세 차례 측정한 평균이며, 이 중 한국어 표본은 10장뿐이다.[13][20]

공식 저장소에는 학습 코드가, 모델 저장소에는 검출기와 두 인식기의 가중치가 따로 올라와 있다.[4][7]
공개 평가 자료와 훈련 데이터는 구분해야 한다. 학습하려면 검출용 Parquet와 인식용 LMDB를 직접 지정해야 한다.[6][8]
코드와 모델 카드에는 Apache 2.0이 명시돼 있지만 평가 이미지에는 원본별 이용 조건이 적용된다.[5][15][19]
이번 검증은 공개 예측의 재채점과 파일 대조까지다. 모델을 새로 실행하거나 처리 시간을 다시 측정하지는 않았다.

[공식 결과 뷰어](https://huggingface.co/spaces/Yesianrohn/OpenOCRv2-Eval-Viewer)에서 같은 이미지에 대한 모델별 예측을 나란히 볼 수 있다.[9]
검색용 색인을 만든다면 찾고 싶은 문구가 살아 있는지부터, 송장 번호를 옮긴다면 한 자리도 바뀌지 않았는지부터 확인하는 편이 낫다. ‘서울 부산’을 거꾸로 읽어도 두 점수가 만점이라는 사실이 그 차이를 잘 보여 준다.

## Sources

[1] [Ye 외 · OpenOCRv2 기술 보고서와 공개 자료](https://arxiv.org/abs/2612.19433)

[2] [OpenOCRv2 논문 v1 · 방법, 비교 실험과 부록](https://arxiv.org/pdf/2612.19433v1)

[3] [OpenOCRv2 논문 HTML · 데이터 구성, 표와 평가 규칙](https://arxiv.org/html/2612.19433v1)

[4] [Topdu/OpenOCR · 공식 코드 및 버전별 사용법](https://github.com/Topdu/OpenOCR)

[5] [OpenOCRv2 · 연구진이 공개한 모델 카드](https://huggingface.co/Yesianrohn/OpenOCRv2)

[6] [OpenOCRv2 · 공식 실행, 학습 및 평가 문서](https://github.com/Topdu/OpenOCR/blob/7573a6a7527deae9012a7e0721ecc6f0fb5c3a61/docs/openocrv2.md)

[7] [OpenOCRv2 · 가중치와 문자 사전 파일 목록](https://huggingface.co/Yesianrohn/OpenOCRv2/tree/e315659c76f611c02b1062e11cc95d4d71aab605)

[8] [OpenOCRv2-Eval · 공개 평가 자료와 재채점 방법](https://huggingface.co/datasets/Yesianrohn/OpenOCRv2-Eval)

[9] [OpenOCRv2 · 결과 비교 뷰어](https://huggingface.co/spaces/Yesianrohn/OpenOCRv2-Eval-Viewer)

[10] [CC-OCR · 문자열 분리와 Micro F1 계산 코드](https://huggingface.co/datasets/Yesianrohn/OpenOCRv2-Eval/blob/d1f1c6737b41e16e4cc7c97c3f5f90b636d17371/evaluation/cc_ocr_upstream/ocr_evaluator.py)

[11] [OpenOCRv2 · 부분 문자열 편집 유사도(NSES) 구현](https://huggingface.co/datasets/Yesianrohn/OpenOCRv2-Eval/blob/d1f1c6737b41e16e4cc7c97c3f5f90b636d17371/evaluation/nses.py)

[12] [CC-OCR · 모델별 저장 예측 파일](https://huggingface.co/datasets/Yesianrohn/OpenOCRv2-Eval/tree/d1f1c6737b41e16e4cc7c97c3f5f90b636d17371/data/predictions/core/cc_ocr)

[13] [OpenOCRv2-Eval · 비교 조건과 시간 측정 범위](https://huggingface.co/datasets/Yesianrohn/OpenOCRv2-Eval/blob/d1f1c6737b41e16e4cc7c97c3f5f90b636d17371/protocols/evaluation.md)

[14] [OpenOCRv2 · 영역 추출과 읽기 순서 구현](https://huggingface.co/Yesianrohn/OpenOCRv2/blob/e315659c76f611c02b1062e11cc95d4d71aab605/modeling_openocrv2_det.py)

[15] [Topdu/OpenOCR · 코드 라이선스](https://github.com/Topdu/OpenOCR/blob/7573a6a7527deae9012a7e0721ecc6f0fb5c3a61/LICENSE)

[16] [OpenOCRv2-Eval · 과제별 공개 점수 원본](https://huggingface.co/datasets/Yesianrohn/OpenOCRv2-Eval/blob/d1f1c6737b41e16e4cc7c97c3f5f90b636d17371/data/scores.parquet)

[17] [CC-OCR · 한국어 150장 정답 파일](https://huggingface.co/datasets/Yesianrohn/OpenOCRv2-Eval/blob/d1f1c6737b41e16e4cc7c97c3f5f90b636d17371/data/core_annotations/CC-OCR/tasks/multi_lan_ocr/Korean/Korean_150/annotations.json)

[18] [OpenOCRv2 · 평가 입력과 점수 집계 코드](https://huggingface.co/datasets/Yesianrohn/OpenOCRv2-Eval/blob/d1f1c6737b41e16e4cc7c97c3f5f90b636d17371/evaluation/evaluate.py)

[19] [OpenOCRv2 · 원본 데이터별 이용 조건과 주의사항](https://huggingface.co/datasets/Yesianrohn/OpenOCRv2-Eval/blob/d1f1c6737b41e16e4cc7c97c3f5f90b636d17371/evaluation/sources/README.md)

[20] [OpenOCRv2 · 추론 시간 측정 표본](https://huggingface.co/datasets/Yesianrohn/OpenOCRv2-Eval/blob/d1f1c6737b41e16e4cc7c97c3f5f90b636d17371/data/timing_samples.parquet)

[21] [Yang 외 · CC-OCR 원 논문](https://arxiv.org/abs/2412.02210)

[22] [OpenOCR · 두 인식기가 쓰는 다국어 문자 사전](https://github.com/Topdu/OpenOCR/blob/7573a6a7527deae9012a7e0721ecc6f0fb5c3a61/tools/utils/mlt_dict.txt)

[23] [OpenOCRv2 AR · 배포 문자 목록](https://huggingface.co/Yesianrohn/OpenOCRv2/blob/e315659c76f611c02b1062e11cc95d4d71aab605/rec_ar/characters.json)

[24] [OpenOCRv2 CTC · 배포 문자 목록](https://huggingface.co/Yesianrohn/OpenOCRv2/blob/e315659c76f611c02b1062e11cc95d4d71aab605/rec_ctc/characters.json)
