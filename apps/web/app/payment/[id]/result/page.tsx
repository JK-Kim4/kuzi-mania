import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { RevealCard } from '@/components/reveal-card';

interface Params {
  id: string;
}

export default async function PaymentResultPage({ params }: { params: Promise<Params> }) {
  const { id } = await params;

  return (
    <Container width="content" className="py-12 md:py-16">
      <div className="text-center">
        <p className="text-small uppercase tracking-[0.08em] text-text-muted">
          결제 완료 · 추첨권 #{id}
        </p>
        <h1 className="mt-2 font-display text-display-sub font-bold tracking-[-0.5px] text-text">
          결과를 확인하세요
        </h1>
        <p className="mt-2 text-body text-text-secondary">
          탭하면 등급이 공개되고, 즉시 박제 로그에 기록됩니다.
        </p>
      </div>

      <div className="mt-10 flex justify-center">
        <RevealCard
          serial={28}
          totalTickets={80}
          seriesTitle="Malice 시리즈"
          result={{
            gradeName: 'A',
            colorTier: 'gold',
            goodsName: '대형 피규어 — 고죠 사토루',
          }}
        />
      </div>

      <div className="mt-12 flex flex-col items-center gap-3">
        <p className="text-caption text-text-secondary">
          ✓ 공개 로그에 박제되었습니다
        </p>
        <Link href="/draw-log/jjk-malice">
          <Button variant="outlined" size="md">
            전체 로그 보기
          </Button>
        </Link>
      </div>
    </Container>
  );
}
