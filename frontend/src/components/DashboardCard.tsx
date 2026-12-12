import type { LucideIcon } from 'lucide-react';

export type DashboardCardTone = 'lavender' | 'blue' | 'mint' | 'pink' | 'neutral';

const TONE_MAP: Record<DashboardCardTone, { iconBg: string; iconText: string; hoverBorder: string }> = {
  lavender: {
    iconBg: 'bg-[#E0E7FF]',
    iconText: 'text-[#4F46E5]',
    hoverBorder: 'hover:border-[#C7D2FE]',
  },
  blue: {
    iconBg: 'bg-[#DBEAFE]',
    iconText: 'text-blue-700',
    hoverBorder: 'hover:border-blue-200',
  },
  mint: {
    iconBg: 'bg-[#CCFBF1]',
    iconText: 'text-teal-700',
    hoverBorder: 'hover:border-teal-200',
  },
  pink: {
    iconBg: 'bg-[#FCE7F3]',
    iconText: 'text-pink-700',
    hoverBorder: 'hover:border-pink-200',
  },
  neutral: {
    iconBg: 'bg-[#F1F5F9]',
    iconText: 'text-[#334155]',
    hoverBorder: 'hover:border-slate-300',
  },
};

interface DashboardCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: LucideIcon;
  tone?: DashboardCardTone;
}

export function DashboardCard({
  title,
  value,
  subtitle,
  icon: Icon,
  tone = 'lavender',
}: DashboardCardProps) {
  const styles = TONE_MAP[tone];

  return (
    <div
      className={`rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs transition-all duration-200 ${styles.hoverBorder}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-[#64748B]">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-[#1E293B] np-tabular">
            {value}
          </p>
        </div>
        <div
          className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${styles.iconBg} ${styles.iconText}`}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-3 text-xs text-[#64748B] leading-relaxed">{subtitle}</p>
    </div>
  );
}
