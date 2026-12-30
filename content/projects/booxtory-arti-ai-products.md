---
title: "booxTory / arti - ArtygenSpace AI 제품 개발 포트폴리오"
projectName: "ArtygenSpace"
tagline: "booxTory / arti 제품 개발 포트폴리오"
period: "ArtygenSpace / 2024.07 - 2025.07"
periodOrder: 20250706
description: "ArtygenSpace에서 1년간 진행한 두 개의 핵심 프로젝트, booxTory와 arti의 AI 개발 경험을 정리한 포트폴리오 허브입니다. booxTory는 웅진씽크빅과 공동 개발한 독서 AI 제품이고, arti는 booxTory의 AI 엔진입니다."
metrics:
  - "2 Product Projects"
  - "booxTory Best of Innovation"
  - "arti CES 2025 혁신상"
stack:
  - "Python"
  - "FastAPI"
  - "LangGraph"
  - "Qdrant"
  - "Computer Vision"
  - "OCR"
  - "RAG"
details:
  - "ArtygenSpace 1년간 booxTory·arti 두 제품의 AI를 개발했습니다. 두 제품은 CES 2025에서 상을 받았습니다(booxTory Best of Innovation, arti 혁신상)."
  - "booxTory에서 본문 찾기와 읽는 순서, 배경음과 효과음, 퀴즈 음성 요청 처리, 독서 챗봇을 맡아 AI를 직접 구현하고 배포까지 했습니다."
  - "arti는 booxTory의 AI 엔진입니다. 같은 기술을 문서 인식, 이미지 탐지, 다국어 음성, 문서 검색의 네 가지 구성으로 묶어 AI바우처에 제안했습니다."
order: 50
draft: false
---

<section class="project-lead-panel">
  <span class="project-kicker">Product Portfolio</span>
  <p><strong>ArtygenSpace에서 진행한 프로젝트는 크게 booxTory와 arti 두 가지입니다.</strong></p>
  <p>booxTory는 웅진씽크빅과 공동 개발한 독서 AI 제품입니다. 본문 찾기와 읽는 순서, 배경음과 효과음, 퀴즈 음성 요청 처리, 독서 챗봇을 맡아 AI를 직접 구현하고 배포까지 했습니다. arti는 booxTory의 AI 엔진이고, 같은 기술을 기업용으로 묶은 네 가지 구성을 AI바우처에 제안했습니다.</p>
</section>

## 두 개의 프로젝트

ArtygenSpace에서 진행한 일은 `booxTory`와 `arti` 두 프로젝트로 정리할 수 있습니다. 기술 이름을 먼저 나열하면 OCR, RAG, 벡터 검색, 모델 서빙, TTS, 이미지 생성처럼 흩어져 보이지만, 실제 업무는 두 제품을 중심으로 진행되었습니다.

booxTory는 책을 읽는 사용자를 위한 AI 독서 경험 프로젝트입니다. 책 페이지에서 본문을 찾아 읽는 순서를 되돌리고, 사용자별 문서를 분리해 질문에 답하고, 장면에 맞는 소리를 골랐습니다. 퀴즈, 교정, 번역, 낭독 음성 합성은 팀과 함께 만들었습니다.

arti는 booxTory의 AI 엔진입니다. 같은 기술을 기업에서도 쓸 수 있도록 문서 인식, 이미지 탐지, 다국어 음성, 문서 검색의 네 가지 구성으로 묶어 AI바우처에 제안했습니다.

<div class="project-fact-grid">
  <div class="project-fact">
    <strong>booxTory</strong>
    <p>본문 찾기와 읽는 순서, 배경음과 효과음, 퀴즈 음성 요청 처리, 독서 챗봇을 직접 구현했습니다.</p>
  </div>
  <div class="project-fact">
    <strong>arti</strong>
    <p>booxTory의 AI 엔진입니다. 같은 기술을 문서, 이미지, 음성, 검색의 네 가지 구성으로 묶어 AI바우처에 제안했습니다.</p>
  </div>
  <div class="project-fact">
    <strong>구현과 배포</strong>
    <p>모델 실험을 API, 비동기 작업, vector DB, OCR pipeline으로 옮기고 모델 서버 배포까지 맡았습니다.</p>
  </div>
</div>

<figure class="project-diagram">
  <img src="/images/projects/artygenspace-product-map.svg" alt="booxTory and arti product portfolio map">
  <figcaption>ArtygenSpace 프로젝트 구조. booxTory와 arti 두 프로젝트를 기준으로 핵심 기술 범위를 나눴습니다.</figcaption>
</figure>

## 상세 글

<div class="project-feature-grid">
  <div class="project-feature-card">
    <h3><a href="/projects/booxtory-ai-reading-product/">booxTory</a></h3>
    <p>CES 2025 Best of Innovation을 받은 독서 AI 제품에서 본문 찾기, 소리 고르기, 퀴즈 음성 요청 처리, 독서 챗봇을 개발한 경험입니다.</p>
  </div>
  <div class="project-feature-card">
    <h3><a href="/projects/arti-core-ai-solutions/">arti</a></h3>
    <p>CES 2025 혁신상을 받은 booxTory의 AI 엔진입니다. 같은 기술을 묶어 AI바우처에 제안한 네 가지 구성을 정리했습니다.</p>
  </div>
</div>

## AI바우처에 제안한 arti의 네 가지 구성

<div class="project-feature-grid">
  <div class="project-feature-card">
    <h3>문서 인식</h3>
    <p>여러 언어의 문서를 읽고 레이아웃을 살린 채 인식 결과를 교정하고 구조로 정리하는 구성입니다.</p>
  </div>
  <div class="project-feature-card">
    <h3>이미지 탐지</h3>
    <p>자연어 프롬프트로 이미지 안의 객체를 찾고, 영역 분할과 중복 제거를 수행하는 구성입니다.</p>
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

## 역할 정리

booxTory는 클라이언트 2명, 중계 서버 1명, AI 엔지니어 2명이 함께 만들었습니다. 그중 본문 찾기와 읽는 순서, 배경음과 효과음, 퀴즈 음성 요청 처리, 독서 챗봇을 맡아 AI를 직접 구현하고 배포까지 했습니다. 퀴즈, 교정, 번역, 낭독 음성 합성은 팀과 함께 만들었습니다.

arti는 이 기술이 모인 AI 엔진입니다. 프롬프트 기반 객체 탐지, 문서 인식과 교정, 음성, Qdrant/BGE-M3 기반 검색처럼 서로 다른 기술을 기업용 구성으로 묶어 AI바우처에 제안했습니다.

<div class="article-table-wrap">
  <table>
    <thead>
      <tr>
        <th>프로젝트</th>
        <th>핵심 범위</th>
        <th>기술과 맡은 일</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>booxTory</td>
        <td>AI 독서 경험</td>
        <td>본문 찾기와 읽는 순서, 배경음과 효과음, 퀴즈 음성 요청 처리, 독서 챗봇 개발과 배포. 퀴즈, 교정, 번역, 낭독은 팀과 함께</td>
      </tr>
      <tr>
        <td>arti / 문서 인식</td>
        <td>제안한 구성. 여러 언어의 문서 인식과 교정</td>
        <td>본문 탐지, 레이아웃 분석, NLP 교정</td>
      </tr>
      <tr>
        <td>arti / 이미지 탐지</td>
        <td>제안한 구성. 말로 지정한 객체 찾기</td>
        <td>멀티모달 Transformer, 자연어 프롬프트 탐지, 영역 분할, 중복 제거</td>
      </tr>
      <tr>
        <td>arti / 다국어 음성</td>
        <td>제안한 구성. 글을 여러 언어의 음성으로 바꾸기</td>
        <td>음성 합성, Kafka, 호출 수 제한</td>
      </tr>
      <tr>
        <td>arti / 문서 검색</td>
        <td>제안한 구성. 문서에서 찾아 답하기</td>
        <td>RAG, Qdrant, BGE-M3</td>
      </tr>
    </tbody>
  </table>
</div>

## 포트폴리오에서 보여주고 싶은 점

이 경험은 단순히 여러 모델을 써 본 기록이 아닙니다. booxTory와 arti라는 제품 안에서 모델, 검색, 문서 인식을 사용자가 쓰는 기능으로 구현하고 배포한 경험입니다.

이 포트폴리오의 핵심은 두 프로젝트 안에서 어떤 기술을 제품 기능으로 연결했는지입니다. `booxTory`는 AI 독서 경험으로, `arti`는 그 경험을 움직이는 AI 엔진으로 읽히도록 정리했습니다.
