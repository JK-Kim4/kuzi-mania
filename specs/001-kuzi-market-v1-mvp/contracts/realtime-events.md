# Realtime Events Contract

**Generated**: 2026-04-27

Supabase Realtime `postgres_changes` 기반. 클라이언트는 `createBrowserClient`로 구독.

---

## 채널: `series:{seriesId}`

시리즈 관련 모든 실시간 이벤트를 단일 채널로 수신.

**구독 위치**: 홈 시리즈 카드, 시리즈 상세 페이지, draw log 페이지

### 이벤트 1: `draw_log` INSERT

새 추첨 결과 발생 시.

```typescript
// packages/contracts/src/events.ts
interface DrawLogInsertEvent {
  eventType: 'INSERT';
  table: 'draw_log';
  new: {
    id: string;
    series_id: string;
    box_id: string;
    serial: number;
    grade_name: string;
    display_name: string;   // 예: '고양이#4231'
    sold_at: string;        // ISO 8601
  };
}
```

**클라이언트 처리**:
- draw log 행을 목록 **맨 위**에 삽입 (최신순)
- 4초간 빨강 글로우 (`fresh` 상태), 이후 `archived` 상태로 전환
- 메모리에 최근 100건만 유지 (가상 스크롤 대비)
- UI 업데이트 throttle: 1초 최대 5건

### 이벤트 2: `ticket` UPDATE

시리얼 상태 변경 (reserved / available 전환).

```typescript
interface TicketUpdateEvent {
  eventType: 'UPDATE';
  table: 'ticket';
  new: {
    id: string;
    box_id: string;
    serial: number;
    status: 'available' | 'reserved' | 'sold';
  };
}
```

**클라이언트 처리**:
- 시리얼 그리드에서 해당 셀 상태 즉시 갱신
- `reserved` → 회색 비활성화 / `available` → 선택 가능 / `sold` → 영구 비활성화

---

## 구독 코드 패턴

```typescript
// apps/web/components/draw-log-realtime.tsx ('use client')
const channel = supabase
  .channel(`series:${seriesId}`)
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'draw_log',
    filter: `series_id=eq.${seriesId}`,
  }, handleNewDrawLog)
  .on('postgres_changes', {
    event: 'UPDATE',
    schema: 'public',
    table: 'ticket',
    filter: `box_id=eq.${boxId}`,
  }, handleTicketUpdate)
  .subscribe();

// cleanup
return () => { supabase.removeChannel(channel); };
```

---

## Realtime 인프라 설정

- **RLS**: `draw_log` public read 허용, `ticket` box_id 기준 read 허용 → Realtime broadcast 가능
- **Supabase 대시보드**: `draw_log`, `ticket` 테이블 Realtime 활성화 필수
- **클라이언트 throttle**: `useRef` + `setTimeout`으로 1초 5건 제한 구현
