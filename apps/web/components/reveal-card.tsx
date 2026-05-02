'use client';

import { useState } from 'react';
import { GradeReveal } from './grade-reveal';

interface RevealCardProps {
  serial: number;
  totalTickets: number;
  seriesTitle: string;
  result: {
    gradeName: string;
    colorTier: 'gold' | 'silver' | 'neutral';
    goodsName: string;
    goodsImageUrl?: string | null;
  };
  onUnfold?: () => void;
}

export function RevealCard({
  serial,
  totalTickets,
  seriesTitle,
  result,
  onUnfold,
}: RevealCardProps) {
  const [revealed, setRevealed] = useState(false);

  const handleTap = () => {
    if (revealed) return;
    setRevealed(true);
    onUnfold?.();
  };

  if (revealed) {
    return (
      <div className="animate-[fadeIn_300ms_cubic-bezier(0.65,0,0.35,1)]">
        <GradeReveal
          gradeName={result.gradeName}
          colorTier={result.colorTier}
          goodsName={result.goodsName}
          goodsImageUrl={result.goodsImageUrl}
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleTap}
      className="flex h-[280px] w-[200px] flex-col items-center justify-between rounded-16 border border-border bg-surface p-6 shadow-subtle transition-transform duration-short ease-standard hover:-translate-y-0.5 active:scale-[0.98]"
      aria-label={`봉투 #${String(serial).padStart(3, '0')}. 탭하여 공개`}
    >
      <span className="text-micro uppercase text-text-muted">{seriesTitle}</span>
      <div className="flex flex-col items-center gap-3">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-subtle text-brand">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </span>
        <p className="text-body-medium text-text">탭하여 공개</p>
      </div>
      <span className="font-mono text-small-medium text-text-muted tabular-nums">
        #{String(serial).padStart(3, '0')} / {String(totalTickets).padStart(3, '0')}
      </span>
    </button>
  );
}
