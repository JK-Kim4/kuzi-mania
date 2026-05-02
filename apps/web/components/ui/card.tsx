import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type Elevation = 'border' | 'shadow' | 'none';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevation?: Elevation;
  padded?: boolean;
}

const ELEVATION_CLASS: Record<Elevation, string> = {
  border: 'border border-border',
  shadow: 'shadow-subtle',
  none: '',
};

export function Card({
  elevation = 'border',
  padded = true,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-16 bg-surface',
        ELEVATION_CLASS[elevation],
        padded && 'p-6',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
