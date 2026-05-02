import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type Tone = 'success' | 'neutral' | 'brand';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

const TONE_CLASS: Record<Tone, string> = {
  success: 'bg-success-bg text-success-text rounded-6',
  neutral: 'bg-[rgba(104,107,130,0.12)] text-[#484b5e] rounded-8',
  brand: 'bg-brand-subtle text-brand rounded-6',
};

export function Badge({ tone = 'neutral', className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 text-small-medium font-medium',
        TONE_CLASS[tone],
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
