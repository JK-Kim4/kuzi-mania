import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SeriesCard } from '@/components/series-card';
import { MOCK_SERIES } from '@/lib/mock';

export default function HomePage() {
  return (
    <>
      <section className="border-b border-border bg-surface">
        <Container width="marketing" className="py-16 md:py-24">
          <div className="max-w-2xl">
            <Badge tone="brand" className="mb-4">
              비수도권 컬렉터 우선
            </Badge>
            <h1 className="font-display text-[40px] md:text-display-hero font-bold tracking-[-1px] text-text">
              랜덤 굿즈 추첨,
              <br />
              검증 가능한 신뢰 위에서.
            </h1>
            <p className="mt-5 text-body text-text-secondary md:text-[18px]">
              매장 영수증과 봉인 영상으로 박스를 검증하고, SHA-256 해시로 등급-시리얼 매핑의
              무결성을 공개합니다. 뽑은 결과는 모두 박제 로그에 남습니다.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="#series">
                <Button variant="primary" size="lg">
                  시리즈 둘러보기
                </Button>
              </Link>
              <Link href="/draw-log/jjk-malice">
                <Button variant="outlined" size="lg">
                  운영 투명성 보기
                </Button>
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              <Stat label="박스 입고" value="2개" />
              <Stat label="총 추첨권" value="160" />
              <Stat label="박제 결과" value="56" />
            </div>
          </div>
        </Container>
      </section>

      <section id="series" className="py-12 md:py-16">
        <Container width="marketing">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="font-display text-display-section font-bold tracking-[-0.5px] text-text">
                현재 진행 중인 시리즈
              </h2>
              <p className="mt-2 text-body text-text-secondary">
                각 박스는 80장 단위로 입고됩니다. 단권 12,000~14,000원.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MOCK_SERIES.map((s) => (
              <SeriesCard
                key={s.id}
                id={s.id}
                ipName={s.ipName}
                title={s.title}
                unitPriceKrw={s.unitPriceKrw}
                boxSize={s.boxSize}
                ticketsUnsold={s.ticketsUnsold}
                grades={s.grades}
                recentDraws={s.recentDraws}
                keyVisualUrl={s.keyVisualUrl}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-surface-alt py-12 md:py-16">
        <Container width="marketing">
          <div className="grid gap-8 md:grid-cols-3">
            <TrustItem
              num="01"
              title="박스 입고"
              body="매장 영수증과 30초 봉인 영상을 업로드합니다. 등급-시리얼 매핑 CSV의 SHA-256 해시를 사전에 게시합니다."
            />
            <TrustItem
              num="02"
              title="추첨"
              body="첫 결제 직전 봉인 해제 영상을 추가 업로드합니다. 결제 완료 시 결과는 즉시 박제 로그에 기록됩니다."
            />
            <TrustItem
              num="03"
              title="검증"
              body="박스 종료 시 매핑 CSV가 공개됩니다. 사전 해시와 SHA-256으로 비교해 누구나 무결성을 검증할 수 있습니다."
            />
          </div>
        </Container>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-display text-display-sub font-bold text-text tabular-nums">{value}</p>
      <p className="mt-1 text-small-medium text-text-muted">{label}</p>
    </div>
  );
}

function TrustItem({ num, title, body }: { num: string; title: string; body: string }) {
  return (
    <div>
      <p className="font-mono text-small-medium text-brand">{num}</p>
      <h3 className="mt-2 text-feature-title font-semibold text-text">{title}</h3>
      <p className="mt-2 text-body text-text-secondary">{body}</p>
    </div>
  );
}
