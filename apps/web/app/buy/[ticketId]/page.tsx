import { Container } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Params {
  ticketId: string;
}

export default async function BuyPage({ params }: { params: Promise<Params> }) {
  const { ticketId } = await params;

  return (
    <Container width="content" className="py-8 md:py-12">
      <p className="text-small uppercase tracking-[0.08em] text-text-muted">
        결제 진행 · {ticketId}
      </p>
      <h1 className="mt-2 font-display text-display-sub font-bold tracking-[-0.5px] text-text">
        배송지 확인
      </h1>
      <p className="mt-2 text-body text-text-secondary">
        결제 완료 시점의 배송지가 주문에 스냅샷으로 저장됩니다.
      </p>

      <Card className="mt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-feature-title font-semibold text-text">홍길동</p>
            <p className="mt-1 text-body text-text-secondary">010-0000-0000</p>
            <p className="mt-1 text-body text-text-secondary">
              63166 제주특별자치도 제주시 첨단로 8길 12 301호
            </p>
          </div>
          <Badge tone="brand">기본</Badge>
        </div>
        <div className="mt-4 flex gap-2">
          <Button variant="gray" size="sm">
            변경
          </Button>
          <Button variant="gray" size="sm">
            새 배송지
          </Button>
        </div>
      </Card>

      <Card className="mt-4">
        <h2 className="text-feature-title font-semibold text-text">결제 정보</h2>
        <dl className="mt-4 space-y-2 text-body">
          <Row label="추첨권" value="Malice 시리즈 단권" />
          <Row label="가격" value="12,000원" />
          <Row label="결제 수단" value="토스페이먼츠 · 카드 / 간편결제" />
        </dl>
      </Card>

      <p className="mt-4 text-small text-text-secondary">
        결제 후 즉시 등급이 공개되며, 결과는 박제 로그에 기록됩니다. 결제는 안전하게 보호되고
        있으며, 실패 시 자동 재시도되고 그래도 실패하면 100% 환불됩니다.
      </p>

      <div className="sticky bottom-0 mt-6 -mx-4 border-t border-border bg-surface/95 px-4 py-4 backdrop-blur md:mx-0 md:px-0">
        <Button variant="primary" size="lg" className="w-full">
          12,000원 결제하기
        </Button>
      </div>
    </Container>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-text-secondary">{label}</dt>
      <dd className="font-medium text-text tabular-nums">{value}</dd>
    </div>
  );
}
