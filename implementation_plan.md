# MindBoard v2.0 개발 스프린트 계획

MindBoard v2.0 PRD 요구사항(9개 고정 회고 템플릿, Question System, Life Theme, 바탕화면 전광판, 로컬 AI 통합 등)을 기반으로, 처음부터 끝까지 안정적으로 개발을 진행하기 위한 작업 스프린트(Sprint) 계획입니다.

## ⚠️ User Review Required (확인 필요)
> [!IMPORTANT]
> 본격적인 개발을 시작하기 전에 다음 항목들에 대한 Nyx의 결정이 필요해.
> 1. **프론트엔드 프레임워크**: PRD에는 React 또는 Vue로 되어 있는데, 가장 생태계가 크고 무난한 **React**를 사용할까?
> 2. **스타일링 방식**: 순수 CSS(Vanilla CSS)로 우리만의 예쁜 디자인 시스템을 처음부터 구축할지, 아니면 Tailwind CSS 같은 도구를 사용할지 알려줘. (추천: 세밀한 디자인 통제를 위해 순수 CSS + 현대적인 UI 디자인 적용)
> 3. **패키지 매니저**: 빠르고 효율적인 `pnpm`이나 `npm` 중 어떤 걸 선호해?

## ❓ Open Questions
- 초기 UI 디자인을 그릴 때, 어두운 배경의 다크 모드를 기본으로 할까, 아니면 밝고 화사한 라이트 모드를 기본으로 할까? (로컬 AI 다이어리 특성상 차분한 다크 모드가 잘 어울릴 것 같아!)
- 바탕화면 전광판 기능은 윈도우(Windows) 전용 API를 사용해야 하는데, 현재 Nyx의 개발 환경이 Mac이므로 Mac 환경에서도 일단 투명 창 형태로 보이도록 유사하게 개발을 진행할까?

---

## 🏃 Proposed Sprints (개발 스프린트 제안)

### Sprint 0: 프로젝트 초기화 및 기반 다지기 (Project Setup)
- [NEW] Tauri + React 프로젝트 생성
- [NEW] 도메인 주도 설계(DDD) 기반 폴더 구조 세팅 (Reflection, Question, Theme, Timeline, Search, AI)
- [NEW] SQLite 데이터베이스 연결 및 v2.0 스키마 생성 (`diaries`, `questions`, `themes`, `diary_themes`)
- [NEW] GNB (Home, Reflection, Search, Settings) 기본 레이아웃 및 라우팅 구현

### Sprint 1: 핵심 회고 폼 및 타임라인 (Reflection & Timeline MVP)
- [NEW] 9개 고정 항목 템플릿 UI 구현 (상태 점수, 에너지, 잘한 점 등)
- [NEW] 일기 작성, 수정, 삭제(Soft delete) CRUD 로직 구현
- [NEW] 작성한 일기를 시간순으로 보는 타임라인 뷰 구현 (무한 스크롤)

### Sprint 2: Question System (질문 시스템)
- [NEW] Question Library(질문 DB) CRUD 및 즐겨찾기 UI 구현
- [NEW] Selection Policy(질문 추천 정책) 파이프라인 구현 (최근 노출 제외, 주기 일치 등)
- [NEW] 회고 작성 시 오늘의 질문을 화면에 띄워주고 답변을 저장하는 로직 연결

### Sprint 3: 로컬 AI 통합 (Ollama & AI Companion)
- [NEW] Tauri Sidecar를 활용한 Ollama(qwen3:8b 등) 실행 및 종료 로직 구현 (앱 종료 시 즉시 unload)
- [NEW] 작성된 회고 내용을 바탕으로 AI가 Insight를 생성하고 요약하는 백그라운드 작업 구현
- [NEW] 회고 작성 중 Context(감정, 키워드)를 분석하여 Question을 추천하는 기능 연동

### Sprint 4: Life Theme 및 Search (주제 추출 및 검색)
- [NEW] 누적된 일기 데이터를 분석하여 Life Theme(핵심 주제)를 추출하고 시각화하는 UI 구현
- [NEW] FTS5(전체 텍스트 검색)를 이용한 단순 키워드 검색 기능 구현
- [NEW] 생각 은하수(워드 클라우드) 시각화 및 TXTBrain 연동용 '관련자료보기' 버튼 구현

### Sprint 5: 바탕화면 전광판 (Desktop Billboard)
- [NEW] 바탕화면 배경에 투명하게 오버레이되는 보조 창(Billboard) 구현
- [NEW] 오늘의 명언, 내 일기 요약 등이 흐르도록 애니메이션(Marquee) 구현
- [NEW] Alt+클릭 등 설정 진입점 및 전광판 제어(속도, 투명도 등) UI 구현

### Sprint 6: 패키징 및 접근성 폴리싱 (Release Polish)
- [MODIFY] 고대비 모드, 글자 크기 조절, 키보드 네비게이션 등 접근성 기능 적용
- [NEW] Railway 백엔드 연동을 위한 시리얼 키 입력 및 라이선스 검증 UI (프론트 단)
- [NEW] 로컬 백업/복원 기능 및 설정 페이지 완성
- [MODIFY] 최종 테스트 및 Release Candidate 빌드

---

## 🧪 Verification Plan (검증 계획)

### Automated Tests
- SQLite 데이터베이스 모델들에 대한 단위 테스트(Unit Test) 실행 (CRUD, 릴레이션 검증)
- Question 추천 정책(Selection Policy) 로직 테스트

### Manual Verification
- Tauri 앱 빌드 후 직접 실행하여 4개 메뉴 간 이동이 부드러운지 확인
- **가장 중요한 E2E 플로우 테스트**: 일기 작성 -> AI 분석 대기 -> 타임라인 확인 -> 전광판에 내용 송출되는지 전체 흐름 직접 테스트
- Mac 환경 및 Windows 환경(가능할 경우)에서 빌드 후 메모리 사용량(RAM/VRAM) 및 앱 종료 시 Ollama 프로세스가 정상적으로 꺼지는지 모니터링
