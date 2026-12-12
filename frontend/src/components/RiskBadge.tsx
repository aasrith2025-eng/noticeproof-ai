import { AlertOctagon, AlertTriangle, HelpCircle, ShieldCheck } from 'lucide-react';
import type { IndicatorSeverity, RiskLevel } from '../types';

interface RiskBadgeProps {
  level: RiskLevel | IndicatorSeverity;
}

const RISK_STYLES: Record<
  RiskLevel | IndicatorSeverity,
  { container: string; Icon: typeof ShieldCheck }
> = {
  'Low Risk': {
    container: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    Icon: ShieldCheck,
  },
  Low: {
    container: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    Icon: ShieldCheck,
  },
  'Medium Risk': {
    container: 'bg-amber-50 text-amber-800 border-amber-200',
    Icon: AlertTriangle,
  },
  Medium: {
    container: 'bg-amber-50 text-amber-800 border-amber-200',
    Icon: AlertTriangle,
  },
  'High Risk': {
    container: 'bg-rose-50 text-rose-800 border-rose-200',
    Icon: AlertOctagon,
  },
  High: {
    container: 'bg-rose-50 text-rose-800 border-rose-200',
    Icon: AlertOctagon,
  },
  Critical: {
    container: 'bg-rose-100 text-rose-900 border-rose-300',
    Icon: AlertOctagon,
  },
  'Insufficient Evidence': {
    container: 'bg-slate-100 text-slate-700 border-slate-200',
    Icon: HelpCircle,
  },
};

export function RiskBadge({ level }: RiskBadgeProps) {
  const style = RISK_STYLES[level];
  const Icon = style.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 ${style.container}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{level}</span>
    </span>
  );
}
