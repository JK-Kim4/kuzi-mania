interface CommitHashBlockProps {
  hash: string;
  verified?: boolean;
  publishedAt?: string;
}

export function CommitHashBlock({ hash, verified, publishedAt }: CommitHashBlockProps) {
  return (
    <div className="rounded-12 border border-border bg-surface-alt p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-caption-bold text-text">박스 검증 해시</span>
          {verified && (
            <span className="inline-flex items-center gap-1 rounded-6 bg-success-bg px-2 py-0.5 text-small-medium text-success-text">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              검증됨
            </span>
          )}
        </div>
        {publishedAt && (
          <span className="text-small text-text-muted font-mono">{publishedAt}</span>
        )}
      </div>
      <p
        className="mt-2 break-all font-mono text-caption text-text-secondary"
        aria-label="박스 검증 해시"
      >
        {hash}
      </p>
      <p className="mt-2 text-small text-text-muted">
        SHA-256으로 등급-시리얼 매핑 무결성을 검증합니다.
      </p>
    </div>
  );
}
