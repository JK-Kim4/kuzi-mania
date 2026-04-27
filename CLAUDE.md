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

- **Design doc (전체 spec):** `~/.gstack/projects/kuzi-market/jongwan-master-design-20260426-230125.md` — 문제 정의, demand evidence, P1~P5 premises (수정 반영), 3 approaches + Approach C 채택, v1 정의, 인터랙션 상태 매트릭스, 감정 아크 storyboard, 반응형/a11y, Pass 7 결정, Open Questions, Reviewer Concerns.
- **Design system (DESIGN.md):** `./DESIGN.md` — 컬러/타이포/스페이싱/모션 토큰, 봉투 시각 시스템, 컴포넌트 인벤토리, 사운드/햅틱, 마이크로카피, SAFE/RISK 분석.
- **Living mockup (source of truth):** `~/.gstack/projects/kuzi-market/designs/html-mockup-20260426/index.html` — 동작하는 HTML mockup. DESIGN.md 토큰의 살아있는 구현. 정적 서버는 `.claude/launch.json`의 `kuzi-mockup`으로 띄움.
- **TODOS.md:** v1.1+ 추적 항목 (whale 다중 구매 이력, 라이트 모드, 사운드 3-layer 등).

## Design System

**Always read `DESIGN.md` before making any visual or UI decisions.**
모든 폰트/컬러/스페이싱/봉투 시스템/모션은 거기에 정의되어 있다. 명시적 사용자 승인 없이 deviation 금지.
QA 모드에서 DESIGN.md와 어긋나는 코드는 flag.

핵심 원칙:
- Pretendard 단일 폰트 (한글/영문 모두). SF Mono는 시리얼/해시 같은 권위가 필요한 모노스페이스 영역 한정.
- 컬러 토큰은 CSS variables (DESIGN.md `:root` 섹션). 하드코딩 hex 금지.
- 데스크톱에서 2-컬럼 그리드 변환 금지 (의도적). 모바일 metaphor 유지.
- 봉투 unfold 화면의 chrome 0 (네비/푸터/추천/광고 부재) — 의도적.
- C상 이하 등급은 무채색 (의도적, 진정성 시그널).
- 봇/매크로 대응: IP 레이트 리밋 + 시리즈당 1인 단권 5장 제한 (통구매 별도).
- "복권" 단어 사용 금지 (사행성 규제 회피) → "랜덤 굿즈 · 컬렉터블 추첨".
- "이치반쿠지" 명칭 직접 사용 회피 (반다이 상표) → "kuzi-market" 자체 브랜드.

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

- 디자인 토큰 변경은 반드시 DESIGN.md → mockup 동시 업데이트.
- 새 컴포넌트는 DESIGN.md "Component Vocabulary" 인벤토리에 추가 후 사용.
- 마이크로카피 변경은 DESIGN.md "Microcopy 사전" 업데이트 + 변호사 검토 필요한 표현(특히 "복권" 회피) 재확인.
- 복원력: HTML mockup은 design system의 살아있는 source. 코드 작성 시 mockup의 SVG/CSS를 React 컴포넌트로 옮기는 것이 1차 작업.

<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan
<!-- SPECKIT END -->
