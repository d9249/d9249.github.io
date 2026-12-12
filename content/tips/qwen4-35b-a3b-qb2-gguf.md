---
title: "Qwen4-35B-A3B QB2 GGUF: 16GB 그래픽카드로 돌리려면 RAM은 얼마나 필요할까?"
date: "2026-12-13T04:01:35"
description: "BaireDon의 NVFP4와 Mixed 중 하나를 고르고, 필요한 GGUF만 내려받아 llama.cpp로 실행하는 방법. 공개 로그로 초당 토큰 수와 답변 생성 시간의 차이도 짚어 본다."
author: "Sangmin Lee"
repository: "BaireDon/Qwen4-35B-A3B-QB2-GGUF"
sourceUrl: "https://huggingface.co/BaireDon/Qwen4-35B-A3B-QB2-GGUF"
status: "Community GGUF"
license: "Apache-2.0"
platforms:
  - "macos-linux"
  - "winos"
tags:
  - "Qwen4"
  - "GGUF"
  - "llama.cpp"
  - "Local LLM"
highlights:
  - "VRAM 16GB일 때 배포자가 권장하는 시스템 RAM은 48GB 이상이다."
  - "NVFP4 본체 두 파일은 34.80GB, MTP와 이미지 모듈까지 받으면 35.94GB다."
  - "같은 한국어 질문에서 초당 토큰 수가 늘어도 생성 시간이 길어진 이유를 로그로 확인한다."
draft: false
---

BaireDon은 **VRAM 16GB에 시스템 RAM 48GB 이상**을 권장한다.[1]
그래픽카드의 VRAM이 24GB라면 권장 RAM은 32GB다.[1]

배포자가 사용한 PolyStrata는 임베딩 테이블을 시스템 RAM에 두고, VRAM에 담지 못한 전문가(expert) 모듈의 연산은 CPU에 맡긴다.[1]
그래서 ‘16GB에서 실행’이라는 설명을 통합 메모리 16GB인 Mac에도 그대로 적용할 수는 없다.

## QB2는 2비트라는 뜻이 아니다

이 GGUF는 BaireDon이 Qwen4-35B-A3B의 가중치를 양자화한 커뮤니티 배포판이다.[2]
**QB2**는 제작자가 쓰는 비공개 양자화 도구 이름이고, NVFP4로 저장한 전문가 가중치는 가중치당 4.5비트다.[1]
원본과 배포판에 표시된 라이선스는 모두 Apache 2.0이다.[1][3]

Qwen은 언어 모델의 파라미터 35B 중 토큰마다 3B가 활성화된다고 설명한다.[3]
n-gram 임베딩 20B와 여러 토큰을 미리 예측하는 MTP 모듈 2B는 별도다.[3]

이 배포판에서 두 번째 GGUF는 약 14.08GB짜리 임베딩 테이블이다.[1]
두 버전의 두 번째 파일에서 헤더를 직접 읽어 보니 `per_layer_token_embd.weight`라는 텐서 하나가 들어 있었다.[13]

## NVFP4와 Mixed 중 하나 고르기

속도와 저장 공간이 우선이면 **NVFP4**, 원본과 더 비슷한 토큰 분포를 원하면 **Mixed**가 유리했다.[1]
NVFP4는 40개 층의 전문가 가중치를 모두 NVFP4로 저장한다.[1]
Mixed는 그중 양자화에 민감한 9개 층에만 Q5_K를 쓴다.[1]

용량은 분할 파일 두 개의 합으로, MTP와 이미지 모듈은 제외했다.[13]
속도는 RTX 5060 Ti 16GB에서 PolyStrata의 MTP와 `doorbell`을 함께 켠 결과다.[7][8]
KL 발산은 별도의 실사용 텍스트로 측정한 값이다.[7][15]

<table style="table-layout:fixed;width:100%;min-width:0;font-size:14px;font-variant-numeric:tabular-nums;text-align:center;">
  <thead>
    <tr><th scope="col" style="min-width:0;padding:9px 3px;">항목</th><th scope="col" style="min-width:0;padding:9px 3px;">NVFP4</th><th scope="col" style="min-width:0;padding:9px 3px;">Mixed</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" style="min-width:0;padding:9px 3px;">본체 용량</th><td style="min-width:0;padding:9px 3px;">34.80 GB</td><td style="min-width:0;padding:9px 3px;">35.74 GB</td></tr>
    <tr><th scope="row" style="min-width:0;padding:9px 3px;">초당 토큰</th><td style="min-width:0;padding:9px 3px;">166</td><td style="min-width:0;padding:9px 3px;">162</td></tr>
    <tr><th scope="row" style="min-width:0;padding:9px 3px;">KL 발산</th><td style="min-width:0;padding:9px 3px;">0.080</td><td style="min-width:0;padding:9px 3px;">0.073</td></tr>
  </tbody>
</table>

KL 발산은 원본 BF16 모델과 다음 토큰의 확률 분포가 얼마나 다른지 나타내며, 낮을수록 원본에 가깝다.[1]
가장 유력한 다음 토큰이 원본과 일치한 비율은 NVFP4가 87.0%, Mixed가 87.4%였다.[15]
이 수치는 **문제 정답률이 아니다**.[1] 한국어 요약이 목적이라면 자주 쓰는 문서에서 숫자나 고유명사가 빠지는지 따로 확인하자.

## 필요한 파일만 내려받기

저장소에는 두 가지 GGUF 외에 Basalt용 파일까지 들어 있다.[1][4]
확인한 리비전의 전체 파일을 합하면 약 109.43GB지만, NVFP4에 MTP와 이미지 입력까지 더한 구성은 **4개 파일, 약 35.94GB**다.[13]

Hugging Face의 `hf download`는 `--include`로 파일을 고르고 `--dry-run`으로 내려받을 목록과 용량을 미리 보여 준다.[5]
아래 Bash 명령은 `huggingface_hub` 1.33.0의 `hf`로 확인했다. 구버전에서 `--dry-run`이 보이지 않으면 [공식 CLI 설치 안내](https://huggingface.co/docs/huggingface_hub/en/guides/cli)를 참고하자.[5]

```bash
repo=BaireDon/Qwen4-35B-A3B-QB2-GGUF
rev=dc23a93503309317b84fbcd476a6d572bd456dad
hf download "$repo" --revision "$rev" \
  --include 'QB2-NVFP4/*.gguf' \
  --include 'MTP/*.gguf' \
  --include 'mmproj-Q8_0.gguf' \
  --local-dir Qwen4-QB2 --dry-run
```

텍스트만 쓰고 MTP도 끈다면 `--include` 세 줄 중 첫 줄만 남겨 NVFP4 폴더의 두 파일만 받으면 된다.[5][13]
Mixed를 쓰려면 모든 예시에서 `QB2-NVFP4`를 `QB2-Mixed`로 바꾼다.[13]
목록과 용량이 맞으면 마지막의 `--dry-run`만 빼고 다시 실행한다.[5]

- **본체**: 같은 폴더의 `00001`과 `00002`를 한 쌍으로 보관한다.[11] NVFP4와 Mixed의 두 번째 파일은 크기가 같아도 분할 헤더가 다르다.[1]
- **MTP**: 두 버전이 같은 초안 모델을 공유하며 본체에 내장되지 않아 별도로 지정해야 한다.[1]
- **이미지**: `mmproj-Q8_0.gguf`는 이미지 입력에 쓰는 비전 인코더와 프로젝터다.[1]

## llama.cpp로 먼저 텍스트만 확인하기

Qwen4를 지원하는 `llama.cpp` 빌드의 `llama-server`를 준비한다.[6][12]
[공식 설치 안내](https://github.com/ggml-org/llama.cpp/blob/master/docs/install.md)에는 Windows, Linux, macOS용 설치 방법이 있다.[10]
두 파일을 같은 폴더에 두면 첫 파일의 경로만 지정해도 `llama.cpp`가 다음 파일을 찾는다.[11]

```bash
cd Qwen4-QB2
model=Qwen4-35B-A3B-QB2-NVFP4
llama-server \
  -m "QB2-NVFP4/$model-00001-of-00002.gguf" \
  --host 127.0.0.1 --port 8080 \
  -c 4096 -np 1
```

이 예시는 로컬 주소에 서버를 열고 문맥 길이는 4,096토큰, 동시 처리 슬롯은 하나로 설정한다.[6]
다른 터미널에서 `curl -i http://127.0.0.1:8080/health`로 상태를 확인한다.[6]
모델을 읽는 동안은 HTTP 503, 준비가 끝나면 HTTP 200과 `{"status":"ok"}`가 돌아온다.[6]

이미지와 MTP도 시험하려면 서버를 종료한 뒤 같은 터미널에서 아래처럼 실행한다.[1][6]
이미지가 필요 없다면 `--mmproj` 줄만 빼면 된다.[6]

```bash
model=Qwen4-35B-A3B-QB2-NVFP4
llama-server \
  -m "QB2-NVFP4/$model-00001-of-00002.gguf" \
  --host 127.0.0.1 --port 8080 -c 4096 -np 1 \
  --mmproj mmproj-Q8_0.gguf \
  --spec-type draft-mtp \
  --spec-draft-model MTP/mtp-Qwen4-35B-A3B-QB2-4Q.gguf
```

## 초당 166토큰은 어떤 조건에서 나왔을까?

이 수치는 위의 `llama-server` 명령이 아니라 PolyStrata의 `qwen4-up` 브랜치에서 나왔다.[1]
배포자는 사고 모드를 켜고 매번 확률이 가장 높은 토큰을 고르는 방식으로 측정했다.[1]
RTX 5060 Ti 16GB와 Ryzen 9 9950X를 쓴 Windows PC에서 수학·코딩·추론 입력에 답을 생성했다.[1][7]
세 분야에서 512·1,024·2,048토큰씩 10회 생성했다.[8]
모델과 설정 조합마다 답변이 90개다.[7][8]

공개 로그에서 NVFP4의 총 생성 토큰 수를 총 디코딩 시간으로 나눠 보니 MTP를 끄면 초당 97개, 켜면 150개였다.[8]
GPU가 전문가를 직접 배정하는 `doorbell`까지 켰을 때 **초당 166개**가 나왔다.[1][8]

<figure>
  <div class="blog-figure-media" style="overflow-x:auto;overflow-y:hidden;">
    <img src="/images/tips/qwen4-35b-a3b-qb2-gguf-speed.png" alt="수학, 코딩, 추론에서 MTP를 끈 경우와 켠 경우, doorbell까지 켠 경우의 초당 생성 토큰 수 비교" style="min-width:728px;max-width:none;width:100%;height:auto;" />
  </div>
  <figcaption>배포자의 분야별 측정치. NVFP4의 코딩 속도는 설정에 따라 초당 96개, 149개, 165개로 달라졌다.[1][8] 좁은 화면에서는 좌우로 밀거나 눌러 확대할 수 있다.</figcaption>
</figure>

한국어 대화 실험에서는 나비에–스토크스 방정식에 관한 질문을 세 번 반복했다.[7][14]
출력 어휘를 한국어·영어·러시아어로 제한한 뒤 확률에 따라 토큰을 뽑았다.[1][14]
이 조건에서 NVFP4는 초당 146.5토큰을 생성했다.[14]

<figure>
  <div class="blog-figure-media" style="overflow-x:auto;overflow-y:hidden;">
    <img src="/images/tips/qwen4-35b-a3b-qb2-gguf-chat.png" alt="한국어 질문 하나에 대한 세 번의 생성 속도. GSQ IQ3_XXS 165.4, QB2-NVFP4 146.5, UD-Q4_K_M 119.2토큰 매초" style="min-width:590px;max-width:none;width:100%;height:auto;" />
  </div>
  <figcaption>점은 개별 응답, 막대는 세 응답을 합친 속도다. Mixed는 이 비교에 포함되지 않았다.[1][14] 모바일에서는 좌우로 밀어 보거나 눌러 확대할 수 있다.</figcaption>
</figure>

### 더 빠른데 왜 더 오래 걸렸을까?

배포자는 RTX 3090 24GB에서 `llama-server` 빌드 12966으로 NVFP4도 시험했다.[9]
같은 한국어 질문에 MTP를 끄고 켜서 한 번씩 답했다.[7] 아래 시간은 프롬프트 처리 시간을 뺀 생성 시간이다.[9]

- **MTP 끔**: 3,545토큰을 29.9초에 생성했다(초당 118.5토큰).[9]
- **MTP 켬**: 4,604토큰을 32.9초에 생성했다(초당 139.8토큰).[9]

MTP를 켰을 때 초당 처리량은 늘었지만 답변도 길어져 생성 시간은 오히려 늘었다.[9]
내 PC에서 비교할 때도 초당 토큰 수와 함께 **생성한 토큰 수와 완료 시간**을 기록하자.

이 글에서는 파일 목록과 GGUF 헤더를 확인하고 배포자가 공개한 로그를 다시 계산했다. 모델 전체를 내려받아 추론 속도를 독립적으로 측정하지는 않았다.

## Sources

[1] [BaireDon 모델 카드와 실행 예시](https://huggingface.co/BaireDon/Qwen4-35B-A3B-QB2-GGUF)

[2] [Hugging Face 배포판 메타데이터](https://huggingface.co/api/models/BaireDon/Qwen4-35B-A3B-QB2-GGUF)

[3] [Qwen 공식 모델 카드와 파라미터 구성](https://huggingface.co/Qwen/Qwen4-35B-A3B)

[4] [QB2 고정 리비전의 파일 목록](https://huggingface.co/BaireDon/Qwen4-35B-A3B-QB2-GGUF/tree/dc23a93503309317b84fbcd476a6d572bd456dad)

[5] [Hugging Face CLI 설치와 선택 다운로드](https://huggingface.co/docs/huggingface_hub/en/guides/cli)

[6] [llama-server 실행 옵션과 상태 확인](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)

[7] [배포자가 공개한 실험 조건과 측정 방식](https://huggingface.co/BaireDon/Qwen4-35B-A3B-QB2-GGUF/blob/dc23a93503309317b84fbcd476a6d572bd456dad/bench/README.md)

[8] [PolyStrata 속도 측정 원본 JSONL](https://huggingface.co/BaireDon/Qwen4-35B-A3B-QB2-GGUF/blob/dc23a93503309317b84fbcd476a6d572bd456dad/bench/polystrata/benchmark-greedy-5060-90answers.jsonl)

[9] [RTX 3090의 llama.cpp 측정 원본](https://huggingface.co/BaireDon/Qwen4-35B-A3B-QB2-GGUF/blob/dc23a93503309317b84fbcd476a6d572bd456dad/bench/llamacpp/chat-ko-qb2-nvfp4-3090-mtp-off-on.json)

[10] [운영체제별 llama.cpp 설치 안내](https://github.com/ggml-org/llama.cpp/blob/master/docs/install.md)

[11] [llama.cpp 분할 GGUF 로딩 코드](https://github.com/ggml-org/llama.cpp/blob/master/src/llama-model-loader.cpp)

[12] [Hugging Face의 Qwen4 로컬 실행 안내](https://huggingface.co/blog/qwen4)

[13] [파일별 바이트 수와 분할 파일 목록](https://huggingface.co/api/models/BaireDon/Qwen4-35B-A3B-QB2-GGUF/tree/dc23a93503309317b84fbcd476a6d572bd456dad?recursive=true)

[14] [한국어 한 문항의 샘플링 기록](https://huggingface.co/BaireDon/Qwen4-35B-A3B-QB2-GGUF/blob/dc23a93503309317b84fbcd476a6d572bd456dad/bench/polystrata/chat-ko-3models-limit-sampled.json)

[15] [BF16 대비 토큰 분포 평가 원본](https://huggingface.co/BaireDon/Qwen4-35B-A3B-QB2-GGUF/tree/dc23a93503309317b84fbcd476a6d572bd456dad/bench/quality/real-use)
