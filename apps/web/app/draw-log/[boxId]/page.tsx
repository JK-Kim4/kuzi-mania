import { Container } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { LiveBadge } from '@/components/live-badge';
import { DistributionBar } from '@/components/distribution-bar';
import { CommitHashBlock } from '@/components/commit-hash-block';
import { DrawLogRow } from '@/components/draw-log-row';
import { EmptyState } from '@/components/empty-state';
import { MOCK_SERIES, MOCK_DRAW_LOG, MOCK_COMMIT } from '@/lib/mock';

interface Params {
  boxId: string;
}

export default async function DrawLogPage({ params }: { params: Promise<Params> }) {
  const { boxId } = await params;
  const series = MOCK_SERIES.find((s) => s.id === boxId) ?? MOCK_SERIES[0];

  const isEmpty = MOCK_DRAW_LOG.length === 0;

  return (
    <Container width="content" className="py-8 md:py-12">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <LiveBadge />
          <span className="text-small text-text-muted">박스 #{boxId}</span>
        </div>
        <h1 className="font-display text-display-sub font-bold tracking-[-0.5px] text-text">
          운영 투명성 — {series.title}
        </h1>
        <p className="text-body text-text-secondary">
          박스의 모든 결제 결과는 즉시 이 페이지에 박제됩니다. 마지막 1장이 결정되면 등급-시리얼 매핑
          CSV가 공개되어 SHA-256 검증이 가능합니다.
        </p>
      </div>

      <div className="mt-6">
        <CommitHashBlock
          hash={MOCK_COMMIT.hash}
          verified={MOCK_COMMIT.verified}
          publishedAt={MOCK_COMMIT.publishedAt}
        />
      </div>

      <Card className="mt-6">
        <h2 className="text-feature-title font-semibold text-text">잔여 등급 분포</h2>
        <div className="mt-4">
          <DistributionBar grades={series.grades} totalTickets={series.boxSize} />
        </div>
      </Card>

      <Card className="mt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-feature-title font-semibold text-text">박제 로그</h2>
          <span className="text-small text-text-muted">총 {MOCK_DRAW_LOG.length}건</span>
        </div>
        {isEmpty ? (
          <div className="mt-4">
            <EmptyState
              title="아직 첫 결제 전입니다"
              description="첫 사용자가 추첨권을 공개하는 순간 이 페이지가 살아납니다."
            />
          </div>
        ) : (
          <ul className="mt-3 divide-y divide-border">
            {MOCK_DRAW_LOG.map((d) => (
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
        )}
      </Card>
    </Container>
  );
}
