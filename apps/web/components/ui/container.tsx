import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type Width = 'content' | 'marketing';

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  width?: Width;
}

const WIDTH_CLASS: Record<Width, string> = {
  content: 'max-w-content',
  marketing: 'max-w-marketing',
};

export function Container({ width = 'content', className, children, ...rest }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto px-4 md:px-6 lg:px-12 w-full',
        WIDTH_CLASS[width],
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
