---
title: "ManyUp: 여러 시점에서 같은 표면을 찾는 특징 업샘플링"
date: "2026-12-13T04:39:26"
description: "KAIST AI의 ManyUp은 여러 사진에서 같은 표면을 찾고, 그 주변의 패치 정보를 모아 픽셀마다 물체의 특징을 더 세밀하게 표현한다."
author: "Sangmin Lee"
category: "foundation-models"
tags:
  - ManyUp
  - Computer Vision
  - Multi-View Learning
  - Feature Upsampling
  - Semantic Segmentation
draft: false
---

같은 곰 인형의 귀를 두 방향에서 찍으면 한쪽에서는 귀 뒤로 주황색 양동이가 보이고, 다른 쪽에서는 귀와 머리가 겹쳐 보인다.[4]
사진을 작은 사각형인 패치로 나눠 읽는 모델에는 같은 귀 끝이 한 번은 ‘귀와 양동이’, 다른 한 번은 ‘귀와 머리’로 입력된다.[1][4]

KAIST AI가 제안한 **ManyUp**은 한 사진에서 귀의 윤곽을 찾을 때 다른 사진에서 그 귀가 어떻게 보이는지도 함께 살핀다.[1]
해상도를 높이는 대상은 사진이 아니라 모델이 사진의 각 위치에서 무엇을 봤는지 벡터로 표현한 **특징 지도**다.[3]

<figure>
  <div class="blog-figure-media" style="overflow-x:auto;overflow-y:hidden;">
    <img src="/images/blog/manyup-boundary.webp" alt="같은 귀 끝을 표시한 두 시점의 원본 사진과 AnyUp, NAF, FiT3D, MVFM, ManyUp의 특징 지도 비교" style="min-width:728px;max-width:none;width:100%;height:auto;" />
  </div>
  <figcaption>논문 그림 2. 두 줄의 점은 같은 곳이다. AnyUp은 윤곽이 뚜렷해도 점 주변의 색이 달라지고, 오른쪽 끝 ManyUp은 두 사진에서 귀의 색과 경계를 함께 유지한다.[4] 모바일에서는 그림을 좌우로 밀거나 눌러 확대할 수 있다.</figcaption>
</figure>

## 다른 사진의 어느 부분을 참고할까

사진마다 특징 지도를 따로 키운 뒤 3D 공간에서 평균을 내면, 귀와 양동이가 이미 섞인 특징도 평균에 들어간다.[3]
반대로 여러 시점의 특징을 패치 단위로 먼저 맞추면, 한 패치 안에서 귀가 어디까지인지 구분하기 어렵다.[3]
ManyUp은 **픽셀의 특징을 정하는 순간에 다른 시점의 패치도 후보에 넣는다**.[1]

먼저 VGGT-Ω 같은 기하 모델로 포인트맵(pointmap)을 만든다. 여러 사진의 픽셀이 3D 공간 어디에 있는지 하나의 좌표계에 표시한 지도다.[3]
ManyUp은 패치 안의 좌표를 신뢰도에 따라 평균 내서 중심을 구한다.[3]
현재 패치의 중심에서 가까운 패치를 모든 사진에서 최대 2,048개 고르는 게 기본 설정이다.[7]

같은 패치 안의 픽셀은 후보 목록을 공유하지만, 각 후보에 주는 가중치는 픽셀마다 다르다.[7]
이때 3D 회전 위치 인코딩(RoPE)으로 상대 위치를 비교하고, 패치 속 점들이 얼마나 넓게 퍼졌는지도 반영한다.[3]
중심은 비슷해도 귀 표면에 점이 모인 패치와 뒤쪽 양동이까지 걸친 패치를 구별할 단서다.[3]

<figure>
  <div class="blog-figure-media" style="overflow-x:auto;overflow-y:hidden;">
    <img src="/images/blog/manyup-attention.webp" alt="RGB 이미지로 만든 픽셀 질의와 패치 키를 3D 위치와 분포로 비교하고 원래 특징 벡터를 가중합하는 ManyUp 구조" style="min-width:728px;max-width:none;width:100%;height:auto;" />
  </div>
  <figcaption>논문 그림 3. 아래쪽 V 경로로 원래 특징 벡터가 들어간다. 모든 시점의 후보에 한 번에 가중치를 매기는 과정은 오른쪽에 있다.[4] 옆으로 밀거나 눌러 확대할 수 있다.</figcaption>
</figure>

여기서 여러 사진의 패치가 하나의 소프트맥스 안에서 경쟁한다.[7]
사진마다 한 표씩 주는 대신 귀가 가까이서 또렷하게 보이는 사진에 더 큰 비중을 줄 수 있다.[3]
마지막에는 인코더가 만든 원래 벡터를 그대로 가중평균한다.[7]
덕분에 기존 분류기에 결과를 넣거나, 텍스트 벡터와 비교할 수 있다.[3]

## 같은 곳을 비슷하게 만들기만 하면 생기는 문제

귀와 양동이를 모두 비슷한 벡터로 표현해도 두 사진 속 귀의 유사도는 높게 나온다. 그래서 연구진은 같은 표면의 픽셀끼리 특징을 맞추는 동시에, 사진 일부를 확대한 뒤 같은 인코더에 다시 넣어 얻은 특징도 학습 목표로 썼다.[3]

논문 표 22에서 연구진은 학습 순서와 난수 시드를 맞춰 각 모델을 5천 스텝씩 학습했다.[3]
확대 사진을 쓰지 않자 ScanNet++에서 DINOv3로 측정한 정답 대응점의 코사인 유사도는 98.9%에서 99.9%로 올랐다.[4]
그런데 다른 사진에서 가장 비슷한 점을 찾았을 때 정답에서 1픽셀 이내에 들어온 비율은 **32.5%에서 20.9%로 떨어졌다**.[3]

Replica에서 PixelCLIP으로 측정한 16시점 분할 점수(mIoU)도 71.4에서 38.4로 떨어졌다.[3]
정답 위치를 미리 알려 주고 두 점이 얼마나 비슷한지 묻는 일과, 수많은 후보 중에서 그 점을 스스로 찾아내는 일은 다르다.

## 사진 네 장과 열여섯 장에서 순위가 바뀐다

연구진은 ScanNet의 실내 장면 40개에서 입력으로 준 사진 자체를 256×256 해상도로 평가했다.[3]
각 픽셀의 특징과 가장 비슷한 텍스트 벡터를 찾아 범주를 정했다.[3]
점수는 범주별로 예측 영역과 정답 영역의 교집합을 합집합으로 나눠 평균 낸 mIoU다.[3]
아래는 논문 표 1과 공식 그래프에서 대조한 PixelCLIP 결과다. 단위는 %이고 높을수록 좋다.[4][9]

<table aria-label="ScanNet에서 PixelCLIP으로 입력 사진을 분할한 mIoU 백분율" style="width:100%;min-width:0;table-layout:fixed;"><thead><tr><th scope="col" style="min-width:0;padding:9px 5px;white-space:normal;width:46%;">방법</th><th scope="col" style="min-width:0;padding:9px 5px;white-space:normal;text-align:right;font-variant-numeric:tabular-nums;">4시점</th><th scope="col" style="min-width:0;padding:9px 5px;white-space:normal;text-align:right;font-variant-numeric:tabular-nums;">16시점</th></tr></thead><tbody><tr><td style="min-width:0;padding:9px 5px;white-space:normal;">사진별 처리</td><td style="min-width:0;padding:9px 5px;white-space:normal;text-align:right;font-variant-numeric:tabular-nums;">39.62</td><td style="min-width:0;padding:9px 5px;white-space:normal;text-align:right;font-variant-numeric:tabular-nums;">39.62</td></tr>
<tr><td style="min-width:0;padding:9px 5px;white-space:normal;">NeRF-DFF</td><td style="min-width:0;padding:9px 5px;white-space:normal;text-align:right;font-variant-numeric:tabular-nums;">42.94</td><td style="min-width:0;padding:9px 5px;white-space:normal;text-align:right;font-variant-numeric:tabular-nums;">44.05</td></tr>
<tr><td style="min-width:0;padding:9px 5px;white-space:normal;">Feature-3DGS</td><td style="min-width:0;padding:9px 5px;white-space:normal;text-align:right;font-variant-numeric:tabular-nums;">25.76</td><td style="min-width:0;padding:9px 5px;white-space:normal;text-align:right;font-variant-numeric:tabular-nums;">25.75</td></tr>
<tr><td style="min-width:0;padding:9px 5px;white-space:normal;">C3G</td><td style="min-width:0;padding:9px 5px;white-space:normal;text-align:right;font-variant-numeric:tabular-nums;"><strong>50.60</strong></td><td style="min-width:0;padding:9px 5px;white-space:normal;text-align:right;font-variant-numeric:tabular-nums;">46.73</td></tr>
<tr><td style="min-width:0;padding:9px 5px;white-space:normal;">ManyUp</td><td style="min-width:0;padding:9px 5px;white-space:normal;text-align:right;font-variant-numeric:tabular-nums;">50.31</td><td style="min-width:0;padding:9px 5px;white-space:normal;text-align:right;font-variant-numeric:tabular-nums;"><strong>51.75</strong></td></tr></tbody></table>

4시점에서는 C3G가 ManyUp보다 0.29%p 앞선다.[9]
16시점에서는 ManyUp이 5.02%p 앞선다.[4]
C3G는 이 비교를 위해 PixelCLIP용 출력층을 따로 학습했고, ManyUp은 여러 과제에 같은 체크포인트를 썼다.[3]

PixelCLIP은 ManyUp을 학습할 때 쓴 인코더 다섯 개 중 하나다.[6]
연구진은 약 1만 3천 개 장면에서 매번 2~12개 시점과 인코더 하나를 골라 2만 스텝 동안 ManyUp을 학습했다. 인코더의 가중치는 바꾸지 않았다.[3]
학습에 없던 인코더로의 전이는 **LSeg**에서 볼 수 있다.[3]
ScanNet 16시점에서 LSeg 단독은 53.88, ManyUp과 함께 쓰면 56.07이었다.[9]

그렇다면 여러 사진을 함께 보는 효과와 픽셀 단위로 특징을 만드는 효과는 각각 얼마나 될까? 부록 표 28에서 연구진은 DINOv2로 ShapeNetPart의 물체를 열 방향에서 보고 3D 부품을 나눴다.[3]
사진마다 양선형 보간을 하면 mIoU가 62.0이었다. ManyUp으로 패치끼리만 정보를 모은 뒤 똑같이 보간하면 69.5, 같은 모델로 픽셀 단위까지 계산하면 71.1이었다.[3]
이 조건에서는 마지막 해상도를 높이는 방식보다 그 전에 다른 시점의 정보를 모으는 방식에서 더 큰 차이가 났다.

## 손잡이를 찾는 것과 들어 올리는 것

주전자 손잡이를 잡는 실험에서는 사진 여섯 장과 시뮬레이터의 깊이·카메라 자세 정보를 썼다.[3]
한 장에 표시한 부품의 라벨을 3D 점들로 옮긴 뒤, 예측한 부위를 잡고 첫 시도에 물체를 들어 올려야 성공이다.[3]
실내 사진 실험과 달리 3D 좌표를 사진만 보고 추정할 필요는 없었다.[3]

<figure>
  <div class="blog-figure-media" style="overflow-x:auto;overflow-y:hidden;">
    <img src="/images/blog/manyup-grasp.webp" alt="DINOv2 기반 주전자 두 사례에서 양선형 보간과 AnyUp은 미끄러지고 ManyUp은 손잡이로 들어 올린 MuJoCo 시뮬레이션" style="min-width:728px;max-width:none;width:100%;height:auto;" />
  </div>
  <figcaption>논문 그림 16의 첫 두 행과 범례. 오른쪽 초록 테두리는 손잡이로 들어 올린 경우다.[4] 옆으로 밀어 비교할 수 있다. <a href="https://cvlab-kaist.github.io/ManyUp/video/manyup_supplementary.mp4#t=84">공식 영상 1분 24초</a>부터 첫 사례를 볼 수 있다.[1]</figcaption>
</figure>

그림의 두 사례만 보면 차이가 크다. 전체 잡기 실험은 작거나 가느다란 부품이 있는 5개 범주의 물체 117개를 대상으로 했다.[3]
DINOv2 ViT-S/14를 썼을 때 첫 시도 성공률은 양선형 보간과 AnyUp이 각각 48.7%, ManyUp이 53.0%였다.[4]
실물 로봇이 아닌 MuJoCo 시뮬레이션 결과다.[3]

## 실제로 적용할 때 확인할 두 가지

**기존 분류기의 성능**부터 살펴보자. 특징 벡터의 형식이 같아도 값은 달라진다.[3]
ScanNet++ 네 시점에서 대응점을 2픽셀 이내로 찾은 비율은 양선형 보간 10.9%, MVFM과 양선형 보간을 결합한 방법 44.0%, ManyUp 56.4%였다.[3]
반면 원래 DINOv2 특징으로 학습한 선형 분류기를 고정하면 분할 mIoU는 같은 순서로 30.2, 24.5, 28.1이었다.[3]
이미 쓰는 분류기가 있다면 대응점 정확도와 분류 성능을 따로 확인할 이유다.

**전체 처리 시간**도 구분해야 한다. 연구진이 NVIDIA B200에서 DINOv3 ViT-H+/16으로 512×512 사진 64장을 처리해 256×256 특징 지도를 만들 때, ManyUp 단계는 사진당 24.8ms였다.[3]
64장 전체로 보면 업샘플링이 1,590.2ms이고, 그 전에 VGGT-Ω이 좌표를 구하는 데 1,595.7ms, 인코더가 특징을 뽑는 데 344.9ms가 따로 들었다.[3]

공식 데모는 DINOv3와 VGGT-Ω을 별도로 준비해야 한다.[2][8]
공개 저장소에는 추론 코드와 데모가 있고, 학습·평가 코드는 아직 미공개로 표시돼 있다.[2]
코드는 Apache-2.0, 가중치는 비영리용 CC BY-NC 4.0이다.[5][6]

GitHub v1.0과 Hugging Face에서 내려받은 가중치의 SHA-256은 공식 값과 일치했다.[6] 직접 확인한 범위는 배포 파일의 동일성까지다.
성능 수치는 연구진이 논문에 보고한 값이다.[4]

결국 ManyUp이 유용한 장면은 한 사진에서 모호한 경계를 다른 사진이 보완해 줄 때다. 물체가 움직이거나 좌표가 크게 어긋나면 엉뚱한 표면의 특징을 섞을 수 있고, 어느 사진에서도 인코더가 알아보지 못한 개념은 가중평균으로 되살릴 수 없다.[3]

그림 출처: Hyeonseo Yu 외, KAIST AI, <em>ManyUp: Multi-View Any Feature Upsampling</em> (2026).[11]
논문 PDF에서 그림 2·3을 잘라 내고 그림 16은 위 두 행과 범례를 모아 무손실 WebP로 변환했다.[4] 이 글에 실은 세 그림에도 원본과 같은 CC BY-NC-SA 4.0을 적용한다.[10]

## Sources

[1] [KAIST AI · ManyUp 공식 프로젝트와 비교 뷰어](https://cvlab-kaist.github.io/ManyUp)

[2] [ManyUp 공식 저장소와 공개 범위](https://github.com/cvlab-kaist/ManyUp)

[3] [ManyUp 논문 본문 · 방법, 실험과 부록 (arXiv v1)](https://arxiv.org/html/2612.10935v1)

[4] [ManyUp 논문 PDF · 원본 그림과 결과표](https://arxiv.org/pdf/2612.10935v1)

[5] [Hugging Face · ManyUp 가중치와 이용 조건](https://huggingface.co/hdeori/ManyUp)

[6] [공식 v1.0 릴리스 · 추론용 체크포인트](https://github.com/cvlab-kaist/ManyUp/releases/tag/v1.0)

[7] [ManyUp 구현 · 이웃 선택과 어텐션](https://github.com/cvlab-kaist/ManyUp/blob/87806ed87a07943b222232b0b492f04f00ae0124/manyup/model.py)

[8] [공식 데모 · 인코더, 3D 좌표와 출력](https://github.com/cvlab-kaist/ManyUp/blob/87806ed87a07943b222232b0b492f04f00ae0124/demo.py)

[9] [프로젝트의 시점 수별 비교 그래프 원자료](https://raw.githubusercontent.com/cvlab-kaist/ManyUp/c67c0e698726412f193fb275b24a2b8d2cc0546e/static/js/main.js)

[10] [논문 그림 이용 조건 · CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0)

[11] [arXiv v1 · 제출일과 논문 라이선스](https://arxiv.org/abs/2612.10935v1)
