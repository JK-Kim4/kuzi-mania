# TODOS — kuzi-market

Tracked items deferred from v1 scope. Each links back to the design decision that created it.

## Deferred from v1 Design Review (2026-04-26)

### v1.1 — after first beta validates demand

- **다중 구매 이력 페이지네이션**
  - **What:** 마이 페이지에 과거 구매 전체 목록 + 필터(시리즈/등급/날짜) + pagination
  - **Why:** 이효리 같은 whale 사용자는 연 6~8판 구매. 도서관적 수집 이력 페이지가 장기 retention의 핵심
  - **Context:** v1은 마지막 1건만 표시 (출시 부담 최소화). beta에서 whale이 결제 1회 이상 시 이 항목이 우선순위 #1로 올라옴
  - **Depends on:** Supabase `purchase` 테이블의 user_id 인덱스 + 마이 페이지 라우팅 확장

### v1.0 prerequisite — before first commit

- ~~**DESIGN.md 정식 작성 (`/design-consultation`)**~~ ✅ **완료 2026-04-27** — DESIGN.md 작성됨, CLAUDE.md에 reference 등록.

### v1.2+ — discretionary

- **라이트 모드 지원**
  - **What:** 종이톤 베이스의 라이트 모드 + prefers-color-scheme 연동
  - **Why:** v1은 다크 단일 (의도적 선택 — 종이 대비 강화 + 온라인 특화 차별화). 라이트 모드는 일반적 수요 + iOS/Android 시스템 설정 연동 필요할 수 있음
  - **Context:** 다크는 명확한 의도. 라이트는 베타 사용자 몇 명이 명시적 요청 시 재평가
  - **Depends on:** 컬러 토큰의 의미적 추상화 (v1에서 먼저 잠금)

## Triggers (조건부 자동 실행)

- **시리즈 1개가 30% 매진** → 시리즈 2 추가 (v1 wedge 정의)
- **두 시리즈 모두 50% 매진** → 시리즈 3 추가 + v1.1 개발 착수
- **베타 4주간 결제 0~1명** → P3 상위 가설(신뢰 트리거) 깨짐. 디자인 재검토
- **chargeback rate > 2%** 또는 **컴플레인 rate > 5%** → 운영 프로세스 재검토
