import type { RiskLevel } from '../types';

interface RiskScoreProps {
  score: number;
  riskLevel: RiskLevel;
}

const SCORE_COLORS: Record<RiskLevel, { bar: string; text: string; ring: string }> = {
  'Low Risk': {
    bar: 'bg-emerald-500',
    text: 'text-emerald-700',
    ring: 'bg-emerald-50 border-emerald-200',
  },
  'Medium Risk': {
    bar: 'bg-amber-500',
    text: 'text-amber-700',
    ring: 'bg-amber-50 border-amber-200',
  },
  'High Risk': {
    bar: 'bg-rose-500',
    text: 'text-rose-700',
    ring: 'bg-rose-50 border-rose-200',
  },
  'Insufficient Evidence': {
    bar: 'bg-slate-400',
    text: 'text-slate-700',
    ring: 'bg-slate-100 border-slate-200',
  },
};

export function RiskScore({ score, riskLevel }: RiskScoreProps) {
  const safeScore = Math.max(0, Math.min(100, Math.round(score)));
  const colors = SCORE_COLORS[riskLevel];

  return (
    <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            Matched Risk Indicator Score
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className={`text-3xl font-bold np-tabular ${colors.text}`}>{safeScore}</span>
            <span className="text-sm font-medium text-[#64748B] np-tabular">/ 100</span>
          </div>
        </div>

        <div className={`rounded-xl border px-3 py-2 text-xs font-medium ${colors.ring} ${colors.text}`}>
          Assessment: {riskLevel}
        </div>
      </div>

      <div
        className="mt-4 h-2.5 w-full rounded-full bg-slate-200/80 overflow-hidden"
        role="progressbar"
        aria-valuenow={safeScore}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Matched risk indicator score"
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${colors.bar}`}
          style={{ width: `${safeScore}%` }}
        />
      </div>

      <p className="mt-3 text-xs text-[#64748B] leading-relaxed">
        This score reflects the weight of matched cybersecurity risk indicators detected in the
        submission, not a mathematical probability of fraud. Always verify opportunities independently.
      </p>
    </div>
  );
}
