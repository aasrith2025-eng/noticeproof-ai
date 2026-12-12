import { Check, Loader2 } from 'lucide-react';

export const ANALYSIS_STAGES = [
  'Reading submitted content',
  'Extracting opportunity information',
  'Checking cybersecurity indicators',
  'Preparing risk assessment',
  'Generating verification guidance',
] as const;

interface LoadingStateProps {
  /** Zero-based index (0..4) driven by live backend progress state */
  activeStageIndex: number;
  isPreview?: boolean;
  label?: string;
}

export function LoadingState({
  activeStageIndex,
  isPreview = false,
  label = 'Processing Opportunity Submission',
}: LoadingStateProps) {
  const clampedIndex = Math.max(0, Math.min(ANALYSIS_STAGES.length - 1, activeStageIndex));
  const progressPercent = Math.round(((clampedIndex + 1) / ANALYSIS_STAGES.length) * 100);

  return (
    <div
      className="rounded-2xl border border-[#E0E7FF] bg-white p-6 shadow-sm"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-[#EEF2FF] text-[#6366F1] flex items-center justify-center">
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#1E293B]">{label}</h3>
            <p className="text-xs text-[#64748B]">
              {isPreview
                ? 'UI Component Preview Only — simulates visual state transitions without running a real scan'
                : 'Live analysis stage indicator driven by server response state'}
            </p>
          </div>
        </div>

        <span className="text-sm font-semibold text-[#6366F1] np-tabular">{progressPercent}%</span>
      </div>

      {/* Progress Track */}
      <div className="mt-4 h-2 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
        <div
          className="h-full rounded-full bg-[#6366F1] transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Stage List */}
      <ol className="mt-5 space-y-2.5">
        {ANALYSIS_STAGES.map((stage, idx) => {
          const isComplete = idx < clampedIndex;
          const isCurrent = idx === clampedIndex;
          return (
            <li
              key={stage}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                isCurrent
                  ? 'bg-[#EEF2FF] text-[#1E293B] font-medium'
                  : isComplete
                    ? 'bg-[#F8FAFC] text-[#334155]'
                    : 'text-[#64748B]'
              }`}
            >
              <span
                className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 text-xs font-semibold ${
                  isComplete
                    ? 'bg-[#CCFBF1] text-teal-800'
                    : isCurrent
                      ? 'bg-[#6366F1] text-white'
                      : 'bg-[#F1F5F9] text-[#64748B]'
                }`}
              >
                {isComplete ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <span className="np-tabular">{idx + 1}</span>
                )}
              </span>
              <span className="flex-1">{stage}</span>
              <span className="text-xs text-[#64748B]">
                {isComplete ? 'Done' : isCurrent ? 'Active' : 'Pending'}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
