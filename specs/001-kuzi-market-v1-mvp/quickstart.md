# Quickstart: kuzi-market v1 개발 환경 구성

**Generated**: 2026-04-27

---

## Prerequisites

| 도구 | 버전 | 설치 |
|------|------|------|
| Node.js | 20 LTS | https://nodejs.org |
| pnpm | 9+ | `npm install -g pnpm` |
| Docker Desktop | 최신 | https://docker.com/products/docker-desktop |
| Supabase CLI | 최신 | `brew install supabase/tap/supabase` |

---

## 1. 저장소 초기화

```bash
# 의존성 설치 (pnpm workspaces — 루트에서 실행)
pnpm install

# 환경변수 설정
cp apps/web/.env.example apps/web/.env.local
# .env.local 편집: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY,
# SUPABASE_SERVICE_ROLE_KEY, TOSS_CLIENT_KEY, TOSS_SECRET_KEY,
# UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN,
# ADMIN_EMAIL, CRON_SECRET, TOSS_WEBHOOK_SECRET
```

---

## 2. 로컬 Supabase 시작

```bash
# Docker 실행 확인 후
supabase start

# 출력에서 아래 값을 .env.local에 복사
# API URL: http://localhost:54321
# anon key: eyJ...
# service_role key: eyJ...

# migration 적용
supabase db push

# 로컬 Studio (DB 관리)
# http://localhost:54323
```

---

## 3. 개발 서버 실행

```bash
# apps/web 개발 서버
pnpm --filter web dev
# → http://localhost:3000

# packages/contracts watch (별도 터미널)
pnpm --filter @kuzi/contracts build --watch

# packages/domain watch (별도 터미널)
pnpm --filter @kuzi/domain build --watch
```

---

## 4. 테스트 실행

```bash
# PL/pgSQL RPC 테스트 (pgTAP, Supabase 로컬 필요)
supabase test db

# packages/domain 유스케이스 테스트 (Vitest, 실제 Supabase 로컬 연결)
pnpm --filter @kuzi/domain test

# apps/web API 통합 테스트 (Vitest, 실제 Supabase 로컬 연결)
pnpm --filter web test

# 전체 테스트
pnpm test
```

---

## 5. 린트 / 포맷

```bash
# ESLint 검사
pnpm lint

# Prettier 포맷
pnpm format

# 타입 체크
pnpm typecheck
```

---

## 6. 베타 운영 시나리오 검증 체크리스트

로컬에서 다음 플로우를 순서대로 실행하여 v1 완료를 확인:

- [ ] 시리즈 1개 + 박스 1개 + 티켓 5장(소규모 테스트)을 Supabase Studio에서 생성
- [ ] 브라우저에서 홈 → 시리즈 상세 → 시리얼 선택 → 배송지 입력 → Toss 테스트 결제
- [ ] 봉투 unfold 애니메이션 정상 동작 확인
- [ ] draw log 실시간 반영 확인 (3초 이내)
- [ ] 두 번째 브라우저 탭에서 동일 시리얼 클릭 → "이미 예약됨" 안내 확인
- [ ] 예약 5분 후 pg_cron 또는 lazy expire로 티켓 자동 해제 확인
- [ ] `/admin` 페이지에서 CSV 업로드 + commit_hash 검증 성공 확인
- [ ] SHA-256 불일치 CSV 업로드 시 거부 확인
- [ ] draw log 페이지 "브라우저에서 직접 검증하기" 토글 동작 확인
- [ ] `supabase test db` 전체 통과 확인

---

## 주요 환경변수 레퍼런스

| 변수 | 위치 | 설명 |
|------|------|------|
| `NEXT_PUBLIC_SUPABASE_URL` | 클라이언트 | Supabase 프로젝트 URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 클라이언트 | anon public key |
| `SUPABASE_SERVICE_ROLE_KEY` | 서버만 | service_role key (절대 클라이언트 노출 금지) |
| `TOSS_CLIENT_KEY` | 클라이언트 | Toss 테스트 클라이언트 키 |
| `TOSS_SECRET_KEY` | 서버만 | Toss 테스트 시크릿 키 |
| `TOSS_WEBHOOK_SECRET` | 서버만 | Webhook HMAC 검증용 |
| `UPSTASH_REDIS_REST_URL` | 서버만 | Upstash Redis URL |
| `UPSTASH_REDIS_REST_TOKEN` | 서버만 | Upstash Redis 토큰 |
| `ADMIN_EMAIL` | 서버만 | 운영자 이메일 (admin 페이지 접근 화이트리스트) |
| `CRON_SECRET` | 서버만 | cron 엔드포인트 인증 토큰 |
