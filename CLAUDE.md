# kuzi-market

> **언어 지침**: 모든 답변은 반드시 한국어로 작성한다. 코드 주석은 영어, 사용자 대화는 한국어.

비수도권 애니메이션 굿즈 컬렉터를 위한 원격 참여형 제일복권(이치반쿠지) 온라인 서비스.

<!-- SPECKIT START -->
## Active Feature Plan

**Feature**: kuzi-market v1 MVP
**Plan**: `specs/001-kuzi-market-v1-mvp/plan.md`
**Spec**: `specs/001-kuzi-market-v1-mvp/spec.md`
**Data Model**: `specs/001-kuzi-market-v1-mvp/data-model.md`
**Contracts**: `specs/001-kuzi-market-v1-mvp/contracts/`
**Quickstart**: `specs/001-kuzi-market-v1-mvp/quickstart.md`
<!-- SPECKIT END -->

## Status

- **Stage:** Pre-code. Spec + Plan complete (2026-04-27).
- **Next gate:** 박민수/김상만/이효리 인터뷰 + 결제 의향 검증 → `/speckit-tasks` → v1 코드 착수.
- **Branch:** `master` (default).

## Authoritative Documents

이 프로젝트의 모든 결정은 다음 문서들에 박혀 있다. 코드 작성 전/중에 항상 참조한다.

- **Design system (DESIGN.md):** `./DESIGN.md` — Kraken-inspired 디자인 시스템 (v1.0, 2026-05-03 전면 재작성). 컬러/타이포/스페이싱/모션 토큰, 컴포넌트 인벤토리, 마이크로카피, Reveal 패턴.
- **Spec / Plan / Data Model / Contracts:** `specs/001-kuzi-market-v1-mvp/` — 기능 요구사항의 단일 source of truth.
- **TODOS.md:** v1.1+ 추적 항목.

## Design System

**Always read `DESIGN.md` before making any visual or UI decisions.**
모든 폰트/컬러/스페이싱/모션/컴포넌트는 거기에 정의되어 있다. 명시적 사용자 승인 없이 deviation 금지.
QA 모드에서 DESIGN.md와 어긋나는 코드는 flag.

핵심 원칙:
- Display는 Kraken-Brand → Pretendard fallback, UI/Body는 Kraken-Product → Pretendard fallback (한글 일관성).
- 컬러 토큰은 CSS variables (DESIGN.md 섹션 2). 하드코딩 hex 금지.
- 화이트 베이스 + Kraken Purple (`#7132f5`) 액센트. 다크 베이스 금지.
- 버튼 12px radius 최대 — pill 버튼 금지.
- 데스크톱에서 2-컬럼 그리드 허용 (Kraken 표준 패턴).
- 봇/매크로 대응: IP 레이트 리밋 + 시리즈당 1인 단권 5장 제한 (통구매 별도).
- "복권" 단어 사용 금지 (사행성 규제 회피) → "랜덤 굿즈 · 컬렉터블 추첨".
- "이치반쿠지" 명칭 직접 사용 회피 (반다이 상표) → "kuzi-market" 자체 브랜드.
- 이전 v0.x의 일본 봉투 메타포 / 다크 베이스 / 종이톤 자산은 전부 폐기 — 사용 금지.

## Tech Stack (planned)

- Frontend: Next.js (App Router) + TypeScript + Tailwind + Framer Motion
- Backend: Supabase (Postgres + Auth + Realtime + Storage)
- Payments: 토스페이먼츠 (테스트 모드 → 사업자등록 후 라이브)
- Auth (v1): 이메일 + 비밀번호. SMS 본인인증은 v1.1로 이연.
- Hosting: Vercel + Supabase Cloud
- CI: Vercel 내장만 (GitHub Actions 별도 운영 없음).

## Skill Routing

When the user's request matches an available skill, ALWAYS invoke it using the Skill
tool as your FIRST action. Do NOT answer directly, do NOT use other tools first.
The skill has specialized workflows that produce better results than ad-hoc answers.

Key routing rules:
- Product ideas, "is this worth building", brainstorming → invoke `/office-hours`
- Bugs, errors, "why is this broken", 500 errors → invoke `/investigate`
- Ship, deploy, push, create PR → invoke `/ship`
- QA, test the site, find bugs → invoke `/qa`
- Code review, check my diff → invoke `/review`
- Update docs after shipping → invoke `/document-release`
- Weekly retro → invoke `/retro`
- Design system, brand → invoke `/design-consultation`
- Visual audit, design polish → invoke `/design-review`
- Architecture review → invoke `/plan-eng-review`
- Save progress, checkpoint, resume → invoke `/checkpoint`
- Code quality, health check → invoke `/health`

## Trust Mechanism (v1)

본 v1의 핵심 차별화 = 신뢰 + 개봉 경험의 결합. 모든 결제 트랜잭션은 다음 운영 프로세스 내에서만 진행한다.

1. **박스 입고 시:** 매장 영수증 + 봉인 영상 (30s) 업로드 + `box.commit_hash` 게시 (등급-시리얼 매핑 CSV의 SHA-256).
2. **첫 결제 직전:** 봉인 해제 영상 (60s) 업로드.
3. **박스 종료 시:** 매핑 CSV reveal → 사용자가 commit_hash와 SHA-256 검증 가능.
4. **commit_hash 불일치:** 약관상 100% 환불 + 공개 post-mortem 의무.
5. **마지막 1장:** 박스 첫 결제 후 14일 미판매 시 운영자가 정가 매입, 결과는 다른 결제와 동일하게 draw log 박제. 통구매 발생 시 정책 N/A.

## First Commitments Before Code

(critical path, 아직 미완료):

- 박민수/김상만/이효리 인터뷰 + 결제 의향 검증 (코드 0줄 단계)
- 사업자등록 + 통신판매업 신고 (1~2주, 토스 라이브 모드 진입 조건)
- 변호사 컨설팅 (50~100만, 사행성 + 약관 + 외부 이미지 사용 권한)
- 첫 시리즈 박스 1개 입고 (백업 소싱: 일본 직구 대행 + 지인 대리)

## Convention Notes

- 디자인 토큰 변경은 반드시 DESIGN.md 업데이트가 선행. CSS variables/Tailwind config는 DESIGN.md를 따른다.
- 새 컴포넌트는 DESIGN.md "Component Vocabulary" 인벤토리에 추가 후 사용.
- 마이크로카피 변경은 DESIGN.md 섹션 12 업데이트 + 변호사 검토 필요한 표현(특히 "복권" 회피) 재확인.
- 디자인 작업 우선순위: DESIGN.md → globals.css/tailwind.config (토큰) → 공용 컴포넌트(Button/Badge/Card/Header) → 페이지별 적용.

<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan
<!-- SPECKIT END -->
