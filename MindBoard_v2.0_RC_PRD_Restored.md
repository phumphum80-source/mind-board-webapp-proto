# 마인드보드(MindBoard) v2.0 제품 요구사항 정의서(PRD) 복구본

## 변경 이력
| 버전 | 발행일 | 주요 변경 내용 | 영향받는 도메인 |
|---|---|---|---|
| v1.0 RC | 2026-06-27 | 로컬 우선 AI 다이어리 초기 기획 명세 수립 | 전체 |
| v2.0 | 2026-06-27 | 일기 폼 구조 개정, Question System 및 Life Theme 신규 추가, IA 최소화 | Reflection, Question, Theme, Timeline, IA, Database |

---

## 1. 제품 비전과 철학
### 1.1 제품 정의
마인드보드(MindBoard)는 사용자의 일상 기록과 감정 상태를 로컬 환경(Local-first)에 안전하게 저장하고, AI를 통해 개인 맞춤형 회고를 돕는 지능형 다이어리 시스템이다.

### 1.2 생태계 슬로건
"나를 이해하는 가장 안전하고 깊은 방법"

### 1.3 핵심 가치
- **Privacy First**: 모든 데이터는 외부 서버 유출 없이 사용자의 로컬 기기에만 저장된다.
- **Frictionless Writing**: 작성 부담을 최소화하는 고정형 템플릿과 짧은 메모(Text Note) 방식을 추구한다.
- **Contextual Insight**: 단편적 기록을 넘어 AI가 장기적인 삶의 주제(Life Theme)와 시간선을 오케스트레이션한다.

---

## 2. SVIL Personal Intelligence Ecosystem
### 2.1 세 앱의 역할
- **MindBoard**: 개인 기록 및 지능형 회고 중심 앱.
- **TXTBrain**: 문서 자료 중심 앱 (PDF, Markdown 등 지식 구조화).
- **Profile Engine**: 장기 사고 흐름 및 사용자 성장 패턴 분석 시스템.

### 2.2 생태계 흐름 및 연동
MindBoard에서 추출된 키워드와 인사이트는 Knowledge Bridge를 통해 TXTBrain의 지식 데이터와 결합되며, 향후 Profile Engine의 기초 데이터로 활용된다.

---

## 3. 제품 범위와 릴리즈 전략
### 3.1 v2.0 개발 원칙
기존 기술 스택(Tauri, React, SQLite, Ollama, DDD 구조)을 엄격히 유지하며, 모든 기능은 개발 및 테스트가 즉시 가능한 기능/요구사항 중심으로 정의한다.

### 3.2 MoSCoW 우선순위
- **Must Have**: 9개 고정 항목 회고 폼 UI, Question Library CRUD, 정책 기반 AI 질문 추천(Selection Policy), SQLite 스키마 마이그레이션, 4대 핵심 메뉴(GNB) 구현.
- **Should Have**: 생각 은하수 시각화 레이아웃, 로컬 타임라인 뷰 무한 스크롤.
- **Could Have**: Ghost 블로그 외부 포스팅 연동.

---

## 4. 타겟 사용자와 사용자 시나리오
- **주요 페르소나**: 매일 일기를 쓰고 싶으나 빈 화면에 막막함을 느끼며 데이터 유출에 민감한 사용자.
- **핵심 사용자 여정**: 앱 실행 ➔ 9개 고정 템플릿에 상태 점수 선택 및 짧은 메모 작성 ➔ AI가 추천한 '오늘의 질문' 확인 후 답변 ➔ 작성 완료 후 타임라인 및 은하수 화면에서 기록 확인.

---

## 5. 핵심 기능 상세 명세 (개정)
### 5.1 온보딩
초기 로컬 DB를 생성하고, Ollama 로컬 모델 가이드를 안내하는 최소한의 셋업 과정을 제공한다.

### 5.2 지능형 회고 시스템 (Reflection System)
기존 고정 4섹션(계획/한 일/감상/감사) 구조를 폐기하고, 작성 피로도를 낮추는 9개 항목 고정 템플릿 구조로 전면 교체한다.
- **입력 원칙**: 회고 템플릿은 항상 동일하며 복잡한 서식을 제공하지 않는다. 모든 항목은 사용자가 직접 짧은 메모(Text Note) 형태로 작성한다.

**항목 명세**:
1. 오늘을 한 문장으로: 오늘의 전체 요약 (짧은 텍스트)
2. 상태 점수 (1~10점 선택): 에너지, 집중, 감정, 수면
3. 에너지를 준 것: 긍정적 자극원 (짧은 메모)
4. 에너지를 빼앗은 것: 부정적 자극원 (짧은 메모)
5. 가장 의미 있었던 순간: 하루 중 핵심 세션 (짧은 메모)
6. 잘한 것: 성취 및 긍정적 행동 (짧은 메모)
7. 잘 안된 것: 개선이 필요한 점 (짧은 메모)
8. 내일을 위한 한 가지 통찰: 레슨 런 (짧은 메모)
9. 오늘의 질문에 대한 답변: AI가 추천한 질문에 대한 서술형 답변

### 5.3 Question System & AI 분석 기능
- **Question Library 신규 도입**: AI의 임의 질문 생성을 폐기하고 검증된 로컬 질문 DB를 구축한다. 사용자가 직접 질문을 추가/수정/삭제/즐겨찾기 할 수 있으며, Daily/Weekly/Monthly 주기로 관리한다.
- **Reflection Companion 역할**: AI는 사용자를 판단하지 않는 상태 조율자(Orchestrator)이다. 기능은 Reflection 요약, Insight 생성, Question 추천, Theme 분석으로 제한된다.
- **Selection Policy (질문 추천 정책)**: 완전 랜덤 추천을 금지하며 아래 파이프라인을 따른다.
  - 질문 사용 이력 필터링 (최근 노출 제외)
  - 주기 카테고리 일치 (당일 회고 주기 매칭)
  - 회고 Context 분석 (실시간 작성 중인 감정, 키워드와 연관성 매칭)

### 5.4 Life Theme (신규 도메인)
AI가 누적된 Reflection 및 Question 답변 데이터를 장기 분석하여, 사용자의 삶의 핵심 주제(Life Theme)와 장기적인 관심사를 추론하고 관리한다.

### 5.5 바탕화면 전광판
백그라운드에서 한 줄 생각, 명언 등을 윈도우 바탕화면에 흐르게 표시한다. Alt+클릭 설정 등 기존 로직을 유지한다.

### 5.6 생각 은하수 및 검색 시스템
- **생각 은하수**: 작성된 텍스트에서 키워드를 추출해 워드클라우드 형태로 시각화한다.
- **검색**: 단순 키워드(FTS5), 벡터 검색을 유지하며, 검색 결과 화면에서 TXTBrain의 '관련자료보기' 연동을 지원한다.

### 5.9 Information Architecture (IA) 개정
메뉴 구조를 최소화하여 Home, Reflection, Search, Settings 4개의 최상위 GNB로 제한한다. Theme과 Timeline 뷰는 별도 메뉴로 빼지 않고 화면 내부 진입점(라우팅)으로 설계한다.

---

## 6. 수익 모델 및 라이선스
Railway 백엔드 기반으로 시리얼 키를 검증하여 Basic(영구 무료)과 Premium(광고 제거, 클라우드 백업 해금 등)을 구분한다. (현재 스프린트 보류)

---

## 7. AI 아키텍처와 프롬프트 정책
- **Provider**: Ollama를 기본 사이드카로 구동하여 로컬 환경(qwen3:8b 기본, gemma4:12b 선택)에서 실행한다.
- **모델 생명주기 (리소스 해제)**: 메모리 통제를 위해 앱 종료 시 Ollama 프로세스를 즉시 unload 하고 RAM/VRAM 자원을 완전 반환해야 한다.

---

## 8. 데이터 설계 (Database Schema 개정)
기존 SQLite/DDD와 충돌하지 않도록 다음 스키마로 확장 적용한다.
- **diaries**: id, date, one_line_thought, energy, focus, mood, sleep, energy_positive, energy_negative, meaningful_moment, success, improvement, tomorrow_insight, question_id, Youtube, created_at, updated_at, deleted_at
- **questions** (신규): id, category, content, is_favorite, created_at, updated_at
- **themes** (신규): id, name, confidence, last_detected, updated_at
- **diary_themes** (신규 N:N): diary_id, theme_id

---

## 9. 시스템 아키텍처 (Technical Architecture 개정)
- **도메인 확장**: Reflection, Search, AI 구조에서 ➔ Reflection, Question, Theme, Timeline, Search, AI 구조로 확장한다.
- **AI 데이터 격리**: AI 컴패니언은 오케스트레이터 역할만 하며 비즈니스 데이터를 자체 소유하거나 영속화(DB Save)하지 않는다.

---

## 10~19. 비기능, 테스트 및 운영 요구사항
- **10. 성능**: 일기 저장 300ms 이내 처리, AI 분석은 비동기 처리.
- **11. 접근성**: 고대비 모드, 키보드 단축 조작 및 스크린리더 호환성 지원.
- **12. 백업/오프라인**: 로컬/클라우드 백업 분리 지원. 로컬 오프라인 상태에서도 핵심 쓰기/검색 동작 보장.
- **13. KPI**: 초기 릴리즈 활성 사용자 20명 확보 및 크래시 0건 유지.
- **14. 테스트 (AC)**: 일기 저장 ➔ AI 분석 ➔ 전광판 송출 ➔ 키워드 검색의 전체 E2E 연동 검증 필수.
- **15. 리스크 대응**: 릴리즈 일정 내 기능 과다 확장을 방지하기 위해 v2.0 명세 범위 내로 구현을 억제한다.
- **16. 스프린트 제안**: DB/CRUD 초기화부터 AI 통합 및 접근성 패키징까지 점진적 마일스톤 유지.
- **17. 개발 도구 구현 지시**: AI 및 DB 모듈 독립성 확보 및 데이터 손실/자원 누수 방지 최우선 달성.
- **18~19. 부록/미해결 사항**: 시리얼 발급 결제 플랫폼 및 패키징 방식 선정 대기 중.
