interface GradeRevealProps {
  gradeName: string;
  colorTier: 'gold' | 'silver' | 'neutral';
  goodsName: string;
  goodsImageUrl?: string | null;
}

const TIER_TEXT: Record<GradeRevealProps['colorTier'], string> = {
  gold: 'text-brand',
  silver: 'text-brand-dark',
  neutral: 'text-text',
};

export function GradeReveal({ gradeName, colorTier, goodsName, goodsImageUrl }: GradeRevealProps) {
  return (
    <div className="flex flex-col items-center gap-6" role="status" aria-live="polite">
      <div className="text-center animate-[gradePop_300ms_cubic-bezier(0.65,0,0.35,1)]">
        <span
          className={`block font-display text-display-hero font-bold tracking-[-1px] ${TIER_TEXT[colorTier]}`}
        >
          {gradeName}
        </span>
        <p className="mt-2 text-body-medium text-text-secondary">{goodsName}</p>
      </div>

      {goodsImageUrl && (
        <div className="h-52 w-52 overflow-hidden rounded-16 border border-border bg-surface-alt animate-[slideUp_300ms_250ms_both_cubic-bezier(0.16,1,0.3,1)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={goodsImageUrl} alt={goodsName} className="h-full w-full object-contain" />
        </div>
      )}

      <span className="sr-only">
        {gradeName} 등급이 공개되었습니다. {goodsName}
      </span>
    </div>
  );
}
