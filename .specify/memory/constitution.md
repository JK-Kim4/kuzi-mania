<!--
SYNC IMPACT REPORT
==================
Version change: [TEMPLATE] → 1.0.0 (initial ratification)
Modified principles: N/A (new document)
Added sections:
  - Core Principles (5 principles)
  - Technology Stack Constraints
  - Development Workflow
  - Governance
Templates updated:
  - .specify/templates/plan-template.md ✅ (Constitution Check aligns with 5 principles)
  - .specify/templates/spec-template.md ✅ (no structural changes required)
  - .specify/templates/tasks-template.md ✅ (test-first tasks MANDATORY for backend, not optional)
Deferred TODOs: none
-->

# kuzi-market Constitution

## Core Principles

### I. MVP-First, Extensibility-Driven

모든 구현은 MVP 범위를 최소로 유지하되, 확장을 막는 결정을 내리지 않는다.

- 기능을 구현하기 전에 "이 설계가 v1.1 요구사항을 수용할 수 있는가?"를 반드시 자문한다.
- 스키마, API 계약, 서비스 인터페이스는 처음부터 versioning을 고려해 설계한다.
- YAGNI를 위반하지 않는 선에서 확장 포인트(extension points)를 남긴다: 추상 레이어 추가가 아닌 명확한 경계(boundary) 설정으로 달성한다.
- MVP 범위 밖의 기능은 코드로 구현하지 않고 TODOS.md에 기록한다.

**Rationale**: kuzi-market은 빠른 시장 검증(인터뷰 → 결제 의향 확인) 후 코드를 시작한다. 초기 아키텍처 결정이 v1.1+ 확장 비용을 결정하므로 extensibility는 MVP와 동등한 우선순위를 갖는다.

### II. Backend Test Mandate (NON-NEGOTIABLE)

모든 백엔드 로직은 반드시 테스트 코드로 검증된다. 테스트 없는 백엔드 코드는 완료로 간주하지 않는다.

- 서비스 레이어, API 핸들러, 도메인 로직은 테스트가 **먼저** 작성되고 실패를 확인한 후 구현한다 (Red-Green-Refactor).
- 프론트엔드 컴포넌트 및 순수 UI 유틸리티는 이 원칙의 적용 범위에서 제외된다.
- 테스트가 없는 백엔드 PR은 리뷰 없이 반려한다.

**Rationale**: 결제, 추첨, commit_hash 검증 등 신뢰 메커니즘이 핵심 가치인 서비스에서 검증되지 않은 로직은 운영 사고와 직결된다.

### III. Real Infrastructure in Tests (NO MOCKING INFRA)

테스트에서 인프라 계층(DB, Storage, Realtime, Auth)은 mock하지 않는다. 실제 객체를 사용한다.

- Supabase 클라이언트, Postgres 연결, Storage 버킷은 테스트 환경에서도 실제 인스턴스(또는 로컬 Docker)를 사용한다.
- 외부 결제 API(토스페이먼츠)는 테스트 모드(test key) 실제 호출을 사용한다; sandbox mock 금지.
- 유일한 예외: 네트워크 장애, 타임아웃 같은 **순수 오류 시나리오** 재현 시에만 제한적 stub 허용. 이 경우 주석으로 이유를 명시한다.
- 테스트 격리는 mock이 아닌 트랜잭션 롤백 또는 테스트 전용 데이터 픽스처로 달성한다.

**Rationale**: mock/prod 불일치는 테스트가 통과해도 실제 마이그레이션이나 API 계약 변경 시 운영 장애를 야기한다. 추첨 공정성과 결제 신뢰가 핵심인 kuzi-market에서 이 리스크는 용납되지 않는다.

### IV. Google Code Style

모든 코드(TypeScript, SQL, Markdown 문서)는 Google 코드 스타일 가이드를 따른다.

- **TypeScript/JavaScript**: [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html) 준수.
  - 2-space indentation, single quotes, trailing commas, explicit return types.
  - `any` 타입 금지; `unknown` + type guard 사용.
  - 파일명: `kebab-case.ts`, 클래스명: `PascalCase`, 함수/변수: `camelCase`, 상수: `UPPER_SNAKE_CASE`.
- **SQL**: 키워드 대문자, 테이블/컬럼명 `snake_case`.
- **주석**: 영어로 작성 (코드 주석). 문서/마이크로카피는 한국어 허용.
- Linter(ESLint) + Formatter(Prettier)는 CI에서 강제 적용한다. 린트 에러가 있는 PR은 머지 불가.

**Rationale**: 팀 확장 시 일관된 코드베이스를 유지하기 위해 명시적 스타일 가이드가 필요하다. Google 스타일은 Next.js/TypeScript 생태계에서 검증된 사실상의 표준이다.

### V. Design System Compliance

모든 시각적/UI 결정은 `DESIGN.md`를 먼저 읽은 후 내린다. 명시적 사용자 승인 없이 deviation 금지.

- 컬러는 `DESIGN.md` `:root` CSS 변수만 사용; 하드코딩 hex 금지.
- 폰트: Pretendard (한글/영문), SF Mono (시리얼/해시 등 권위 필요 모노스페이스만).
- 봉투 unfold 화면의 chrome 0 (네비/푸터 없음), C상 이하 무채색 — 의도적 설계, 변경 금지.
- 데스크톱 2-컬럼 그리드 전환 금지 (모바일 metaphor 유지).
- 새 컴포넌트는 `DESIGN.md` "Component Vocabulary" 인벤토리 추가 후 사용.
- 마이크로카피 변경 시 `DESIGN.md` "Microcopy 사전" 동시 업데이트 + 변호사 검토 대상 표현("복권", "이치반쿠지") 재확인.

**Rationale**: kuzi-market의 신뢰는 일관된 브랜드 경험에서 비롯된다. 디자인 시스템 이탈은 브랜드 신뢰를 훼손하고 추후 디자인 부채를 만든다.

## Technology Stack Constraints

이 섹션의 스택은 고정이다. 대체 라이브러리 도입은 명시적 승인이 필요하다.

| Layer | Technology | Notes |
|-------|-----------|-------|
| Frontend | Next.js (App Router) + TypeScript + Tailwind + Framer Motion | |
| Backend/DB | Supabase (Postgres + Auth + Realtime + Storage) | 로컬 테스트: `supabase start` (Docker) |
| Payments | 토스페이먼츠 | 테스트 모드 키 사용; mock 금지 |
| Auth (v1) | 이메일 + 비밀번호 | SMS 인증은 v1.1로 이연 |
| Hosting | Vercel + Supabase Cloud | |
| CI | Vercel 내장 | GitHub Actions 별도 운영 없음 |

**"복권" / "이치반쿠지" 단어 사용 금지** — 코드, 주석, 마이크로카피 모두 해당. "랜덤 굿즈", "컬렉터블 추첨" 사용.

## Development Workflow

- **브랜치 전략**: `master` 기본. 기능 브랜치는 `###-feature-name` 패턴.
- **백엔드 작업 순서**: 테스트 작성 → 테스트 실패 확인 → 구현 → 테스트 통과 확인 → PR.
- **디자인 토큰 변경**: `DESIGN.md` 업데이트 → HTML mockup(`~/.gstack/projects/kuzi-market/designs/html-mockup-20260426/index.html`) 동시 업데이트.
- **스펙 문서 위치**: `specs/###-feature-name/` (plan.md, spec.md, tasks.md).
- **TODOS.md**: v1 범위 밖 아이디어는 코드가 아닌 TODOS.md에 기록.
- **린트/포맷**: 커밋 전 `eslint` + `prettier` 통과 필수.

### Constitution Check (Plan Gate)

모든 `plan.md`는 다음을 검증해야 한다:

- [ ] **I. MVP-First**: 구현 범위가 v1 정의 내에 있는가? 확장 포인트가 설계에 반영되었는가?
- [ ] **II. Backend Test**: 모든 백엔드 서비스/핸들러에 대응하는 테스트 태스크가 계획에 포함되었는가?
- [ ] **III. Real Infra**: 테스트가 실제 Supabase/토스페이먼츠 테스트 인스턴스를 사용하는가? mock 사용 시 주석 명시되었는가?
- [ ] **IV. Google Style**: 파일명, 변수명, 타입 명시 컨벤션이 계획에 반영되었는가?
- [ ] **V. Design System**: UI 변경 시 `DESIGN.md` 참조가 태스크에 포함되었는가?

## Governance

- 이 Constitution은 모든 다른 관행보다 우선한다.
- **개정 절차**: 원칙 변경은 이 파일 수정 + `LAST_AMENDED_DATE` 갱신 + 버전 번호 증가. 중대 변경(원칙 삭제/재정의)은 사용자 명시적 승인 필요.
- **버전 관리**:
  - MAJOR: 원칙 삭제 또는 비호환 재정의.
  - MINOR: 새 원칙 추가 또는 실질적 가이던스 확장.
  - PATCH: 명확화, 오타, 비의미적 수정.
- **준수 검증**: 모든 PR/리뷰에서 위 Constitution Check 게이트를 통과해야 한다.
- **런타임 가이던스**: `CLAUDE.md` (프로젝트 루트) + `DESIGN.md`.

**Version**: 1.0.0 | **Ratified**: 2026-04-27 | **Last Amended**: 2026-04-27
