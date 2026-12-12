import { FileText, Image as ImageIcon, Type } from 'lucide-react';
import type { ScannerInputMode } from '../types';

interface ScannerTabsProps {
  activeMode: ScannerInputMode;
  onChange: (mode: ScannerInputMode) => void;
}

const TABS: Array<{ id: ScannerInputMode; label: string; icon: typeof Type }> = [
  { id: 'text', label: 'Paste Text', icon: Type },
  { id: 'screenshot', label: 'Upload Screenshot', icon: ImageIcon },
  { id: 'pdf', label: 'Upload PDF', icon: FileText },
];

export function ScannerTabs({ activeMode, onChange }: ScannerTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Opportunity submission formats"
      className="inline-flex w-full sm:w-auto flex-wrap sm:flex-nowrap items-center gap-1.5 rounded-2xl bg-[#F1F5F9] p-1.5 border border-slate-200/70"
    >
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeMode === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6366F1] ${
              isActive
                ? 'bg-white text-[#1E293B] shadow-xs border border-slate-200/70'
                : 'text-[#64748B] hover:text-[#1E293B]'
            }`}
          >
            <Icon
              className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#6366F1]' : 'text-[#64748B]'}`}
              aria-hidden="true"
            />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
