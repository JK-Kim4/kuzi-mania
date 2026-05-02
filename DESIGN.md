# Design System — kuzi-market

> v1.0 · Kraken-inspired. 2026-05-03 전면 재작성. 이전 _quiet ceremony_ / 일본 봉투 메타포 디자인은 폐기되었으며, 본 문서가 단일 source of truth.

## 1. Visual Theme & Atmosphere

Kraken-inspired clean fintech aesthetic. 화이트 베이스 위에 Kraken Purple (`#7132f5`)을 명령 색으로 사용해 신뢰성과 전문성을 표현. Kraken-Brand 폰트가 display headings(700, negative tracking)을, Kraken-Product가 UI를 담당. 한국어 환경에서는 Pretendard로 fallback.

**Key Characteristics:**
- Kraken Purple (`#7132f5`) primary + 다크 변형 (`#5741d8`, `#5b1ecf`)
- Kraken-Brand (display) + Kraken-Product (UI) — 한글은 Pretendard fallback
- Near-black (`#101114`) 본문 + cool blue-gray neutral
- 12px radius 버튼 (rounded but not pill)
- Whisper-level shadow (`rgba(0,0,0,0.03) 0px 4px 24px`)
- Green accent (`#149e61`) for positive states

## 2. Color Palette & Roles

### Primary
- **Kraken Purple** (`#7132f5`): Primary CTA, brand accent, links
- **Purple Dark** (`#5741d8`): Outlined button border, hover/active
- **Purple Deep** (`#5b1ecf`): Deepest purple
- **Purple Subtle** (`rgba(133,91,251,0.16)`): Subtle button background
- **Near Black** (`#101114`): Primary text

### Neutral
- **Cool Gray** (`#686b82`): Primary neutral, borders at 24% opacity
- **Silver Blue** (`#9497a9`): Secondary text, muted elements
- **White** (`#ffffff`): Primary surface
- **Border Gray** (`#dedee5`): Divider borders

### Semantic
- **Green** (`#149e61`): Success/positive at 16% opacity for badges
- **Green Dark** (`#026b3f`): Badge text
- **Red** (`#e0344b`): Error states (별도 톤, 보라와 충돌하지 않음)

### CSS Variables

```css
:root {
  /* Brand */
  --brand: #7132f5;
  --brand-dark: #5741d8;
  --brand-deep: #5b1ecf;
  --brand-subtle: rgba(133, 91, 251, 0.16);

  /* Text */
  --text: #101114;
  --text-secondary: #686b82;
  --text-muted: #9497a9;

  /* Surface */
  --surface: #ffffff;
  --surface-alt: #f7f7f9;

  /* Border */
  --border: #dedee5;
  --border-strong: #686b82;

  /* Semantic */
  --success: #149e61;
  --success-bg: rgba(20, 158, 97, 0.16);
  --success-text: #026b3f;
  --error: #e0344b;
  --warn: #d4a35a;

  /* Shadow */
  --shadow-subtle: rgba(0, 0, 0, 0.03) 0px 4px 24px;
  --shadow-micro: rgba(16, 24, 40, 0.04) 0px 1px 4px;
}
```

## 3. Typography

### Font Families
- **Display**: `Kraken-Brand` → `Pretendard` (한글 fallback) → `IBM Plex Sans` → `Helvetica`, `Arial`
- **UI / Body**: `Kraken-Product` → `Pretendard` (한글 fallback) → `Helvetica Neue` → `Helvetica`, `Arial`

> 한국어 환경에서는 Kraken 자체 폰트가 한글을 지원하지 않으므로 Pretendard가 실질적 메인. 영문/숫자는 Kraken 폰트가 있으면 그대로, 없으면 Pretendard 처리.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing |
|------|------|------|--------|-------------|----------------|
| Display Hero | Display | 48px | 700 | 1.17 | -1px |
| Section Heading | Display | 36px | 700 | 1.22 | -0.5px |
| Sub-heading | Display | 28px | 700 | 1.29 | -0.5px |
| Feature Title | UI | 22px | 600 | 1.20 | normal |
| Body | UI | 16px | 400 | 1.38 | normal |
| Body Medium | UI | 16px | 500 | 1.38 | normal |
| Button | UI | 16px | 500-600 | 1.38 | normal |
| Caption | UI | 14px | 400-700 | 1.43-1.71 | normal |
| Small | UI | 12px | 400-500 | 1.33 | normal |
| Micro | UI | 7px | 500 | 1.00 | uppercase |

## 4. Component Stylings

### Buttons

**Primary Purple**
- Background: `#7132f5`
- Text: `#ffffff`
- Padding: 13px 16px
- Radius: 12px
- Hover: `--brand-dark`

**Purple Outlined**
- Background: `#ffffff`
- Text: `#5741d8`
- Border: `1px solid #5741d8`
- Radius: 12px

**Purple Subtle**
- Background: `rgba(133, 91, 251, 0.16)`
- Text: `#7132f5`
- Padding: 8px
- Radius: 12px

**White (Card-like CTA)**
- Background: `#ffffff`
- Text: `#101114`
- Radius: 10px
- Shadow: `--shadow-subtle`

**Secondary Gray**
- Background: `rgba(148, 151, 169, 0.08)`
- Text: `#101114`
- Radius: 12px

### Badges
- Success: `var(--success-bg)` bg, `var(--success-text)` text, 6px radius
- Neutral: `rgba(104, 107, 130, 0.12)` bg, `#484b5e` text, 8px radius
- Brand: `var(--brand-subtle)` bg, `var(--brand)` text, 6px radius

### Cards
- Background: `--surface`
- Border: `1px solid var(--border)` 또는 `--shadow-subtle`
- Radius: 16px
- Padding: 24px

## 5. Layout

### Spacing Scale
1px, 2px, 3px, 4px, 5px, 6px, 8px, 10px, 12px, 13px, 15px, 16px, 20px, 24px, 25px, 32px, 48px, 64px

### Border Radius
3px, 6px, 8px, 10px, 12px, 16px, 9999px (pill), 50% (circle)

> 버튼은 12px 최대 — pill 버튼 금지 (Kraken 룰).

### Container
- Max content width (mobile-first 콘텐츠 페이지): 720px
- Max content width (마케팅/홈 hero): 1280px
- Mobile padding: 16px
- Desktop padding: 24-48px

## 6. Depth & Elevation

- **Subtle**: `rgba(0, 0, 0, 0.03) 0px 4px 24px` (카드, 모달)
- **Micro**: `rgba(16, 24, 40, 0.04) 0px 1px 4px` (input, dropdown)

## 7. Motion

- **Approach**: subtle, intentional. 장식 모션 없음. 인터랙션 피드백 위주.
- **Duration**:
  - micro: 80ms (button hover, tap)
  - short: 200ms (fade, scale)
  - medium: 300ms (modal, sheet)
  - long: 500ms (page transition, reveal)
- **Easing**:
  - standard: `cubic-bezier(0.16, 1, 0.3, 1)` (entrance)
  - exit: `cubic-bezier(0.7, 0, 0.84, 0)`
  - reveal: `cubic-bezier(0.65, 0, 0.35, 1)` (등급 reveal climax)

## 8. Reveal Pattern (이전 봉투 unfold 폐기 → 신규)

이전 v0.x의 일본 봉투 unfold 메타포는 폐기. 새 reveal 패턴:

- **Phase 1 (folded)**: 카드 형태 (160×220px), `--surface`, `--border` 1px, 중앙에 `--brand` 컬러 자물쇠 아이콘 + "탭하여 공개" 마이크로카피.
- **Phase 2 (unfolding)**: scale 0.95 → 1.0, opacity 0.5 → 1.0, 200ms `cubic-bezier(0.65, 0, 0.35, 1)`.
- **Phase 3 (revealed)**: 등급 글자 48px Display Heading + 굿즈 이미지 슬라이드인.
- **Reduced motion**: 즉시 fade transition 100ms로 단축.

봉투 자체의 종이톤/봉인 도장/워시지 패턴은 사용 안 함.

## 9. Accessibility

- **Touch target**: ≥ 44×44px
- **Focus ring**: `2px solid var(--brand)`, outline-offset 2px
- **Color contrast**:
  - 본문 `#101114` on white = 17:1 (AAA)
  - Secondary `#686b82` on white = 4.6:1 (AA)
  - Brand `#7132f5` on white = 5.2:1 (AA Large)
  - White on `#7132f5` button = 4.5:1 (AA)
- **Reduced motion**: 위 Motion 섹션 참조
- **Language**: `<html lang="ko">`

## 10. Responsive

Breakpoints: 375px, 425px, 640px, 768px, 1024px, 1280px, 1536px

### Layout 적응
- 375-640px: 단일 컬럼, 16px padding
- 640-1024px: 단일 컬럼 max 720px center, 24px padding
- 1024px+: 2컬럼 가능 (홈 시리즈 카드 그리드 등), 48px padding

> 이전 v0.x의 "데스크톱에서도 단일 컬럼 강제"는 폐기. Kraken 스타일은 데스크톱에서 정상적인 그리드 활용.

## 11. Component Vocabulary

| 컴포넌트 | 사용처 | 핵심 토큰 |
|----------|--------|-----------|
| `Button` (Primary/Outlined/Subtle/White/Gray) | 모든 CTA | 12px radius, Kraken 변형 5종 |
| `Badge` (Success/Neutral/Brand) | 상태 표시 | 6-8px radius, 16% bg opacity |
| `Card` | 시리즈, 정보 블록 | 16px radius, --shadow-subtle |
| `RevealCard` | 결제 후 등급 공개 | 9번 섹션 reveal pattern |
| `GradeReveal` | reveal 후 climax | 48px display, brand accent |
| `LiveBadge` | 실시간 인디케이터 | brand-subtle bg, 펄스 dot |
| `CommitHashBlock` | 운영 투명성 (해시 노출) | mono font, 8px radius, gray bg |
| `DistributionBar` | 등급 분포 | 6-8px height, brand fill |
| `DrawLogRow` | 박제 로그 row | 14px caption, mono serial |
| `EmptyState` | 빈 상태 | dashed border, --border |
| `Header` | 글로벌 네비 | white, 1px bottom border |

## 12. Brand & Microcopy

- **Wordmark**: "kuzi-market" (Display 700 + 서브타이틀 "컬렉터블 추첨" 12px 500)
- **법적 회피 룰** (보존):
  - "복권" 단어 사용 금지 → "랜덤 굿즈 · 컬렉터블 추첨" (사행성 규제)
  - "이치반쿠지" 명칭 사용 금지 → 자체 브랜드 (반다이/반프레스토 상표)
- **운영 투명성 마이크로카피** (보존):
  - "박스 검증 해시 — SHA-256으로 매핑 무결성 검증"
  - "마지막 1장은 [N]일 안에 안 팔리면 운영자가 정가로 매입"
  - 결제 후 에러: "결제는 안전하게 보호되고 있습니다. 1분 내 자동 재시도, 실패 시 100% 환불됩니다."

## 13. Do's and Don'ts

### Do
- Kraken Purple (`#7132f5`)을 CTA와 링크의 시그니처로 사용
- 모든 버튼 12px radius
- Display는 Kraken-Brand → Pretendard, Body는 Kraken-Product → Pretendard
- 화이트 베이스 + 절제된 보라 액센트 — 보라가 너무 자주 등장하면 약화됨

### Don't
- Pill 버튼 금지 (12px가 최대)
- 정의된 보라 스케일 외 다른 보라 톤 사용 금지
- 다크 베이스 사용 금지 (이전 디자인 폐기)
- 일본 봉투/한자/워시지 패턴 등 이전 메타포 자산 사용 금지
- gradient 버튼, decorative blob, pill icon, 화려한 그라디언트 헤더 금지

## 14. Decisions Log

| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-04-26 | Initial design system (quiet ceremony, 일본 봉투) | 초기 미학 방향 |
| 2026-05-03 | **전면 재작성 — Kraken 시스템으로 전환** | 사용자 결정. 이전 자산 전부 폐기, 화이트 베이스 + Kraken Purple |
| 2026-05-03 | 봉투 unfold 메타포 폐기, 새 RevealCard 패턴 도입 | Kraken 미학과 충돌, 시각 자산 전부 교체 |
| 2026-05-03 | 다크 → 화이트 베이스 전환 | Kraken 시스템 그대로 채택 |
| 2026-05-03 | 한글은 Pretendard fallback 유지 | Kraken 자체 폰트가 한글 미지원 |
| 2026-05-03 | "복권"/"이치반쿠지" 회피 마이크로카피 룰 보존 | 법적 제약은 디자인 전환과 무관 |
| 2026-05-03 | 데스크톱 2컬럼 그리드 허용 | Kraken 표준 패턴, 이전 단일 컬럼 강제 폐기 |
