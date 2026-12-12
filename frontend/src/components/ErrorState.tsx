import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  title: string;
  message: string;
  endpoint?: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorState({
  title,
  message,
  endpoint,
  onRetry,
  retryLabel = 'Try Again',
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-left"
    >
      <div className="flex items-start gap-3.5">
        <div className="h-10 w-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-[#1E293B]">{title}</h3>
          <p className="mt-1 text-sm text-[#334155] leading-relaxed">{message}</p>
          {endpoint && (
            <p className="mt-2 text-xs text-[#64748B] font-mono break-all">
              Configured endpoint: {endpoint}
            </p>
          )}
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-3 inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-white px-3.5 py-2 text-xs font-medium text-[#1E293B] hover:bg-amber-50 transition-colors focus-visible:outline-2 focus-visible:outline-[#6366F1]"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{retryLabel}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
