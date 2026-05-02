import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'outlined' | 'subtle' | 'white' | 'gray';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const VARIANT_CLASS: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-dark active:bg-brand-deep',
  outlined: 'bg-surface text-brand-dark border border-brand-dark hover:bg-brand-subtle',
  subtle: 'bg-brand-subtle text-brand hover:bg-[rgba(133,91,251,0.24)]',
  white: 'bg-surface text-text shadow-subtle hover:bg-surface-alt',
  gray: 'bg-[rgba(148,151,169,0.08)] text-text hover:bg-[rgba(148,151,169,0.16)]',
};

const SIZE_CLASS: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-caption',
  md: 'px-4 py-[13px] text-button',
  lg: 'px-5 py-4 text-button',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', className, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center rounded-12 font-medium transition-colors duration-micro disabled:opacity-50 disabled:pointer-events-none',
        VARIANT_CLASS[variant],
        SIZE_CLASS[size],
        className,
      )}
      {...rest}
    />
  );
});
