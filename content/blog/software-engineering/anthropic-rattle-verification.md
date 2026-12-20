---
title: "Anthropic Rattle: ‘1.5배 빠른 zlib’은 무엇을 증명했나"
date: "2026-12-20T16:16:34"
description: "압축한 ‘서울’과 ‘부산’을 이어 붙인 28바이트로 Rattle이 검증한 계약을 읽고, 입력 크기에 따라 속도 우위가 뒤집히는 이유를 살펴본다."
author: "Sangmin Lee"
category: "software-engineering"
tags:
  - Anthropic
  - Rattle
  - Formal Verification
  - zlib
draft: false
---

‘서울’과 ‘부산’을 각각 압축한 뒤 이어 붙였다. 압축 해제 함수가 ‘서울’만 돌려주면 버그일까?
Python의 스트림 API라면 정상이다.[8]
반면 Anthropic의 Rattle 예제는 같은 입력을 하나의 zlib 스트림으로 인정하지 않는다.[6]

CHOI가 Threads에서 소개한 Rattle은 AI가 작성한 코드의 정확성을 검증하기 위해 Anthropic이 공개한 실험적 프로그래밍 언어다.[1][2]
‘검증을 마친 zlib이 1.5배 빠르다’는 소개에는 서로 다른 두 주장이 들어 있다.[1][2]
<strong>함수가 계약을 지키는지는 증명했고, 얼마나 빠른지는 실험으로 쟀다.</strong>[4][10]

## ‘서울’ 뒤에 ‘부산’을 붙이면

Python 3.11.14와 zlib 1.2.12로 두 단어를 UTF-8로 인코딩한 뒤 각각 압축했다. 결과는 각 14바이트였다.
두 덩어리를 이어 한 번에 넘기자 첫 번째 호출은 ‘서울’을 돌려줬고, `unused_data`에 남은 14바이트를 다시 풀자 ‘부산’이 나왔다.[8]

```python
import zlib as z

a = z.compress('서울'.encode())
b = z.compress('부산'.encode())
d = z.decompressobj()
first = d.decompress(a + b)
print(first.decode())
rest = d.unused_data
city = z.decompress(rest)
print(len(rest), city.decode())
```

RFC 1950에 따르면 끝의 검사값인 Adler-32 뒤에 오는 데이터는 그 zlib 스트림에 속하지 않는다.[7]
Python은 그 부분을 호출자에게 남긴다.[8]
Rattle 예제는 버퍼 전체가 정확히 한 스트림이어야 한다고 정했다.[5][6]

<figure style="margin:1.8rem 0;">
  <div class="blog-figure-media" style="min-width:0;width:100%;max-width:100%;">
    <img src="/images/blog/anthropic-rattle-verification-boundary.webp" alt="서울과 부산을 따로 압축한 14바이트씩을 이으면 Python은 뒤의 14바이트를 남기지만 Rattle의 참조 디코더는 전체를 거부한다." style="display:block;width:100%;max-width:100%;min-width:0;height:auto;" loading="lazy" />
  </div>
  <figcaption>같은 28바이트를 읽어도 첫 스트림만 꺼내는 함수와 버퍼 전체를 검사하는 함수의 답은 다르다.[5][6][8]</figcaption>
</figure>

차이는 코드를 한 줄만 읽어도 드러난다. Rattle의 참조 디코더는 압축 본문을 다 읽은 뒤 <strong>남은 데이터 전체</strong>가 4바이트 검사값과 같은지 확인한다.[6]
Python으로 헤더를 건너뛰고 첫 압축 본문만 풀어 보니, 검사값 4바이트와 ‘부산’ 스트림 14바이트가 남았다. 남은 18바이트는 Rattle의 4바이트 조건을 만족하지 않는다.[5][6]

실제 해제 함수도 남은 부분을 통째로 비교한다.[5]
저장소의 비교 테스트에는 정상 스트림 뒤에 문자 `x` 하나만 붙여도 거부해야 한다는 사례가 있다.[9]
여기서 직접 실행한 것은 Python 예제이며, Rattle 쪽 판정은 공개된 코드와 테스트에서 확인했다.

## AI가 구현을 바꿔도 지켜야 하는 약속

Rattle은 Rust와 문법이 닮았지만 함수 선언에 수학적인 계약을 적을 수 있다.[2]
`requires`에는 호출자가 충족해야 할 조건을, `ensures`에는 함수가 돌려줄 결과의 조건을 쓴다.[3]
벡터에서 원소를 읽는 `at`은 호출하는 쪽에서 인덱스가 벡터 길이보다 작음을 증명하므로 실행 중에는 범위를 검사하지 않는다.[2]

zlib 예제의 기준은 약 500줄짜리 느린 참조 디코더다.[4]
압축 함수는 이 디코더로 다시 풀면 원본이 나와야 하고, 해제 함수는 다음 세 가지 반환 조건을 지켜야 한다.[4][5]

<table style="width:100%;min-width:0;table-layout:fixed;font-size:clamp(13px,3.45vw,15px);">
<thead><tr><th style="min-width:0;padding:10px 8px;line-height:1.55;word-break:keep-all;overflow-wrap:anywhere;text-align:left;width:32%;font-weight:700;">반환값</th><th style="min-width:0;padding:10px 8px;line-height:1.55;word-break:keep-all;overflow-wrap:anywhere;text-align:left;">계약이 보장하는 내용</th></tr></thead>
<tbody><tr><td style="min-width:0;padding:10px 8px;line-height:1.55;word-break:keep-all;overflow-wrap:anywhere;text-align:left;width:32%;font-weight:700;">Ok n</td><td style="min-width:0;padding:10px 8px;line-height:1.55;word-break:keep-all;overflow-wrap:anywhere;text-align:left;">앞의 n바이트가 참조 디코더의 결과와 같다.</td></tr>
<tr><td style="min-width:0;padding:10px 8px;line-height:1.55;word-break:keep-all;overflow-wrap:anywhere;text-align:left;width:32%;font-weight:700;">Invalid</td><td style="min-width:0;padding:10px 8px;line-height:1.55;word-break:keep-all;overflow-wrap:anywhere;text-align:left;">참조 디코더도 이 입력을 거부한다.</td></tr>
<tr><td style="min-width:0;padding:10px 8px;line-height:1.55;word-break:keep-all;overflow-wrap:anywhere;text-align:left;width:32%;font-weight:700;">TooSmall</td><td style="min-width:0;padding:10px 8px;line-height:1.55;word-break:keep-all;overflow-wrap:anywhere;text-align:left;">참조 디코더가 성공한다면 결과가 버퍼보다 크다.</td></tr>
</tbody>
</table>

주의할 것은 `TooSmall`이다. 이 조건은 <strong>입력이 유효하다면</strong> 공간이 모자란다는 뜻이다.[5]
잘못된 입력에도 이 오류를 허용하므로, 버퍼를 키우면 반드시 성공한다는 의미는 아니다.[4]

연구진은 같은 계약을 만족하는 구현을 세 가지 만들었다. Lean의 lean-zip 알고리즘을 옮긴 버전, 더 빠른 알고리즘을 쓴 버전, 여기에 직접 쓴 어셈블리 코드를 더한 버전이다.[4]
참조 디코더는 기호를 하나씩 읽지만 빠른 구현은 조회표에서 한 번에 두 바이트를 꺼낼 수 있다.[4]
따라서 조회표의 항목마다 참조 디코더와 같은 수의 비트를 소비하고 같은 바이트를 출력한다는 것을 보인다.[4]

반대로 압축할 때는 어느 반복 구간을 고르는 게 가장 이득인지까지 증명하지 않는다.[4]
선택한 구간이 실제 입력과 일치해야만 내보낼 수 있게 했기 때문에, 선택이 나쁘면 압축률은 떨어져도 복원할 내용은 바뀌지 않는다.[4]

## 1.56배가 0.36배로 바뀌는 조건

Anthropic이 비교한 상대는 예비 실험에서 가장 빨랐던 미검증 라이브러리인 libdeflate다.[2]
AMD EPYC 9R45에서 예열한 프로세스로 평가용 파일 42개를 통째로 풀었을 때, zlib 형식의 해제 처리량은 libdeflate 대비 `rattle-faster`가 1.51배, `rattle-assembly`가 1.56배였다.[10]

<figure style="margin:1.8rem 0;">
  <div class="blog-figure-media" style="min-width:0;width:100%;max-width:100%;">
    <img src="/images/blog/anthropic-rattle-verification-speed.webp" alt="AMD에서 libdeflate 대비 rattle-assembly의 zlib 해제 속도는 예열과 새 프로세스 순으로 전체 파일 1.56배와 1.31배, 32 KiB 1.45배와 0.78배, 4 KiB 1.01배와 0.36배다." style="display:block;width:100%;max-width:100%;min-width:0;height:auto;" loading="lazy" />
  </div>
  <figcaption>Anthropic의 예비 결과에서 zlib 형식만 골라 다시 그렸다. 1배 기준선보다 짧으면 libdeflate가 더 빠르다.[10]</figcaption>
</figure>

새 프로세스가 4 KiB 조각 하나를 풀 때 `rattle-assembly`의 처리량은 libdeflate의 0.36배에 그쳤다.[10]
같은 크기를 예열 후에 풀면 1.01배로 사실상 비슷했다.[10]
연구진이 보고한 반복 간 변동 폭도 약 ±5%다.[10]
새 프로세스의 시작 시간 자체는 재지 않았지만, 출력 버퍼의 메모리 페이지를 처음 건드리는 비용은 포함했다.[10]

비교에 쓰인 C 프로그램은 측정 전에 빈 입력으로 라이브러리를 호출하고 내부 상태를 재사용하지만, Rattle 함수는 호출마다 상태를 할당한다.[10]
반대로 연구진은 AMD Zen 5에 맞춰 Rattle을 조정했고, 평가 파일 대부분을 미리 측정한 뒤 출력 버퍼를 호출자가 할당하도록 바꿨다고 밝혔다.[10]
이 수치만으로 어느 한 요인이 얼마나 영향을 줬는지는 알 수 없다.

일부 파일만 골라 재현한다면 예열 목록도 살펴봐야 한다.[19]
측정 코드는 다른 묶음에서 12 MiB 미만인 파일만 골라 예열하므로, 큰 파일만 남기면 예열 목록이 빌 수 있다.[20]
이 조건을 지적한 이슈 작성자는 기본 전체 실험의 수치를 문제 삼지는 않았다.[19]

## 공식 그래프에서는 왜 1.59배일까

공식 그래프에 적힌 두 Rattle 구현의 해제 속도는 각각 1,880 MiB/s이고 libdeflate는 1,179 MiB/s다.[11]
표시값을 나누면 약 1.59배가 나오지만 앞서 살펴본 zlib 배율과는 측정 대상도 집계 방법도 다르다.[10][12]

그래프는 헤더와 검사값을 뺀 <strong>원시 DEFLATE</strong>를 측정한다.[4][11]
측정 프로그램도 zlib 형식이면 `zip::decompress`를, 원시 형식이면 `inflate`를 호출한다.[13]
집계 코드에서 그래프의 속도는 입력별 반복 측정 중앙값의 기하평균이고, 상대 배율은 같은 다운로드에서 나온 파일들을 한 그룹으로 묶어 계산한다.[12]

두 구현의 이름만 보고 해제 속도를 AVX-512 덕분으로 해석하기도 어렵다.
두 소스에서 `inflate` 함수는 똑같이 `inflate::inflate(input, out)`을 호출한다.[14][15]
이 두 파일에서 AVX-512 사용을 선택하는 곳은 반대 방향인 압축 함수 `deflate`다.[14][15]

## 리눅스가 부팅돼도 남는 질문

컴파일러는 함수의 계약을 바탕으로 증명해야 할 조건을 뽑는다.[3]
일부는 참조의 유효성을 검사하는 과정에서 해결하고, 나머지는 증명 자동화 도구나 직접 작성한 증명으로 처리한다.[3]
이 증명을 검사하는 도구가 AnTT다.[2][3]

증명의 대상은 소스 코드 자체가 아니라 컴파일러가 만든 중간 표현인 MIR이다.[2]
외부 코드가 없는 프로그램이라면 컴파일러 백엔드가 이 보장을 x86 실행 파일까지 이어 준다.[3]
반면 소스를 MIR로 옮기는 프런트엔드가 개발자의 의도대로 해석했는지, 검사기와 머신 모델이 정확한지는 신뢰해야 한다.[16]
연구진은 백엔드 소스를 검증했지만 컴파일러 실행 파일 자체는 검증하지 않았다.[3][16]

연구진은 x86 모델에서 프로세서 네 개로 Linux 7.0을 부팅했다.[17]
셸 프롬프트가 뜬 시점은 약 5분, 명령 실행까지 마친 시점은 약 9분이다.[17]
이 실험은 모델에서 셸까지 도달할 수 있음을 보여준다. 리눅스의 정확성이나 모델과 실제 하드웨어의 일치까지 증명하지는 않는다.[16][18]

현재 공개본은 유지보수하지 않는 연구 프리뷰로, Anthropic은 운영 환경에 쓰지 말라고 명시한다.[2]
빠른 반복 작업을 위해 `--unproved`로 빌드하면 증명 과정이 생략되고 정확성 보장도 사라진다.[3]

공식 도구와 벤치마크는 x86-64 Linux를 요구한다.[3][10]
이번에는 macOS에서 공개 코드와 측정표를 대조하고 Python 예제만 실행했다. Rattle 빌드와 증명 검사, 처리량 실험은 재현하지 않았다.

AI에 이 함수의 최적화를 맡긴다면 먼저 리뷰할 문장은 “압축을 정확히 풀어라”가 아니다. “첫 스트림 뒤에 남은 바이트를 돌려줄 것인가, 입력 전체를 거부할 것인가”다.
‘부산’도 다음 메시지로 읽어야 하는 서비스라면, 단일 스트림만 받는다는 계약을 완벽하게 증명해도 그 서비스가 원하는 답은 나오지 않는다.

## Sources

[1] [CHOI · Rattle 공개 소식과 성능 비교를 소개한 Threads 원문](https://www.threads.com/@choi.openai/post/DhJ_rXRI83_)

[2] [Anthropic · Rattle 연구 프리뷰와 설계 목표](https://github.com/anthropics/rattle)

[3] [Anthropic · Rattle 언어와 컴파일러의 검증 절차](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/README.md)

[4] [Anthropic · zlib 예제의 명세와 세 가지 구현](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/examples/zlib/README.md)

[5] [Anthropic · 버퍼 단위 압축과 해제 함수의 계약](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/examples/zlib/zip/src/lib.rt)

[6] [Anthropic · 참조 디코더가 스트림 끝을 판정하는 코드](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/examples/zlib/format/src/zlib.rt)

[7] [RFC 1950 §2.2 · zlib 스트림의 끝과 Adler-32](https://www.rfc-editor.org/rfc/rfc1950.txt)

[8] [Python · zlib의 스트림 해제와 unused_data](https://docs.python.org/3/library/zlib.html)

[9] [Anthropic · 후행 바이트를 붙인 비교 테스트](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/examples/zlib/tests/against_zlib.js)

[10] [Anthropic · 압축 실험 조건과 환경별 예비 결과](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/examples/zlib/benchmark/README.md)

[11] [Anthropic · 원시 DEFLATE 해제 처리량 원본 그래프](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/examples/zlib/plots/decompression.svg)

[12] [Anthropic · 입력별 속도와 기하평균 집계 코드](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/examples/zlib/benchmark/report.js)

[13] [Anthropic · 측정 형식에 따른 함수 선택](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/examples/zlib/benchmark/drivers/rattle/src/main.rt)

[14] [Anthropic · assembly 구현의 압축·해제 진입점](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/examples/zlib/variants/assembly/src/lib.rt)

[15] [Anthropic · faster 구현의 압축·해제 진입점](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/examples/zlib/variants/faster/src/lib.rt)

[16] [Anthropic · 검증이 보장하는 범위와 신뢰 가정](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)

[17] [Anthropic · Linux 부팅 실험의 프롬프트와 세션 종료 시점](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/x86-model/x86-examples/linux/README.md)

[18] [Anthropic · x86 모델에서 실행한 예제와 도달 가능성](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/x86-model/x86-examples/README.md)

[19] [GitHub 이슈 159 · 파일을 골라 측정할 때의 예열 조건](https://github.com/anthropics/rattle/issues/159)

[20] [Anthropic · 배치별 예열 파일 선택 코드](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/examples/zlib/benchmark/time-batch.js)
