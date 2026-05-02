import { cn } from '@/lib/cn';

interface LiveBadgeProps {
  label?: string;
  className?: string;
}

export function LiveBadge({ label = 'LIVE', className }: LiveBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-6 bg-brand-subtle px-2 py-0.5 text-micro uppercase text-brand',
        className,
      )}
      aria-label="실시간 업데이트 중"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full rounded-full bg-brand animate-live-pulse" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
      </span>
      {label}
    </span>
  );
}
