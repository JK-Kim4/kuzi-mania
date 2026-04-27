# Implementation Plan: kuzi-market v1 MVP

**Branch**: `001-kuzi-market-v1-mvp` | **Date**: 2026-04-27 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/001-kuzi-market-v1-mvp/spec.md`

---

## Summary

비수도권 컬렉터를 위한 원격 참여형 컬렉터블 추첨 서비스. 핵심은 **단권 구매 + 디지털 봉투 펼치기 + commit-reveal SHA-256 신뢰 메커니즘**의 결합. pnpm 모노레포(`packages/contracts` + `packages/domain` + `apps/web` + `supabase/`) 구조로 구현. 모든 트랜잭션 로직은 Postgres PL/pgSQL RPC에 잠그고, 도메인 로직은 외부 의존성 없는 순수 TypeScript 유스케이스로 유지한다.

---

## Technical Context

**Language/Version**: TypeScript 5.x / Node.js 20 LTS
**Primary Dependencies**: Next.js 15 (App Router), Tailwind CSS 3, Framer Motion 11, Supabase JS 2, Zod 3, Upstash Redis (`@upstash/redis`), Toss Payments JS SDK
**Storage**: Supabase Postgres 15 (primary) + Supabase Storage (videos, CSV, goods images)
**Testing**: Vitest (domain + adapter 통합 테스트, 실제 Supabase 로컬 연결), pgTAP (PL/pgSQL RPC, `supabase test db`)
**Target Platform**: Web — 모바일 우선 375px+, max-width 640px 단일 컬럼 (데스크톱 포함)
**Project Type**: Web service — pnpm 모노레포
**Performance Goals**: draw log Realtime ≤3s, 첫 페이지 JS ≤200KB, ISR 60s (정적 페이지), Realtime UI 업데이트 throttle 5건/s
**Constraints**: IP 레이트 리밋 60/min · 1000/day, 단권 5장/시리즈/사용자, 5분 예약 타임아웃
**Scale/Scope**: 베타 시리즈 1개 80장, 초기 동접 100명 미만

---

## Constitution Check

*GATE: Phase 0 시작 전 필수. Phase 1 설계 후 재검증.*

- [x] **I. MVP-First** — 시리즈 1개, 단권만 지원. 통구매/SMS인증/PWA/배송API/CJ API는 v1.1 이연. SeriesGrade 가변 구조 + Shipment 1:N으로 확장 포인트 확보. admin UI는 CSV 업로드 최소 기능만.
- [x] **II. Backend Test** — PL/pgSQL RPC 전부 pgTAP 필수. `packages/domain` 유스케이스 전부 Vitest 필수. API 핸들러는 통합 테스트. 테스트 없는 백엔드 PR 반려.
- [x] **III. Real Infra** — 로컬 테스트는 `supabase start` Docker. 토스페이먼츠는 테스트 키 실제 호출. Upstash Redis는 테스트 환경도 실제 인스턴스. mock 금지. 네트워크 오류 시나리오만 제한적 stub 허용.
- [x] **IV. Google Style** — ESLint (Google TypeScript 규칙) + Prettier CI 강제. 파일명 `kebab-case.ts`, 컴포넌트 `PascalCase`, 함수/변수 `camelCase`, 상수 `UPPER_SNAKE_CASE`.
- [x] **V. Design System** — 모든 UI 태스크에 DESIGN.md 참조 필수. 하드코딩 hex 금지. 새 컴포넌트는 DESIGN.md 인벤토리 등록 후 사용.

**결과: 모든 게이트 통과.**

---

## Project Structure

### Documentation (this feature)

```text
specs/001-kuzi-market-v1-mvp/
├── plan.md           # 이 파일
├── spec.md           # 기능 명세
├── research.md       # Phase 0 — 기술 결정 사항
├── data-model.md     # Phase 1 — 데이터 모델
├── quickstart.md     # Phase 1 — 개발 환경 구성
├── contracts/
│   ├── api-routes.md      # API 라우트 계약
│   ├── rpc-contracts.md   # Postgres RPC 계약
│   └── realtime-events.md # Supabase Realtime 이벤트
└── tasks.md          # Phase 2 — /speckit-tasks 생성
```

### Source Code (repository root)

```text
kuzi-market/
├── packages/
│   ├── contracts/                     # Zod DTO + RPC I/O types + event names + state enums
│   │   ├── src/
│   │   │   ├── ticket.ts              # ReserveTicketInput/Output, TicketStatus
│   │   │   ├── purchase.ts            # PurchaseKind, PurchaseStatus, PaymentConfirmInput/Output
│   │   │   ├── series.ts              # SeriesStatus, SeriesGrade
│   │   │   ├── draw-log.ts            # DrawLogRow
│   │   │   ├── delivery.ts            # DeliveryAddressInput, DeliveryAddressSnapshot
│   │   │   └── events.ts              # Realtime channel names + payload types
│   │   ├── package.json               # name: "@kuzi/contracts"
│   │   └── tsconfig.json
│   └── domain/                        # 순수 TS 유스케이스 (외부 의존 0, contracts만 허용)
│       ├── src/
│       │   ├── generate-display-name.ts   # 랜덤 닉네임 생성
│       │   ├── verify-commit-hash.ts      # SHA-256 검증 (서버/브라우저 공용)
│       │   └── validate-csv-mapping.ts    # CSV 파싱 + 시리얼 개수 검증
│       ├── tests/
│       │   ├── generate-display-name.test.ts
│       │   ├── verify-commit-hash.test.ts
│       │   └── validate-csv-mapping.test.ts
│       ├── package.json               # name: "@kuzi/domain"
│       └── tsconfig.json
├── apps/
│   └── web/
│       ├── app/
│       │   ├── (public)/
│       │   │   ├── page.tsx                          # 홈 — 시리즈 진열대
│       │   │   ├── series/[id]/page.tsx              # 시리즈 상세
│       │   │   ├── buy/[ticketId]/page.tsx           # 배송지 확인 + Toss 결제 진입
│       │   │   ├── payment/[id]/result/page.tsx      # unfold 화면
│       │   │   ├── draw-log/[boxId]/page.tsx         # draw log + commit-reveal
│       │   │   └── me/
│       │   │       ├── page.tsx                      # 마이 페이지 — 최근 구매
│       │   │       └── addresses/page.tsx            # 배송지 관리
│       │   ├── admin/
│       │   │   └── page.tsx                          # CSV 업로드 (운영자 전용)
│       │   └── api/
│       │       ├── ticket/reserve/route.ts
│       │       ├── payment/confirm/route.ts
│       │       ├── payment/webhook/route.ts
│       │       ├── admin/box/[boxId]/reveal/route.ts
│       │       └── cron/last-ticket/route.ts
│       ├── components/
│       │   ├── series-card.tsx         # 홈 시리즈 카드 (DESIGN.md: SeriesCard)
│       │   ├── envelope.tsx            # 봉투 (DESIGN.md: Envelope)
│       │   ├── grade-reveal.tsx        # 등급 공개 (DESIGN.md: GradeReveal)
│       │   ├── commit-hash-block.tsx   # (DESIGN.md: CommitHashBlock)
│       │   ├── distribution-bar.tsx    # (DESIGN.md: DistributionBar)
│       │   ├── draw-log-row.tsx        # (DESIGN.md: DrawLogRow)
│       │   ├── live-badge.tsx          # (DESIGN.md: LiveBadge)
│       │   └── empty-followup-box.tsx  # (DESIGN.md: EmptyFollowupBox)
│       ├── server/
│       │   └── adapters/
│       │       ├── supabase.ts         # createServerClient + createBrowserClient
│       │       ├── toss.ts             # Toss API 호출 wrapping
│       │       └── ratelimit.ts        # Upstash Redis rate limiter
│       ├── middleware.ts               # /admin 보호 + IP 레이트 리밋
│       ├── .env.example
│       ├── package.json
│       └── tsconfig.json
├── supabase/
│   ├── migrations/
│   │   ├── 001_initial_schema.sql     # 모든 테이블 + 인덱스
│   │   ├── 002_rls_policies.sql       # Row Level Security
│   │   ├── 003_rpc_reserve_ticket.sql
│   │   ├── 004_rpc_confirm_purchase.sql
│   │   ├── 005_rpc_cancel_expired.sql
│   │   ├── 006_rpc_verify_reveal_box.sql
│   │   ├── 007_rpc_last_ticket_policy.sql
│   │   ├── 008_pg_cron_jobs.sql       # pg_cron: 1분 간격 expire
│   │   └── 009_profile_trigger.sql    # auth.users INSERT → profiles 자동 생성
│   └── tests/
│       ├── test_reserve_ticket.sql
│       ├── test_confirm_purchase.sql
│       ├── test_cancel_expired.sql
│       └── test_verify_reveal_box.sql
├── pnpm-workspace.yaml
├── package.json                       # root scripts (lint, test, typecheck)
├── CLAUDE.md
├── DESIGN.md
└── TODOS.md
```

**Structure Decision**: pnpm 모노레포. Turborepo 없음 (MVP 규모에서 과도). `packages/contracts`와 `packages/domain`은 `apps/web/next.config.ts`의 `transpilePackages`로 직접 import. 백엔드 분리 시 `packages/domain` + `packages/contracts` + `supabase/migrations`는 그대로 이전 가능.

---

## Constitution Check (Phase 1 재검증)

Phase 1 설계 완료 후 재확인:

- [x] **I. MVP-First** — 데이터 모델에 v1.1 확장 포인트 명시 (`purchase.kind CHECK IN ('single')` → v1.1 'bundle' 추가, `shipment` 1:N 구조 준비). 미구현 기능 TODOS.md 추적.
- [x] **II. Backend Test** — `supabase/tests/` 4개 pgTAP 파일 + `packages/domain/tests/` 3개 Vitest 파일 계획.
- [x] **III. Real Infra** — 로컬 `supabase start`, Toss 테스트 키. admin CSV 업로드 테스트도 실제 Storage.
- [x] **IV. Google Style** — 파일명, 컴포넌트명 계획에 반영.
- [x] **V. Design System** — 모든 컴포넌트가 DESIGN.md 인벤토리 항목과 1:1 매핑.

---

## Complexity Tracking

> Constitution Check 위반 없음. 이 섹션은 빈 상태 유지.

---

## Key Architecture Decisions

### 1. RPC 우선 원칙

결제, 예약, 등급 공개는 모두 Postgres RPC로 처리. 어떤 백엔드가 호출해도 동일 동작 보장. `apps/web/server/adapters/supabase.ts`만 `supabase.rpc()` 호출 허용.

### 2. 등급 가변 구조

`series_grades` 테이블로 시리즈별 등급을 자유롭게 정의. 전역 enum 없음. `color_tier` ('gold'/'silver'/'neutral')로 시각 처리 위계 결정 (DESIGN.md 토큰 매핑: gold→`--grade-sp`, silver→`--grade-a`, neutral→`--grade-b`).

### 3. Shipment 1:N

`purchase.shipment_id FK`로 묶음 배송 지원. v1에서는 운영자가 Supabase Studio에서 수동 설정. v1.1에서 UI 추가.

### 4. Admin 최소화

CSV 업로드 전용 `/admin` 페이지 1개만 구현. 나머지 운영(시리즈 등록, 배송 설정)은 Supabase Studio 직접 사용. `ADMIN_EMAIL` env var로 접근 제어.

### 5. 배송지 스냅샷

`purchase.delivery_address_snapshot JSONB`에 결제 시점 주소를 복사 저장. 이후 사용자가 주소를 변경해도 기존 주문 배송지 유지.
