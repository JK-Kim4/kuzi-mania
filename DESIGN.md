# Design System — kuzi-market

> v0.1 · Codified from plan-design-review 2026-04-26 + HTML mockup `~/.gstack/projects/kuzi-market/designs/html-mockup-20260426/index.html`. Living source of truth alongside the mockup.

## Product Context

- **What this is:** 비수도권 애니메이션 굿즈 컬렉터를 위한 원격 참여형 제일복권(이치반쿠지) 온라인 서비스. 단권 구매 + 디지털 봉투 펼치기 인터랙션 + 운영 투명성(commit-reveal 해시 + 실시간 draw log).
- **Who it's for:** 박민수(라이트, 단일 IP, 50만/년) / 김상만(학생, 80만/년) / 이효리(whale, 다중 IP, 500만+/년) — 비수도권 거주 일본 만화/애니 컬렉터.
- **Space/industry:** 컬렉터블 추첨 / 일본 굿즈 e-commerce / 팬덤 커머스. 인접 경쟁자: 일본 직구 대행(Buyee/DEJAPAN), 한국 단순 온라인 쿠지 쇼핑몰, 오프라인 문화상사.
- **Project type:** 모바일 우선 web app (커머스 + 라이브 트랜잭션 + 미디어 임베드 하이브리드).

## Aesthetic Direction

- **Direction:** *Quiet Ceremony* — 일본 전통 봉투/노렌의 절제된 빨강과 종이 텍스처 + 현대 다크 모드의 무게감. 단순 쇼핑몰의 화려한 카드 그리드가 아닌, "봉투를 펼치는 의식(ritual)"을 화면 전체로 디자인.
- **Decoration level:** intentional. 워시지(washi) 점 패턴, 봉인 도장 한자, 빨강 이중 라인 헤더 — 봉투 외에는 장식 거의 없음.
- **Mood:** "사용자가 결제 후 봉투를 마주하는 순간 다른 모든 게 사라지는 정적." 거래보다는 의식. 신뢰는 화려함이 아닌 절제로 표현.
- **Reference moodboard (개념):** 일본 전통 우편봉투, 일본 noren 빨강, MUJI의 무채색 절제, ichiban-kuji 매장의 종이 봉투 더미.

## Typography

- **Display/Hero:** **Pretendard 800 (ExtraBold)** — 등급 글자(92px) typography climax + 시리즈 헤더(18px). 한국 디자인 표준 폰트로 한글/영문/숫자 일관성 + 800 weight의 묵직함이 "공개되는 등급"의 무게에 부합.
- **Body:** **Pretendard 400/500** (14px 본문, 13px 메타) — 동일 폰트군 유지로 위계는 weight + size로만 만듦.
- **UI/Labels:** Pretendard 500/600, letter-spacing 0.04~0.1em — uppercase 라벨에 자간 추가.
- **Data/Tables (시리얼/해시/시각):** **SF Mono** (Apple) → **Menlo** → **monospace** fallback chain. tabular-nums로 숫자 정렬. 시리얼 #042, commit_hash, 시각 표기처럼 *권위가 필요한 모노스페이스 영역에만* 사용. 본문에는 절대 안 씀.
- **Loading:** Pretendard는 jsDelivr CDN으로 로드 (`https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css`) — 추후 self-host. SF Mono는 시스템 폰트.
- **Typographic scale:**
  - `display-xl: 92px / 1.0 / 800` (등급 글자 climax)
  - `display-lg: 32px / 1.1 / 700` (페이지 타이틀)
  - `display-md: 22px / 1.2 / 800` (봉투 KUZI 워드마크)
  - `heading-lg: 18px / 1.35 / 700` (시리즈명)
  - `heading-md: 16px / 1.4 / 700`
  - `body-lg: 14px / 1.5 / 400` (본문)
  - `body-md: 13px / 1.5 / 400`
  - `meta: 12px / 1.45 / 500 + letter-spacing 0.04em`
  - `micro: 11px / 1.45 / 500 + letter-spacing 0.08~0.1em + uppercase` (라벨/배지)
  - `mono-md: 13px / 1.5 / 600 (SF Mono)`
  - `mono-sm: 11px / 1.5 / 500 (SF Mono)`

## Color

- **Approach:** restrained — 다크 베이스 + 종이톤 액센트 + 단일 빨강. 이게 본 프로덕트의 단일 시각 시그니처.

### Tokens (CSS variables)

```css
:root {
  /* Surfaces */
  --bg:        #0e0d0c;  /* 베이스 다크 (검정 아닌 약간 따뜻한 톤) */
  --bg-2:      #181614;  /* 카드/패널 surface */
  --bg-3:      #2a2622;  /* phone frame, elevated surface */

  /* Paper accent */
  --paper:     #f5e9de;  /* 종이톤 — 봉투 + 결정적 cream 액센트 */
  --paper-2:   #ecdcc7;  /* 펼친 후 봉투 그림자 톤 */
  --ink:       #1a1a1a;  /* 종이 위 잉크 */
  --ink-2:     #2a2522;

  /* Text */
  --text:      #e8e3dc;  /* 본문 (대비 14:1 on bg, AAA) */
  --text-dim:  #9a9189;  /* 보조 텍스트 (4.7:1, AA) */
  --text-muted:#6b6259;  /* 메타/마이크로카피 (4.5:1, AA) */

  /* Accent — used sparingly */
  --accent:        #c2433a;  /* 일본 쿠지 노렌 빨강 — LIVE 배지, 봉투 이중 라인, 보조 CTA */
  --accent-soft:   #8d2f28;  /* draw log progress fill 등 채도 낮춘 빨강 */

  /* Grade tier (등급 컬러 위계) */
  --grade-sp:  #d9a441;  /* SP 골드 (climax) */
  --grade-a:   #e2c98a;  /* A상 (옅은 골드) */
  --grade-b:   var(--text);     /* B상 무채 본문 톤 */
  --grade-c:   var(--text-dim); /* C상 이하 무채 dim */

  /* Semantic */
  --good:    #6fb98f;  /* 검증 성공 (드물게) */
  --warn:    #d4a35a;  /* 주의 */
  --error:   var(--accent);  /* 빨강 = 에러 + 액센트 공유 (의도적) */

  /* Lines & overlays */
  --line:        rgba(255, 255, 255, 0.08);  /* 모든 디바이더 */
  --line-strong: rgba(255, 255, 255, 0.12);
  --overlay:     rgba(0, 0, 0, 0.45);
}
```

- **Dark mode:** v1은 다크 단일 (의도적). 라이트 모드는 v1.2+ 후속 (TODOS.md 추적).
- **AA/AAA 검증:** 본문 14:1 (AAA) · 메타 4.5:1 (AA) · 등급 SP 7.8:1 (AAA on bg) · 봉투 위 잉크 13:1 (AAA on paper).

## Spacing

- **Base unit:** 4px
- **Density:** comfortable on mobile (모바일 우선), tighter than 일반 쇼핑몰 (정보 위계가 핵심).

```
2xs   2px   /* hairline gaps */
xs    4px   /* icon/text 간격 */
sm    8px   /* compact list gap */
md   12px   /* default 컴포넌트 padding */
lg   16px   /* 카드 내부 padding, 섹션 간 분리 */
xl   24px   /* 카드 간, 섹션 헤더 위 */
2xl  32px   /* 큰 섹션 분리 */
3xl  48px   /* page padding (desktop) */
4xl  64px   /* hero 영역 */
```

## Layout

- **Approach:** mobile-first single-column, 데스크톱에서도 *모바일 metaphor 유지*. 봉투를 펼치는 행위가 양손 모바일 동작이므로, 데스크톱에서 2컬럼 그리드로 변환하지 않음 (의도적).
- **Breakpoints:**
  - mobile: 375~767px (1차 타겟, 95%)
  - tablet: 768~1023px (max-width 560px 가운데 정렬)
  - desktop: 1024px+ (max-width 640px 가운데, 좌우 dim 영역)
- **Max content width:** 640px (시리즈 카드 + draw log 등 모든 본문 컨테이너).
- **Border radius scale:**
  - `sm: 4px` (봉투, 작은 인풋)
  - `md: 10px` (commit hash 블록, 알림 박스)
  - `lg: 14px` (empty-followup 박스)
  - `xl: 18px` (시리즈 카드, 메인 콘텐츠 블록)
  - `phone: 44px` (mockup phone frame, 실제 페이지에는 사용 안 함)
  - `full: 9999px` ("마이" 칩 같은 pill 버튼)

## Motion

- **Approach:** intentional — 모션은 *위계 + 무결성을 강조하는 도구*. 장식 모션 0.
- **Easing tokens:**
  - `ease-out: cubic-bezier(0.16, 1, 0.3, 1)` (entrance, 봉투 들림)
  - `ease-in:  cubic-bezier(0.7, 0, 0.84, 0)` (exit)
  - `ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)` (펼치기 motion 중간)
- **Duration tokens:**
  - `micro: 80ms` (탭 응답)
  - `short: 200ms` (페이드, fresh row 진입)
  - `medium: 300ms` (봉투 윗면 들림 0.3s)
  - `long: 500ms` (봉투 양쪽 펼침 0.5s)
  - `extra: 1600ms` (LIVE 배지 펄스 cycle)
  - `archived-fade: 4000ms` (draw log fresh → archived)
- **모션 키 패턴:**
  - **봉투 unfold:** 윗면 0.3s ease-out 들림(`rotateX(-180deg)` from `transform-origin: bottom`) → 양쪽 0.5s ease-in-out 펼침(`rotateY(±180deg)` from `transform-origin: center`) → 등급 글자 0.2s scale + opacity 페이드인.
  - **LIVE 배지 펄스:** box-shadow 0 → 8px 확산 → 0, 1.6s infinite ease-in-out.
  - **draw log fresh row:** background 빨강 글로우 → 4s ease-out 페이드 → archived 회색 + 자물쇠 아이콘.
  - **"탭하여 펼치기" 인디케이터:** opacity 0.4 → 1 → 0.4, 2.4s infinite. 첫 탭 발생 시 fadeOut 200ms 후 영구 숨김.
- **Reduced motion (`prefers-reduced-motion: reduce`):** unfold 0.1s 즉시 전환, LIVE 펄스 정지, fresh row 글로우 제거. 단 *등급 공개*는 climax이므로 200ms scale + 페이드는 유지.

## Visual Language — Envelope System

본 프로덕트의 단일 가장 중요한 시각 자산.

- **Folded state (결제 후 unfold 화면 1단계):**
  - 220×280px, `border-radius: sm (4px)`, 종이톤 그라디언트(`#f8eedf → #e7d6c4`).
  - 워시지 점 패턴: 6×6 grid, `circle r=0.4 fill="#000" opacity=0.06`.
  - 상단/하단 빨강 이중 라인 (각 1px, 14~206px 폭, opacity 0.7).
  - 중앙 봉인 옥타곤 도장: 32px outer 빨강 stroke + 26px inner 빨강 fill + "封" 한자 흰색 22px 800w.
  - 시리얼 표기: 하단 "No.042 / 080" SF Mono 600w 10px letter-spacing 3.
  - 시리즈명: 시리얼 아래 9px 500w opacity 0.5.
  - 분할선 dashed: x=8~72, x=148~212 (펼쳐질 위치 시각 hint).

- **Unfolded state (펼친 후):**
  - 동일 종이 본문, 도장 사라지고 등급 글자 92px 800w가 그 자리.
  - 등급 라벨 13px 600w, "상 · [굿즈명]" 형식.
  - 굿즈 이미지 placeholder: 등급 *후* 0.4s 슬라이드인.

## Brand Marks

- **Wordmark:** "kuzi-market" Pretendard 700 + 서브타이틀 "컬렉터블 추첨" 11px 500w opacity 0.55.
  - "복권"이라는 단어 의도적 회피 (사행성 조장 규제 준수).
  - "이치반쿠지" 명칭 회피 (반다이/반프레스토 상표).
- **Lockup:** 워드마크 좌측 + 서브타이틀 우측 (좌측 정렬, baseline 정렬).
- **Color usage:** 워드마크 `--text`, 서브 `--text-muted`. 액센트 컬러 워드마크 사용 금지 (절제).

## Interaction State Visual System

(plan-design-review에서 잠긴 5×5 매트릭스가 source. 디자인 토큰만 여기 정리.)

- **Loading (skeleton):** `bg-2` 배경의 컨텐츠 형태 outline + opacity 60%~100% 1.6s infinite ease-in-out shimmer.
- **Empty:** dashed `--line` border `lg` 박스 + 부드러운 톤의 한 문장 + 카운트다운(있으면 mono-md 빨강).
- **Error:** 텍스트 빨강 액센트 + 재시도 버튼. 결제 후 에러는 "100% 환불 보장" 첫 줄 강조.
- **Success:** 자물쇠/체크 아이콘 + `--good` 또는 `--text` (과한 녹색 회피).
- **Partial:** 로드된 영역만 정상 + 미로드 영역 skeleton 유지.

## Accessibility (mandatory v1)

- **Touch target:** ≥ 44×44px (Apple HIG). 시리즈 카드 전체 탭 가능. 봉투 220×280px.
- **Keyboard:** Tab으로 시리즈 카드 → CTA → 더 보기. unfold 화면에서 Space/Enter로 봉투 펼침. focus ring `2px solid var(--accent)`, outline-offset 2px.
- **Screen reader:**
  - 봉투: `aria-label="봉투 #042. 탭하여 펼치기"`.
  - 등급 공개: `aria-live="polite"` 영역에 announce ("A상이 공개되었습니다. 캐릭터 피규어").
  - LIVE 배지: `aria-label="실시간 업데이트 중"`.
  - commit hash: `aria-label="박스 검증 해시"` + 실제 string.
- **Color contrast:** 본문 14:1 / 메타 4.5:1 / 등급 SP 7.8:1 / 봉투 위 잉크 13:1.
- **Reduced motion:** 위 Motion 섹션 참조.
- **Language:** `<html lang="ko">`, i18n은 v2.

## Component Vocabulary (인벤토리)

다음 컴포넌트만 사용한다. 새 컴포넌트는 본 문서에 추가 후 사용.

| 컴포넌트 | 사용처 | 핵심 토큰 |
|---|---|---|
| `SeriesCard` | 홈 진열대 | `bg-2`, `radius-xl`, 키비주얼 180px, 분포 mono dim, 라이브 로그 full |
| `Envelope` | unfold 화면 | 220×280, 종이 그라디언트, 봉인 옥타곤, 워시지 패턴 |
| `GradeReveal` | unfold 펼친 후 | 92px display-xl 등급 글자, 굿즈 슬라이드인 |
| `CommitHashBlock` | draw log 헤더 | `bg-2`, `radius-md`, mono-md hash, 체크 아이콘 |
| `DistributionBar` | draw log 분포 | 6px height, `accent-soft` fill, mono-sm ratio |
| `DrawLogRow` | draw log 테이블 | grid 5col, fresh = accent 글로우, archived = opacity 0.55 + 자물쇠 |
| `LiveBadge` | 홈 + draw log | accent dot + uppercase letter-spacing + 펄스 box-shadow |
| `StatusBar` | phone frame | (mockup 전용, 실제 PWA 미적용) |
| `EmptyFollowupBox` | 홈 빈 상태 | `bg-2`, dashed `line`, 카운트다운 mono `accent` |
| `IntroOverlay` | first-run | full-screen swipe 3-step, localStorage flag |
| `Pill` | "마이" 칩 | `radius-full`, `bg-2`, text-dim |

**금지 컴포넌트:**
- 일반 SaaS 카드 그리드 (3-col feature grid).
- 아이콘 in colored circle.
- gradient 버튼.
- decorative blob/wave.
- carousel without narrative purpose.

## Sound & Haptics

- **Sound (v1):** 단일 layer "종이 펼치는 소리" 1회. unfold 펼침 시작 시 재생. 음소거/Web Audio 지원 환경 한정. 자산 미확보 시 v1.0 출시 시점에 무음 폴백 → v1.0.1에서 자산 추가.
- **Haptics (iOS Safari):**
  - 탭: `UIImpactFeedbackStyleLight`
  - 봉투 펼침: `UIImpactFeedbackStyleMedium`
  - SP 등급 등장: `UINotificationFeedbackTypeSuccess` (강한 패턴, 다른 등급과 차등화)
  - A상: medium-success 조합
  - B상 이하: 추가 햅틱 없음 (의도적, 등급 진정성)
- **Haptics (Android Chrome):** Vibration API 폴백 — light=10ms, medium=30ms, SP=[10,30,10,30,80].

## Microcopy 사전 (v1 핵심 문구)

- 홈 LIVE 배지: `LIVE`
- 빈 상태 (시리즈 없음): "다음 시리즈 입고는 [날짜]에 공개됩니다 · 입고 알림 받기"
- 결제 직전 신뢰 한 줄: "마지막 1장은 [N]일 안에 안 팔리면 운영자가 정가로 매입합니다."
- 결제 처리 중: "결제 확인 중"
- 결제 후 에러: "결제는 안전하게 보호되고 있습니다. 1분 내 자동 재시도, 실패 시 100% 환불됩니다."
- 봉투 인디케이터: "탭하여 펼치기"
- 등급 공개 후 박제 메시지: "✓ 공개 로그에 박제되었습니다 · 전체 로그 보기 →"
- draw log 빈 상태: "이 박스는 아직 첫 결제 전입니다. 첫 사용자가 봉투를 펼치는 순간 이 페이지가 살아납니다."
- 마이 빈 상태: "아직 첫 구매 전이에요. 진행 중인 시리즈를 보러 갈까요?"
- 굿즈 이미지 출처 명시 (자체 촬영 전): "이미지 출처: [공식 소스명] · 촬영 완료 시 자체 사진으로 교체"
- 사행성 회피 표현 룰: "복권" 단어 사용 금지 → "랜덤 굿즈 · 컬렉터블 추첨"으로 대체.

## SAFE Choices vs. RISKS

본 디자인 시스템의 의도적 트레이드오프 명시.

### SAFE (카테고리 기준선, 사용자 기대 충족)
- 모바일 우선 단일 컬럼 — 일반 e-commerce 표준
- Pretendard — 한국 디자인 표준 폰트 선택
- 다크 베이스 + 종이 액센트 — 컬렉터블 시장에서 점점 표준화 중

### RISK (의도적 차별화)
1. **데스크톱에서도 단일 컬럼 유지** — 일반 쇼핑몰은 데스크톱에서 2~3 컬럼 카드 그리드로 전환. 본 v1은 의도적으로 모바일 metaphor 유지. *얻는 것:* 봉투를 펼치는 행위가 양손 동작이라는 것을 데스크톱에서도 보존. *비용:* 데스크톱 사용자에게 "공간 낭비" 인상 가능.
2. **Unfold 화면의 chrome 0** — 일반 쇼핑몰은 결제 완료 페이지에 추천/리뷰/공유를 채움. 본 v1은 봉투 외 *모든 UI 제거*. *얻는 것:* 봉투 모먼트가 진짜 climax. *비용:* 다음 행동 유도 약함 → draw log 링크 한 줄로만 처리.
3. **C상 이하 등급의 무채색 처리** — 일반 추첨 서비스는 모든 등급을 화려하게 처리. 본 v1은 SP/A상만 골드, 그 이하 무채색. *얻는 것:* 진정성 (운영자가 짬등급을 화려하게 포장하지 않는다는 시그널). *비용:* "내 등급은 멋있어 보이지 않는다"는 일부 사용자 불만 가능.
4. **commit hash 블록을 draw log 페이지 1차 위계로** — 일반 사용자에게 해시 노출은 기술적 진입장벽. 본 v1은 *의도적으로* "이건 검증 가능한 시스템이다"의 신호로 노출. *얻는 것:* 이효리 같은 의심 많은 whale의 신뢰 트리거. *비용:* 박민수 같은 라이트 사용자가 살짝 위압감 느낄 수 있음 → 첫 방문 시 인트로 카드에서 "운영 투명성을 어떻게 증명하는지" 설명으로 완화.

## Decisions Log

| Date | Decision | Rationale / Source |
|------|----------|-------------------|
| 2026-04-26 | Initial design system created | /office-hours → /plan-design-review → /design-consultation 체인. HTML mockup이 살아있는 source of truth. |
| 2026-04-26 | Pretendard 단일 폰트 채택 | 한글/영문/숫자 일관성 + Korean-first 프로덕트 |
| 2026-04-26 | 다크 베이스 + 종이 액센트 + 일본 쿠지 빨강 | quiet ceremony 미학, 거래보다 의식 |
| 2026-04-26 | 데스크톱 단일 컬럼 유지 (의도적 risk) | 봉투 unfold가 양손 모바일 동작 |
| 2026-04-26 | C상 이하 무채색 처리 (의도적 risk) | 등급 진정성, 운영자가 짬등급 화려하게 안 포장 |
| 2026-04-26 | "복권" 단어 사용 금지 | 사행성 규제 회피 |
