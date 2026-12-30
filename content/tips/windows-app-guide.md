---
title: "윈도우 앱 가이드 606선 · 파일 검색부터 개발·영상 편집까지"
date: "2026-12-06T00:00:00"
description: "GitHub Windows 프로그램 모음의 606개 항목을 모두 담았다. 앱마다 용도와 쓰기 좋은 상황을 정리하고, 분야별로 후보를 고르는 기준과 구형 제품의 후속 이름을 덧붙였다."
author: "Sangmin Lee"
repository: "GitHub Windows 프로그램 모음"
sourceUrl: "https://githubwindows.netlify.app/"
status: "Windows 앱 카탈로그"
license: "항목별 상이"
platforms:
  - "winos"
tags:
  - "Windows"
  - "Desktop Apps"
  - "Productivity"
  - "Developer Tools"
  - "Awesome List"
highlights:
  - "GitHub 목록 네 곳의 총 1,282건을 통합한 원문의 전체 탭 606개 항목을 수록했다."
  - "각 도구가 어떤 일을 하는지와 어떤 상황에서 써볼 만한지를 앱별로 설명했다."
  - "새 PC의 기본 구성부터 백업, 화면 녹화, API 개발까지 사용 목적별로 찾을 수 있다."
draft: false
---

새 Windows PC에 필요한 앱을 고를 때는 자주 하는 작업부터 떠올리면 쉽다. 파일 이름을 기억한다면 Everything, 캡처에 화살표를 그려 공유한다면 ShareX, 서로 다른 폴더의 사본을 유지한다면 FreeFileSync가 출발점이다. 필요한 작업부터 아래에서 찾아보면 된다.

이 글은 [GitHub Windows 프로그램 모음](https://githubwindows.netlify.app/)의 ‘전체 · 중복 통합’ 탭에 표시된 **606개 항목 전부**를 담았다. 원문은 GitHub 목록 4개에 등장하는 총 1,282건을 이름 기준으로 통합한다. 관련 분야를 묶어 탐색할 수 있게 했고, OBS Studio와 Open Broadcaster Software처럼 원문에서 별도 항목으로 남은 별칭도 수록했다. 앱·서비스·프로토콜·자료 목록이 함께 실려 있고 일부는 과거 제품명이나 다른 OS용 도구다.

## 바로 찾기

- **일상 업무** · [앱 실행과 창 배치](#launch) · [메모와 지식 관리](#notes) · [업무와 반복 작업](#productivity) · [오피스·PDF·전자책](#office) · [메신저와 이메일](#communication)
- **파일과 데이터** · [파일 찾기·전송·압축](#files) · [백업과 데이터 복구](#backup) · [클라우드와 온라인 저장소](#storage) · [금융·회계](#business)
- **Windows 관리** · [Windows 외형과 설정](#desktop) · [하드웨어 진단과 시스템 관리](#hardware) · [유지관리와 보조 유틸리티](#maintenance)
- **웹과 접속** · [웹 브라우저](#browsers) · [보안과 비밀번호 관리](#security) · [네트워크·VPN·원격 접속](#networks)
- **콘텐츠와 게임** · [화면 녹화와 스크린샷](#capture) · [영상 편집·변환·재생](#video) · [음악 제작과 오디오 재생](#audio) · [그래픽·디자인·CAD](#design) · [게임·플랫폼·제작](#games)
- **개발** · [API와 데이터베이스](#api-data) · [개발 지원과 진단](#development) · [IDE와 텍스트 편집기](#editors) · [터미널과 명령줄 도구](#terminal) · [로컬 AI와 가상화](#local)

## 처음 설치할 때는 세 가지 작업부터

1. **파일 찾기와 열기.** Everything으로 이름을 찾고, Snipping Tool로 화면을 찍고, 7-Zip으로 받은 압축 파일을 풀어 본다. 키보드에서 창 배치까지 바꾸고 싶을 때 자동화 도구를 추가한다.
2. **복원해 보기.** 백업 앱과 저장 위치를 고른 다음, 테스트 폴더를 사본에서 실제로 꺼내 본다. 읽을 수 있는 폴더 사본이 필요한지, 여러 시점으로 돌아갈 스냅샷이 필요한지 결정하는 과정이다.
3. **반복하는 업무 하나 줄이기.** 개발 PC라면 winget이나 Scoop으로 설치 목록을 만들고, 문서 업무가 많다면 ShareX나 클립보드 관리자에서 한 가지 반복 작업부터 설정한다.

<h2 id="launch">앱 실행과 창 배치</h2>

이름을 입력해 앱을 여는 일이 잦으면 런처부터, 여러 모니터에 창을 같은 위치로 놓는 일이 잦으면 창 관리 도구부터 고르면 된다.

### 앱 실행·검색

- **[Flow Launcher](https://flowlauncher.com/)** · 한 검색창에서 앱과 파일을 찾고 플러그인으로 계산이나 웹 검색을 더한다. 업무별 명령을 한곳에 모을 수 있다.
- **[Keypirinha](https://keypirinha.com/)** · 이름 전체를 기억 못 해도 일부 문자로 앱과 항목을 찾는다. 키보드 위주로 빠르게 앱을 전환하는 사람에게 맞는다.
- **[kunkun](https://github.com/kunkunsh/kunkun)** · 확장으로 자주 쓰는 검색과 반복 작업을 추가할 수 있는 런처다. 필요한 명령만 검색창에 붙여 쓰는 방식이다.
- **[Listary](https://www.listary.com/)** · 열기·저장 대화상자나 탐색기에서 파일을 찾는 시간이 길 때 유용하다. 파일을 찾아 곧바로 해당 작업으로 돌아가기 좋다.
- **[Raycast](https://www.raycast.com/)** · 명령 팔레트에서 앱, 계산, 스니펫과 확장을 부른다. Windows에서 쓰려는 확장이 지원되는지 먼저 보면 고르기 쉽다.
- **[ueli](https://ueli.app/#/)** · 앱과 북마크, 파일을 단축키 하나로 찾아 열 수 있다. 기능 범위를 좁혀 가볍게 쓰는 런처 후보다.
- **[Wox](https://github.com/Wox-launcher/Wox)** · 플러그인을 통해 프로그램 실행과 웹 검색을 한 입력창에서 처리한다. Windows에서 익숙한 명령 검색 방식을 구성할 수 있다.
- **[Velocmd](https://yashvardhang.github.io/Velocmd/)** · 키보드 검색창에서 파일 열기와 시스템 명령 실행을 이어서 처리하는 런처다.

### 창 관리

- **[AltSnap](https://github.com/RamonUnch/AltSnap)** · 수정 키를 누른 채 창의 아무 부분이나 잡아 움직이거나 크기를 바꾼다. 제목 표시줄이 멀리 있는 큰 화면에서 특히 편하다.
- **[FancyZones](https://learn.microsoft.com/en-us/windows/powertoys/fancyzones)** · PowerToys에서 화면을 원하는 구역으로 설계한 뒤 창을 지정 위치에 배치한다. 울트라와이드나 두 개 이상의 모니터에 맞는다.
- **[Komorebi](https://lgug2z.github.io/komorebi/)** · 새 창을 타일로 나누고 키보드로 위치를 바꾼다. 터미널과 편집기를 정해진 작업 공간에 배치하려는 사용자에게 적합하다.
- **[GlazeWM](https://github.com/glzr-io/glazewm)** · 창을 자동 타일로 정렬하고 키보드로 작업 공간을 전환한다. 다른 OS의 타일 매니저에 익숙한 사람이 Windows에서 비교할 만하다.
- **[WinGlide](https://github.com/congchuahiep/WinGlide)** · 작업 표시줄을 중심으로 창과 가상 데스크톱을 전환한다. 마우스와 작업 표시줄 중심의 탐색을 선호할 때 후보다.

<h2 id="files">파일 찾기·전송·압축</h2>

파일 이름 검색은 Everything, 두 폴더의 차이 확인은 FreeFileSync, 서버 전송은 WinSCP·FileZilla처럼 작업 단위로 고르면 도구가 덜 겹친다.

### 파일 관리

- **[Everything](https://www.voidtools.com/)** · 파일명 인덱스로 드라이브의 폴더와 파일을 빠르게 찾는다. 파일명에 프로젝트명이나 고객명이 들어 있을 때 특히 빠르다.
- **[File Converter](https://file-converter.io/)** · 탐색기에서 파일을 선택하고 우클릭해 다른 형식으로 바꾼다. 이미지 수 장을 고쳐 전달하는 일에 편하다.
- **[File pilot](https://filepilot.tech/)** · 빠른 탐색과 탭·분할 보기를 내세운 파일 관리자다. 여러 프로젝트 디렉터리를 오가는 작업에 어울린다.
- **[File Renamer X](https://filerenamerx.com/)** · 촬영 날짜나 일련번호를 기준으로 파일명을 한꺼번에 바꾼다. 오래 모아 둔 사진과 문서의 이름 규칙을 통일할 때 유용하다.
- **[FileOptimizer](https://nikkhokkho.sourceforge.io/static.php?page=FileOptimizer)** · 형식별 최적화 도구를 묶어 이미지나 문서 파일의 용량을 줄인다. 여러 형식이 섞인 배포 폴더에 쓸 수 있다.
- **[FileZilla](https://filezilla-project.org/)** · FTP·FTPS·SFTP 서버와 로컬 디스크 사이에서 파일을 전송한다. 사이트 관리자에 접속 정보를 모아 두고 반복해서 연결하기 좋다.
- **[FluxDown](https://fluxdown.zerx.dev)** · 웹과 FTP 등에서 받는 파일을 한 다운로드 목록에서 관리한다. 큰 파일을 여러 개 받을 때 진행 상태를 모아 보기 좋다.
- **[FreeFileSync](https://www.freefilesync.org/)** · 두 폴더의 차이를 미리 보고 동기화한다. 어느 쪽에서 삭제됐는지 확인하며 디스크나 NAS에 사본을 갱신하기 좋다.
- **[fselect](https://github.com/jhspetersson/fselect)** · 파일을 크기·확장자·수정 시각 등으로 SQL처럼 질의한다. 폴더 이름만으로 찾기 어려운 정리 대상을 뽑을 수 있다.
- **[One Commander](https://onecommander.com/)** · 여러 열과 패널을 활용해 복사할 곳과 원본을 동시에 본다. 깊은 경로를 오가는 파일 작업에서 탐색 부담을 줄인다.
- **[Spacedrive](https://www.spacedrive.com/)** · 여러 디스크의 파일을 라이브러리 관점에서 찾고 정리한다. 아직 필요한 저장소 연동과 기능 성숙도를 비교할 만한 후보다.
- **[TeraCopy](https://www.codesector.com/teracopy)** · 대용량 복사를 대기열에 넣고 파일 검증이나 오류 상황을 확인한다. 외장 드라이브로 자료를 옮길 때 쓸 만하다.
- **[WinSCP](https://winscp.net/)** · SFTP 등으로 서버에 파일을 올리고 내린다. 접속 정보를 저장해 반복 배포나 운영 작업을 쉽게 재현할 수 있다.
- **[Xftp 7](https://www.netsarang.com/en/xftp/)** · 서버 쪽과 로컬 폴더를 나란히 보며 파일을 전송한다. Xshell과 함께 원격 환경을 관리하는 경우 살펴볼 수 있다.
- **[Files](https://files.community/)** · 탭과 분할 창을 갖춘 Windows 파일 탐색기 대안이다. 여러 위치를 한 창에 띄우고 작업할 때 편하다.

### 압축

- **[7-Zip](https://www.7-zip.org/)** · 7z·ZIP 등을 만들고 받은 아카이브를 푸는 기본 도구다. GUI와 명령줄이 모두 필요한 경우 쓰기 좋다.
- **[Bandizip](https://www.bandisoft.com/bandizip/)** · 압축 파일 안의 내용을 빠르게 확인하고 여러 아카이브 형식을 다룬다. Windows 한글 파일명이 섞인 자료를 자주 받을 때 비교할 만하다.
- **[NanaZip](https://apps.microsoft.com/detail/9n8g7tscl18r?hl=en-us&gl=US)** · 7-Zip 계열 압축 기능을 Windows의 현대적인 메뉴와 함께 쓰는 도구다. 탐색기에서 바로 압축하거나 풀 때 편하다.
- **[PeaZip](https://peazip.github.io/)** · 아카이브 파일을 탐색하고 분할·암호 설정 같은 옵션을 지정한다. 서로 다른 플랫폼의 압축 파일을 자주 다룰 때 후보가 된다.
- **[Riot](https://riot-optimizer.com/)** · 이미지를 저장하기 전에 용량과 시각 품질을 비교하며 줄이는 최적화 도구다. 웹에 올릴 사진과 그림을 가공할 때 쓰인다. 같은 이름으로 채팅 목록에 들어간 [Riot.im](https://element.io/blog/welcome-to-element/)은 Matrix에 접속하는 Element의 옛 이름이다.
- **[WinRAR](https://www.rarlab.com/)** · RAR 또는 ZIP 파일을 만들고 대용량 자료를 분할할 수 있다. RAR로 묶어 전달해야 하는 작업에서 후보가 된다.

<h2 id="backup">백업과 데이터 복구</h2>

백업은 사고 전에 복원 경로를 만드는 일이다. 스냅샷을 남기려면 Kopia·Restic, 탐색기에서 곧바로 열 수 있는 사본을 원하면 Bvckup 2를 비교할 수 있다. 이미 파일을 잃었다면 대상 디스크에 새 쓰기를 멈추고 복구 도구를 검토한다.

### 백업

- **[Duplicati](https://www.duplicati.com/)** · 브라우저에서 백업 일정과 저장 위치를 설정하고 암호화된 사본을 남긴다. NAS나 클라우드로 정기 백업할 때 맞는다.
- **[Kopia](https://kopia.io/)** · 폴더별 스냅샷과 보존 정책을 지정할 수 있다. 하루 전 파일 상태로 되돌아가는 복원 흐름이 필요할 때 살펴볼 만하다.
- **[Restic](https://restic.net/)** · 명령줄에서 암호화된 스냅샷을 만들고 관리한다. 서버나 PC 여러 대의 백업을 스크립트로 맞추기 좋다.
- **[Arq](https://www.arqbackup.com/)** · 자신이 쓰는 클라우드 저장소를 백업 대상으로 연결하는 도구다. 백업 앱과 저장 공간을 따로 선택하고 싶을 때 비교할 수 있다.
- **[Bvckup 2](https://bvckup2.com/)** · 원본 폴더를 로컬 디스크나 NAS의 읽을 수 있는 복제본으로 유지한다. 필요할 때 복제본에서 개별 파일을 바로 꺼내기 좋다.
- **[Backup Labs](https://protagonistlabs.app/backuplabs/)** · 외장 드라이브·USB·NAS에 바뀐 파일 위주로 보관한다. 백업 대상 드라이브를 꽂는 시점에 실행하거나 개별 파일을 찾아 복원하는 흐름에 맞는다.

### 데이터 복구

- **[Data Rescue](https://www.prosofteng.com/windows-data-recovery)** · 저장장치를 검사해 손실된 사진과 문서 등을 찾는다. 결제나 전체 복원 전에 결과 목록으로 원하는 파일이 보이는지 확인할 만하다.
- **[IsoBuster](https://www.isobuster.com/)** · 디스크와 이미지 파일 안의 데이터를 꺼내는 복구 도구다. 오래된 광학 매체처럼 일반 탐색기로 접근이 어려운 자료에 후보가 된다.
- **[Ontrack EasyRecovery](https://www.ontrack.com/en-au/software/easyrecovery/windows)** · 스캔 결과를 파일 유형 등으로 좁혀 복구할 대상을 고른다. 원하는 파일의 미리보기가 나오는지 점검하기 좋다.
- **[PartitionGuru ｜ Eassos Recovery](https://www.eassos.com/)** · DiskGenius의 옛 이름인 PartitionGuru와 Eassos 복구 제품이 한 줄에 들어 있는 원문 항목이다. 파티션 작업과 파일 복구를 하려는 경우 제품 페이지를 구분해 볼 만하다.
- **[TestDisk](https://www.cgsecurity.org/wiki/TestDisk)** · 디스크의 파티션 정보가 손상됐을 때 구조를 찾아낸다. 복구 작업은 원본 이미지 사본에서 시도하기 적합하다.
- **[Ontrach EasyRecovery](https://www.ontrack.com/en-us/data-recovery/software)** · 원문의 철자 변형이다. 같은 제품인 Ontrack EasyRecovery와 동일하게 스캔 후 복구 가능한 파일을 선별하는 용도로 보면 된다.
- **[Stellar Phoenix Windows Data Recovery](http://www.stellarinfo.com/windows-data-recovery.php)** · Stellar의 예전 제품명으로 실린 복구 도구다. 현재 배포되는 Windows 버전에서 필요한 매체와 파일 형식을 지원하는지 확인할 수 있다.
- **[Recuva](https://www.piriform.com/recuva)** · 휴지통을 비운 뒤에도 저장장치에 남은 파일을 찾을 수 있다. 삭제 직후 대상 장치에 새 파일을 기록하는 횟수를 줄이는 것이 중요하다.
- **[Eassos Recovery](http://www.eassos.com/)** · Eassos의 별도 복구 도구로, 파티션이나 폴더 단위로 스캔하고 꺼낼 파일을 선택한다.
- **[ReviveUSB](https://barbellsoft.com/revive/)** · USB와 SD 카드의 이미지를 먼저 만들어 두고 복구를 시도하는 휴대용 도구다. 원본 매체를 반복해서 읽는 상황을 줄일 수 있다.

<h2 id="storage">클라우드와 온라인 저장소</h2>

다른 사람과 함께 편집할 문서는 협업 기능을, 장기간 보관할 파일은 암호화와 복구 방법을 먼저 본다. 동기화 폴더에서 삭제한 파일은 다른 기기에서도 삭제될 수 있다.

### 클라우드 저장소

- **[Dropbox](https://www.dropbox.com/)** · 공유 폴더로 파일을 주고받고 버전 기록을 따라가기에 좋다. 조직 바깥 협업 상대와 파일을 공유하는 경우에도 후보가 된다.
- **[Filen](https://filen.io/)** · 클라이언트 측 암호화를 중심에 둔 동기화 서비스다. 기기별 동기화 대상과 외부 공유 흐름을 비교해 볼 만하다.
- **[Google Drive](https://www.google.com/drive//)** · 문서와 표를 공동 편집하는 파일 작업 공간이다. 팀이 Google 문서를 쓰고 있다면 권한과 파일 공유를 한곳에서 관리하기 쉽다.
- **[Mega](https://mega.nz/)** · 파일을 암호화해 동기화하고 링크로 공유하는 서비스다. 여러 기기에서 큰 파일을 다룰 때 전송 한도도 함께 확인할 만하다.
- **[Nextcloud](https://nextcloud.com/)** · 직접 운영하는 서버에 파일, 일정과 협업 기능을 붙일 수 있다. 보관 위치를 직접 고르는 대신 서버 관리가 따라온다.
- **[OneDrive](https://onedrive.live.com/about/en-us/)** · 탐색기와 Microsoft 365에서 같은 파일을 이어서 열 수 있다. Windows에서 문서 공동 편집과 폴더 동기화를 함께 쓰기 좋다.
- **[Proton Drive](https://proton.me/drive)** · 암호화 저장 공간에서 파일과 폴더를 동기화한다. Proton 서비스를 이미 이용 중이라면 공유 권한과 용량부터 비교할 수 있다.
- **[Streamshare](https://streamshare.wireway.ch)** · 원문은 미디어를 온라인에서 재생하는 저장 서비스로 소개한다. 운영 상태와 원본 파일을 다시 내려받는 방법을 먼저 확인할 항목이다.
- **[pCloud](https://www.pcloud.com)** · 클라우드 파일을 가상 드라이브처럼 탐색할 수 있다. 로컬 디스크에 모두 내려받지 않고 큰 폴더를 열어 보는 데 편하다.
- **[Sync](https://www.sync.com/)** · 암호화와 링크 공유를 중심으로 파일을 보관한다. 장기 보관이나 고객과의 파일 전달에 필요한 공유 설정을 확인해 볼 수 있다.

### 온라인 저장소

- **[Hubic](https://www.ovhcloud.com/en-gb/subscriptions-hubic-ended/)** · OVH가 신규 가입을 종료한 기존 저장 서비스다. 예전 동기화 자료를 확인하는 경우 운영 이력과 이전 안내를 참고할 수 있다.
- **[Box](https://app.box.com/services/browse/43/box_sync_for_windows)** · 팀이 폴더를 공유하고 기업 계정에서 접근 권한을 관리한다. Windows 사용 시 Box Drive와 레거시 동기화 클라이언트를 구별해 보면 된다.
- **[FTPie](https://ftpie.com)** · FTP·SFTP·WebDAV와 클라우드·NAS를 한 화면에서 탐색한다. 서로 다른 연결 방식의 파일을 자주 옮기는 사람에게 맞는다.
- **[Mozy](https://en.wikipedia.org/wiki/Mozy)** · 컴퓨터 사본을 클라우드에 보관하던 온라인 백업 서비스다. Carbonite 인수 후 종료된 서비스로, 원문의 옛 제품명으로 남겼다.

<h2 id="browsers">웹 브라우저</h2>

즐겨 쓰는 확장과 업무 사이트의 동작을 먼저 확인하면 후보가 빨리 좁혀진다. 추적 방지, Google 연동 최소화, Tor 사용은 서로 다른 요구다.

- **[Brave](https://brave.com)** · 추적 요소와 광고를 브라우저의 Shields로 줄인다. Chromium 호환성을 유지하며 기본 차단 기능을 쓰고 싶을 때 맞는다.
- **[Firefox](https://www.mozilla.org/firefox/)** · Firefox용 부가 기능과 동기화, 추적 방지 설정을 제공한다. Chromium 계열 바깥에서 일상용 브라우저를 고를 때 후보다.
- **[Helium](https://helium.computer/)** · 광고 차단을 갖춘 Chromium 브라우저다. 두 웹페이지를 나란히 보는 작업 등에서 화면 배치가 맞는지 비교할 수 있다.
- **[Librewolf](https://librewolf.net)** · Firefox를 바탕으로 개인정보 보호 기본값을 강화한 배포판이다. 기본값이 엄격해지면 자주 쓰는 사이트의 로그인을 확인할 필요가 있다.
- **[Tor Browser](https://www.torproject.org/)** · Tor 경로로 웹에 접속하는 브라우저다. 일반 브라우저와 속도 및 사이트 접근성이 달라 작업 용도를 정해 두는 편이 좋다.
- **[Ungoogled Chromium](https://github.com/ungoogled-software/ungoogled-chromium)** · Google 연동을 덜어낸 Chromium 배포판이다. 설치본의 배포 경로와 업데이트 방식까지 직접 확인하면서 쓰는 쪽에 맞는다.
- **[Zen Browser](https://zen-browser.app/)** · Firefox 기반이며 사이드바와 작업 공간을 중심으로 탭을 정리한다. 프로젝트별로 여러 탭을 열고 오가는 사람에게 맞는다.

<h2 id="office">오피스·PDF·전자책</h2>

문서 교환이 잦으면 실제 DOCX·XLSX 샘플로 서식과 수식을 확인한다. PDF는 읽기, 주석, OCR, 페이지 편집 중 어디까지 필요한지로 도구를 나눠 고를 수 있다.

### 오피스·문서

- **[FreeOffice](https://www.freeoffice.com/en/)** · 텍스트·표·발표 문서를 로컬에서 편집한다. 주고받는 Microsoft Office 서식의 호환성이 중요한 경우 샘플로 시험할 만하다.
- **[LibreOffice](https://www.libreoffice.org/)** · Writer·Calc·Impress로 문서와 표, 발표 자료를 작업한다. 오픈 문서 형식이 중심인 로컬 작업에 잘 맞는다.
- **[Microsoft Office](https://www.office.com)** · Word·Excel·PowerPoint 등으로 문서와 데이터를 편집한다. 재현해야 할 Excel 매크로나 복잡한 서식이 있는 조직에서 기본 후보다.
- **[NitroPDF](https://www.gonitro.com/pdf-reader)** · PDF 페이지 편집과 변환, 스캔 문서 OCR 같은 작업을 처리한다. 보낸 문서를 받아 수정본으로 돌려줄 일이 많을 때 맞는다.
- **[OnlyOffice](https://www.onlyoffice.com/)** · 서버나 데스크톱에서 문서를 편집하고, 협업 환경에 연결해 공동 편집을 구성할 수 있다.
- **[OpenOffice](https://www.openoffice.org/)** · 문서·스프레드시트·슬라이드 작업을 제공하는 오피스 제품군이다. 기존 OpenDocument 문서를 처리할 때 후보가 된다.
- **[Sumatra PDF](https://www.sumatrapdfreader.org/free-pdf-reader.html)** · PDF와 전자책을 빠르게 여는 Windows 뷰어다. 편집 기능보다 여러 파일을 가볍게 읽는 것이 목적일 때 맞는다.
- **[WPS Office](https://www.wps.com/office-free)** · 오피스 문서 편집기와 PDF 도구를 함께 제공한다. 데스크톱과 모바일을 오가면서 문서를 다룰 때 비교할 수 있다.
- **[PDFGear](https://www.pdfgear.com/)** · PDF에 주석을 달고 페이지 순서를 정리하거나 파일을 합치는 작업에 맞는다. 뷰어에서 한 단계 더 필요한 작업을 처리할 수 있다.

### 문서

- **[Instafill.ai](https://instafill.ai)** · 프로필이나 보유 데이터로 PDF 양식의 빈칸을 채운다. 같은 정보를 여러 신청서에 넣는 업무에 맞으며 개인정보가 처리되는 위치를 확인할 수 있다.

### 전자책

- **[Bookviser](http://apps.microsoft.com/windows/en-us/app/bookviser-reader/42d4527a-b1fe-479b-ad04-150303dc056f)** · Windows 8용 전자책 읽기 앱으로 등재됐다. 당시 기기에서 책을 열던 사례로 남아 있으며 현재 스토어 배포 상태를 확인할 항목이다.
- **[Calibre](http://calibre-ebook.com/)** · 전자책을 저자와 태그로 정리하고 기기에 맞춰 형식을 변환한다. 파일로 모은 전자책 컬렉션을 관리하기에 좋다.
- **[kobo](https://www.kobo.com/desktop)** · PC에서 Kobo 계정의 도서와 라이브러리를 관리한다. Kobo에서 구입한 책을 내려받아 읽는 흐름에 맞는다.

<h2 id="notes">메모와 지식 관리</h2>

팀이 동시에 편집해야 하는 문서는 Notion 계열의 작업 공간을, 원본 노트 파일을 직접 보관하고 싶다면 Obsidian·Joplin 같은 선택지를 살펴볼 만하다.

- **[AFFiNE](https://affine.pro)** · 문서와 화이트보드, 구조화된 항목을 한 공간에 담는다. 글로 정리한 아이디어를 화면에 배치하며 토론하기 편하다.
- **[Anytype](https://anytype.io)** · 노트와 프로젝트를 연결된 객체로 관리한다. 오프라인에서도 자료에 접근하면서 팀이나 개인 기기 간 동기화를 고려할 수 있다.
- **[Highlight Vault](http://highlightvaultapp.netlify.app)** · Kindle과 Kobo에서 밑줄 친 문장을 모아 검색한다. 여러 책에서 뽑은 메모를 글쓰기나 공부에 다시 활용하기 좋다.
- **[Inkdrop](https://www.inkdrop.info/)** · 개발 노트를 Markdown으로 쓰고 태그와 노트북으로 분류한다. 코드 조각이 많은 개인 문서를 관리하기에 맞는다.
- **[Joplin](https://joplinapp.org/)** · Markdown 노트와 첨부 파일을 노트북에 모은다. 저장 위치와 동기화 방식에 대한 선택지가 필요할 때 후보다.
- **[Logseq](https://logseq.com/)** · 일지에 항목을 적고 블록과 페이지를 서로 참조한다. 회의 기록을 해 두었다가 주제별로 다시 엮기에 좋다.
- **[Notion](https://www.notion.so/)** · 문서, 프로젝트 테이블과 팀 위키를 한 공간에서 관리한다. 협업자가 같은 자료를 보고 편집하도록 권한을 잡을 수 있다.
- **[Obsidian](https://obsidian.md/)** · 로컬 Markdown 파일을 링크로 이어 개인 위키를 만든다. 원본 파일을 보존하고 텍스트 도구로도 접근하기 좋다.
- **[Simplenote](https://simplenote.com/)** · 텍스트 메모에 태그를 붙이고 기기간 동기화한다. 빠르게 적고 다시 검색하는 간단한 흐름에 맞는다.
- **[Standard Notes](https://standardnotes.com/)** · 암호화된 노트를 여러 기기에서 열어 볼 수 있다. 개인 기록의 보관과 동기화에 초점을 두는 경우 후보가 된다.

<h2 id="productivity">업무와 반복 작업</h2>

같은 작업을 되풀이하는 문제에는 매크로와 파일 자동화가, 같은 자료를 반복해서 찾는 문제에는 클립보드와 본문 검색 앱이 맞는다. 음성 입력이나 회의 기록 앱은 처리 위치까지 확인하면 고르기 쉽다.

- **[AutoHotkey](https://autohotkey.com/)** · 단축키, 텍스트 치환과 매크로로 자주 하는 Windows 조작을 줄인다. 새 스크립트를 받을 때는 v1·v2 문법을 확인하면 된다.
- **[Beetroot](https://max.nardit.com/beetroot)** · 복사한 자료를 이력에서 되찾고, 이미지 속 문자를 추출해 텍스트로 다듬는 흐름을 제공한다. 텍스트를 복사하는 일이 많은 작업에 맞는다.
- **[Cold Turkey](https://getcoldturkey.com)** · 일정이나 집중 시간에 특정 사이트와 앱을 열지 못하게 설정한다. 업무 시간의 방해 요인이 명확할 때 쓸 수 있다.
- **[Easy Window Switcher](https://neosmart.net/EasySwitch/)** · 같은 프로그램의 창 여러 개를 키보드로 돌려 본다. 브라우저 창이나 문서 창이 많아 기본 창 전환이 길어질 때 유용하다.
- **[f.lux](https://stereopsis.com/flux/)** · 저녁 시간에 화면을 따뜻한 색조로 전환한다. 사진 보정처럼 색을 정확히 봐야 하는 작업에선 적용 시간을 구분할 수 있다.
- **[File Juggler](https://www.filejuggler.com/)** · 지정한 폴더에 파일이 들어오면 조건에 맞춰 옮기거나 이름을 바꾼다. 다운로드 폴더나 회계 증빙을 자동 분류하기 좋다.
- **[Kaas](https://github.com/0xfrankz/Kaas)** · 여러 AI 서비스에 같은 클라이언트에서 접속한다. 어떤 제공업체로 입력을 보내는지 설정을 확인하며 쓸 수 있다.
- **[KatMouse](https://www.ehiti.de/katmouse/)** · 활성화되지 않은 창에 마우스 포인터를 올려 스크롤하는 등 휠 동작을 바꾼다. 기존 Windows 버전에서 편의 기능이 필요할 때 볼 만하다.
- **[Keywiz](https://mularahul.github.io/keyviz/)** · 누른 키를 화면에 표시한다. 시청자가 단축키를 따라 해야 하는 데모와 화면 녹화에 맞는다.
- **[MultiCommander](https://multicommander.com/)** · 두 패널과 고급 복사 기능이 있는 파일 관리자다. 파일과 폴더의 정리 작업을 메뉴와 단축키로 처리하기 좋다.
- **[Nani Translate](https://nani.now)** · 문장을 번역하고 표현이나 뉘앙스에 대한 설명을 함께 보여준다. 메일과 문서에 들어갈 표현을 다듬는 용도다.
- **[Ninite](https://ninite.com/)** · 여러 앱을 선택해 새 PC에 한꺼번에 설치한다. 자주 쓰는 기본 앱 묶음이 정해져 있을 때 설치 시간을 줄인다.
- **[OpenHabitTracker](https://openhabittracker.net)** · 할 일과 습관을 같은 공간에서 기록하고 진행을 돌아본다. 장기 목표와 매일 하는 행동을 함께 보고 싶을 때 맞는다.
- **[PhraseVault](https://phrasevault.app/)** · 자주 쓰는 문구와 답변을 로컬에 보관해 검색하고 붙여넣는다. 반복적으로 같은 서식을 입력하는 업무에 적합하다.
- **[STranslate](https://github.com/ZGGSONG/STranslate)** · 화면에서 글자를 추출하고 다른 언어로 옮긴다. 복사할 수 없는 이미지나 화면의 문구를 읽을 때 유용하다.
- **[Super Productivity](https://super-productivity.com/)** · 할 일에 실제 소요 시간을 기록하고 하루 작업량을 계획한다. 개발 이슈와 개인 일정 사이에서 시간을 추적하기 좋다.
- **[talat](https://talat.app)** · 회의를 녹음하고 로컬에서 음성을 글로 변환하는 데 초점을 둔다. 전사 파일을 직접 관리해야 하는 팀에서 볼 만하다.
- **[Taskade](https://taskade.com/)** · 할 일과 프로젝트를 팀원이 함께 편집하는 작업 공간이다. 누가 무엇을 맡았는지 실시간으로 볼 때 유용하다.
- **[TypeWhisper](https://www.typewhisper.com)** · 단축키를 누르고 말하면 받아쓰기 내용을 현재 앱에 넣을 수 있다. 코드나 문서 작업 중 짧은 텍스트를 입력할 때 맞는다.
- **[ToDoList](https://abstractspoon.com/)** · 작업을 여러 단계의 하위 항목으로 나누고 우선순위나 기한을 관리한다. 복잡한 개인 작업을 목록 형태로 추적하기 좋다.
- **[WordWeb](https://wordweb.info/)** · 영어 뜻과 유의어를 데스크톱에서 찾아본다. 글을 쓰다가 사전 앱이나 브라우저 탭을 열기 번거로울 때 편하다.
- **[Saga Reader](https://github.com/sopaco/saga-reader)** · RSS와 검색에서 들어온 자료를 한곳에서 훑는 AI 리더다. 여러 사이트의 새 글을 모아 읽고 싶을 때 살펴볼 수 있다.
- **[EyeRest](https://github.com/necdetsanli/EyeRest)** · 작업 중 주기적으로 눈을 쉬라는 알림을 보낸다. 화면에서 시선을 떼는 시간을 잊기 쉬운 사람에게 맞는다.
- **[Kyrios](https://apps.microsoft.com/detail/9nb4dmgzfzmj?hl=en-us&gl=JO&ocid=pdpshare)** · 작업 표시줄 근처에서 할 일을 추가하고 완료 처리한다. 일정표를 열기보다 작은 체크리스트로 일할 때 어울린다.
- **[CommandTrayHost](https://github.com/rexdf/CommandTrayHost)** · 콘솔 프로그램을 트레이에 넣고 실행 상태를 관리한다. 창을 계속 띄워 두기 어려운 개인 도구를 다룰 때 편하다.
- **[Ditto](http://ditto-cp.sourceforge.net/)** · 이전에 복사한 텍스트나 이미지를 찾아 다시 붙여넣는다. 문서에서 여러 조각을 반복해 옮기는 작업에 유용하다.
- **[Launchy](http://www.launchy.net/)** · 작은 검색 입력창에서 프로그램과 파일을 실행하는 클래식 런처다. 기존 플러그인이나 설정을 이어 쓸 때 살펴볼 수 있다.
- **[Total Commander](https://www.ghisler.com/)** · 두 패널과 풍부한 단축키로 파일을 비교하고 옮긴다. 로컬과 원격 위치를 오가는 반복 관리 작업에 맞는다.
- **[Aperture Control](https://github.com/Lieturd/aperture-control)** · Windows 환경에 정해진 작업 순서를 레시피로 적용한다. 여러 PC에서 같은 설정을 반복할 때 변경 내용을 확인하며 쓸 수 있다.
- **[CopyQ](https://hluk.github.io/CopyQ/)** · 복사 기록을 검색하고 텍스트를 편집하면서 다시 붙여넣는다. 클립보드 내용을 재사용하기 전 다듬을 일이 많을 때 적합하다.
- **[Double Commander](https://doublecmd.sourceforge.io/)** · 분할 패널 사이에서 파일을 복사하거나 일괄 작업을 수행한다. 여러 OS에서 비슷한 파일 관리 단축키를 쓰기 좋다.
- **[Luna](https://github.com/adrianmteo/Luna)** · 시간에 따라 Windows 10의 밝은 테마와 어두운 테마를 바꾼다. 같은 기능을 내장 설정으로 해결할 수 있는지도 비교할 만하다.
- **[Microsoft PowerToys](https://github.com/microsoft/PowerToys)** · 창 배치, 파일명 일괄 변경, 검색 등 Windows 편의 기능을 골라 켠다. 여러 작은 도구가 필요한 새 PC에서 먼저 검토할 만하다.
- **[SuperF4](https://stefansundin.github.io/superf4/)** · 일반적인 창 닫기에 응답하지 않는 앱을 단축키로 종료한다. 강제 종료 전 저장하지 않은 작업이 있는지 살펴야 한다.
- **[AI Dictation](https://aidictation.com)** · 전역 단축키로 음성을 받아 적어 현재 작성 위치에 넣는다. 여러 앱을 옮겨 다니며 글을 입력하는 상황에 맞는다.
- **[AI Novel Writer](https://www.orz.md/ai-novel-writer/)** · 등장인물과 세계관 메모를 초안과 함께 관리한다. 긴 이야기의 설정과 장별 개요를 놓치지 않고 진행하는 용도다.
- **[Alpha File Manager](https://www.aiec.fun/alpha-file-manager/)** · 폴더 트리와 비교·동기화, SFTP 접근을 한 화면에서 처리한다. 여러 위치의 파일을 나란히 관리할 때 후보다.
- **[Auto Clicker](https://protagonistlabs.app/autoclicker/)** · 정해진 시점이나 화면 조건에서 마우스 입력을 반복한다. 자신이 관리하는 앱에서 같은 조작을 여러 번 시험하는 데 쓸 수 있다.
- **[AutoDoc](https://getautodoc.com/)** · 회의 녹음에서 로컬 전사문과 회의 메모를 만든다. 녹음과 요약을 웹 서비스에 올리는 방식을 피하고 싶을 때 구성 옵션을 확인할 만하다.
- **[Awayra](https://awayra.github.io/AWAYRA-WPF/)** · 눈이나 몸을 쉬어야 할 때를 오프라인 알림으로 알려 준다. 집중 중에 휴식 시점을 놓치는 상황에 맞는다.
- **[Beav](https://beav.pro/)** · 소셜 채널별 작업 공간에 이미지 템플릿을 둔다. 여러 계정의 게시용 자료와 규격을 반복 관리하기 편하다.
- **[Chatda](https://barbellsoft.com/chatda/)** · 파일명에 없는 검색어로 PDF·Office·HWPX 문서를 찾는다. 문서 본문에 무엇을 적었는지만 기억날 때 특히 유용하다.
- **[ClickPulse](https://github.com/endNone/ClickPulse)** · 키보드와 마우스 사용량을 로컬에서 통계로 살펴본다. 작업 습관을 기록하되 수집 대상과 보관 위치를 직접 확인할 수 있다.
- **[Executor.dk](http://executor.dk/)** · 별칭과 단축키를 등록해 앱이나 명령을 실행한다. 반복해서 쓰는 명령을 짧은 이름으로 부르기 좋다.
- **[Focusd](https://focusd.0xarchit.is-a.dev)** · 화면 사용 시간을 명령줄에서 기록하고 읽을 수 있다. 로컬 로그와 스크립트로 작업 시간을 관리하는 방식에 맞는다.
- **[KanjiWidget](https://platwa.github.io/KanjiWidget/)** · 바탕화면에 학습할 한자를 띄워 작업 사이에 반복해서 본다. 별도 학습 앱을 실행하는 빈도를 줄일 수 있다.
- **[Koru](https://www.koru.do)** · 개인 문서·메모와 파일을 로컬 공간에 모은다. 다른 정리 앱에서 자료를 옮길 때 가져오기 범위를 확인할 만하다.
- **[MeetWave](https://meetwave.io)** · 회의에서 나온 내용을 녹음하고 요약과 후속 할 일을 정리한다. 회의가 끝난 뒤 조치 항목을 작성하는 시간을 줄이는 용도다.
- **[NeatCopy](https://stonell1.github.io/neatcopy-website/)** · 복사한 텍스트를 붙이기 전에 규칙이나 프롬프트로 가공한다. 여러 출처의 텍스트를 일정한 형식으로 정리하기 좋다.
- **[Orkas](https://orkas.ai?source=gh-winapps)** · 서로 다른 일을 맡은 AI 에이전트와 한 채팅 화면에서 협업한다. 역할과 결과를 하나의 대화에서 추적하려는 프로젝트에 맞는다.
- **[RightWheel](https://chautnus.github.io/RightWheel/)** · 우클릭과 휠 조합에 자주 쓰는 기능을 붙인다. 마우스에서 손을 떼지 않고 앱이나 명령을 호출하기 좋다.
- **[Screenpipe](https://screenpipe.com/)** · 화면과 소리를 로컬에 기록하고 이전 작업을 검색한다. 적용 전 캡처 범위와 민감한 창의 제외 설정을 확인할 만하다.
- **[ScribeDrop](https://github.com/DJsluxx/scribedrop)** · Whisper로 영상이나 음성을 글과 자막 형태로 바꾼다. 여러 파일을 PC에서 전사하고 편집기로 넘기기 좋다.
- **[SPAN Finder](https://github.com/LumiBearStudio/SpanFinder)** · Finder와 비슷한 창에서 여러 폴더를 탭과 분할 보기로 탐색한다. 두 디렉터리 간 파일을 비교하거나 이동하는 작업에 맞는다.
- **[Weiyu](https://github.com/Sutera-Diffusus/WeChat-daily)** · WeChat 대화에서 예전 메시지를 찾고 일별 내용을 요약할 수 있다. 개인 메시지를 다루는 만큼 실제 저장과 처리 범위를 확인할 만하다.
- **[WindowAssist](https://github.com/DOBOFood/WindowAssist)** · 모니터별 작업 공간과 창 위치를 조절한다. 여러 화면에서 정해진 업무 배치를 반복할 때 유용하다.
- **[Vakh](https://github.com/arbharadwaj/Vakh)** · Whisper로 음성을 오프라인에서 받아 적는다. 인터넷 연결 없이 짧은 글과 메모를 입력하고 싶을 때 볼 만하다.
- **[Yap](https://yapapp.cc/windows)** · Windows 앱에 말한 내용을 입력하는 로컬 음성 인식 도구다. 키보드 대신 말로 글을 쓰는 흐름에 맞는다.

<h2 id="desktop">Windows 외형과 설정</h2>

외형을 꾸미는 배경화면·위젯부터 탐색기와 작업 표시줄의 동작을 바꾸는 확장까지 들어 있다. 동작을 바꾸는 도구는 사용하는 Windows 버전의 호환성을 확인하는 게 중요하다.

- **[7+ Taskbar Tweaker](https://rammichael.com/7-taskbar-tweaker)** · 클릭과 드래그에 대한 작업 표시줄 동작을 바꾼다. 사용 중인 Windows 빌드의 지원 범위가 선택 기준이다.
- **[OpenShell](https://github.com/Open-Shell/Open-Shell-Menu)** · 시작 메뉴에 익숙한 클래식 탐색 방식을 되살린다. 최근 Windows에서 시작 메뉴 조작을 바꾸고 싶을 때 검토할 수 있다.
- **[EarTrumpet](https://eartrumpet.app/)** · 트레이에서 브라우저, 회의 앱, 음악 플레이어의 볼륨을 각각 바꾼다. 한 앱만 유독 시끄러운 상황을 해결하기 좋다.
- **[FluentFlyout](https://fluentflyout.com/)** · 재생 중인 곡을 작업 표시줄 근처의 플라이아웃에서 조작할 수 있다. 플레이어 창을 다시 여는 횟수를 줄인다.
- **[QTTabBar](https://qttabbar.wikidot.com/)** · 탐색기 창 하나에 폴더 탭을 여럿 띄우는 확장이다. 프로젝트 폴더 사이를 자주 오갈 때 맞는다.
- **[Rainmeter](https://www.rainmeter.net/)** · 바탕화면에 시계, 시스템 상태, 실행 버튼 같은 스킨을 배치한다. 직접 표시 항목을 골라 꾸미기에 좋다.
- **[Shell](https://nilesoft.org)** · 탐색기 우클릭 메뉴에 자주 쓰는 작업을 추가하고 위치를 바꾼다. 반복 메뉴 조작을 줄이는 용도다.
- **[Sucrose Wallpaper Engine](https://github.com/Taiizor/Sucrose)** · 영상과 웹 콘텐츠 등을 바탕화면에 띄우는 배경화면 엔진이다. 움직이는 배경에서 자원 사용도 함께 확인하면 좋다.
- **[Talkdedsec Visual](https://github.com/Talkdedsec1/tlk-visual)** · 밝기·대비와 감마, 색 온도를 조절한다. 모니터 자체 버튼을 자주 누르는 작업을 줄이는 데 맞는다.
- **[Themia](https://themia.app)** · 바탕화면 위에 투명한 위젯을 올려 시계나 즐겨찾는 항목을 확인하는 미관 도구다.
- **[TranslucentTB](https://github.com/TranslucentTB/TranslucentTB)** · 작업 표시줄을 투명 또는 반투명으로 표시한다. 창 상태에 따라 배경 처리 방식을 달리해 볼 수 있다.
- **[Wallpaper Engine](https://www.wallpaperengine.io/)** · 사용자 제작 애니메이션과 배경화면을 찾아 적용한다. 모니터별 배치와 재생 설정까지 꾸미고 싶을 때 맞는다.
- **[WindHawk](https://windhawk.net/)** · 모드 단위로 작업 표시줄 등 Windows 동작을 바꾼다. 문제를 좁힐 수 있도록 모드를 하나씩 적용하는 편이 좋다.
- **[YASB](https://github.com/amnweb/yasb)** · 작업 공간과 시스템 정보를 한 막대에 배치한다. 상태 바의 위치와 표시 내용을 직접 설계하고 싶은 사용자를 위한 도구다.
- **[ZBar](https://www.zhornsoftware.co.uk/archive/index.html#zbar)** · 다중 모니터에서 보조 화면의 작업 표시줄을 다루는 구형 유틸리티다. 최신 Windows의 내장 다중 모니터 옵션도 비교할 만하다.
- **[Classic Start](https://github.com/passionate-coder/Classic-Start)** · 클래식한 시작 메뉴와 탐색기 동작을 복원하는 예전 프로젝트다. 같은 계열의 OpenShell과 지원 버전을 비교할 수 있다.
- **[Clover](http://en.ejie.me/)** · 탐색기 안에서 브라우저처럼 폴더 탭을 여는 확장이다. 탐색기 자체 탭이 제공되는 환경에서는 필요한 추가 기능을 기준으로 고르면 된다.
- **[Windows 10 Login Background Changer](https://github.com/PFCKrutonium/Windows-10-Login-Background-Changer)** · Windows 10 로그인 화면 이미지를 바꾸려던 구형 도구다. 시스템 파일과 빌드에 영향을 줄 수 있어 기본 설정을 먼저 확인하는 편이 좋다.
- **[Lively Wallpaper](https://livelywallpaper.net/)** · 웹페이지나 영상을 움직이는 배경으로 쓸 수 있다. 직접 준비한 영상으로 여러 화면을 꾸미기에 좋다.
- **[ModernFlyouts](https://modernflyouts-community.github.io/)** · 음량이나 미디어 조작 때 잠깐 나타나는 Windows 팝업을 바꾼다. 현재 빌드의 플라이아웃과 충돌 여부를 확인할 항목이다.
- **[Search Deflector](https://github.com/spikespaz/search-deflector)** · 시작 메뉴의 웹 검색을 지정한 검색엔진으로 보내던 도구다. Windows 업데이트의 영향을 받는 연결이므로 지원 빌드를 확인해야 한다.
- **[TaskbarX](https://chrisandriessen.nl/projects/taskbarx)** · 작업 표시줄 아이콘을 중앙에 배치하는 도구다. 중앙 정렬이 기본으로 제공되는 Windows에서는 애니메이션과 세부 동작을 비교하면 된다.
- **[Cursor Selector](https://protagonistlabs.app/cursorselector/)** · 커서 테마의 모양을 미리 확인하고 묶음으로 바꾼다. 개별 포인터 설정을 하나씩 바꾸는 횟수를 줄인다.
- **[DesktopCat](https://desktopcat.com)** · 키보드나 마우스 움직임에 반응하는 바탕화면 고양이를 띄운다. 작업 화면을 꾸미는 작은 프로그램이다.
- **[Klakk](https://tryklakk.com/en/windows/?utm_source=awesome-windows&utm_medium=referral&utm_campaign=windows-discovery&utm_content=customization-en)** · 키를 누를 때 선택한 타건음이 나도록 한다. 하드웨어 변경 없이 키보드 소리 분위기를 바꾸는 용도다.
- **[Luma Desk](https://luma-desktop-widgets.gentlechar18.chatgpt.site/)** · 바탕화면 위젯의 위치와 테마를 로컬에서 편집한다. 자주 보는 요소를 화면 한쪽에 배치하기 좋다.
- **[Mechvibes X](https://github.com/FytikProdd/mechvibes-x)** · 키 입력에 맞춰 공간감 있는 타건음을 재생한다. 다른 키보드 스위치 느낌의 소리를 시험할 수 있다.
- **[PanelOS](https://emirmrkaljevic.github.io/panelos-site/)** · 케이스 안의 소형 USB 화면에 하드웨어 사용량과 음악 정보를 배치한다. 연결하려는 화면의 호환 여부가 중요하다.

<h2 id="hardware">하드웨어 진단과 시스템 관리</h2>

장비 정보를 읽는 도구와 실제 설정을 바꾸는 도구를 구별해 쓰면 된다. 느려진 PC라면 프로세스·온도·디스크 사용량에서 원인을 찾은 뒤 정리 대상을 잡는 편이 좋다.

- **[Advanced Renamer](https://www.advancedrenamer.com/)** · 순번, 촬영 정보나 정규식으로 파일명을 묶어서 바꾼다. 미리보기에서 충돌이나 잘못된 이름을 확인한 뒤 적용할 수 있다.
- **[balenaEtcher](https://etcher.balena.io/)** · OS 설치 이미지를 USB나 SD 카드에 굽는다. 쓸 매체를 잘못 고르면 기존 데이터가 지워질 수 있어 대상 확인이 중요하다.
- **[BleachBit](https://www.bleachbit.org/)** · 브라우저와 프로그램의 캐시, 임시 파일을 정리한다. 삭제 전 영역을 확인해 보존할 데이터까지 지우는 일을 줄인다.
- **[CleanMyPC](https://macpaw.com/cleanmypc)** · Windows의 불필요한 파일과 앱 흔적을 정리하던 프로그램이다. 새로 쓰는 경우 운영체제 지원과 현재 업데이트 상태를 먼저 확인할 항목이다.
- **[CPU-Z](https://www.cpuid.com/softwares/cpu-z.html)** · CPU 모델, 메인보드와 메모리 정보를 구체적으로 보여 준다. 업그레이드 전 부품 사양을 맞춰 볼 때 유용하다.
- **[CrystalDiskInfo](https://crystalmark.info/en/software/crystaldiskinfo/)** · 디스크의 SMART 속성과 온도를 본다. 오래된 저장장치에서 백업과 교체 시점을 판단하는 데 참고할 수 있다.
- **[CrunchyCleaner](https://github.com/Knuspii/CrunchyCleaner)** · 여러 앱의 캐시를 찾아 정리한다. 삭제 대상에 다시 내려받기 힘든 데이터가 포함되는지 미리 확인하는 편이 좋다.
- **[Fan Control](https://getfancontrol.com/)** · 센서 온도를 기준으로 팬 속도 곡선을 구성한다. 낮은 부하의 소음과 고부하의 냉각을 함께 조정할 수 있다.
- **[GPU-Z](https://www.techpowerup.com/gpuz/)** · 그래픽카드 모델, 메모리와 센서 수치를 살펴본다. 드라이버 문제나 GPU 인식 상태를 확인할 때 편하다.
- **[HardwareExporterWindows](https://github.com/naughtyGitCat/HardwareExporterWindows)** · Windows 장비에서 지표를 수집해 Prometheus와 Grafana로 보낸다. 여러 시점의 하드웨어 상태를 그래프로 남기는 용도다.
- **[HTTrack](https://www.httrack.com/)** · 열람 권한이 있는 사이트를 로컬에 보관해 오프라인에서 읽는다. 정적 문서에 맞으며 서버에서 실행되는 기능은 별도 환경이 필요하다.
- **[HWiNFO](https://www.hwinfo.com/)** · 부품 모델과 상세 센서 정보를 함께 본다. 긴 작업 중 온도나 전력의 변화를 진단할 때 쓸 수 있다.
- **[HWMonitor](https://www.cpuid.com/softwares/hwmonitor.html)** · 온도·전압과 팬 회전수를 한 화면에서 확인한다. 부하 테스트 전후의 시스템 상태를 비교하기 편하다.
- **[IrfanView](https://www.irfanview.com/)** · 여러 이미지 형식을 빠르게 열고 일괄 변환할 수 있다. 사진 폴더를 훑으며 크기를 통일하는 데 적합하다.
- **[LightBulb](https://github.com/Tyrrrz/LightBulb)** · 시간에 따라 화면 색 온도를 바꾼다. 야간 작업에 쓰되 색상 확인이 중요한 시간에는 조절을 끌 수 있다.
- **[LocalSend](https://localsend.org/)** · 같은 네트워크의 기기끼리 파일이나 문장을 바로 전달한다. 이메일이나 클라우드에 올리기 번거로운 근거리 전송에 맞는다.
- **[MultiDrive](https://multidrive.io/)** · 드라이브를 복제하거나 이미지로 백업하고 디스크 데이터를 지우는 작업을 수행한다. 작업 종류와 원본·대상 선택을 점검해야 한다.
- **[neohtop](https://github.com/Abdenasser/neohtop)** · 프로세스별 CPU와 메모리 사용량을 화면에서 살펴본다. 평소보다 PC가 느릴 때 자원을 많이 쓰는 앱부터 찾기 좋다.
- **[Nirsoft](https://www.nirsoft.net/utils/index.html)** · 네트워크, 시스템 정보, 파일 검사 등 작은 Windows 유틸리티를 모은 카탈로그다. 원하는 작업에 맞춰 개별 도구를 고르면 된다.
- **[PowerToys](https://learn.microsoft.com/en-us/windows/powertoys/install)** · 생산성 항목의 Microsoft PowerToys와 같은 묶음이다. 파일명, 창 배치와 키보드 설정 중 필요한 기능만 켤 수 있다.
- **[Process Hacker](https://systeminformer.sourceforge.io/)** · 프로세스, 핸들과 시스템 자원을 살펴보는 관리 도구다. 새 버전을 찾는다면 후속 이름인 System Informer도 확인할 수 있다.
- **[qBittorrent](https://qbittorrent.org/)** · BitTorrent로 합법적으로 배포되는 큰 파일을 전송한다. 파일별 우선순위와 전송 대기열을 관리할 수 있다.
- **[Rufus](https://rufus.ie/)** · 다운로드한 OS 이미지로 부팅 USB를 만든다. 설치할 컴퓨터의 펌웨어에 맞는 파티션 방식부터 확인하면 좋다.
- **[scrcpy](https://github.com/Genymobile/scrcpy)** · Android 화면을 USB나 Wi-Fi로 PC에 띄우고 키보드와 마우스로 조작한다. 앱을 시연하거나 실제 기기에서 문제를 확인할 때 유용하다.
- **[SDelete](https://technet.microsoft.com/en-us/sysinternals/sdelete.aspx)** · 명령줄에서 지정한 파일 등을 삭제하거나 디스크의 빈 공간을 정리한다. SSD와 스냅샷에 남는 사본은 별도로 고려해야 한다.
- **[Servy](https://github.com/aelassas/servy)** · 일반 프로그램을 Windows 서비스로 등록하고 상태를 관리한다. 로그인 없이 백그라운드에서 실행할 앱에 쓰인다.
- **[SpeedCrunch](https://speedcrunch.org/)** · 지난 계산식과 여러 함수, 단위를 함께 쓰는 데스크톱 계산기다. 반복 계산이나 긴 수식을 검토할 때 편하다.
- **[SyncThing](https://syncthing.net/)** · 중앙 클라우드 저장소 없이 지정한 기기 사이에서 폴더를 동기화한다. 삭제도 동기화될 수 있으므로 별도 백업과 함께 쓰기 좋다.
- **[TaskSlinger](https://taskslinger.net/)** · 프로세스, 서비스와 시작 앱을 한곳에서 점검한다. PC 진단 중 여러 Windows 관리 창을 오가는 시간을 줄인다.
- **[Twinkle Tray](https://twinkletray.com/)** · 트레이에서 외장 모니터별 밝기를 조절한다. 화면마다 다른 버튼을 직접 누르기 불편한 환경에 맞는다.
- **[Waltr](https://softorino.com/waltr/)** · PC에 있는 음악과 동영상을 iOS 기기에 넣는 도구다. 기존 라이브러리를 기기로 옮길 때 지원 형식을 확인할 만하다.
- **[WinFindr](https://winfindr.com/)** · 파일과 폴더, 레지스트리를 여러 검색 조건으로 훑는다. 설정 파일이나 관련 키의 위치를 모를 때 도움을 준다.
- **[WizTree](https://diskanalyzer.com/)** · 큰 파일과 폴더를 용량순이나 그림으로 찾아낸다. 디스크가 찼을 때 어느 작업 폴더부터 확인할지 정하기 좋다.
- **[GPU Shark](https://github.com/k1gs/Gpu-Shark)** · NVIDIA GPU 상태를 가볍게 표시하는 도구로 소개됐다. 문제 재현 중 부하나 온도를 함께 볼 때 쓰인다.

<h2 id="maintenance">유지관리와 보조 유틸리티</h2>

정리 도구는 비우기 전 삭제 목록과 되돌리기 방법을 살펴보고, USB와 디스크를 다루는 도구는 원본과 대상을 다시 확인한다.

### 유틸리티

- **[Carnac](http://code52.org/carnac/)** · 키보드 입력을 화면에 띄우는 데모 도구다. 말로 설명하기 힘든 단축키를 녹화 영상에 보여줄 수 있다.
- **[Ext2Fsd](http://www.ext2fsd.com/)** · Windows에서 Linux의 ext 계열 파티션에 접근하기 위한 드라이버다. 새 ext4 기능과 쓰기 호환성 때문에 중요한 원본은 복제본으로 확인하는 편이 좋다.
- **[Far](http://www.farmanager.com/index.php?l=en)** · 콘솔형 패널에서 파일과 아카이브를 탐색한다. 아래 Far Manager와 같은 제품을 짧은 이름으로 수록한 항목이다.
- **[Glary Utilities](http://www.glarysoft.com/)** · 정리와 유지관리 작업을 한 화면에 모은다. 사용할 기능과 삭제 대상이 무엇인지 확인하고 필요한 도구만 적용할 수 있다.
- **[Link Shell Extension](http://schinagl.priv.at/nt/hardlinkshellext/hardlinkshellext.html)** · 탐색기에서 심볼릭 링크, 하드 링크나 정션을 다룬다. 실제 파일을 복제하지 않고 여러 경로에서 접근하게 구성할 때 쓸 수 있다.
- **[rimraf](https://www.npmjs.com/package/rimraf)** · Node.js 환경에서 파일이나 폴더 트리를 재귀적으로 지운다. 프로젝트 빌드 산출물을 정리하는 스크립트에 맞는다.
- **[PowerPlanSwitcher](https://www.microsoft.com/en-us/store/p/powerplanswitcher/9nblggh556l3)** · 트레이에서 전원 계획을 바꾼다. 노트북의 배터리 사용과 전원 연결 상황에 맞춰 모드를 손쉽게 전환할 수 있다.
- **[SpaceMonger](https://www.stardock.com/products/spacemonger/)** · 디스크에서 큰 폴더가 차지하는 영역을 블록 크기로 표시한다. 남은 공간이 부족할 때 정리 후보를 시각적으로 찾는다.
- **[Speccy](https://www.piriform.com/speccy)** · PC의 부품과 주요 센서 정보를 요약한다. 장비 사양을 빠르게 정리할 때 사용할 수 있다.
- **[Sysinternals Suite](https://learn.microsoft.com/en-us/sysinternals/downloads/sysinternals-suite)** · 프로세스, 파일 접근, 시작 프로그램과 네트워크를 살펴보는 Microsoft 도구 모음이다. 조사 대상에 맞춰 개별 도구를 고르면 된다.
- **[Unlocker](http://www.softpedia.com/get/System/System-Miscellaneous/Unlocker.shtml)** · 다른 프로세스가 잡은 파일의 잠금을 풀기 위한 구형 유틸리티다. 가능하면 파일을 잡고 있는 앱부터 확인해 정상적으로 닫는 편이 좋다.
- **[WinDirStat](https://windirstat.info/)** · 파일 용량을 타일 지도와 폴더 트리로 표시한다. 디스크의 어느 경로에서 공간을 많이 쓰는지 찾기 좋다.
- **[Windows 10 Login Screen Changer](https://github.com/PFCKrutonium/Windows-10-Login-Background-Changer/releases/)** · 원문의 Windows 10 Login Background Changer와 같은 저장소의 릴리스 링크다. 오래된 Windows 10 환경용 참고 항목이다.
- **[Acrosync](https://acrosync.com/windows.html)** · rsync 방식으로 로컬과 서버 사이에 파일을 동기화할 수 있다. 같은 폴더가 조금씩 갱신되는 원격 백업에 맞는다.
- **[AddToSendTo](https://pyscripts.aashutosh.dev/AddToSendTo/)** · 탐색기 우클릭의 보내기 목록에 목적지를 추가한다. 같은 폴더로 파일을 자주 옮길 때 반복 탐색을 줄일 수 있다.
- **[Bandicam](https://www.bandicam.com)** · 게임이나 화면을 녹화하고 마이크 음성을 포함할 수 있다. 녹화 범위와 파일 형식을 먼저 정하는 작업에 적합하다.
- **[Econap](https://econap.de)** · 작업이 돌아가는 중에 PC가 자동 절전으로 들어가는 것을 관리한다. 긴 다운로드나 렌더링 중에 쓸 수 있다.
- **[ExifCleaner](https://exifcleaner.com)** · 사진과 영상에 들어 있는 위치·촬영 정보 같은 메타데이터를 제거한다. 파일을 외부에 전달할 때 공유할 정보를 줄일 수 있다.
- **[Far Manager](http://www.farmanager.com/)** · 양쪽 패널과 키보드로 폴더를 탐색하고 파일을 옮긴다. 긴 경로를 반복 이동하는 텍스트 기반 파일 작업에 맞는다.
- **[Retroshare](https://retroshare.cc/)** · 신뢰 관계에 있는 사용자와 P2P로 메시지와 파일을 주고받는다. 폐쇄적인 그룹에서 직접 연결하는 방식이 필요할 때 검토할 수 있다.
- **[SetToStartup](https://pyscripts.aashutosh.dev/SetToStartup/)** · 로그인 시 실행할 앱이나 스크립트를 Windows 시작 폴더에 등록한다. 반복해서 켜는 개인 도구를 자동으로 열 때 쓸 수 있다.
- **[winreg-cli](https://github.com/notlmn/winreg-cli)** · 명령줄에서 Windows 레지스트리를 조회하거나 편집한다. 변경 사항을 반복 적용해야 할 때 대상 키를 확인하며 사용할 수 있다.
- **[YaCy](https://yacy.net/)** · 여러 노드에서 웹 페이지의 검색 인덱스를 모으는 분산 검색엔진이다. 검색 인프라가 동작하는 방식을 실험할 때 볼 만하다.
- **[ZeroNet](https://zeronet.io/)** · P2P로 웹 콘텐츠를 제공하는 분산 웹 프로젝트다. 기존 네트워크나 사이트를 참고할 경우 현재 배포 상태를 확인할 항목이다.
- **[AirGlass](https://jdkuk.github.io/AirGlass/)** · Apple 기기에서 보낸 AirPlay 화면과 소리를 Windows PC에서 받는다. 같은 네트워크에서 기기 화면을 보여 주는 데 쓸 수 있다.
- **[APE Viewer](https://apeviewer.com/)** · 원격 PC의 화면과 소리를 받고 파일이나 게임 컨트롤러 입력을 전달한다. 멀티미디어 원격 접속이 필요할 때 살펴볼 수 있다.
- **[Aperture](https://stylebending.github.io/Aperture/)** · 터미널 UI에서 Windows 설정과 진단 정보를 훑는 도구다. 시스템 점검 도중 여러 GUI를 여는 횟수를 줄이는 용도다.
- **[BCUninstaller](https://www.bcuninstaller.com/)** · 설치된 프로그램을 찾아 여러 개를 묶어 제거한다. 새로 받은 PC의 불필요한 소프트웨어 목록을 검토하기 좋다.
- **[DiskGeek](https://techygeekshome.info/diskgeek/)** · 드라이브 사용량과 중복 파일을 찾고 시점 사이의 변화를 비교한다. 어느 폴더가 갑자기 커졌는지 조사할 때 참고할 수 있다.
- **[DotaSense](https://dotasense.com/)** · Dota 2의 주요 이벤트 시점을 알리는 보조 도구다. 멀티플레이에서 사용할 경우 게임 운영 정책과 표시 범위를 확인할 항목이다.
- **[Driver Readiness Inspector](https://github.com/titanfyre/Driver-Readiness-Inspector)** · 장치와 드라이버의 상태를 읽기 전용으로 점검한다. 업데이트를 적용하기 전에 어떤 장치의 준비가 필요한지 살펴볼 수 있다.
- **[File Labs](https://protagonistlabs.app/filelabs/)** · 두 패널 사이에서 파일을 복사하고 결과의 검증 기능을 쓸 수 있다. 큰 데이터 묶음을 다른 디스크로 옮길 때 후보다.
- **[HotkeyScan](https://protagonistlabs.app/hotkeyscan/)** · 키 조합을 이미 사용 중인 앱을 찾는 도구다. 전역 단축키가 작동하지 않을 때 충돌 원인을 살펴보기 좋다.
- **[LeanFPS](https://leanfps.com/)** · 게임 성능을 측정하고 Windows 설정을 하나씩 바꿔 비교한다. 변경을 개별적으로 되돌리며 실제 FPS 차이를 볼 수 있다.
- **[Lume](https://protagonistlabs.app/lume/)** · Alt+Space로 앱 검색창을 여는 키보드 런처다. 자주 여는 앱을 짧은 조작으로 실행할 수 있다.
- **[MangoDisk](https://mangodisk.app/)** · 디스크의 큰 항목과 중복을 찾고 정리할 대상을 고른다. 어떤 파일이나 앱이 공간을 차지하는지 먼저 확인하는 데 쓸 수 있다.
- **[Mist](https://github.com/smith505/mist-releases)** · 화면을 캡처하고 필요한 부분을 정리해 공유하는 도구다. 매번 같은 공유 단계를 밟는 업무에서 후보가 된다.
- **[Mole](https://github.com/tw93/Mole/tree/windows)** · 명령줄에서 캐시와 앱 흔적을 살피고 시스템 상태를 확인한다. 원문이 가리키는 Windows 브랜치는 기본 macOS 배포와 구분된다.
- **[SafeSweep](https://safesweep.sk1ff.chatgpt.site/)** · 임시 파일과 캐시를 지우기 전에 목록으로 검토한다. 대상과 예상 확보 용량을 확인하고 정리하는 용도다.
- **[ShotsGlow](https://shotsglow.com/)** · 캡처에 배경과 주석, 흐림 처리를 적용한다. 문서에 넣을 설명 이미지에서 민감한 부분을 가려야 할 때 쓸 수 있다.
- **[SpaceScan](https://protagonistlabs.app/spacescan/)** · NTFS 정보를 활용해 큰 파일과 중복 후보를 찾는다. 지우기 전에 먼저 저장공간의 구성을 파악하는 데 유용하다.
- **[Sysoptimizer](https://protagonistlabs.app/sysoptimizer/)** · 시작 앱과 시스템 서비스를 살피고 설정 변경을 관리한다. 여러 변경을 한꺼번에 적용하기 전에 되돌리기 범위를 확인할 수 있다.
- **[UpWatchr](https://upwatchr.io)** · 웹사이트나 서비스에 주기적으로 접속해 가동 여부를 확인한다. 개인 서버에서 장애가 시작된 시점을 로컬에서 추적할 수 있다.
- **[WindowsWidgets](https://github.com/emretulek/WindowsWidgets)** · Windows 바탕화면에 필요한 위젯을 올린다. 자주 보는 정보를 작업 창 바깥에 배치하고 싶을 때 후보다.
- **[Xenon](https://xenon-app.com/)** · 보조 화면에 시스템 상태와 미디어·방송 제어를 배치한다. 스트리밍이나 작업용 PC에서 제어판을 따로 보고 싶을 때 맞는다.
- **[RenomeeAI](https://renomeeai.com)** · 원하는 규칙을 문장으로 지정해 여러 파일명을 한꺼번에 바꾼다. 적용 전에 결과와 원래 파일명의 대응을 검토하는 편이 좋다.
- **[softx64](https://softx64.ir)** · Windows 무료 프로그램을 분류별로 발견하고 배포 위치를 찾아가는 카탈로그다. 개별 앱의 공식 배포처를 비교하면서 탐색할 수 있다.

### Windows 10 설정

- **[Win10-Initial-Setup-Script](https://github.com/Disassembler0/Win10-Initial-Setup-Script)** · Windows 10에서 초기 설정을 반복 적용하는 PowerShell 모음이다. 오래된 버전을 대상으로 하므로 현재 빌드에서 원하는 설정만 확인할 항목이다.

<h2 id="capture">화면 녹화와 스크린샷</h2>

짧은 버그 재현은 LICEcap 같은 GIF 도구로, 카메라와 마이크까지 포함한 강의·방송은 OBS Studio로 구성할 수 있다. 한 장을 찍어 보낼 때는 캡처 후 주석과 공유 단계가 얼마나 짧은지가 중요하다.

### 화면 녹화·캡처

- **[Fraps](https://www.fraps.com/)** · 구형 DirectX·OpenGL 게임을 녹화하고 프레임을 확인하는 데 쓰인다. 최신 게임과 코덱을 쓰려면 호환 여부부터 보는 편이 좋다.
- **[LICEcap](https://www.cockos.com/licecap/)** · 작은 화면 영역의 움직임을 GIF로 바로 남긴다. 버그 재현이나 짧은 사용법을 이슈에 붙이기 좋다.
- **[OBS Studio](https://obsproject.com/)** · 창·게임·웹캠과 음성을 장면으로 구성해 녹화하거나 생방송한다. 여러 입력 소스를 전환하는 데 유용하다.
- **[Snipping Tool](https://support.microsoft.com/en-in/help/13776/windows-use-snipping-tool-to-capture-screenshots)** · Windows에 포함된 영역 캡처 도구다. 보이는 화면 일부를 자르고 바로 붙여넣는 일에 빠르다.
- **[YAKC](https://github.com/iammodev/YAKC)** · 누른 키와 마우스 클릭을 화면에 보여준다. 사람에게 조작 순서를 설명하는 영상이나 라이브 데모에 잘 맞는다.
- **[ZoomIt](https://technet.microsoft.com/en-us/sysinternals/zoomit.aspx)** · 발표 도중 화면을 확대하고 펜으로 표시한다. 화면 전체를 공유하며 메뉴나 코드 한 줄을 강조하기 좋다.

### 스크린샷

- **[Capter](https://github.com/decipher3114/Capter)** · 필요한 화면 영역을 짧은 조작으로 캡처한다. 기본 캡처 기능을 가진 작은 앱을 찾을 때 후보다.
- **[Flameshot](https://flameshot.org/)** · 영역을 선택한 뒤 화살표나 문자 등을 얹어 캡처를 완성한다. 버그 리포트에 어떤 부분이 문제인지 표시하기 좋다.
- **[Greenshot](https://getgreenshot.org/)** · 창이나 영역을 곧바로 캡처하고 중요한 부분을 강조한다. 빠르게 안내 이미지를 만들어야 하는 지원 업무에 맞는다.
- **[iScribby](https://iscribby.com/)** · 현재 화면 위에서 직접 그린 뒤 결과를 복사한다. 캡처 파일을 따로 편집기에 열지 않고 설명을 남기기 편하다.
- **[Lightshot](https://app.prntscr.com/en/index.html)** · 캡처할 범위를 고른 뒤 간단한 선과 글을 추가한다. 파일에 저장할지 온라인으로 공유할지 구분해 쓰면 된다.
- **[ShareX](https://getsharex.com/)** · 캡처에서 이미지 주석, 저장·복사·업로드까지 단계별 동작을 지정한다. 같은 방식의 스크린샷을 반복 생산하기 좋다.

<h2 id="video">영상 편집·변환·재생</h2>

편집을 마친 파일의 크기나 코덱만 바꾸려면 HandBrake·Shutter Encoder를, 타임라인과 효과까지 필요하면 DaVinci Resolve·Kdenlive·Shotcut을 비교할 수 있다.

- **[DaVinci Resolve](https://www.blackmagicdesign.com/products/davinciresolve/)** · 타임라인 편집에서 색보정과 음향 후반 작업까지 이어서 만든다. 여러 카메라 영상이나 색을 맞춰야 하는 작업에 맞는다.
- **[FrameShift](https://gaurox.dev/frameshift/)** · 파일을 우클릭해 영상·오디오·이미지 형식을 바꾸거나 크기를 줄인다. 편집기를 열지 않고 전달용 파일을 만들기 좋다.
- **[HandBrake](https://handbrake.fr/)** · 영상의 해상도와 코덱, 비트레이트를 바꿔 파일 크기와 재생 호환성을 조절한다. 기기에서 재생할 사본을 만드는 데 맞는다.
- **[Kdenlive](https://kdenlive.org/en/download/)** · 여러 트랙의 영상을 자르고 전환과 타이틀을 붙인다. 짧은 설명 영상이나 개인 제작물을 완성하기 좋다.
- **[mpv](https://mpv.io/)** · 단축키와 설정 파일로 재생 동작을 조절할 수 있다. 자막과 필터를 직접 구성하거나 자동화에서 재생기를 호출하기에 편하다.
- **[Olive Video Editor](https://www.olivevideoeditor.org/)** · 효과 합성과 타임라인을 함께 다루는 영상 편집기다. 새 프로젝트에 쓰려면 필요한 기능의 구현 상태를 확인할 만하다.
- **[PotPlayer](https://potplayer.tv/)** · Windows에서 다양한 형식의 영상과 자막을 열고 재생 설정을 세밀하게 다룬다.
- **[Screenbox](https://github.com/huynhsontung/Screenbox)** · VLC 기반 재생 기능을 Windows 스타일 인터페이스로 제공한다. 로컬 영상 라이브러리를 간결한 앱에서 열고 싶을 때 맞는다.
- **[ScreenToGif](https://www.screentogif.com/)** · 화면을 찍어 프레임별로 손본 뒤 GIF나 영상으로 만든다. 데모에서 대기 시간이나 불필요한 프레임을 덜어내기 좋다.
- **[Shotcut](https://www.shotcut.org/download/)** · 트랙, 필터와 전환으로 로컬 영상 클립을 편집한다. 편집물이 단순하고 여러 파일 형식을 써야 할 때 후보다.
- **[Shutter Encoder](https://www.shutterencoder.com/)** · 영상 변환 외에 재포장, 추출과 일괄 작업을 폭넓게 다룬다. 편집 프로그램에 넣기 전 소재 형식을 통일하는 데 편하다.
- **[VLC](https://www.videolan.org/vlc/index.html)** · 동영상·음원 파일과 네트워크 스트림을 폭넓게 연다. 기본 플레이어에서 열리지 않는 파일을 확인하는 데 유용하다.
- **[SMPlayer](https://sourceforge.net/projects/smplayer/)** · 동영상마다 마지막 재생 위치와 선택한 자막 등 설정을 기억한다. 이어서 볼 영상이 많은 사람에게 맞는다.
- **[Open Broadcaster Software](https://obsproject.com/)** · OBS Studio의 풀네임으로 따로 적힌 항목이다. 같은 도구를 써서 화면과 마이크 입력을 장면별로 녹화하고 송출한다.
- **[VidCutter](https://github.com/ozmartian/vidcutter)** · 영상 일부를 잘라내거나 두 파일을 잇는 간단한 컷 편집기다. 효과와 자막이 필요 없는 짧은 편집을 처리하기 좋다.
- **[Videotape](https://usuaia.com/videotape)** · Windows에서 동영상 재생에 초점을 둔 간결한 플레이어다. 큰 라이브러리 관리보다 개별 파일 열기가 잦을 때 후보다.
- **[Arroxy](https://orionus.dev/arroxy/)** · 권한이 있는 영상·음원과 관련 자막을 로컬로 정리한다. 다운로드를 허용한 출처의 재생 목록을 보관할 때 쓸 수 있다.
- **[Flowtake](https://jnx03.github.io/Flowtake/)** · 화면을 녹화하고 같은 앱의 타임라인으로 다듬어 MP4로 내보낸다. 짧은 제품 데모의 녹화와 편집을 이어서 처리하기 좋다.
- **[LiveFaceSwap AI](https://livefaceswap.ai/)** · 영상의 얼굴을 합성해 가상 카메라로 보내는 도구로 소개됐다. 동의받은 피사체나 자체 캐릭터의 창작·시험 용도에 한정해 볼 수 있다.
- **[Video Downloader for PowerToys Run](https://github.com/ruslanlap/PowerToysRun-VideoDownloader)** · PowerToys Run에서 다운로드 권한이 있는 영상의 보관 작업을 시작하는 확장이다. 파일을 따로 찾지 않고 명령 팔레트에서 호출할 수 있다.

<h2 id="audio">음악 제작과 오디오 재생</h2>

음악 한 곡을 관리하는 데도 편집, 태그 정리, 재생이라는 세 작업이 있다. 팟캐스트 편집은 Audacity·Tenacity, 앨범 정보는 Mp3tag·Picard, 다중 트랙 제작은 DAW에서 시작하면 된다.

- **[Ableton Live](https://www.ableton.com/en/live/)** · 클립을 조합해 곡 구조를 시험하고 라이브에서 재생 순서를 즉석으로 바꿀 수 있다. 공연과 제작을 오가는 작업에 맞는다.
- **[Audacity](https://audacityteam.org/)** · 인터뷰나 내레이션을 녹음한 뒤 잘라 붙이고 잡음을 줄이는 데 적합하다. 짧은 오디오 작업부터 시작하기 좋다.
- **[AudioNodes](https://audionodes.com/)** · 노드를 연결해 신시사이저, MIDI, 효과의 신호 흐름을 조립한다. 소리가 만들어지는 경로를 직접 바꿔 보고 싶을 때 쓴다.
- **[Cider](https://cider.sh/)** · Apple Music 계정으로 스트리밍을 듣는 별도 클라이언트다. 같은 서비스를 다른 데스크톱 인터페이스로 사용하고 싶을 때 비교할 수 있다.
- **[Dopamine](https://github.com/digimezzo/dopamine)** · 디스크에 모아둔 음원을 아티스트·앨범별로 탐색하고 재생한다. 로컬 음악 폴더를 라이브러리로 정리하는 용도다.
- **[DuckDeck](https://duckdeck.app/)** · 게임을 끄거나 창을 바꾸지 않고 음악 소리를 낮춘다. Discord로 대화할 때 배경 음악이 말을 덮는 상황에 맞는다.
- **[FL Studio](https://www.image-line.com/)** · 피아노 롤과 패턴 편집을 중심으로 비트와 멜로디를 쌓고 믹싱하는 DAW다. 루프에서 곡을 전개하기 좋다.
- **[FlexASIO](https://flexasio.com/)** · 전용 ASIO 드라이버가 없는 장치에서도 DAW와 오디오 입출력을 연결해 버퍼와 지연을 조정할 수 있다.
- **[Foobar2000](https://www.foobar2000.org/)** · 로컬 음원을 재생하고 라이브러리 표시나 출력 방식을 세밀하게 꾸밀 수 있다. 모아둔 파일과 재생 품질을 직접 관리하는 사람에게 맞는다.
- **[Mixxx](https://mixxx.org/)** · 두 곡의 박자와 전환을 맞추는 DJ용 믹싱 도구다. 집에서 세트를 연습하거나 컨트롤러를 연결해 공연을 준비할 수 있다.
- **[Mp3tag](https://www.mp3tag.de/en/)** · 흩어진 음악 파일의 아티스트, 트랙 번호, 앨범 커버를 일괄 정리한다. 태그를 원하는 규칙으로 직접 고치는 데 적합하다.
- **[MusicBrainz Picard](https://picard.musicbrainz.org/)** · MusicBrainz의 발매 정보를 대조해 곡과 앨범 태그를 채운다. 파일명이 엉킨 컬렉션을 식별할 때 유용하다.
- **[musikcube](https://musikcube.com/)** · 터미널에서 앨범을 고르고 재생 목록을 탐색할 수 있다. GUI를 열지 않고 로컬 음악을 듣는 용도다.
- **[Nora](https://noramusic.netlify.app/)** · 로컬 음악을 앨범과 재생 목록으로 모아 듣는 앱이다. 스트리밍 대신 보유한 음원 파일을 중심으로 쓸 때 후보가 된다.
- **[Tenacity](https://tenacityaudio.org/)** · Audacity에서 갈라져 나온 오디오 편집기다. 파형을 보며 파일을 자르고 여러 트랙을 정리하는 작업에 쓸 수 있다.
- **[AIMP](http://www.aimp.ru/)** · 여러 형식으로 보관한 로컬 곡을 하나의 플레이리스트로 재생하기 좋다. 데스크톱 음악 재생과 라이브러리 관리를 함께 맡길 수 있다.
- **[CDex](http://www.cdex.fr/)** · 보유한 음악 CD의 트랙을 파일로 옮기는 리퍼다. CD를 로컬 라이브러리로 정리할 때 살펴볼 수 있다.
- **[K-Lite Codecs](http://www.codecguide.com/download_kl.htm)** · Windows 플레이어에서 특정 파일이 안 열릴 때 쓰는 코덱·필터 모음이다. 동봉된 플레이어로 형식 호환 문제도 비교할 수 있다.
- **[Qtractor](https://www.qtractor.org/)** · Linux에서 오디오와 MIDI를 트랙별로 편곡하는 시퀀서다. Linux용으로 제작돼 Windows 목록에서는 참고 항목으로 볼 수 있다.
- **[Reaper](http://www.reaper.fm/download.php)** · 여러 마이크를 녹음하고 트랙별 편집, 효과, 믹싱을 한 프로젝트에서 처리한다. 단축키와 작업 흐름을 직접 구성하기 좋다.
- **[Winamp](http://www.winamp.com/)** · 음악 파일을 재생 목록에 담아 듣는 클래식 플레이어다. 스킨과 기존 로컬 라이브러리 사용 경험을 중시할 때 살펴볼 수 있다.
- **[Musicbee](http://getmusicbee.com/)** · 많은 음원을 태그와 앨범으로 정리하고 탐색한다. 재생과 컬렉션 관리를 한 앱에 맡기고 싶을 때 맞는다.
- **[Exact Audio Copy](http://www.exactaudiocopy.de/)** · 오디오 CD를 읽어 파일로 보존한다. 오래된 CD를 옮길 때 판독 결과를 확인하며 복사할 수 있다.
- **[Kodi](https://kodi.tv/)** · 영화와 음악을 한 라이브러리로 모아 TV처럼 탐색하는 미디어 센터다. 거실 PC나 로컬 미디어 보관함에 맞는다.
- **[Resonic](https://resonic.at/)** · 폴더를 빠르게 훑으며 오디오를 미리 듣는 플레이어다. 효과음이나 샘플 파일 수십 개를 골라낼 때 유용하다.
- **[WACUP](https://getwacup.com/preview)** · Winamp 사용 방식에 익숙한 사람이 기존 라이브러리와 스킨을 이어서 살펴볼 수 있는 커뮤니티 프로젝트다.
- **[BluetoothHandsFreeToggle](https://github.com/Avazbek22/BluetoothHandsFreeToggle)** · 헤드셋이 통화 프로필로 바뀌며 음악 소리가 탁해질 때 핸즈프리 기능을 전환한다. 전환하면 헤드셋 마이크 사용에도 영향이 갈 수 있다.
- **[MyMusik](https://mymusik.app/)** · 인터넷 연결 없이 개인 음원을 정리하고 재생한다. 모아둔 음악을 다른 형식으로 바꾸는 작업도 한곳에서 시도할 수 있다.
- **[VPX](https://itch.io/t/6840267/vpx-see-the-sound-wave-a-music-player-with-a-live-oscilloscope)** · 재생하면서 파형을 확인할 수 있는 음악 플레이어다. 음원 파일을 탐색하고 원하는 구간으로 이동하는 데 맞는다.

<h2 id="design">그래픽·디자인·CAD</h2>

UI 협업, 사진 보정, 벡터 그래픽과 치수 기반 CAD는 필요한 파일 형식부터 다르다. 최종 산출물이 FIG·SVG·STL 중 무엇인지 정하면 도구를 고르기 쉽다.

### 그래픽·디자인

- **[Affinity](https://www.affinity.studio/photo-editing-software)** · 사진 보정, 벡터 작업과 편집 디자인을 이어서 처리하는 도구다. 이미지와 문서 레이아웃을 자주 오가는 디자인 업무에 맞는다.
- **[Aseprite](https://www.aseprite.org/)** · 픽셀 단위 그림과 스프라이트 애니메이션을 만든다. 게임용 스프라이트 시트를 만드는 데 특히 유용하다.
- **[Aspect](https://aspect.bildhuus.com/)** · 사진 컬렉션을 정리하고 장치 사이에서 직접 동기화하는 작업에 초점을 둔 앱이다. 원본 관리 방식을 기준으로 고를 수 있다.
- **[Blender](https://www.blender.org/)** · 메시를 모델링하고 재질, 조명, 애니메이션을 적용해 렌더링한다. 3D 스틸 이미지부터 영상 제작까지 한 파일에서 이어갈 수 있다.
- **[Ente Photos](https://ente.io/)** · 사진과 영상을 암호화해 백업하고 앨범을 공유할 수 있다. 개인 사진의 보관과 기기간 열람을 함께 해결하는 후보다.
- **[Figma](https://www.figma.com/)** · UI 화면과 컴포넌트, 클릭 가능한 프로토타입을 팀과 공동 편집한다. 디자인 시안에 피드백을 받는 흐름에 맞는다.
- **[GIMP](https://www.gimp.org/)** · 이미지를 레이어와 마스크로 편집한다. 사진 합성, 투명 이미지 제작과 기본 보정 등 범용 작업에 두루 쓸 수 있다.
- **[Inkscape](https://inkscape.org/en/)** · SVG로 아이콘과 도형, 경로를 편집한다. 크기를 바꿔 써야 하는 로고나 기술 다이어그램을 만들기 좋다.
- **[Krita](https://krita.org/)** · 브러시와 펜 타블렛을 활용한 드로잉에 강하다. 스케치, 채색과 일러스트 작업에 맞는다.
- **[Lunacy](https://icons8.com/lunacy)** · 화면 디자인을 만들며 아이콘·일러스트 등 내장 리소스를 함께 사용할 수 있다. UI 시안을 빠르게 구성하기 좋다.
- **[Oculante](https://github.com/woelper/oculante)** · 여러 이미지 파일을 가볍게 열어 비교하는 뷰어다. 프로젝트의 중간 산출물을 빠르게 점검하는 데 맞는다.
- **[Paint.NET](https://www.getpaint.net/index.html)** · Windows에서 레이어, 선택 영역과 효과로 이미지를 손본다. 스크린샷 정리나 간단한 그래픽 편집에 들어가기 쉽다.
- **[pngquant](https://pngquant.org/)** · PNG에서 사용할 색 수를 줄여 파일 크기를 낮춘다. 웹 에셋을 일괄 변환할 때 품질 차이를 확인하기 좋다.
- **[MapTiler](https://www.maptiler.com/)** · 좌표가 있는 래스터 지도를 웹 지도에 올릴 타일로 가공한다. 지도에 도면이나 항공 사진을 겹쳐 볼 때 맞는다.
- **[GNU Image Manipulation Program](http://www.gimp.org/)** · 원문에 GIMP의 풀네임으로 별도 등재됐다. 같은 프로그램에서 사진을 보정하거나 이미지 레이어를 합성한다.
- **[DESIGN:OS Studio](https://jangtrinh.github.io/design-os-studio/)** · FIG 파일을 열고 저장하는 UI 디자인 편집기로 소개됐다. 기존 설계 파일의 호환성과 필요한 MCP 연결을 확인해 볼 수 있다.
- **[Lightable](https://hidaydream.cloud/lightable/en/)** · 비슷한 사진을 나란히 비교하면서 별점과 XMP 태그를 기록한다. 대량 촬영분에서 보정할 컷을 추리는 데 맞는다.
- **[Thumbico](https://www.aurelitec.com/thumbico/)** · 탐색기에서 보이는 아이콘·썸네일을 이미지로 내보낸다. 앱이나 사용 설명서에 쓸 작은 에셋을 빠르게 확보할 수 있다.
- **[Screen Studio Kit](https://martingruner.com/projects/screenshot-studio)** · 앱 스토어 제출용 스크린샷을 규격과 언어별로 정리한다. 릴리스마다 크기나 텍스트를 반복 수정할 때 쓰기 좋다.

### CAD·설계

- **[FreeCAD](https://www.freecad.org)** · 스케치 치수와 제약을 수정해 부품 모델을 갱신한다. 도면 수정이 잦거나 3D 프린터로 시제품을 뽑을 때 유용하다.

<h2 id="communication">메신저와 이메일</h2>

같은 팀이 이미 쓰는 서버와 계정을 먼저 본다. 대화 통합 앱과 비공식 클라이언트는 계정 연결 범위와 서비스 정책을 함께 확인한다.

### 메신저·통신

- **[LegCord](https://legcord.app/)** · Discord 웹 클라이언트를 데스크톱에 감싼 비공식 앱이다. 테마와 확장 사용이 목적이라면 계정에 적용되는 서비스 정책도 확인할 만하다.
- **[Beeper](https://beeper.com)** · 서비스별로 흩어진 채팅을 한 받은편지함에서 찾고 답장하는 도구다. 필요한 서비스의 연동 방식을 기준으로 고르면 된다.
- **[Discord](https://discord.com/)** · 방별로 텍스트·음성 채팅과 화면 공유를 제공한다. 게임 파티부터 커뮤니티 운영까지 한 서버에서 관리할 수 있다.
- **[Equicord](https://github.com/Equicord/Equicord)** · Vencord를 기반으로 더 많은 플러그인을 선택할 수 있는 커뮤니티 프로젝트다. 비공식 클라이언트 수정에 대한 서비스 정책을 확인할 항목이다.
- **[Franz](https://meetfranz.com/)** · 업무용과 개인용 웹 메신저를 탭으로 모은다. 계정과 앱 창이 너무 많이 열리는 상황을 줄이는 데 맞는다.
- **[Matrix](https://matrix.org/)** · 서로 다른 서버와 클라이언트가 같은 대화방에 참여할 수 있게 하는 통신 규격이다. 앱을 고를 때 Element 같은 구현을 함께 보면 된다.
- **[Stoat](https://stoat.chat/)** · 서버와 채널을 중심으로 커뮤니티 대화를 구성하는 서비스다. 원문 다른 목록의 Revolt는 같은 프로젝트의 이전 이름이다.
- **[Element](https://element.io/)** · Matrix 계정으로 대화와 방을 관리한다. 서버를 직접 운영하거나 다른 서버의 사용자와 대화할 때 선택할 수 있는 클라이언트다.
- **[Telegram](https://desktop.telegram.org/)** · 대규모 그룹과 구독형 채널을 운영하기 좋다. 일상 대화와 채널 배포를 한 앱에 모을 수 있다.
- **[Threema](https://threema.ch)** · 개인정보 보호를 중시하는 메시징 앱이다. 함께 쓸 사람이 이용할 수 있는 계정과 클라이언트 배포 조건도 살펴볼 만하다.
- **[Unigram](https://github.com/UnigramDev/Unigram)** · Windows에서 Telegram 대화를 열 수 있는 별도 클라이언트다. 데스크톱 조작 방식이 취향에 맞는지 비교할 수 있다.
- **[Vencord](https://vencord.dev)** · 테마와 플러그인으로 Discord 인터페이스를 바꾼다. 데스크톱 클라이언트 수정 전 서비스 정책과 확장 출처를 확인할 항목이다.
- **[Waow](https://dedg3.com/wao/)** · WhatsApp Web을 별도 데스크톱 창에서 쓰는 클라이언트다. 브라우저 탭과 대화 창을 분리하려는 경우에 맞는다.

### 채팅·메신저

- **[Hexchat](https://hexchat.github.io/news/2.16.2.html)** · IRC 서버와 채널을 동시에 열 수 있는 XChat 계열 클라이언트다. 마지막 릴리스 이후에는 유지보수 상태를 고려해 사용해야 한다.
- **[LimeChat](http://limechat.net)** · IRC 대화와 채널을 관리하는 클라이언트다. 사용하려는 운영체제에 맞는 배포판을 확인할 항목이다.
- **[Caprine](https://github.com/sindresorhus/caprine)** · Facebook Messenger를 데스크톱 창에서 쓰는 비공식 앱이다. 브라우저 탭 없이 대화창을 분리하고 싶을 때 후보다.
- **[mIRC](http://www.mirc.com/)** · Windows의 여러 IRC 네트워크에 접속해 채널과 개인 메시지를 관리한다. 스크립트로 조작을 맞춤 설정할 수 있다.
- **[Quassel](http://quassel-irc.org/)** · IRC 연결을 유지하는 코어에 여러 클라이언트를 붙일 수 있다. 기기를 바꿔도 같은 채널과 기록을 이어 보기 좋다.
- **[Mattermost](https://mattermost.com/)** · 자체 호스팅이 가능한 팀 채팅 도구다. 개발팀이 저장 위치와 봇 연동을 직접 관리하는 데 적합하다.
- **[Revolt](https://developers.stoat.chat/faq.html/)** · 원문에 남아 있는 Stoat의 이전 이름이다. 서버와 채널로 구성한 커뮤니티 채팅을 찾는 경우 현재 프로젝트를 함께 보면 된다.
- **[Rocket.Chat](https://rocket.chat/)** · 채팅, 채널과 협업 기능을 조직의 환경에 연결할 수 있다. 직접 운영하는 메시징 공간을 비교할 때 볼 만하다.
- **[Booth](https://shadi-alrashoodi.github.io/booth/)** · 친구 몇 명과 게임하면서 음성·문자 대화와 화면 공유를 하기 위한 작은 그룹용 도구다.

### 이메일

- **[BlueMail](https://www.bluemail.me/desktop/)** · 여러 제공업체의 메일 계정을 한 받은편지함에서 확인한다. 개인 계정과 업무 계정의 전환이 잦을 때 맞는다.
- **[Mailbird](https://www.mailbird.com/)** · Windows에서 여러 IMAP·POP 계정을 묶고 레이아웃을 조절할 수 있다. 데스크톱 사용감과 계정 관리를 함께 보고 고를 만하다.
- **[Mailspring](https://getmailspring.com/)** · 여러 받은편지함과 대화 스레드를 한데 모은다. 답장을 빠르게 보내면서 여러 계정을 오가는 사람을 위한 후보다.
- **[Nubo Email](https://nubo.email)** · 메일과 일정, 파일 공유, 팀 대화를 함께 제공한다. 협업 기능 전체를 묶어 쓰고 싶은 소규모 팀이 살펴볼 수 있다.
- **[Postbox](https://support.postbox-inc.com/hc/en-us/articles/26987964800023-eM-Client-Acquisition-FAQ)** · 메일 계정, 규칙과 폴더를 세밀하게 구성하던 데스크톱 앱이다. eM Client 인수 후 신규 판매를 종료했다.
- **[ProtonMail](https://proton.me/mail)** · 암호화 메일 서비스다. 상대가 같은 서비스를 쓰는지에 따라 메시지 전달과 암호화 방법을 확인하는 편이 좋다.
- **[Thunderbird](https://www.mozilla.org/en-US/thunderbird/)** · 메일과 일정, 주소록을 데스크톱에서 관리한다. 제공업체가 다른 계정을 한곳에 모으거나 부가 기능을 쓰기 좋다.
- **[Wino Mail](https://www.winomail.app)** · Windows 스타일의 메일·일정 인터페이스를 제공한다. 받은편지함과 일정표를 같은 앱으로 옮길 때 비교할 수 있다.
- **[Nylas Mail](https://github.com/nylas/nylas-mail)** · 확장형 데스크톱 메일 클라이언트의 초기 프로젝트다. 기존 자료를 참고할 때 Mailspring 같은 후속 프로젝트도 같이 볼 수 있다.
- **[Aster Mail](https://astermail.org)** · PGP, 별칭, 사용자 도메인을 활용해 메일 주소와 신원을 분리하는 용도로 소개된 클라이언트다.

<h2 id="security">보안과 비밀번호 관리</h2>

계정 암호, 일회용 인증 코드, 파일 암호화, 악성코드 점검은 서로 다른 작업이다. 저장 위치와 복구 방법을 기준으로 필요한 도구를 고른다.

### 비밀번호 관리

- **[1Password](https://1password.com/)** · 개인과 팀의 로그인 정보를 서로 다른 보관함에서 관리한다. 직원의 온보딩·퇴사 시 공유 권한을 다룰 때 맞는다.
- **[Bitwarden](https://bitwarden.com/)** · 브라우저와 여러 기기에서 암호화 보관함을 연결해 쓴다. 개인 로그인과 조직 공유를 한 제품에서 관리할 수 있다.
- **[KeePassXC](https://keepassxc.org/)** · KeePass 형식의 암호화 파일을 로컬에서 연다. 전용 동기화 서비스 없이 파일의 보관과 백업을 직접 맡으려는 경우에 맞는다.
- **[Padloc](https://padloc.app/)** · 비밀번호를 암호화한 보관함과 공유 기능을 제공한다. 필요한 기기에서 쓰는 클라이언트와 복구 절차를 확인할 만하다.
- **[Proton Pass](https://proton.me/pass)** · 로그인 자동 완성과 이메일 별칭을 함께 다룬다. Proton 계정으로 여러 로그인 정보를 관리하려는 경우 후보다.
- **[Vaultwarden](https://github.com/dani-garcia/vaultwarden)** · Bitwarden 클라이언트와 연동되는 커뮤니티 서버다. 직접 운영할 경우 서버 업데이트와 백업 복구까지 관리해야 한다.

### 보안

- **[AdwCleaner](https://toolslib.net/downloads/viewdownload/1-adwcleaner/)** · 브라우저에 끼어든 광고 프로그램과 원치 않는 프로그램을 점검한다. 웹 브라우저 설정이 갑자기 바뀐 PC를 정리할 때 쓸 수 있다.
- **[Bitdefender](https://www.bitdefender.com/)** · PC와 웹 사용 중 악성 프로그램을 탐지하는 보안 제품군이다. 쓰려는 기능과 기기 범위에 따라 제품 구성을 비교할 수 있다.
- **[capyknock](https://plinioseniore.github.io/capyknock/)** · 서버 접근을 제어하기 위한 단일 패킷 인증 도구다. 직접 운영하는 서비스의 접속 정책을 검토할 때 후보가 된다.
- **[Certificate Ripper](https://github.com/Hakky54/certificate-ripper)** · 서버가 제시한 TLS 인증서를 확인하고 파일로 추출한다. 자신이 운영하는 서비스의 인증서 체인을 점검할 때 유용하다.
- **[cppcryptfs](https://github.com/bailey27/cppcryptfs)** · 암호화된 저장 위치를 Windows에서 드라이브처럼 열어 사용한다. 폴더 단위 암호화와 다른 gocryptfs 환경의 호환성을 검토할 수 있다.
- **[Cryptomator](https://cryptomator.org/)** · 클라우드와 동기화하기 전에 파일을 암호화된 보관함에 넣는다. 저장 서비스에 원본 파일을 그대로 두지 않는 구조를 원할 때 맞는다.
- **[ENCRYPTO](https://macpaw.com/encrypto)** · 개별 파일이나 폴더를 암호화한 뒤 전달한다. 파일을 받는 쪽에 비밀번호를 별도 경로로 알려 주는 식으로 쓸 수 있다.
- **[Ente Auth](https://ente.io/auth/)** · 이중 인증의 일회용 코드를 생성하고 암호화된 백업을 둔다. 새 기기로 전환하기 전에 복원 흐름을 확인할 수 있다.
- **[GlassWire](https://www.glasswire.com/)** · 어느 앱이 언제 어디로 연결됐는지 시각적으로 살핀다. 예상보다 통신이 많은 앱을 추려낼 때 유용하다.
- **[IIS Crypto](https://www.nartac.com/Products/IISCrypto)** · Windows의 TLS 프로토콜과 암호군 설정을 관리한다. 서버 옵션을 바꿀 때 사용하는 클라이언트의 호환성도 함께 검토해야 한다.
- **[Malwarebytes](https://www.malwarebytes.org/)** · 악성코드나 원치 않는 앱을 검사하고 제거한다. 증상이 있는 PC의 추가 점검 도구로 비교해 볼 수 있다.
- **[NetLimiter](https://www.netlimiter.com)** · 앱별 전송량을 보고 대역폭을 제한한다. 백업이나 다운로드 때문에 회의 연결이 느려지는 상황을 점검할 수 있다.
- **[SpyBot](https://www.safer-networking.org/)** · 스파이웨어 등 원치 않는 소프트웨어를 찾는 제품이다. 기존 보안 앱과 역할이 겹치는지를 먼저 살펴볼 만하다.
- **[System Explorer](https://systemexplorer.net)** · 실행 프로세스와 시스템 변경을 한곳에서 살펴보는 작업 관리자 대안이다. 구형 Windows 환경을 문서화할 때도 참고할 만하다.
- **[Tor Project](https://www.torproject.org/)** · Tor 네트워크와 관련 소프트웨어를 개발하는 프로젝트다. 웹을 볼 목적이면 별도 제품인 Tor Browser를 찾아가면 된다.
- **[VeraCrypt](https://www.veracrypt.fr/en/Home.html)** · 암호화 컨테이너나 볼륨을 만들고 열어 쓴다. 이동식 디스크나 민감한 파일 묶음에 적용할 수 있다.
- **[Viscosity](https://www.sparklabs.com/viscosity/)** · 여러 OpenVPN 프로필에 접속하고 상태를 확인한다. 기관이나 사내 VPN 연결을 자주 전환하는 데 편하다.
- **[Acrylic DNS Proxy](http://mayakron.altervista.org/wikibase/show.php?id=AcrylicHome)** · DNS 결과를 로컬에 캐시하거나 지정한 호스트 매핑을 적용한다. 개발 중 로컬 이름 해석을 실험할 수 있다.
- **[KeePass](http://www.keepass.info)** · 로그인 정보를 암호화된 로컬 DB 파일에 저장한다. 파일의 백업과 여러 기기 간 전달을 직접 관리하는 흐름에 맞는다.
- **[UnChecky](https://unchecky.com/)** · 설치 마법사의 번들 제안을 놓치기 쉬운 상황에서 선택 해제를 돕는다. 실제 설치 항목을 화면에서 다시 확인하는 게 중요하다.
- **[Disable Data Logging](https://www.reddit.com/r/Windows10/comments/3f38ed/guide_how_to_disable_data_logging_in_w10)** · Windows 10의 데이터 수집 관련 옵션을 정리한 참고 문서다. 현재 빌드에서 항목 이름과 정책 적용 범위를 대조할 수 있다.
- **[Ameliorated](https://ameliorated.info/)** · Windows 구성 요소를 바꾸는 커뮤니티 프로젝트다. 테스트 환경에서 업데이트·드라이버·필수 앱 동작을 함께 확인할 항목이다.
- **[KeePass Password Safe](http://www.keepass.info)** · KeePass가 전체 제품명으로도 들어 있다. 같은 암호화 DB 파일을 백업하고 로컬에서 관리하는 도구다.
- **[KeeWeb](https://keeweb.info/)** · KeePass 형식의 보관함을 여는 별도 클라이언트다. 기존 KDBX 파일을 다른 환경에서 열 때 검토할 수 있다.
- **[SophiApp](https://github.com/Sophia-Community/SophiApp)** · 개인정보, 탐색기와 시스템 설정 변경을 GUI에서 확인하고 적용할 수 있다. Windows 빌드별 지원 범위를 먼저 보면 된다.
- **[Sophia Script for Windows](https://github.com/farag2/Sophia-Script-for-Windows)** · Windows 설정 변경을 PowerShell 스크립트로 기록할 수 있다. 같은 배치를 재현할 때 적용 항목을 읽고 선별하기 좋다.

<h2 id="networks">네트워크·VPN·원격 접속</h2>

트래픽을 관찰할 때는 Fiddler·Wireshark, 자기 장비를 사설망으로 연결할 때는 Tailscale·WireGuard, 화면을 보면서 조작할 때는 원격 데스크톱 도구를 검토하면 된다.

### 네트워크

- **[Fiddler](https://www.telerik.com/fiddler)** · 웹 요청과 응답 헤더를 확인하는 디버깅 프록시다. 웹 앱의 리디렉션이나 캐시가 예상과 다를 때 살펴볼 수 있다.
- **[MoonProxy](https://moonproxy.app)** · FRP 기반 역방향 프록시의 연결 설정을 화면에서 관리하는 도구다. 자신이 관리하는 서비스의 접속 구성을 정리할 때 맞는다.
- **[Nmap](https://nmap.org/)** · 관리 권한이 있는 네트워크의 장비와 실행 서비스를 점검한다. 장비 목록과 접근 정책이 실제 상태와 맞는지 확인하는 용도다.
- **[Sniffnet](https://sniffnet.net/)** · 전송량과 통신 상대를 그래프로 훑어본다. 어떤 연결에서 트래픽이 늘어나는지 빠르게 감을 잡기 좋다.
- **[Wireshark](https://www.wireshark.org/)** · 패킷을 캡처해 프로토콜과 대화 흐름을 조사한다. DNS나 연결 지연 같은 문제를 낮은 계층까지 따라갈 수 있다.

### 프록시·VPN

- **[Algo](https://github.com/trailofbits/algo)** · 자신이 관리하는 클라우드에 개인 VPN을 설치하기 위한 구성 도구다. 서버를 직접 관리할 수 있는 상황에서 검토할 수 있다.
- **[Cloudflare WARP](https://1.1.1.1)** · 기기에서 Cloudflare 네트워크까지의 연결을 보호하고 DNS 처리를 연동한다. 조직용 Zero Trust 구성이나 개인 연결에서 쓰임이 다르다.
- **[Mullvad VPN](https://mullvad.net)** · VPN 제공업체의 서버를 통해 연결을 전달한다. 결제 방식과 계정 정보 제공 범위를 중시할 때 비교할 만하다.
- **[ProtonVPN](https://protonvpn.com/)** · 일상 기기의 네트워크 연결에 VPN을 적용하는 서비스다. 필요한 서버 지역과 사용 기기에서의 기능을 비교할 수 있다.
- **[Tailscale](https://tailscale.com/)** · 자신의 PC·서버·휴대폰을 WireGuard 기반 사설망으로 이어 준다. 공인 인터넷에 서비스를 직접 노출하지 않고 내부 장비에 연결하기 좋다.
- **[Twingate](https://www.twingate.com/)** · 팀원이 업무에 필요한 사설 리소스에 계정과 정책으로 접근한다. 사용자별로 다른 자원을 허용하는 운영 환경에 맞는다.
- **[Windscribe](https://windscribe.com/)** · 기기의 인터넷 연결을 VPN 경로로 보낸다. 필요한 위치와 브라우저·데스크톱 클라이언트의 동작을 비교할 수 있다.
- **[WireGuard](https://www.wireguard.com/)** · VPN 터널을 구성하는 프로토콜이자 클라이언트다. 양쪽 장비와 키를 직접 관리하는 운영에 쓰인다.

### 원격 접속

- **[AnyDesk](https://anydesk.com/)** · 허용된 컴퓨터에 연결해 상대의 화면을 보고 조작한다. 원격 지원을 할 때 상대 사용자와 접속 승인을 확인할 수 있다.
- **[Moonlight](https://github.com/moonlight-stream/moonlight-qt)** · 다른 PC에서 렌더링한 게임을 저지연 스트림으로 받아 조작한다. 호스트 쪽 Sunshine과 짝지어 볼 수 있다.
- **[Parsec](https://parsec.app/)** · 입력 지연을 줄여 게임이나 그래픽 작업을 다른 기기에서 제어한다. 연결 환경에서 화질과 반응 속도를 함께 시험하기 좋다.
- **[RealVNC](https://www.realvnc.com)** · VNC 기반으로 화면을 공유하고 다른 컴퓨터에 접속한다. 지원 업무나 그래픽 환경이 있는 장비의 관리에 맞는다.
- **[RoyalTSX](https://community.royalapps.com/t/licensing-faqs/213)** · 여러 원격 세션을 한곳에서 관리하는 macOS 클라이언트다. Windows에서는 같은 제품군의 [Royal TS](https://www.royalapps.com/ts/win/download)를 쓰면 된다.
- **[RustDesk](https://rustdesk.com/)** · 원격 화면 제어를 제공하며 자체 중계 서버 운영을 선택할 수 있다. 서버와 접근 권한을 직접 관리하려는 팀에 맞는다.
- **[Steam Link](https://store.steampowered.com/app/353380/Steam_Link/)** · 주 PC에서 실행 중인 Steam 게임 화면을 다른 기기로 보낸다. 집 안에서 TV나 휴대용 기기로 이어서 플레이할 때 유용하다.
- **[Sunshine](https://github.com/LizardByte/Sunshine)** · PC를 게임 스트리밍 호스트로 설정한다. 플레이할 기기에는 Moonlight 등 호환 클라이언트가 필요하다.
- **[TeamViewer](https://www.teamviewer.com/en)** · 원격 지원, 화면 공유와 파일 전송을 다룬다. 개인용·업무용 이용 조건과 접근 권한을 확인하며 고르면 된다.
- **[mRemoteNG](https://mremoteng.org/)** · RDP·SSH·VNC 등 원격 세션을 탭과 폴더로 정리한다. 관리할 서버가 늘어나 접속 목록을 통합하고 싶을 때 맞는다.

<h2 id="api-data">API와 데이터베이스</h2>

API 요청 예제를 저장할 도구와 실제 앱의 요청을 관찰할 도구는 역할이 다르다. 데이터베이스 클라이언트는 지원 엔진과 접속 환경부터 비교한다.

### API 개발

- **[Bruno](https://www.usebruno.com/)** · 요청 컬렉션을 프로젝트 폴더에 저장할 수 있다. API 변경과 테스트 요청을 같은 Git 리뷰에서 보고 싶을 때 맞는다.
- **[Hoppscotch](https://hoppscotch.com/)** · 브라우저에서 REST·GraphQL 요청을 만들어 응답을 확인한다. 팀원이 설치 없이 같은 요청을 재현하는 데 편하다.
- **[HTTP Toolkit](https://httptoolkit.tech)** · 클라이언트가 실제로 보낸 요청과 받은 응답을 보여준다. API 호출은 성공하는데 앱에서만 오류가 날 때 원인을 좁히는 용도다.
- **[Insomnia](https://insomnia.rest)** · 환경 변수를 바꿔 동일한 REST 요청을 개발·테스트 서버에 보내거나, GraphQL 쿼리와 변수를 함께 시험할 수 있다.
- **[Postman](https://www.postman.com/postman)** · 요청 모음을 공유하고 응답 검사를 자동화한다. API 예제, 팀 테스트, 반복 실행을 한 작업 흐름으로 관리하기에 좋다.
- **[Yaak](https://yaak.app)** · HTTP·GraphQL 등 요청을 데스크톱 작업 공간에 모은다. 개인 프로젝트에서 계정 연동이 적은 클라이언트를 찾을 때 살펴볼 만하다.

### 데이터베이스 관리

- **[Another Redis Desktop Manager](https://github.com/qishibo/AnotherRedisDesktopManager)** · Redis 키와 값을 화면에서 찾아보고 서버 구성을 관리한다. 클러스터나 SSH 연결을 쓰는 환경에서 비교할 수 있다.
- **[Beekeeper Studio](https://www.beekeeperstudio.io/)** · 쿼리를 작성하고 테이블 데이터를 확인하는 SQL 클라이언트다. 매번 다른 엔진의 관리 도구를 열고 싶지 않을 때 맞는다.
- **[DataFlare](https://dataflare.app/)** · 로컬 SQLite 파일과 원격 SQL 서버에 연결해 내용을 둘러본다. 작은 프로젝트의 데이터 구조와 결과를 점검하기 좋다.
- **[DB Browser for SQLite](https://sqlitebrowser.org/)** · SQLite 파일을 바로 열어 테이블과 레코드를 보고 수정한다. 별도 서버를 띄울 필요 없는 로컬 데이터 점검에 맞는다.
- **[pgAdmin](https://www.pgadmin.org/)** · PostgreSQL 객체와 권한 등 엔진 고유의 설정까지 관리한다. SQL 편집과 서버 운영 작업을 같은 도구에서 할 수 있다.
- **[DBeaver](https://dbeaver.io/)** · 여러 DB에 공통 인터페이스로 접속해 SQL을 실행하고 스키마를 탐색한다. 서로 다른 엔진을 오가는 팀에 맞는다.

<h2 id="development">개발 지원과 진단</h2>

서버 환경, 로그·프로세스 진단, Git 이력 작업을 구분해 고르면 대부분의 개발 작업에 맞는 도구 조합을 만들 수 있다.

### 개발 지원

- **[Cacher](https://www.cacher.io/)** · 자주 재사용하는 코드 조각을 프로젝트나 주제별로 저장한다. 개인 스니펫이 팀에서 다시 필요해질 때 찾기 쉽다.
- **[Git](https://git-scm.com)** · 파일 변경을 커밋으로 남기고 브랜치에서 다른 변경과 합친다. 로컬에서도 전체 이력을 확인하는 개발 작업의 기반이다.
- **[Kunobi](https://kunobi.ninja)** · Kubernetes 리소스를 시각적으로 탐색하는 클라이언트다. 여러 클러스터나 네임스페이스의 리소스를 훑는 데 쓸 수 있다.
- **[Mamp](https://www.mamp.info/en/)** · PHP 프로젝트를 자신의 PC에서 웹 서버와 DB까지 띄워 확인하는 도구다. 배포 전 실행을 재현하기 좋다.
- **[Pieces](https://pieces.app/)** · 코드 조각과 참고 자료를 저장하고 나중에 작업 맥락을 찾아보는 도구다. 지난 해결책이나 스니펫을 다시 쓸 때 맞는다.
- **[Velocity](https://velocity.silverlakesoftware.com/)** · 개발 문서 세트를 내려받아 오프라인에서 검색한다. 네트워크가 불안정한 곳에서도 라이브러리 API를 찾을 수 있다.
- **[Xampp](https://www.apachefriends.org/index.html)** · Apache, MariaDB와 PHP를 한 번에 구성하는 로컬 웹 개발 묶음이다. PHP 예제나 기존 프로젝트를 자기 PC에서 재현하기 좋다.

### 개발 도구

- **[Addict](https://web.archive.org/web/20180530194845/https://github.com/dthree/addict)** · 관리 권한이 있는 Active Directory의 기능을 REST 인터페이스로 노출하던 프로젝트다. 오래된 구성이나 통합 코드를 이해하는 데 참고할 수 있다.
- **[HeidiSQL](http://www.heidisql.com/)** · MySQL·MariaDB 등을 열어 테이블, 쿼리와 데이터를 다룬다. Windows에서 DB 관리 작업을 가볍게 처리하는 후보다.
- **[I'm Only Resting](https://github.com/SwensenSoftware/im-only-resting)** · Windows 폼 인터페이스에서 HTTP 요청을 만들고 응답을 확인한다. 작은 REST 테스트 도구의 사용 사례로 볼 수 있다.
- **[Keylord](https://protonail.com/products/keylord)** · Redis 같은 키·값 저장소를 GUI에서 탐색한다. 데이터 저장소를 여러 개 관리하면서 키의 값과 유형을 바로 볼 때 맞는다.
- **[Open Server](https://ospanel.io/)** · PHP나 웹 앱을 테스트할 로컬 서버와 관련 도구를 묶어 관리한다. Windows에서 작은 사이트를 배포 전에 실행해 볼 수 있다.
- **[Pixie](http://www.nattyware.com/pixie.php)** · 화면에서 관심 지점을 지정해 색상 값을 읽는다. HTML이나 디자인 앱에 쓸 색상 코드를 잡을 때 쓸 수 있다.
- **[PostgreSQL Database](http://wiki.postgresql.org/wiki/Community_Guide_to_PostgreSQL_GUI_Tools)** · PostgreSQL 커뮤니티의 GUI 도구 안내 링크다. PostgreSQL 서버 설치 링크와 달리 비교할 관리 도구를 찾는 데 쓰인다.
- **[Process Explorer](https://learn.microsoft.com/en-us/sysinternals/downloads/process-explorer)** · 프로세스의 상하 관계와 열린 핸들, 불러온 모듈을 본다. 어떤 프로그램이 파일이나 자원을 점유하는지 조사하기 좋다.
- **[RazorSQL](http://www.razorsql.com/)** · 여러 DB 엔진의 스키마를 둘러보고 SQL 쿼리를 편집한다. 각 서버에 맞는 작업을 한 GUI에서 실행하는 데 적합하다.
- **[Redis Desktop Manager](http://redisdesktop.com/)** · Redis의 키, 자료형과 값을 GUI로 보고 수정한다. 현재 제품명과 버전에 맞는 배포 위치를 먼저 확인할 만하다.
- **[Robo 3T](https://robomongo.org/)** · MongoDB 컬렉션을 열고 쿼리를 실행하는 기존 GUI 도구다. 현재 서버 버전에 연결할 경우 호환성을 살펴야 한다.
- **[Sql Wave](http://www.valentina-db.com/en/sqlwave)** · MySQL 데이터와 스키마를 화면에서 탐색한다. 기본 쿼리 작성과 테이블 유지보수를 한 도구로 하는 용도다.
- **[SSLyog](https://webyog.com/product/sqlyog/)** · 원문의 철자대로 실린 SQLyog 항목이다. MySQL 계열의 스키마와 데이터를 GUI로 다루는 데 쓰인다.
- **[TortoiseSVN](https://tortoisesvn.net/)** · Windows 탐색기에서 SVN 체크아웃과 이력 조회, 변경 제출을 수행한다. 기존 Subversion 저장소를 운영하는 팀에 맞는다.
- **[Wamp](http://www.wampserver.com/en/)** · Windows에서 Apache와 PHP, 데이터베이스를 함께 띄운다. 로컬에서 PHP 프로젝트를 만들어 브라우저로 확인할 수 있다.
- **[WMI Explorer](https://github.com/vinaypamnani/wmie2/)** · Windows의 WMI 클래스와 인스턴스 속성을 탐색한다. PowerShell이나 관리 프로그램에 넣을 조회 대상을 찾기 좋다.
- **[Xftp 5](https://www.netsarang.com/products/xfp_overview.html)** · Xftp의 옛 버전 항목으로, SFTP·FTP에서 원격 서버로 파일을 전송한다. 새로 설치할 때는 지원 중인 Xftp 버전을 확인하면 된다.
- **[Zsh](http://www.zsh.org/)** · 탭 자동완성과 셸 설정을 폭넓게 꾸밀 수 있다. Windows에서는 WSL이나 호환 셸 환경에서 사용하는 선택지다.
- **[ExtendsClass](https://extendsclass.com/)** · 정규식, JSON과 SQLite 등 작은 작업을 브라우저에서 점검하는 도구 묶음이다. 올려도 되는 샘플로 빠르게 실험할 때 적합하다.
- **[GitHub CLI](https://cli.github.com/)** · 터미널에서 GitHub 이슈와 PR, 릴리스 등을 다룬다. 편집기에서 브라우저로 이동하지 않고 반복 작업을 이어가기 좋다.
- **[NSudo](https://github.com/M2TeamArchived/NSudo)** · Windows 프로그램의 실행 권한을 바꾸는 관리자 도구다. 필요한 시스템 관리 작업과 권한을 분명히 알고 있을 때 검토할 항목이다.
- **[Process Monitor](https://learn.microsoft.com/en-us/sysinternals/downloads/procmon)** · 프로세스별 파일, 레지스트리와 기타 활동을 시간순으로 추적한다. 앱이 어떤 경로를 찾다 실패했는지 확인하기 좋다.
- **[TailBlazer](https://github.com/RolandPheasant/TailBlazer)** · 계속 쌓이는 로그를 추적하며 검색과 필터로 필요한 줄을 골라 본다. 실행 중인 서비스의 오류를 재현할 때 유용하다.
- **[Xftp](https://www.netsarang.com/en/xftp/)** · 원문에 버전 번호 없이도 실린 원격 파일 전송 제품이다. 같은 제품군의 Xftp 5·7과 배포 세대를 구분해 보면 된다.
- **[1bench](https://1bench.dev)** · PostgreSQL, Redis와 MongoDB 등 여러 데이터 저장소를 데스크톱에서 탐색한다. 기능이 다른 DB의 접속 목록을 한곳에 모으는 데 맞는다.
- **[ChatCrystal](https://zengliangyi.github.io/ChatCrystal/)** · AI 코딩 중 나눈 대화를 정리해 검색 가능한 기록으로 만든다. 해결한 문제의 접근이나 결정을 다시 찾는 데 쓸 수 있다.
- **[Claude Account Switcher](https://github.com/SnlperStripes/claude-account-switcher)** · 트레이에서 Claude 계정과 사용량을 살펴보는 비공식 앱이다. 사용 전 어떤 계정 정보에 접근하는지 확인할 만하다.
- **[Codex Quota Overlay](https://github.com/cpys/codex-quota-overlay)** · Codex 데스크톱의 사용량과 초기화 시점을 오버레이로 보는 비공식 도구다. 앱을 전환하지 않고 한도를 확인하는 용도다.
- **[covdbg](https://covdbg.com/)** · Windows C++ 프로그램의 바이너리와 PDB 디버그 정보를 활용해 실행 범위를 본다. 네이티브 코드에서 테스트가 지나간 부분을 점검할 수 있다.
- **[DevDock](https://martingruner.com/projects/devdock)** · 프로젝트와 자주 쓰는 명령, Docker와 DB 작업을 한 화면에 모은다. 여러 프로젝트의 실행 구성을 오가는 팀원이 살펴볼 만하다.
- **[DevPeek](https://devpeek.ypgao.com/)** · 자신이 제어하는 개발 환경에서 HTTP 흐름을 확인하고 응답을 모의 처리한다. 서버 변경 없이 프런트엔드 오류 상태를 재현하기 좋다.
- **[DevProjex](https://github.com/Avazbek22/DevProjex)** · 공유할 코드 파일을 고르고 내용을 미리 본다. 프로젝트 전체를 보내기 전에 필요한 코드 문맥만 추릴 수 있다.
- **[Diff Anything](https://martingruner.com/projects/diffanything)** · 텍스트, 구조화된 데이터와 폴더·이미지의 차이를 로컬에서 확인한다. 데이터 형식마다 별도 비교기를 열기 번거로운 작업에 맞는다.
- **[KyttoMCP](https://kytto.jakubhecht.sk/)** · 여러 AI 앱의 MCP 서버 설정을 찾아 보고 상태를 확인한다. 사용하는 서버와 설정 파일이 여러 곳에 흩어졌을 때 쓸 수 있다.
- **[llmash](https://github.com/omgitsbase/llmash)** · Ollama와 호환되는 인터페이스로 로컬 모델을 실행하는 서버 겸 CLI다. 기존 연결 코드를 크게 바꾸지 않고 비교할 때 살펴볼 만하다.
- **[Stackyard](https://aqibjaved.dev/apps/stackyard/)** · 설치된 SDK와 도구 버전을 찾아 오래 쓰지 않는 항목을 점검한다. 정리 전 활성 프로젝트의 의존 버전을 확인하는 데 쓸 수 있다.
- **[WhereMyTokens](https://github.com/jeongwookie/WhereMyTokens)** · Claude Code 사용량을 트레이에서 보는 비공식 도구다. 어느 기록을 읽어 통계를 만드는지 확인하며 사용할 수 있다.
- **[YYLO](https://yylo.dev)** · 여러 코딩 에이전트의 작업과 Git 병합 순서를 명령줄에서 관리한다. 별도 작업의 결과를 한 브랜치로 모으는 경우 후보다.

### 버전 관리

- **[DevHub](https://devhubapp.com/)** · GitHub 알림과 프로젝트 활동을 앱에서 보는 도구다. 여러 저장소를 구독하는 경우 새 이벤트를 빠르게 찾기 좋다.
- **[Fork](https://git-fork.com/)** · Git 브랜치 그래프와 변경 내용을 GUI로 탐색한다. 여러 커밋을 선별해 적용하거나 충돌을 정리할 때 유용하다.
- **[Git Extensions](https://gitextensions.github.io/)** · 이력과 브랜치를 시각적으로 보며 Git 명령을 실행한다. 명령줄 동작을 익히면서 변경 결과를 확인하기 좋다.
- **[GitHub Desktop](https://desktop.github.com/)** · 저장소 복제, 커밋과 푸시를 단순한 화면에서 처리한다. GitHub를 처음 쓰는 사람이 기본 작업을 익히기에 편하다.
- **[GitKraken](https://www.gitkraken.com/)** · 브랜치 그래프에서 저장소 이력과 원격 작업을 시각적으로 확인한다. 여러 개발 환경에서 같은 Git GUI를 쓰고 싶을 때 후보다.
- **[GitLight](https://github.com/colinlienard/gitlight)** · GitHub와 GitLab 알림을 한 앱에서 살펴본다. 리뷰나 이슈 업데이트를 놓치기 쉬운 작업에 맞는다.
- **[Meld](https://meldmerge.org/)** · 두세 버전의 파일이나 폴더 차이를 나란히 보고 병합한다. 충돌한 코드의 수정 방향을 판단하기 좋다.
- **[SourceTree](https://www.sourcetreeapp.com/)** · Git 브랜치 그래프와 스테이징을 GUI에서 처리한다. Atlassian 도구와 함께 쓰는 팀이라면 연동도 비교할 수 있다.
- **[TortoiseGit](https://tortoisegit.org/)** · 탐색기에서 현재 폴더의 Git 상태를 보고 커밋·이력 조회를 수행한다. 파일 창에서 바로 작업을 처리하기 좋다.
- **[Tower](https://www.git-tower.com/windows)** · 변경 내역을 검토하고 고급 브랜치 작업을 GUI에서 관리한다. 자주 쓰는 Git 흐름이 복잡한 팀이 비교할 만하다.
- **[WinMerge](https://winmerge.org/)** · 파일명, 폴더 구조와 내용의 차이를 확인한다. 배포 전후 구성과 텍스트 파일을 대조하는 작업에 유용하다.

<h2 id="editors">IDE와 텍스트 편집기</h2>

코드를 빠르게 열고 바꾸는 용도라면 편집기로 시작한다. 빌드·디버깅과 프레임워크 탐색이 중요해지면 언어별 IDE를 검토할 수 있다.

### 통합 개발 환경

- **[Android Studio](https://developer.android.com/studio/index.html)** · Android 앱을 빌드하고 에뮬레이터 또는 실제 기기에서 디버깅한다. SDK와 Gradle 관리까지 한곳에서 처리할 수 있다.
- **[Arduino IDE](https://www.arduino.cc/en/software)** · Arduino 스케치를 쓰고 보드에 펌웨어를 올린다. 센서나 LED를 연결한 뒤 직렬 모니터로 확인하는 흐름에 맞는다.
- **[Cursor](https://www.cursor.com/)** · 코드베이스 문맥을 참조하는 AI 채팅과 여러 파일 편집을 에디터에 넣는다. AI가 수정한 diff를 바로 검토하기 좋다.
- **[Eclipse](https://eclipse.org/downloads/)** · Java와 플러그인을 중심으로 프로젝트를 관리하는 IDE다. 특정 도구 체인이나 사내 Eclipse 구성을 쓰는 팀에 맞는다.
- **[JetBrains IDEs](https://www.jetbrains.com/ides/#choose-your-ide)** · 언어별 IDE 묶음을 가리키는 항목이다. 자바는 IntelliJ IDEA, 파이썬은 PyCharm처럼 주력 언어에 따라 고르면 된다.
- **[JetBrains Toolbox App](https://www.jetbrains.com/toolbox/)** · 여러 JetBrains IDE와 버전을 한곳에서 설치하고 갱신한다. 프로젝트마다 필요한 IDE를 바꿔 켜기 좋다.
- **[NetBeans IDE](https://netbeans.org/)** · Java 프로젝트에 필요한 실행·디버깅·빌드 작업을 모은다. 에디터와 빌드 설정을 같은 화면에서 조작할 수 있다.
- **[PearAI](https://trypear.ai/)** · 일반 편집기 기능에 여러 AI 코딩 도구를 묶은 프로젝트다. 사용하려는 모델과 확장 지원을 확인해 볼 수 있다.
- **[Spyder](https://www.spyder-ide.org/)** · Python 콘솔과 변수 탐색기를 보며 실험 코드를 실행한다. 배열과 데이터프레임의 상태를 바로 검사하기 좋다.
- **[Visual Studio](https://www.visualstudio.com/vs/)** · .NET과 C++ 프로젝트를 빌드하고 Windows 앱을 디버깅한다. 솔루션 단위의 큰 코드베이스를 다루는 작업에 맞는다.
- **[VSCodium](https://vscodium.com/)** · VS Code의 공개 코드 기반을 별도 빌드로 배포한다. 필요한 확장이 기본 확장 저장소에서 제공되는지 먼저 확인하면 된다.
- **[Visual Studio Code](https://code.visualstudio.com/)** · 확장으로 언어 지원, 터미널과 디버거를 더하는 범용 에디터다. 여러 기술 스택을 적은 초기 설정으로 시작할 수 있다.
- **[Windsurf](https://codeium.com/windsurf)** · AI 에이전트에게 구현 작업을 맡기고 편집기에서 바뀐 파일을 확인하는 흐름을 제공한다.
- **[Zed](https://zed.dev)** · 키보드 중심의 가벼운 편집과 동료와의 실시간 협업 기능을 제공한다. Windows용 배포는 환경에 맞게 확인할 항목이다.
- **[AppCode](https://www.jetbrains.com/objc/)** · JetBrains가 개발을 종료한 Apple 앱 개발 IDE다. Swift와 Objective-C용이며 macOS와 Xcode를 전제로 한다.
- **[CLion](https://www.jetbrains.com/clion/)** · C/C++ 코드를 CMake 구성과 함께 분석하고 디버깅한다. 네이티브 프로젝트의 빌드 대상과 툴체인을 바꿔가며 쓰기 좋다.
- **[IntelliJ IDEA](https://www.jetbrains.com/idea/)** · Java·Kotlin 코드 분석과 JVM 프로젝트 빌드, 디버깅을 모은 IDE다. 규모가 큰 코드에서 참조와 리팩터링에 유용하다.
- **[PhpStorm](https://www.jetbrains.com/phpstorm/)** · PHP 프레임워크의 라우트와 클래스를 탐색하고 웹 요청을 디버깅한다. 프로젝트를 오래 유지보수할 때 동작 파악을 돕는다.
- **[PyCharm](https://www.jetbrains.com/pycharm)** · 가상환경과 테스트 실행, 디버깅을 프로젝트 단위로 맞춘다. 여러 Python 저장소를 오갈 때 실행 환경을 관리하기 좋다.
- **[Rider](https://www.jetbrains.com/rider/)** · .NET과 C# 개발을 위한 IDE다. Windows 외 환경과 섞인 팀에서도 같은 방식으로 코드 탐색과 디버깅을 할 수 있다.
- **[RubyMine](https://www.jetbrains.com/ruby/)** · Ruby와 Rails 프로젝트의 템플릿, 모델과 테스트를 연결해 탐색한다. 프레임워크 관례를 따르는 기존 앱을 읽기 좋다.
- **[WebStorm](https://www.jetbrains.com/webstorm/)** · JavaScript·TypeScript를 분석하고 프런트엔드 테스트와 디버깅을 붙인다. 웹 개발 환경을 IDE가 통합해 주길 원할 때 맞는다.

### 텍스트·코드 편집

- **[GVim](https://www.vim.org/download.php#pc)** · Vim의 모드 편집을 GUI 창에서 사용한다. 시스템 클립보드와 창 기능을 함께 쓰는 Vim 환경이 필요할 때 맞는다.
- **[Inkwell](https://github.com/4worlds4w-svg/inkwell)** · Markdown 원문과 미리보기를 나란히 확인하는 휴대용 편집기다. 내보내기 전 문서 차이를 비교하는 데 쓸 수 있다.
- **[LazyVim](https://www.lazyvim.org/)** · Neovim에 자주 쓰는 편집·검색·코드 기능을 기본 설정으로 제공한다. 처음부터 플러그인을 하나씩 고르기 부담될 때 잘 맞는다.
- **[Markra](https://markra.app/)** · 렌더링한 Markdown 화면에서 직접 문서를 편집할 수 있다. 문법에 익숙하지 않은 팀원이 초안을 쓰고 검토하는 데 쓰인다.
- **[MDLook](https://mdlook.com)** · 설치가 제한된 Windows에서 Markdown을 열고 미리 본다. 실행에 필요한 WebView2가 있는지 확인하면 된다.
- **[Neovim](https://neovim.io/)** · 터미널에서 Vim식 편집에 LSP와 플러그인을 추가할 수 있다. 키보드로 코드를 탐색하고 수정하는 작업에 적합하다.
- **[Notepad++](https://notepad-plus-plus.org/)** · 여러 일반 텍스트와 코드 파일을 탭으로 열고 검색·치환한다. 대량 로그의 일부나 설정 파일을 가볍게 확인할 때 편하다.
- **[Notepad2](https://www.flos-freeware.ch/notepad2.html)** · 기본 메모장보다 구문 강조와 편집 제어를 더한 작은 편집기다. 설정 파일을 빠르게 열어 수정하는 용도에 맞는다.
- **[Sublime Text](https://www.sublimetext.com/3)** · 빠르게 파일로 이동하고 여러 줄을 한 번에 편집한다. 플러그인과 단축키를 활용한 빠른 텍스트 작업에 적합하다.
- **[Text Forge](https://text-forge.github.io/docs)** · 필요한 편집 기능을 모듈과 확장으로 추가하는 가벼운 에디터 후보다.
- **[Atom](https://github.com/atom/atom)** · GitHub가 만들었던 확장형 코드 편집기다. 프로젝트가 종료됐으므로 기존 설정과 패키지를 참고하는 용도로 볼 만하다.
- **[Brackets](http://brackets.io/)** · HTML과 CSS 작업을 빠르게 미리 보는 데 초점을 둔 에디터다. Adobe 이후의 배포와 지원 주체를 확인해야 한다.
- **[Light Table](http://lighttable.com/)** · 코드를 실행하면서 값과 결과를 편집기 안에서 보던 프로젝트다. 라이브 코딩 도구의 사례로 참고할 수 있다.
- **[Sublime Text 3](http://www.sublimetext.com/3)** · Sublime Text의 3.x 계열 항목이다. 예전 패키지나 설정과의 호환을 맞춰야 할 때 주로 참고한다.
- **[Onivim 2](https://v2.onivim.io/)** · Vim 방식의 키 입력과 GUI 인터페이스를 결합하려던 에디터다. 필요한 기능과 배포 상태를 확인하고 비교하면 된다.
- **[SpaceVim](https://spacevim.org)** · 여러 언어와 도구에 필요한 Vim 플러그인 및 설정을 구성한다. 키 설정을 처음부터 만들기 번거로운 경우 후보다.
- **[GNU Emacs](https://www.gnu.org/software/emacs/)** · Elisp으로 편집기 동작을 확장한다. 코드에 더해 문서·일정 같은 작업도 한 환경에 넣으려는 사용자에게 맞는다.
- **[Oni](http://onivim.io/)** · Neovim과 GUI를 엮은 초기 모달 에디터다. 후속 Onivim 2와 구별해 참고할 수 있다.
- **[PinkDown](https://3xian.github.io/PinkDown/)** · 원문과 렌더링 화면을 나란히 보며 Markdown을 작성한다. 편집과 결과 확인을 빠르게 오가는 용도다.

<h2 id="terminal">터미널과 명령줄 도구</h2>

창과 탭을 그리는 터미널, 명령을 해석하는 셸, 앱을 설치하는 패키지 관리자는 각자 역할이 다르다. 필요한 층을 골라 구성하면 된다.

### 터미널

- **[Alacritty](https://github.com/alacritty/alacritty)** · GPU 가속으로 터미널에 텍스트를 렌더링한다. 많은 로그를 출력하고 멀티플렉서는 따로 쓰는 사람에게 맞는다.
- **[Cmder](https://cmder.app)** · Windows 콘솔 기능과 Clink 등을 함께 준비해 준다. 기본 명령 프롬프트에서 명령 완료나 휴대용 환경이 필요할 때 후보다.
- **[ConEmu](https://github.com/Maximus5/ConEmu)** · 여러 콘솔을 탭과 분할 창에 띄우고 숨겼다 불러올 수 있다. 기존 Windows 개발 환경의 여러 셸을 한 창에 담기 좋다.
- **[FluentTerminal](https://github.com/felixse/FluentTerminal)** · Windows에서 여러 셸 프로필을 설정하고 탭으로 연다. 콘솔 모양과 쓰는 셸을 쉽게 바꿔 보고 싶을 때 살펴볼 수 있다.
- **[Kitty](https://www.9bis.net/kitty/)** · PuTTY를 바탕으로 연결 관리 기능을 더한 SSH 클라이언트다. 원문 링크는 GPU 가속 터미널 kitty와 이름이 비슷한 9bis KiTTY를 가리킨다.
- **[MobaXterm](https://mobaxterm.mobatek.net/)** · SSH 세션과 파일 전송, X 서버 기능을 한 앱에 넣는다. Windows PC에서 Linux 호스트의 관리 작업을 모아 쓰기 좋다.
- **[PuTTY](https://www.chiark.greenend.org.uk/~sgtatham/putty/download.html)** · SSH로 원격 장비와 서버에 접속하는 전통적인 클라이언트다. 여러 접속 정보를 가볍게 저장해 쓰는 데 맞는다.
- **[Tabby](https://tabby.sh/)** · 로컬 셸과 SSH 프로필을 탭이나 분할 창에서 연다. 로컬 개발과 서버 작업을 비슷한 인터페이스로 관리할 수 있다.
- **[Termius](https://termius.com)** · SSH 접속 대상과 그룹을 정리하고 여러 기기에서 사용할 수 있다. 여러 서버를 운영하는 팀은 공유 옵션을 확인할 만하다.
- **[Warp](https://www.warp.dev/)** · 명령 출력과 입력을 작업 단위로 보고 AI 기능을 붙일 수 있는 터미널이다. 기록 방식과 팀 기능이 업무에 맞는지 비교하면 된다.
- **[WezTerm](https://wezfurlong.org/wezterm/)** · GPU 가속 터미널과 탭·분할 기능을 제공한다. Lua로 설정을 관리하고 여러 운영체제에서 재사용하기 좋다.
- **[Windows Terminal](https://www.microsoft.com/en-us/p/windows-terminal-preview/9n0dx20hk701)** · PowerShell, 명령 프롬프트와 WSL을 프로필별로 탭에 연다. Windows에서 여러 셸을 쓰는 대부분의 경우 기본 후보다.
- **[Babun](http://babun.github.io/)** · Cygwin과 Unix식 셸 도구를 한데 묶었던 구형 프로젝트다. 현재 작업의 호환성을 위해 WSL 등과 비교할 항목이다.
- **[ConsoleZ](https://github.com/cbucher/console)** · Windows 콘솔을 탭과 화면 분할로 꾸미는 오래된 Console 계열 도구다. 기존 콘솔 설정을 이어 쓸 때 살펴볼 수 있다.
- **[Hyper](https://hyper.is)** · 웹 기술로 만든 터미널에 테마와 플러그인을 설치할 수 있다. 확장으로 인터페이스를 바꾸려는 경우 후보다.
- **[MTPuTTY](http://ttyplus.com/multi-tabbed-putty/)** · PuTTY 접속을 탭에 모아 여러 서버의 세션을 전환하는 도구다.
- **[Terminus](https://eugeny.github.io/terminus/)** · Tabby의 이전 이름으로 목록에 따로 등장한다. 여러 로컬 셸과 SSH 프로필을 모아 쓰는 용도다.
- **[ColorTool](https://github.com/Microsoft/Console/tree/master/tools/ColorTool)** · 고전 Windows 콘솔의 색 구성을 원하는 팔레트로 바꾼다. 같은 색 테마를 여러 콘솔에 적용할 때 쓸 수 있다.
- **[AbsoluteTelnet/SSH](https://www.celestialsoftware.net)** · SSH와 SFTP, 시리얼 장치 연결을 다루는 클라이언트다. 네트워크 장비와 콘솔 장비를 동시에 관리하는 작업에 맞는다.
- **[Mel – the agentic terminal](https://www.openmel.dev)** · 코딩 에이전트의 세션을 터미널에서 실행하고 승인 흐름을 관리하는 앱으로 소개됐다.
- **[treepp](https://github.com/Water-Run/treepp)** · 프로젝트의 폴더 구조를 트리로 표시한다. 무시할 파일을 빼고 구조를 문서나 이슈에 넣기 쉽다.
- **[Yaw](https://yaw.sh)** · 터미널에 파일 편집과 SSH, AI 보조 기능을 함께 넣은 도구다. 로컬·원격 작업을 한 앱에 모으려는 사용자가 살펴볼 수 있다.

### 명령줄 도구

- **[btop4win](https://github.com/aristocratos/btop4win)** · 터미널에 CPU·메모리·프로세스 상태를 함께 띄운다. 문제 재현 중 GUI와 터미널을 오가지 않고 자원 사용을 볼 수 있다.
- **[Chocolatey](https://chocolatey.org/)** · 앱 설치와 갱신을 스크립트에 기록할 수 있다. 같은 도구를 여러 Windows PC에 맞춰 설치하는 용도에 적합하다.
- **[Cinema](https://github.com/marm00/cinema)** · 여러 영상 소스를 한 화면에 배치하는 명령줄 도구다. 로컬 영상과 온라인 화면을 나란히 띄워 비교할 때 맞는다.
- **[Fastfetch](https://github.com/fastfetch-cli/fastfetch)** · OS와 주요 하드웨어 정보를 터미널에서 요약한다. 장비 사양을 이슈나 지원 요청에 붙일 때 유용하다.
- **[gallery-dl](https://github.com/mikf/gallery-dl)** · 지원하는 온라인 갤러리의 이미지와 메타데이터를 일정한 폴더 구조로 보관한다. 다운로드가 허용된 자료를 정리하는 용도다.
- **[gitty](https://web.archive.org/web/20260511064631/https://github.com/Omibranch/gitty)** · 작업 트리의 Git 변경을 스테이징·커밋·푸시 흐름으로 이어 주는 도구다. 반복 명령을 짧게 실행하고 싶을 때 살펴볼 수 있다.
- **[gsudo](https://gerardog.github.io/gsudo/)** · 현재 터미널에서 관리자 권한이 필요한 명령을 실행할 수 있게 해 준다. 권한 요청이 필요한 개별 작업에 쓰기 좋다.
- **[PowerShell 7](https://learn.microsoft.com/en-us/powershell/scripting/install/install-powershell-on-windows)** · 객체를 파이프로 넘겨 파일과 시스템 정보를 처리하는 셸이다. 여러 운영체제에서 같은 관리 스크립트를 쓰고 싶을 때 맞는다.
- **[Scoop](https://scoop.sh/)** · 사용자 폴더에서 개발용 명령줄 도구를 설치하고 버전을 관리한다. 개인 개발 환경을 다시 만들기 좋다.
- **[winfetch](https://github.com/lptstr/winfetch)** · PowerShell 콘솔에 Windows 환경과 장비 정보를 출력한다. 지원 요청용 시스템 요약을 복사하기 편하다.
- **[winget](https://learn.microsoft.com/en-us/windows/package-manager/winget/)** · Windows에서 앱을 검색·설치·갱신하는 Microsoft 도구다. 새 PC 설치 목록이나 업데이트 작업을 명령으로 남길 수 있다.
- **[yt-dlp](https://github.com/yt-dlp/yt-dlp)** · 지원 사이트에서 내려받을 권한이 있는 영상과 음원을 파일로 보관한다. 형식과 해상도를 지정해 내려받을 수 있다.

<h2 id="local">로컬 AI와 가상화</h2>

로컬 AI는 PC의 메모리와 GPU에 맞는 모델을 고르는 게 먼저다. 가상화에서는 운영체제 전체를 시험할지, 컨테이너로 앱 환경만 띄울지를 정한다.

### 로컬 AI

- **[Jan](https://jan.ai)** · 로컬 모델과 대화를 시작할 수 있는 데스크톱 앱이다. 오프라인으로 개인 실험을 해 보고 싶을 때 살펴볼 만하다.
- **[LM Studio](https://lmstudio.ai/)** · 모델 다운로드, 실행과 채팅을 GUI로 처리한다. 다른 로컬 앱에 추론을 연결할 때 로컬 서버도 쓸 수 있다.
- **[Ollama](https://ollama.com/)** · 모델을 명령으로 내려받아 실행하고 로컬 API로 연결한다. 코드 실험과 자동화에서 손쉽게 모델을 바꾸는 용도에 적합하다.

### 가상화

- **[Docker Desktop](https://www.docker.com/products/docker-desktop/)** · Windows에서 이미지와 컨테이너를 로컬로 빌드하고 실행한다. Compose로 앱과 데이터베이스를 함께 띄우는 개발에 맞는다.
- **[Podman Desktop](https://podman-desktop.io/)** · 컨테이너와 이미지를 GUI에서 둘러보고 관리한다. Podman 엔진을 쓰는 데스크톱 개발 환경을 준비할 때 적합하다.
- **[QEMU](https://www.qemu.org/)** · 가상 하드웨어와 운영체제 실행을 제어한다. 평소 쓰는 PC와 다른 아키텍처를 시험하거나 VM을 세밀하게 설정할 때 유용하다.
- **[Rancher Desktop](https://rancherdesktop.io)** · 데스크톱에서 컨테이너와 로컬 Kubernetes 환경을 제공한다. 배포 설정을 클러스터에 올리기 전에 실험하기 좋다.
- **[Vagrant](https://www.vagrantup.com/)** · 가상 머신의 설정을 프로젝트 파일로 공유한다. 팀원이 비슷한 테스트 환경을 명령으로 재구성할 때 맞는다.
- **[VirtualBox](http://www.virtualbox.org)** · 다른 운영체제를 가상 머신에 설치하고 스냅샷으로 되돌릴 수 있다. 주 운영체제와 독립된 테스트가 필요할 때 쓸 수 있다.
- **[VMWare Workstation Pro](https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion)** · Windows나 Linux 설치 환경을 VM에 재현한다. 가상 네트워크 및 스냅샷을 쓰는 개발·테스트 환경에 적합하다.

<h2 id="games">게임·플랫폼·제작</h2>

스토어는 구매와 배포, 통합 런처는 보유 게임 정리, 엔진은 게임 제작에 쓰인다. 직접 내려받아 실행할 게임과 소스를 참고할 프로젝트도 구별할 수 있다.

### 게임·게임 플랫폼

- **[Awesome Games](https://github.com/leereilly/games)** · GitHub에 공개된 게임과 게임 관련 프로젝트를 찾아보는 목록이다. 소스를 읽거나 짧은 게임을 발굴하는 데 맞는다. 원문의 다른 동명 항목은 별도의 게임 목록(원문이 삭제됨)을 가리킨다.
- **[Epic Games](https://www.epicgames.com/store/)** · Epic Games Store에서 구매하거나 받은 게임을 설치하고 실행한다. Epic 계정과 라이브러리를 관리하는 용도다.
- **[Freeciv](https://www.freeciv.org/)** · 연구와 외교, 도시 건설로 문명을 발전시키는 턴제 게임이다. 문명류 규칙을 무료 프로젝트로 경험해 볼 수 있다.
- **[Gale](https://github.com/Kesomannen/gale)** · Thunderstore 모드와 프로필을 관리한다. 모드 조합을 게임별 또는 멀티플레이 모임별로 나눠 설치하기 좋다.
- **[Godot Engine](https://godotengine.org/)** · 장면과 노드를 조합해 2D·3D 게임을 만드는 엔진이다. 자체 스크립트로 프로토타입을 빠르게 실험할 수 있다.
- **[GOG](https://www.gog.com/)** · DRM 없는 게임과 오프라인 설치본을 중시하는 스토어다. 선택형 런처인 GOG Galaxy와 함께 살펴볼 수 있다.
- **[Hydra Launcher](https://hydralauncher.gg/)** · 게임 라이브러리와 실행 기록을 관리하는 런처다. 설치에 쓰는 외부 게임 소스는 배포 권한과 출처를 확인할 항목이다.
- **[Heroic Games Launcher](https://heroicgameslauncher.com/)** · GOG·Epic·Amazon 등 서로 다른 계정의 게임을 한 런처에서 정리해 실행한다. 다중 스토어 사용자를 위한 후보다.
- **[Itch.io](https://itch.io/app/)** · 인디 게임과 게임 잼 작품을 탐색하거나 직접 빌드를 배포할 수 있다. 대형 스토어 밖의 작품을 찾기 좋다.
- **[Origin](https://www.ea.com/ea-app)** · EA의 예전 PC 런처다. 현재 Windows 기기에서 EA 게임을 설치하려면 후속 EA app 안내를 확인하는 게 맞다.
- **[Playnite](https://playnite.link/)** · 여러 스토어에 흩어진 보유 게임을 한 화면에 모은다. 상점별 라이브러리를 매번 열고 싶지 않을 때 유용하다.
- **[Steam](https://store.steampowered.com/)** · PC 게임 구매, 설치와 업데이트, 친구 초대 등을 한곳에서 처리한다. 구매 목록과 실행 환경을 함께 관리할 수 있다.
- **[Unity](https://unity3d.com/)** · C#으로 2D·3D 프로젝트를 만들고 여러 플랫폼을 대상으로 빌드한다. 기존 에셋과 개발 도구가 팀에 맞는지 비교할 수 있다.
- **[Unreal Engine](https://www.unrealengine.com/what-is-unreal-engine-4)** · 실시간 3D 장면에서 게임과 시각 콘텐츠를 만든다. 블루프린트를 활용한 프로토타입과 C++ 제작 흐름을 함께 고려할 수 있다.

### 게임

- **[0 A.D.](https://play0ad.com/)** · 고대 문명으로 자원을 모으고 도시와 병력을 운영하는 실시간 전략 게임이다. 역사적 배경의 무료 RTS를 찾을 때 후보다.
- **[Warsow](https://www.warsow.net/)** · 빠른 이동과 아레나 전투를 중심으로 하는 FPS다. 레이싱에 가까운 이동 기술과 짧은 멀티플레이를 즐길 수 있다.
- **[GOG Galaxy](https://www.gog.com/galaxy)** · GOG 계정의 보유 게임을 설치하고 실행한다. 스토어 항목인 GOG와 연결되며 라이브러리 관리를 맡는 클라이언트다.
- **[LuaStudio](http://scormpool.com/luastudio)** · Lua와 LuaJIT 프로젝트를 작성하고 시험하는 개발 환경으로 소개됐다. 기존 게임 스크립트나 그래픽 작업 자료를 참고할 때 살펴볼 수 있다.
- **[Open Source Games](https://trilarion.github.io/opensourcegames/)** · 공개 소스를 가진 게임을 찾아보는 큐레이션이다. 운영체제와 언어, 실행 가능한 배포물이 있는지 살펴보며 고를 수 있다.
- **[Open Source Game Clones](https://osgameclones.com/)** · 기존 게임의 규칙을 참고한 오픈소스 재구현을 찾아보는 목록이다. 소스와 함께 필요한 원본 데이터의 이용 조건도 항목마다 다르다.

<h2 id="business">금융·회계</h2>

청구서 정리, 매장 판매 기록과 가격 차트 확인은 입력 데이터와 출력 형식이 다르다. 기존 업무 자료를 가져오고 다시 내보낼 수 있는지가 선택 기준이다.

- **[InvoiceFlowAI](https://www.orz.md/invoice-downloader/)** · 이메일 청구서에서 항목을 추출해 검토하고 Excel용 표로 모은다. 월별 증빙 정리에서 수기 입력을 줄이는 용도다.
- **[Posnic](https://www.posnic.com/)** · 소매점이나 식당의 결제·판매를 기록하는 POS다. 인터넷이 끊겨도 계속 처리해야 하는 매장에서 운영 방식을 비교할 수 있다.
- **[TabChart](https://tabchart.com)** · 여러 거래소의 암호화폐 시세 차트를 나란히 본다. 동일 종목의 시간대별 시세를 비교하는 정보 표시 도구다.

## 원문과 출처

2026년 12월 6일에 원문의 통합 탭과 네 목록에 연결된 항목을 대조했다. 각 앱의 링크는 제품 페이지, 프로젝트 저장소 또는 해당 제품을 확인할 수 있는 자료로 연결된다. 오래된 링크 일부는 공식 프로젝트나 후속 제품 안내를 사용했다. 설치 여부를 결정할 때는 자신의 Windows 버전, 배포 상태 및 라이선스 조건을 제품 페이지에서 확인하면 된다.

- 통합 목록과 분류 · [GitHub Windows 프로그램 모음](https://githubwindows.netlify.app/)
- 원문에 연결된 GitHub 목록 · [0PandaDEV](https://github.com/0PandaDEV/awesome-windows) · [Awesome-App](https://github.com/Awesome-App/Awesome-Windows-Software) · [Xelbayria](https://github.com/Xelbayria/awesome-windows) · [thechampagne](https://github.com/thechampagne/awesome-windows)
