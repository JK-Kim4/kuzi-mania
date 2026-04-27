# Research: kuzi-market v1 MVP

**Generated**: 2026-04-27 | **Phase**: 0

---

## 1. 모노레포 툴링

**Decision**: pnpm workspaces 단독 사용 (Turborepo 없음)

**Rationale**: 3~4개 패키지 규모의 MVP에서 Turborepo의 태스크 캐싱/오케스트레이션은 과도한 복잡도다. pnpm workspaces만으로 로컬 패키지 링크(`@kuzi/contracts`, `@kuzi/domain`)와 의존성 관리가 충분히 가능하다. Next.js의 `transpilePackages` 설정으로 apps/web에서 packages/* 직접 임포트. v1.1에서 패키지가 5개 이상으로 늘어날 때 Turborepo 추가 검토.

**Alternatives considered**: Turborepo — 10개+ 패키지에서 유효, 현재 스케일에서는 설정 오버헤드만 추가.

---

## 2. PL/pgSQL RPC 테스트 (pgTAP)

**Decision**: pgTAP + `supabase test db` 명령 (Supabase CLI 내장)

**Rationale**: pgTAP는 Supabase 로컬 환경(`supabase start`)에서 `supabase test db`로 실행 가능. Docker 추가 설정 없이 migration 적용 후 즉시 테스트. 각 RPC 함수당 1개 `.sql` 테스트 파일.

**Pattern**:
```sql
-- supabase/tests/test_reserve_ticket.sql
begin;
select plan(3);

-- 정상 예약
select ok(
  (select status FROM reserve_ticket('{box_id}', 1, '{user_id}')),
  'returns reserved status'
);

-- 중복 예약 시 예외
select throws_ok(
  $$select reserve_ticket('{box_id}', 1, '{other_user}')$$,
  'TICKET_NOT_AVAILABLE'
);

-- 5장 초과 시 예외
select throws_ok(
  $$select reserve_ticket('{box_id}', 6, '{user_over_limit}')$$,
  'LIMIT_EXCEEDED'
);

select * from finish();
rollback;
```

**Alternatives considered**: 외부 Postgres 테스트 라이브러리(pgunit 등) — pgTAP가 Supabase 공식 지원으로 더 적합.

---

## 3. 랜덤 한글 닉네임 생성

**Decision**: 하드코딩 명사 배열 + `Math.random()` (외부 의존성 없음)

**Rationale**: v1에서 닉네임은 draw log 표시 전용. 유니크 충돌 가능성은 낮고(20개 명사 × 10,000개 숫자 = 200,000 조합), 충돌 시 DB UNIQUE 제약으로 재시도. 추가 라이브러리 없이 구현 가능.

```typescript
// packages/domain/src/generate-display-name.ts
const NOUNS = [
  '고양이', '강아지', '별', '구름', '달빛',
  '여우', '토끼', '나비', '파도', '눈꽃',
  '호랑이', '사슴', '매화', '새벽', '노을',
  '은하', '바람', '이슬', '솔잎', '보름달',
];

export function generateDisplayName(): string {
  const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
  const num = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
  return `${noun}#${num}`;
}
```

DB에서 `profiles.display_name UNIQUE` 제약 + 회원가입 트리거로 충돌 시 자동 재생성.

**Alternatives considered**: 외부 한글 사전 라이브러리 — 과도한 의존성. UUID 닉네임 — 비인간적, 신뢰 트리거 약함.

---

## 4. Toss Payments v2 통합 패턴

**Decision**: 클라이언트 SDK 초기화 → `/api/payment/init` → Toss 결제창 → redirect → `/api/payment/confirm` + webhook 이중 처리

**Rationale**: 설계 문서에서 확정된 패턴. webhook + redirect 양쪽에서 confirm 요청이 올 수 있으므로 `toss_payment(payment_key) UNIQUE`로 멱등성 보장. webhook secret(`x-toss-signature`)은 HMAC-SHA256으로 검증.

**Key endpoint**: `POST https://api.tosspayments.com/v2/payments/confirm`
- Header: `Authorization: Basic {base64(secretKey:)}`
- Body: `{ paymentKey, orderId, amount }`

---

## 5. Supabase Realtime + Next.js App Router

**Decision**: 클라이언트 컴포넌트에서 `createBrowserClient` + `channel.on('postgres_changes')` 구독

**Rationale**: App Router에서 Realtime은 `'use client'` 컴포넌트에서만 가능. `draw_log` 테이블 INSERT 이벤트를 `series:{id}` 채널로 구독. throttle은 클라이언트에서 1초 5건 제한.

```typescript
// 예시 패턴
const channel = supabase.channel(`series:${seriesId}`)
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'draw_log',
    filter: `series_id=eq.${seriesId}`,
  }, (payload) => handleNewLog(payload.new))
  .subscribe();
```

---

## 6. commit-reveal SHA-256 검증

**Decision**: Node.js `crypto.createHash('sha256')` (서버), Web Crypto API (브라우저 토글)

**서버 측** (CSV 업로드 시 검증):
```typescript
import { createHash } from 'crypto';
const hash = createHash('sha256').update(csvBuffer).digest('hex');
```

**브라우저 측** (사용자 직접 검증 토글):
```typescript
const hashBuffer = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
const hashHex = Array.from(new Uint8Array(hashBuffer))
  .map(b => b.toString(16).padStart(2, '0')).join('');
```

---

## 7. Admin 페이지 보안

**Decision**: `/admin` 경로 + Supabase Auth의 운영자 이메일 화이트리스트 검증

**Rationale**: 별도 admin 역할 없이 운영자 이메일(`ADMIN_EMAIL` env var)과 일치하는 로그인 세션만 admin 페이지 접근 허용. Next.js middleware에서 `/admin` 경로 보호.

```typescript
// middleware.ts
if (pathname.startsWith('/admin')) {
  const user = await getUser(request);
  if (user?.email !== process.env.ADMIN_EMAIL) {
    return NextResponse.redirect('/');
  }
}
```
