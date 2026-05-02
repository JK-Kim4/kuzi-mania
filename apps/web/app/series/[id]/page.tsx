import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { LiveBadge } from '@/components/live-badge';
import { DistributionBar } from '@/components/distribution-bar';
import { CommitHashBlock } from '@/components/commit-hash-block';
import { DrawLogRow } from '@/components/draw-log-row';
import { MOCK_SERIES, MOCK_DRAW_LOG, MOCK_COMMIT } from '@/lib/mock';

interface Params {
  id: string;
}

export default async function SeriesDetailPage({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const series = MOCK_SERIES.find((s) => s.id === id);
  if (!series) notFound();

  return (
    <Container width="content" className="py-8 md:py-12">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge tone="brand">{series.ipName}</Badge>
          <LiveBadge />
        </div>
        <h1 className="font-display text-display-sub md:text-display-section font-bold tracking-[-0.5px] text-text">
          {series.title}
        </h1>
        <p className="text-body text-text-secondary">
          단권 <span className="font-mono tabular-nums">{series.unitPriceKrw.toLocaleString()}원</span>{' '}
          · 박스 <span className="font-mono tabular-nums">{series.boxSize}장</span> · 잔여{' '}
          <span className="font-mono tabular-nums">{series.ticketsUnsold}장</span>
        </p>
      </div>

      <div className="mt-6 flex h-64 items-center justify-center rounded-16 bg-surface-alt">
        <span className="text-feature-title font-semibold text-text-muted">
          {series.ipName} 키비주얼
        </span>
      </div>

      <Card className="mt-6">
        <h2 className="text-feature-title font-semibold text-text">등급 분포</h2>
        <p className="mt-1 text-caption text-text-secondary">
          박스 80장 기준의 잔여 등급. 결제마다 실시간 갱신됩니다.
        </p>
        <div className="mt-5">
          <DistributionBar grades={series.grades} totalTickets={series.boxSize} />
        </div>
      </Card>

      <Card className="mt-6">
        <h2 className="text-feature-title font-semibold text-text">최근 박제 결과</h2>
        <p className="mt-1 text-caption text-text-secondary">
          직전 5건. 전체 로그는 아래 운영 투명성 페이지에서 확인하세요.
        </p>
        <ul className="mt-3 divide-y divide-border">
          {MOCK_DRAW_LOG.slice(0, 5).map((d) => (
            <li key={d.serial}>
              <DrawLogRow
                serial={d.serial}
                totalTickets={series.boxSize}
                gradeName={d.gradeName}
                goodsName={d.goodsName}
                displayName={d.displayName}
                soldAt={d.soldAt}
                state={d.state}
              />
            </li>
          ))}
        </ul>
      </Card>

      <div className="mt-6">
        <CommitHashBlock
          hash={MOCK_COMMIT.hash}
          verified={MOCK_COMMIT.verified}
          publishedAt={MOCK_COMMIT.publishedAt}
        />
      </div>

      <div className="sticky bottom-0 mt-8 -mx-4 border-t border-border bg-surface/95 px-4 py-4 backdrop-blur md:mx-0 md:rounded-16 md:border md:border-border md:px-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-small text-text-muted">단권</p>
            <p className="font-display text-feature-title font-bold text-text tabular-nums">
              {series.unitPriceKrw.toLocaleString()}원
            </p>
          </div>
          <div className="flex gap-2">
            <Link href={`/draw-log/${series.id}`}>
              <Button variant="gray" size="md">
                로그
              </Button>
            </Link>
            <Link href={`/buy/${series.id}-ticket-001`}>
              <Button variant="primary" size="md">
                추첨권 1장 구매
              </Button>
            </Link>
          </div>
        </div>
        <p className="mt-2 text-small text-text-muted">
          마지막 1장은 14일 내 미판매 시 운영자가 정가로 매입합니다.
        </p>
      </div>
    </Container>
  );
}
