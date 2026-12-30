---
title: "arti - booxTory의 AI 엔진"
projectName: "arti"
tagline: "booxTory의 AI 엔진"
period: "ArtygenSpace / 2024.07 - 2025.07"
periodOrder: 20250704
description: "CES 2025 혁신상을 받은 arti의 AI 기능을 개발한 기록입니다. booxTory의 AI 엔진이 하는 일과, 같은 기술을 기업용으로 묶어 AI바우처에 제안한 네 가지 구성을 정리했습니다."
metrics:
  - "CES 2025 혁신상"
  - "booxTory의 AI 엔진"
  - "AI바우처에 제안한 네 구성"
stack:
  - "LangGraph"
  - "Qdrant"
  - "BGE-M3"
  - "Vision Transformer"
  - "OCR"
  - "RAG"
  - "FastAPI"
  - "NLP"
details:
  - "문서 인식: 책 사진에서 본문을 찾고 읽는 순서를 되돌리는 기능을 직접 개발했습니다. 같은 기술을 여러 언어의 문서를 읽고 교정하는 구성으로 묶어 제안했습니다."
  - "이미지 탐지: 찾을 것을 말로 지정하는 탐지 모델로 책의 본문 자리를 찾았습니다. 같은 기술을 이미지 속 객체를 찾는 구성으로 묶어 제안했습니다."
  - "다국어 음성: 팀과 함께 만든 낭독에서 퀴즈 음성 요청을 나눠 받고 순서대로 다시 모으는 일을 맡았습니다. 글을 여러 언어의 음성으로 바꾸는 구성으로 제안했습니다."
  - "문서 검색: 책과 지난 대화에서 찾아 답하는 독서 챗봇을 직접 개발했습니다. 같은 기술을 문서를 찾아 답하는 구성으로 묶어 제안했습니다."
order: 52
draft: false
---

<section class="project-lead-panel">
  <span class="project-kicker">arti</span>
  <p><strong>arti는 booxTory의 AI 엔진입니다. 같은 기술을 기업용으로 묶어 네 가지 구성으로 AI바우처에 제안했습니다.</strong></p>
  <p>나는 booxTory에서 본문 찾기와 읽는 순서, 배경음과 효과음, 퀴즈 음성 요청 처리, 독서 챗봇을 맡아 AI를 직접 구현하고 배포까지 했습니다. 이 글은 그 기술이 어떤 구성으로 묶였는지 정리합니다.</p>
</section>

## 제품 개요

arti는 CES 2025 혁신상을 받은 ArtygenSpace의 AI 제품입니다. 책 사진을 읽고, 장면에 맞는 소리를 고르고, 질문에 답하는 booxTory의 엔진 역할을 합니다.

booxTory에서 쓴 기술은 책 밖에서도 쓸 수 있습니다. 그래서 문서 인식, 이미지 탐지, 다국어 음성, 문서 검색의 네 가지 구성으로 묶어 AI바우처에 제안했습니다. 네 구성은 서로 다른 모델을 쓰지만 목표는 같습니다. 사용자의 콘텐츠와 문서를 AI가 이해할 수 있는 구조로 바꾸고, 그 결과를 검색과 대화, 음성으로 잇는 것입니다.

<figure class="project-diagram">
  <img src="/images/projects/arti-core-solutions.svg" alt="AI바우처에 제안한 arti의 네 가지 구성과 booxTory에서 쓴 기술">
  <figcaption>AI바우처에 제안한 네 가지 구성. 문서 인식, 이미지 탐지, 다국어 음성, 문서 검색이 booxTory의 어떤 기능과 이어지는지 함께 적었습니다.</figcaption>
</figure>

## AI바우처에 제안한 구성

<div class="project-feature-grid">
  <div class="project-feature-card">
    <h3>문서 인식</h3>
    <p>여러 언어의 문서를 읽고 레이아웃을 살린 채 인식 결과를 교정하고 구조로 정리하는 구성입니다.</p>
  </div>
  <div class="project-feature-card">
    <h3>이미지 탐지</h3>
    <p>자연어 프롬프트로 이미지에서 객체를 찾고, 영역을 나누고 겹친 결과를 정리하는 구성입니다.</p>
  </div>
  <div class="project-feature-card">
    <h3>다국어 음성</h3>
    <p>글을 여러 언어의 음성으로 바꾸는 구성입니다.</p>
  </div>
  <div class="project-feature-card">
    <h3>문서 검색</h3>
    <p>문서에서 질문과 관련된 내용을 찾아 답하는 구성입니다.</p>
  </div>
</div>

## 문서 인식 - 읽고 교정하고 구조로 정리하기

문서 인식은 글자만 뽑는 데서 끝나지 않습니다. 문서 구조를 유지하면서 뒤에 오는 검색이나 대화 기능에서 쓸 수 있는 형태로 정리하는 구성입니다.

booxTory에서는 책 사진 한 장을 멀티모달 LLM에 그대로 주자 한글을 거의 읽지 못하고 없는 내용을 지어냈습니다. 그래서 본문 찾기, 글자 읽기, 틀린 글자 고치기로 단계를 나눴습니다. 나는 본문을 찾고 읽는 순서를 되돌리는 일을 직접 맡았고, 교정은 팀과 함께 만들었습니다.

<div class="project-fact-grid">
  <div class="project-fact">
    <strong>핵심 기술</strong>
    <p>본문 탐지, 레이아웃 분석, NLP 교정</p>
  </div>
  <div class="project-fact">
    <strong>주요 기능</strong>
    <p>다국어 인식, 레이아웃 보존, 텍스트 교정, 구조화</p>
  </div>
</div>

## 이미지 탐지 - 찾을 것을 말로 지정하기

"검은 고양이 찾아줘"처럼 자연어로 요청하면 이미지 안에서 해당 객체를 찾는 구성입니다. 정해진 class label만 찾는 탐지기가 아니라, 찾고 싶은 대상을 말로 지정할 수 있다는 점이 중요했습니다.

booxTory에서는 같은 방식의 탐지 모델로 그림 속 글자를 빼고 본문 자리만 찾았습니다. 찾은 자리를 이미지 한 장으로 합쳐 글자를 한 번만 읽히자, 하나씩 보낼 때 읽히지 않던 글자도 읽혔습니다.

<div class="project-fact-grid">
  <div class="project-fact">
    <strong>핵심 기술</strong>
    <p>멀티모달 Transformer, 프롬프트 기반 객체 탐지</p>
  </div>
  <div class="project-fact">
    <strong>주요 기능</strong>
    <p>자연어 객체 탐지, 영역 분할, 중복 제거</p>
  </div>
</div>

## 다국어 음성 - 글을 여러 언어로 들려주기

글을 여러 언어의 음성으로 바꾸는 구성입니다. booxTory의 낭독 음성 합성은 팀과 함께 만들었고, 나는 퀴즈 음성 요청을 처리하는 일을 맡았습니다.

책 한 권의 퀴즈는 음성 요청 수십 건으로 늘어납니다. 책 단위 요청은 Kafka 소비자가 나눠 받고, 외부 음성 서비스를 한꺼번에 부르는 수는 세마포어로 제한했습니다. 음성은 끝나는 순서가 달라, 모두 끝날 때까지 기다린 뒤 질문과 보기 자리에 맞춰 넣었습니다.

<div class="project-fact-grid">
  <div class="project-fact">
    <strong>핵심 기술</strong>
    <p>음성 합성, Kafka, 호출 수 제한</p>
  </div>
  <div class="project-fact">
    <strong>주요 기능</strong>
    <p>여러 언어의 음성 만들기, 요청 나눠 받기, 순서대로 다시 모으기</p>
  </div>
</div>

## 문서 검색 - 문서에서 찾아 답하기

사용자가 문서에 대해 질문하면 관련된 내용을 찾아 답하는 구성입니다. RAG와 Qdrant를 중심으로 문서 검색을 구성합니다.

booxTory에서는 같은 기술로 독서 챗봇을 직접 개발했습니다. 질문을 내 책 목록, 책의 내용, 지난번 이야기로 나누고, 책 내용은 벡터 검색과 BM25를 섞어 찾습니다. 장면에 맞는 배경음과 효과음을 고르는 일도 같은 검색을 씁니다. 벡터 검색이 후보를 다섯 개로 줄이면 LLM이 그 안에서 고릅니다.

<div class="project-fact-grid">
  <div class="project-fact">
    <strong>핵심 기술</strong>
    <p>RAG, Qdrant, BGE-M3</p>
  </div>
  <div class="project-fact">
    <strong>주요 기능</strong>
    <p>문서 질의응답, 대화 기억, 글과 어울리는 효과음 찾기</p>
  </div>
</div>

## 제안한 구성과 맡은 일

<div class="article-table-wrap">
  <table>
    <thead>
      <tr>
        <th>제안한 구성</th>
        <th>푸는 문제</th>
        <th>booxTory에서 맡은 일</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>문서 인식</td>
        <td>여러 언어의 문서 인식과 교정</td>
        <td>본문 찾기와 읽는 순서 개발. 교정은 팀과 함께</td>
      </tr>
      <tr>
        <td>이미지 탐지</td>
        <td>말로 지정한 객체 찾기</td>
        <td>찾을 것을 말로 지정하는 본문 탐지 개발과 배포</td>
      </tr>
      <tr>
        <td>다국어 음성</td>
        <td>글을 여러 언어의 음성으로 바꾸기</td>
        <td>퀴즈 음성 요청 처리 개발. 음성 합성은 팀과 함께</td>
      </tr>
      <tr>
        <td>문서 검색</td>
        <td>문서에서 찾아 답하기</td>
        <td>독서 챗봇, 배경음과 효과음 검색 개발</td>
      </tr>
    </tbody>
  </table>
</div>

## 결과

arti는 CES 2025 혁신상을 받았습니다. 나는 booxTory에서 본문 찾기, 소리 고르기, 음성 요청 처리, 독서 챗봇을 개발하고 배포했고, 같은 기술은 기업이 쓸 수 있는 네 가지 구성으로 묶여 AI바우처에 제안됐습니다.

모델 하나로 끝나는 기능은 없었습니다. 사용자 입력, 데이터 구조, 검색 방식, 후처리, API 경계를 함께 맞춰야 했습니다. 책에서 푼 문제를 문서와 이미지, 음성에도 쓸 수 있는 형태로 나눠 본 경험입니다.
