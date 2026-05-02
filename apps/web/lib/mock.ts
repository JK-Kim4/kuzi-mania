// Mock data for design verification only. Replace with Supabase queries when wiring up.

export interface MockGrade {
  gradeName: string;
  colorTier: 'gold' | 'silver' | 'neutral';
  quantity: number;
  sold: number;
}

export interface MockSeries {
  id: string;
  ipName: string;
  title: string;
  unitPriceKrw: number;
  boxSize: number;
  ticketsUnsold: number;
  grades: MockGrade[];
  keyVisualUrl?: string | null;
  recentDraws: { serial: number; gradeName: string; displayName: string }[];
}

export const MOCK_SERIES: MockSeries[] = [
  {
    id: 'jjk-malice',
    ipName: '주술회전',
    title: 'Malice 시리즈 — 도쿄도립주술고전',
    unitPriceKrw: 12000,
    boxSize: 80,
    ticketsUnsold: 53,
    grades: [
      { gradeName: 'SP', colorTier: 'gold', quantity: 1, sold: 0 },
      { gradeName: 'A', colorTier: 'gold', quantity: 4, sold: 1 },
      { gradeName: 'B', colorTier: 'silver', quantity: 8, sold: 3 },
      { gradeName: 'C', colorTier: 'neutral', quantity: 16, sold: 7 },
      { gradeName: 'D', colorTier: 'neutral', quantity: 24, sold: 8 },
      { gradeName: 'E', colorTier: 'neutral', quantity: 27, sold: 8 },
    ],
    recentDraws: [
      { serial: 27, gradeName: 'B', displayName: '파란하늘여우' },
      { serial: 26, gradeName: 'C', displayName: '조용한해바라기' },
    ],
  },
  {
    id: 'op-onepiece',
    ipName: 'ONE PIECE',
    title: 'Wano Country 회상편',
    unitPriceKrw: 14000,
    boxSize: 80,
    ticketsUnsold: 71,
    grades: [
      { gradeName: 'SP', colorTier: 'gold', quantity: 1, sold: 0 },
      { gradeName: 'A', colorTier: 'gold', quantity: 4, sold: 0 },
      { gradeName: 'B', colorTier: 'silver', quantity: 8, sold: 1 },
      { gradeName: 'C', colorTier: 'neutral', quantity: 16, sold: 3 },
      { gradeName: 'D', colorTier: 'neutral', quantity: 24, sold: 2 },
      { gradeName: 'E', colorTier: 'neutral', quantity: 27, sold: 3 },
    ],
    recentDraws: [{ serial: 9, gradeName: 'D', displayName: '느긋한고양이' }],
  },
];

export const MOCK_DRAW_LOG = [
  {
    serial: 27,
    gradeName: 'B',
    goodsName: '아크릴 스탠드 — 고죠 사토루',
    displayName: '파란하늘여우',
    soldAt: '14:22:08',
    state: 'fresh' as const,
  },
  {
    serial: 26,
    gradeName: 'C',
    goodsName: '미니 피규어 — 이타도리 유지',
    displayName: '조용한해바라기',
    soldAt: '14:18:51',
    state: 'archived' as const,
  },
  {
    serial: 25,
    gradeName: 'D',
    goodsName: '클리어 파일',
    displayName: '느긋한코끼리',
    soldAt: '14:09:02',
    state: 'archived' as const,
  },
  {
    serial: 24,
    gradeName: 'A',
    goodsName: '대형 피규어 — 마키 제닌',
    displayName: '빠른파도',
    soldAt: '13:55:31',
    state: 'archived' as const,
  },
  {
    serial: 23,
    gradeName: 'E',
    goodsName: '뱃지 세트',
    displayName: '맑은하늘',
    soldAt: '13:42:17',
    state: 'archived' as const,
  },
];

export const MOCK_COMMIT = {
  hash: 'a3f8c4d2e1b0f9a8e7d6c5b4a3f8c4d2e1b0f9a8e7d6c5b4a3f8c4d2e1b0f9a8',
  verified: true,
  publishedAt: '2026-04-20 09:00',
};
