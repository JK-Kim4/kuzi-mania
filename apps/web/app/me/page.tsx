import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/empty-state';

const MOCK_PURCHASES = [
  {
    id: 'p-001',
    seriesTitle: 'Malice 시리즈 — 도쿄도립주술고전',
    serial: 28,
    grade: 'A',
    goodsName: '대형 피규어 — 고죠 사토루',
    soldAt: '2026-05-01',
    shipmentStatus: 'preparing' as const,
  },
  {
    id: 'p-002',
    seriesTitle: 'Wano Country 회상편',
    serial: 9,
    grade: 'D',
    goodsName: '클리어 파일',
    soldAt: '2026-04-22',
    shipmentStatus: 'shipped' as const,
  },
];

const SHIPMENT_LABEL: Record<'preparing' | 'shipped' | 'delivered', string> = {
  preparing: '배송 준비 중',
  shipped: '배송 중',
  delivered: '배송 완료',
};

const SHIPMENT_TONE: Record<'preparing' | 'shipped' | 'delivered', 'neutral' | 'brand' | 'success'> = {
  preparing: 'neutral',
  shipped: 'brand',
  delivered: 'success',
};

export default function MePage() {
  const isEmpty = MOCK_PURCHASES.length === 0;

  return (
    <Container width="content" className="py-8 md:py-12">
      <h1 className="font-display text-display-sub font-bold tracking-[-0.5px] text-text">
        마이
      </h1>
      <p className="mt-2 text-body text-text-secondary">최근 구매와 배송 현황입니다.</p>

      <div className="mt-6 flex gap-2">
        <Link href="/me/addresses">
          <Button variant="outlined" size="sm">
            배송지 관리
          </Button>
        </Link>
      </div>

      <div className="mt-6 space-y-4">
        {isEmpty ? (
          <EmptyState
            title="아직 첫 구매 전이에요"
            description="진행 중인 시리즈를 보러 갈까요?"
            action={
              <Link href="/">
                <Button variant="primary" size="md">
                  시리즈 둘러보기
                </Button>
              </Link>
            }
          />
        ) : (
          MOCK_PURCHASES.map((p) => (
            <Card key={p.id} className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-small text-text-muted">
                  <span className="font-mono">#{String(p.serial).padStart(3, '0')}</span> ·{' '}
                  {p.soldAt}
                </p>
                <h3 className="mt-0.5 text-feature-title font-semibold text-text">
                  <span className="text-brand">{p.grade}</span>{' '}
                  <span className="text-text">· {p.goodsName}</span>
                </h3>
                <p className="mt-1 text-caption text-text-secondary">{p.seriesTitle}</p>
              </div>
              <Badge tone={SHIPMENT_TONE[p.shipmentStatus]}>
                {SHIPMENT_LABEL[p.shipmentStatus]}
              </Badge>
            </Card>
          ))
        )}
      </div>
    </Container>
  );
}
