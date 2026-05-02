interface Grade {
  gradeName: string;
  colorTier: 'gold' | 'silver' | 'neutral';
  quantity: number;
  sold: number;
}

interface DistributionBarProps {
  grades: Grade[];
  totalTickets: number;
}

const TIER_FILL: Record<Grade['colorTier'], string> = {
  gold: 'bg-brand',
  silver: 'bg-brand-dark',
  neutral: 'bg-text-muted',
};

export function DistributionBar({ grades, totalTickets }: DistributionBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex h-2 w-full overflow-hidden rounded-6 bg-surface-alt">
        {grades.map((g) => {
          const remaining = Math.max(0, g.quantity - g.sold);
          const widthPct = (remaining / totalTickets) * 100;
          if (widthPct === 0) return null;
          return (
            <div
              key={g.gradeName}
              className={TIER_FILL[g.colorTier]}
              style={{ width: `${widthPct}%` }}
              aria-label={`${g.gradeName} 잔여 ${remaining}장`}
            />
          );
        })}
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-small text-text-secondary">
        {grades.map((g) => {
          const remaining = Math.max(0, g.quantity - g.sold);
          return (
            <span key={g.gradeName} className="font-mono tabular-nums">
              {g.gradeName} <span className="text-text-muted">{remaining}/{g.quantity}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
