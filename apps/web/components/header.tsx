import Link from 'next/link';
import { Container } from './ui/container';
import { Button } from './ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur supports-[backdrop-filter]:bg-surface/75">
      <Container width="marketing" className="flex items-center justify-between py-3.5">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-feature-title font-bold tracking-[-0.5px] text-text">
            kuzi-market
          </span>
          <span className="hidden sm:inline text-small-medium text-text-muted">
            컬렉터블 추첨
          </span>
        </Link>
        <nav className="flex items-center gap-2">
          <Link href="/draw-log/demo">
            <Button variant="gray" size="sm">
              운영 투명성
            </Button>
          </Link>
          <Link href="/me">
            <Button variant="subtle" size="sm">
              마이
            </Button>
          </Link>
        </nav>
      </Container>
    </header>
  );
}
