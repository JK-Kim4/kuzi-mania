# API Routes Contract

**Generated**: 2026-04-27

모든 API 라우트는 `apps/web/app/api/` 아래 Next.js App Router Route Handler로 구현된다.
비즈니스 로직은 `packages/domain/`에, 외부 호출은 `apps/web/server/adapters/`에 위치한다.

---

## `POST /api/ticket/reserve`

티켓 예약 (시리얼 선택 직후 호출).

**인증**: 필수 (Supabase session cookie)
**레이트 리밋**: IP 기준 분당 10회

### Request

```typescript
// packages/contracts/src/ticket.ts
interface ReserveTicketInput {
  boxId: string;   // UUID
  serial: number;  // 1~box_size
}
```

### Response — 성공 (200)

```typescript
interface ReserveTicketOutput {
  purchaseId: string;     // UUID (Toss orderId로 사용)
  reservedUntil: string;  // ISO 8601 (5분 후)
  amountKrw: number;      // 결제 금액
}
```

### Response — 오류

| 상태 코드 | 오류 코드 | 설명 |
|----------|----------|------|
| 400 | `TICKET_NOT_AVAILABLE` | 이미 예약/판매된 시리얼 |
| 400 | `LIMIT_EXCEEDED` | 시리즈당 5장 한도 초과 |
| 401 | `UNAUTHORIZED` | 비로그인 |
| 429 | `RATE_LIMITED` | 레이트 리밋 초과 |

---

## `POST /api/payment/confirm`

결제 확정. Toss 결제창 redirect 및 webhook 양쪽에서 호출됨.

**인증**: redirect 경유는 session 필요 / webhook은 `x-toss-signature` 헤더 검증
**멱등성**: `payment_key` 기준 중복 처리 무시

### Request

```typescript
interface PaymentConfirmInput {
  paymentKey: string;
  orderId: string;    // purchase.id (UUID)
  amount: number;     // 검증용 금액 (purchase.amount_krw와 일치해야 함)
}
```

### Response — 성공 (200)

```typescript
interface PaymentConfirmOutput {
  purchaseId: string;
  gradeId: string;       // series_grade.id
  gradeName: string;     // 등급명 (unfold 화면 표시용)
  serial: number;
  drawLogId: string;
}
```

### Response — 오류

| 상태 코드 | 오류 코드 | 설명 |
|----------|----------|------|
| 400 | `ALREADY_PROCESSED` | 이미 확정된 결제 (멱등 응답) |
| 400 | `AMOUNT_MISMATCH` | 금액 불일치 |
| 400 | `RESERVATION_EXPIRED` | 예약 만료 후 결제 시도 |
| 500 | `TOSS_API_ERROR` | Toss API 호출 실패 → 자동 환불 시작 |

---

## `POST /api/payment/webhook`

Toss 웹훅 수신 엔드포인트.

**인증**: `x-toss-signature` HMAC-SHA256 검증 (환경변수 `TOSS_WEBHOOK_SECRET`)
**처리**: `/api/payment/confirm`과 동일 로직 (confirm_purchase RPC 호출)

### 검증 실패 시 응답

```
HTTP 400 Bad Request
{"error": "INVALID_SIGNATURE"}
```

---

## `POST /api/admin/box/[boxId]/reveal`

박스 종료 + 매핑 CSV 업로드 + commit_hash 검증.

**인증**: 운영자 이메일 (`ADMIN_EMAIL` 환경변수) 일치 세션만 허용
**Content-Type**: `multipart/form-data`

### Request

```
FormData:
  file: File  -- 매핑 CSV (UTF-8, 헤더: serial,grade_name)
```

### CSV 형식

```csv
serial,grade_name
1,SP
2,A상
3,B상
...
```

### Response — 성공 (200)

```typescript
interface BoxRevealOutput {
  boxId: string;
  revealedAt: string;    // ISO 8601
  csvUrl: string;        // 공개 Storage URL
  hashMatched: true;
}
```

### Response — 오류

| 상태 코드 | 오류 코드 | 설명 |
|----------|----------|------|
| 400 | `HASH_MISMATCH` | SHA-256 불일치 → 업로드 거부, 자동 환불 트리거 |
| 400 | `INVALID_CSV` | CSV 파싱 오류 또는 serial 개수 불일치 |
| 403 | `FORBIDDEN` | 운영자 권한 없음 |

---

## `GET /api/cron/last-ticket`

마지막 1장 보장 정책 cron (Vercel Cron, 1일 1회).

**인증**: `Authorization: Bearer {CRON_SECRET}` 헤더 검증

### Response — 성공 (200)

```typescript
interface LastTicketCronOutput {
  processed: number;   // 처리된 박스 수
  boxes: string[];     // 처리된 box_id 목록
}
```
