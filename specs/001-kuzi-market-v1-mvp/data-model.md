# Data Model: kuzi-market v1 MVP

**Generated**: 2026-04-27 | **Phase**: 1

---

## ERD 개요

```
auth.users (Supabase managed)
    │
    ├──< profiles (1:1) — display_name(랜덤 닉네임)
    ├──< delivery_addresses (1:N)
    ├──< purchase (1:N)
    └──< shipment (1:N)

series
    └──< series_grades (1:N) — 시리즈별 등급 정의 (가변)
    └──< box (1:N, v1에서는 1:1)
            └──< ticket (1:N, box_size 개)
                    └──< purchase (1:1, sold 시)
                            └──> draw_log (1:1)
                            └──> toss_payment (1:1)

shipment (1:N) ──< purchase (N:1)
```

---

## 테이블 정의

### `profiles`

사용자 프로필. 회원가입 시 DB 트리거로 자동 생성.

| 컬럼 | 타입 | 제약 | 설명 |
|------|------|------|------|
| `id` | `UUID` | PK, FK → `auth.users(id)` CASCADE | |
| `display_name` | `TEXT` | NOT NULL, UNIQUE | 한글 닉네임 (예: `고양이#4231`) |
| `created_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |

**생성 트리거**: `auth.users` INSERT 시 `generateDisplayName()` 로직으로 자동 생성. UNIQUE 충돌 시 최대 5회 재시도.

---

### `series`

컬렉터블 추첨 시리즈 마스터.

| 컬럼 | 타입 | 제약 | 설명 |
|------|------|------|------|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | |
| `ip_name` | `TEXT` | NOT NULL | IP명 (예: 하이큐, 귀멸의칼날) |
| `title` | `TEXT` | NOT NULL | 시리즈 전체 제목 |
| `box_size` | `INTEGER` | NOT NULL, CHECK (60~200) | 박스 내 총 티켓 수 |
| `unit_price_krw` | `INTEGER` | NOT NULL, CHECK (> 0) | 단권 가격 (배송비 포함) |
| `shipping_fee_krw` | `INTEGER` | NOT NULL, DEFAULT 0 | 배송비 (단권가에 포함된 금액) |
| `status` | `TEXT` | NOT NULL, DEFAULT 'pending', CHECK IN ('pending','active','ended') | |
| `next_series_open_at` | `TIMESTAMPTZ` | NULL | 다음 시리즈 예정일 (빈 상태 메시지용) |
| `created_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |

---

### `series_grades`

시리즈별 등급 정의. 등급 구성은 시리즈마다 상이 (SP·A·B·C·D 또는 A·B·C·LAST 등).

| 컬럼 | 타입 | 제약 | 설명 |
|------|------|------|------|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | |
| `series_id` | `UUID` | NOT NULL, FK → `series(id)` CASCADE | |
| `grade_name` | `TEXT` | NOT NULL | 등급명 문자열 (예: 'SP', 'A상', 'LAST ONE') |
| `color_tier` | `TEXT` | NOT NULL, CHECK IN ('gold','silver','neutral') | 시각 처리: gold=SP급, silver=A급, neutral=그 외 무채 |
| `quantity` | `INTEGER` | NOT NULL, CHECK (> 0) | 해당 등급 정원 |
| `goods_name` | `TEXT` | NOT NULL | 굿즈 이름 |
| `goods_image_url` | `TEXT` | NULL | Storage 미러링 URL |
| `goods_image_source` | `TEXT` | NULL | 이미지 출처 도메인 (자체 촬영 전 노출용) |
| `sort_order` | `INTEGER` | NOT NULL, DEFAULT 0 | 표시 순서 (0=가장 희귀) |
| `created_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |

**제약**: `series_id` 기준 `quantity` 합계 = `series.box_size` (운영자 책임, DB 트리거로 검증 선택)

---

### `box`

물리적 박스 1개. v1에서 시리즈당 1개.

| 컬럼 | 타입 | 제약 | 설명 |
|------|------|------|------|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | |
| `series_id` | `UUID` | NOT NULL, FK → `series(id)` | |
| `intake_video_url` | `TEXT` | NULL | 박스 입고 영상 (Storage URL) |
| `unsealing_video_url` | `TEXT` | NULL | 봉인 해제 영상 (첫 결제 직전 업로드) |
| `commit_hash` | `TEXT` | NOT NULL | 매핑 CSV의 SHA-256 (박스 입고 시 commit) |
| `reveal_csv_url` | `TEXT` | NULL | 매핑 CSV 공개 URL (박스 종료 후만) |
| `revealed_at` | `TIMESTAMPTZ` | NULL | CSV 공개 시각 |
| `integrity_violated` | `BOOLEAN` | NOT NULL, DEFAULT false | hash 불일치 시 true → 자동 환불 트리거 |
| `first_purchase_at` | `TIMESTAMPTZ` | NULL | 첫 결제 시각 (마지막 1장 보장 카운트 시작) |
| `last_ticket_policy_triggered` | `BOOLEAN` | NOT NULL, DEFAULT false | 마지막 1장 자동 매입 실행 여부 |
| `tickets_unsold` | `INTEGER` | NOT NULL | 남은 티켓 수 (캐시, confirm_purchase RPC에서 감산) |
| `status` | `TEXT` | NOT NULL, DEFAULT 'active', CHECK IN ('active','ended') | |
| `created_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |

---

### `ticket`

개별 시리얼. 박스 입고 시 `box_size`만큼 일괄 생성.

| 컬럼 | 타입 | 제약 | 설명 |
|------|------|------|------|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | |
| `box_id` | `UUID` | NOT NULL, FK → `box(id)` | |
| `series_grade_id` | `UUID` | NOT NULL, FK → `series_grades(id)` | 등급 (박스 입고 시 결정, CSV 매핑 기반) |
| `serial` | `INTEGER` | NOT NULL | 시리얼 번호 (1~box_size) |
| `status` | `TEXT` | NOT NULL, DEFAULT 'available', CHECK IN ('available','reserved','sold') | |
| `reserved_for` | `UUID` | NULL, FK → `auth.users(id)` | 예약한 사용자 |
| `reserved_until` | `TIMESTAMPTZ` | NULL | 예약 만료 시각 (5분 후) |
| `purchase_id` | `UUID` | NULL, FK → `purchase(id)` | sold 시 연결 |
| `created_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |

**유니크 제약**: `(box_id, serial)` UNIQUE
**인덱스**:
- `(box_id, status)` — 시리얼 그리드 + 가용성 검사
- `(reserved_until) WHERE status = 'reserved'` — pg_cron expire 스캔

---

### `delivery_addresses`

사용자 배송지 (마이 페이지에서 사전 등록).

| 컬럼 | 타입 | 제약 | 설명 |
|------|------|------|------|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | |
| `user_id` | `UUID` | NOT NULL, FK → `auth.users(id)` CASCADE | |
| `recipient_name` | `TEXT` | NOT NULL | 수령인명 |
| `phone` | `TEXT` | NOT NULL | 연락처 |
| `postal_code` | `TEXT` | NOT NULL | 우편번호 |
| `address` | `TEXT` | NOT NULL | 기본 주소 |
| `address_detail` | `TEXT` | NULL | 상세 주소 |
| `is_default` | `BOOLEAN` | NOT NULL, DEFAULT false | 기본 배송지 여부 |
| `created_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |

**제약**: 사용자당 `is_default = true` 최대 1개 (트리거로 보장)

---

### `purchase`

결제 단위. 단권 1장 = 1 purchase.

| 컬럼 | 타입 | 제약 | 설명 |
|------|------|------|------|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | Toss `orderId`로 사용 |
| `user_id` | `UUID` | NOT NULL, FK → `auth.users(id)` | |
| `ticket_id` | `UUID` | NOT NULL, FK → `ticket(id)` | |
| `kind` | `TEXT` | NOT NULL, DEFAULT 'single', CHECK IN ('single') | v1.1에서 'bundle' 추가 예정 |
| `amount_krw` | `INTEGER` | NOT NULL, CHECK (> 0) | 실제 결제 금액 (단권가 + 배송비) |
| `status` | `TEXT` | NOT NULL, DEFAULT 'pending' | pending→reserved→paid→assigned→shipped→delivered / cancelled / refunded |
| `cancelled_reason` | `TEXT` | NULL | 취소 사유 (reservation_expired 등) |
| `delivery_address_snapshot` | `JSONB` | NULL | 결제 시점 배송지 스냅샷 (주소 변경 대비) |
| `shipment_id` | `UUID` | NULL, FK → `shipment(id)` | 묶음 배송 시 설정 (운영자 수동) |
| `reserved_until` | `TIMESTAMPTZ` | NULL | 예약 만료 시각 (ticket과 동기화) |
| `created_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |

**인덱스**:
- `(user_id, series_id, kind) WHERE status NOT IN ('cancelled','refunded')` — 5장 한도 카운트
  - *(series_id는 ticket → box → series JOIN으로 조회, 또는 비정규화 컬럼 추가 검토)*

---

### `toss_payment`

결제 멱등성 테이블.

| 컬럼 | 타입 | 제약 | 설명 |
|------|------|------|------|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | |
| `order_id` | `UUID` | NOT NULL, FK → `purchase(id)` | |
| `payment_key` | `TEXT` | NOT NULL, UNIQUE | Toss 결제 고유키 (멱등성 보장) |
| `amount_krw` | `INTEGER` | NOT NULL | |
| `status` | `TEXT` | NOT NULL | Toss 결제 상태 원문 |
| `raw_response` | `JSONB` | NULL | Toss API 응답 전체 (디버깅용) |
| `created_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |

---

### `shipment`

배송 단위. 여러 purchase를 하나의 배송으로 묶음.

| 컬럼 | 타입 | 제약 | 설명 |
|------|------|------|------|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | |
| `user_id` | `UUID` | NOT NULL, FK → `auth.users(id)` | |
| `tracking_number` | `TEXT` | NULL | 운송장 번호 (운영자 수동 입력) |
| `carrier` | `TEXT` | NULL | 택배사 (예: CJ대한통운) |
| `status` | `TEXT` | NOT NULL, DEFAULT 'pending', CHECK IN ('pending','shipped','delivered') | |
| `delivery_address_snapshot` | `JSONB` | NOT NULL | 발송 시점 배송지 확정 스냅샷 |
| `created_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |

**관계**: `purchase.shipment_id → shipment.id` (N:1). 1개 shipment에 N개 purchase 연결 가능.

---

### `draw_log`

공개 추첨 결과 로그. append-only, 최신순 표시.

| 컬럼 | 타입 | 제약 | 설명 |
|------|------|------|------|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | |
| `series_id` | `UUID` | NOT NULL, FK → `series(id)` | Realtime 필터용 |
| `box_id` | `UUID` | NOT NULL, FK → `box(id)` | |
| `ticket_id` | `UUID` | NOT NULL, FK → `ticket(id)` | |
| `purchase_id` | `UUID` | NOT NULL, FK → `purchase(id)` | |
| `serial` | `INTEGER` | NOT NULL | 시리얼 번호 (비정규화, 빠른 표시용) |
| `grade_name` | `TEXT` | NOT NULL | 등급명 (비정규화) |
| `display_name` | `TEXT` | NOT NULL | 사용자 닉네임 스냅샷 (예: `고양이#4231`) |
| `sold_at` | `TIMESTAMPTZ` | NOT NULL, DEFAULT now() | |

**인덱스**:
- `(series_id, sold_at DESC)` — 실시간 draw log 조회 (최신순)

---

## 상태 전이 다이어그램

### `ticket.status`
```
available → reserved (reserve_ticket RPC, 5분 타임아웃)
reserved  → available (pg_cron expire / lazy expire)
reserved  → sold      (confirm_purchase RPC)
```

### `purchase.status`
```
pending   → reserved   (reserve_ticket RPC 성공)
reserved  → paid       (confirm_purchase RPC 성공)
reserved  → cancelled  (타임아웃 / 사용자 취소)
paid      → assigned   (운영자 굿즈 배정)
assigned  → shipped    (운영자 송장 입력)
shipped   → delivered  (운영자 배송 완료 확인)
paid/assigned → refunded (commit_hash 불일치 자동 환불)
```

---

## RLS (Row Level Security) 정책 요약

| 테이블 | 클라이언트 READ | 클라이언트 WRITE |
|--------|----------------|-----------------|
| `series` | status='active'만 | 금지 |
| `series_grades` | 전체 | 금지 |
| `box` | 전체 (reveal_csv_url은 revealed_at IS NOT NULL 시만) | 금지 |
| `ticket` | box_id 기준 (reserved_for 컬럼 마스킹) | 금지 (RPC 통해서만) |
| `purchase` | 본인 row만 (auth.uid() = user_id) | 금지 (RPC 통해서만) |
| `draw_log` | 전체 | 금지 |
| `delivery_addresses` | 본인 row만 | 본인만 INSERT/UPDATE/DELETE |
| `shipment` | 본인 row만 | 금지 |
| `profiles` | 전체 (display_name만) | 본인만 UPDATE |
| `toss_payment` | 금지 | 금지 (service_role만) |
