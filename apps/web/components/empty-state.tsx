import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-16 border border-dashed border-border bg-surface px-6 py-10 text-center">
      <p className="text-feature-title font-semibold text-text">{title}</p>
      {description && (
        <p className="mt-2 text-body text-text-secondary">{description}</p>
      )}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}
