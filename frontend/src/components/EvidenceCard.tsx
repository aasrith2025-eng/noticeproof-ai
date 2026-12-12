import { BookOpen, ShieldAlert } from 'lucide-react';
import type { RiskIndicator } from '../types';
import { RiskBadge } from './RiskBadge';

interface EvidenceCardProps {
  indicator: RiskIndicator;
  isCritical?: boolean;
}

export function EvidenceCard({ indicator, isCritical = false }: EvidenceCardProps) {
  return (
    <article
      className={`rounded-2xl border p-5 transition-colors ${
        isCritical
          ? 'border-rose-200 bg-rose-50/50'
          : 'border-slate-200 bg-white'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
            <span className="font-mono font-medium text-[#334155]">{indicator.ruleId}</span>
            {indicator.advisoryReference && (
              <>
                <span aria-hidden="true">·</span>
                <span>{indicator.advisoryReference}</span>
              </>
            )}
          </div>
          <h4 className="mt-1.5 text-base font-semibold text-[#1E293B]">{indicator.name}</h4>
        </div>
        <RiskBadge level={indicator.severity} />
      </div>

      <div className="mt-4 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5">
        <p className="text-xs font-medium text-[#64748B]">Supporting Evidence</p>
        <p className="mt-1 text-sm text-[#1E293B] font-mono break-words whitespace-pre-wrap">
          {indicator.supportingEvidence}
        </p>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 text-[#6366F1]" aria-hidden="true" />
            <span>Why This Matters</span>
          </p>
          <p className="mt-1 text-sm text-[#334155] leading-relaxed">{indicator.explanation}</p>
        </div>

        <div>
          <p className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5">
            <ShieldAlert className="h-3.5 w-3.5 text-[#6366F1]" aria-hidden="true" />
            <span>Recommended Action</span>
          </p>
          <p className="mt-1 text-sm text-[#334155] leading-relaxed">{indicator.recommendedAction}</p>
        </div>
      </div>
    </article>
  );
}
