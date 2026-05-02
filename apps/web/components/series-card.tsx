import Link from 'next/link';
import { Card } from './ui/card';
import { LiveBadge } from './live-badge';
import { DistributionBar } from './distribution-bar';

interface Grade {
  gradeName: string;
  colorTier: 'gold' | 'silver' | 'neutral';
  quantity: number;
  sold: number;
}

interface RecentDraw {
  serial: number;
  gradeName: string;
  displayName: string;
}

interface SeriesCardProps {
  id: string;
  ipName: string;
  title: string;
  unitPriceKrw: number;
  boxSize: number;
  ticketsUnsold: number;
  grades: Grade[];
  recentDraws?: RecentDraw[];
  keyVisualUrl?: string | null;
}

export function SeriesCard({
  id,
  ipName,
  title,
  unitPriceKrw,
  boxSize,
  ticketsUnsold,
  grades,
  recentDraws = [],
  keyVisualUrl,
}: SeriesCardProps) {
  return (
    <Link href={`/series/${id}`} className="block group">
      <Card
        elevation="border"
        padded={false}
        className="overflow-hidden transition-shadow duration-short group-hover:shadow-subtle"
      >
        <div className="relative flex h-44 items-center justify-center bg-surface-alt">
          {keyVisualUrl ? (
            <img src={keyVisualUrl} alt={title} className="h-full w-full object-cover" />
          ) : (
            <span className="text-feature-title font-semibold text-text-muted">{ipName}</span>
          )}
          <div className="absolute left-3 top-3">
            <LiveBadge />
          </div>
        </div>

        <div className="space-y-4 p-5">
          <div>
            <p className="text-small uppercase tracking-[0.08em] text-text-muted">{ipName}</p>
            <h3 className="mt-0.5 text-feature-title font-semibold text-text">{title}</h3>
            <p className="mt-1 text-caption text-text-secondary">
              <span className="font-mono tabular-nums">{unitPriceKrw.toLocaleString()}원</span>{' '}
              · 잔여{' '}
              <span className="font-mono tabular-nums">
                {ticketsUnsold}/{boxSize}
              </span>
            </p>
          </div>

          <DistributionBar grades={grades} totalTickets={boxSize} />

          {recentDraws.length > 0 && (
            <ul className="space-y-1 border-t border-border pt-3 text-caption">
              {recentDraws.slice(0, 2).map((d) => (
                <li
                  key={d.serial}
                  className="flex items-center justify-between text-text-secondary"
                >
                  <span>
                    <span className="font-mono tabular-nums text-text-muted">
                      #{String(d.serial).padStart(3, '0')}
                    </span>{' '}
                    <span className="text-brand font-medium">{d.gradeName}</span>
                  </span>
                  <span className="text-text-muted truncate ml-2">{d.displayName}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Card>
    </Link>
  );
}
