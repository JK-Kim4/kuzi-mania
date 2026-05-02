import { cn } from '@/lib/cn';

interface DrawLogRowProps {
  serial: number;
  totalTickets: number;
  gradeName: string;
  goodsName: string;
  displayName: string;
  soldAt: string;
  state?: 'fresh' | 'archived';
}

export function DrawLogRow({
  serial,
  totalTickets,
  gradeName,
  goodsName,
  displayName,
  soldAt,
  state = 'archived',
}: DrawLogRowProps) {
  const isFresh = state === 'fresh';
  return (
    <div
      className={cn(
        'grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-10 px-3 py-3 transition-colors duration-medium',
        isFresh ? 'bg-brand-subtle' : 'hover:bg-surface-alt',
      )}
    >
      <span className="font-mono text-caption text-text-secondary tabular-nums">
        #{String(serial).padStart(3, '0')}/{totalTickets}
      </span>
      <div className="min-w-0">
        <p className="truncate text-caption-bold text-text">
          <span className="text-brand">{gradeName}</span>
          <span className="ml-1.5 text-text-secondary font-normal">{goodsName}</span>
        </p>
        <p className="truncate text-small text-text-muted">{displayName}</p>
      </div>
      <span className="font-mono text-small text-text-muted tabular-nums">{soldAt}</span>
    </div>
  );
}
