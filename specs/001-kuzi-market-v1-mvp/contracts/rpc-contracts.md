# Postgres RPC Contracts

**Generated**: 2026-04-27

모든 RPC는 `supabase/migrations/` PL/pgSQL로 정의. `service_role`만 호출 가능 (RLS 격리). 모든 함수는 트랜잭션 + FOR UPDATE 락 + 멱등성 보장.

---

## `reserve_ticket(p_box_id UUID, p_serial INT, p_user_id UUID)`

시리얼 예약 + purchase 행 생성.

**반환**: `TABLE(purchase_id UUID, reserved_until TIMESTAMPTZ, amount_krw INT)`

**알고리즘**:
1. 만료된 예약 lazy expire (해당 box 범위)
2. `SELECT ... FOR UPDATE NOWAIT` — 동시 요청 충돌 방지
3. `status != 'available'` → RAISE `TICKET_NOT_AVAILABLE`
4. 5장 한도 검사 → RAISE `LIMIT_EXCEEDED`
5. `ticket.status = 'reserved'`, `reserved_until = now() + interval '5 minutes'`
6. `purchase` INSERT (status='reserved')
7. 반환

**예외 코드**:
- `TICKET_NOT_AVAILABLE` — 이미 예약/판매
- `LIMIT_EXCEEDED` — 시리즈당 5장 초과
- `BOX_NOT_ACTIVE` — 박스 종료 또는 미존재

---

## `confirm_purchase(p_purchase_id UUID, p_payment_key TEXT, p_amount_krw INT)`

결제 확정 + draw_log 생성 + box.tickets_unsold 감산.

**반환**: `TABLE(grade_name TEXT, serial INT, draw_log_id UUID)`

**알고리즘**:
1. `SELECT * FROM purchase WHERE id=p_purchase_id FOR UPDATE`
2. `status != 'reserved'` → RAISE `INVALID_PURCHASE_STATUS`
3. `amount_krw != p_amount_krw` → RAISE `AMOUNT_MISMATCH`
4. `ticket.status = 'sold'`, `ticket.purchase_id = p_purchase_id`
5. `purchase.status = 'paid'`
6. `INSERT INTO draw_log (...)` — Realtime broadcast 자동 발생
7. `UPDATE box SET tickets_unsold = tickets_unsold - 1`
8. `UPDATE box SET first_purchase_at = now() WHERE first_purchase_at IS NULL`
9. 반환

**예외 코드**:
- `INVALID_PURCHASE_STATUS` — 이미 처리됨
- `AMOUNT_MISMATCH` — 금액 불일치

---

## `cancel_reservation_expired(p_box_id UUID)`

만료된 예약 일괄 해제 (lazy expire 및 pg_cron 양쪽에서 호출).

**반환**: `INT` (해제된 건수)

```sql
UPDATE ticket SET status='available', reserved_for=NULL, reserved_until=NULL
  WHERE box_id=p_box_id AND status='reserved' AND reserved_until < now();
UPDATE purchase SET status='cancelled', cancelled_reason='reservation_expired'
  WHERE ticket_id IN (위 조건) AND status='reserved';
```

---

## `verify_and_reveal_box(p_box_id UUID, p_csv_hash TEXT, p_csv_url TEXT)`

commit_hash 검증 + 박스 종료.

**반환**: `TABLE(matched BOOLEAN, integrity_violated BOOLEAN)`

**알고리즘**:
1. `SELECT commit_hash FROM box WHERE id=p_box_id FOR UPDATE`
2. `commit_hash = p_csv_hash` → 일치
   - `box.reveal_csv_url = p_csv_url`
   - `box.revealed_at = now()`
   - `box.status = 'ended'`
3. 불일치 → `box.integrity_violated = true` → 자동 환불 트리거 (별도 함수 호출)

---

## `trigger_last_ticket_policy(p_box_id UUID)`

마지막 1장 자동 매입 (시스템 계정으로 purchase + draw_log 생성).

**반환**: `BOOLEAN` (실행 여부)

**알고리즘**:
1. `tickets_unsold = 1 AND first_purchase_at < now() - interval '14 days'` 확인
2. 마지막 available 티켓 SELECT
3. 시스템 계정(`system@kuzi-market`)으로 purchase INSERT (status='paid', amount=unit_price)
4. `draw_log` INSERT (display_name='운영자 자동 매입')
5. `last_ticket_policy_triggered = true`
