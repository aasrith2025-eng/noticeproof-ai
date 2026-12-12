import { CheckSquare, Info, RotateCcw, Square } from 'lucide-react';
import type { VerificationTask } from '../types';

interface VerificationChecklistProps {
  tasks: VerificationTask[];
  onToggleTask: (taskId: string) => void;
  onReset: () => void;
  compact?: boolean;
}

export function VerificationChecklist({
  tasks,
  onToggleTask,
  onReset,
  compact = false,
}: VerificationChecklistProps) {
  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-[#1E293B]">
            Independent Verification Checklist
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Complete these steps manually before applying, paying fees, or sharing documents.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-[#1E293B] np-tabular">
            {completedCount} / {totalCount} completed
          </span>
          <button
            type="button"
            onClick={onReset}
            disabled={completedCount === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#334155] hover:bg-[#F1F5F9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6366F1]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Checklist</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div>
        <div
          className="h-2.5 w-full rounded-full bg-[#F1F5F9] overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Verification checklist completion progress"
        >
          <div
            className="h-full rounded-full bg-[#6366F1] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-[#64748B] np-tabular">
          {progressPercent}% of manual verification checks reviewed
        </p>
      </div>

      {/* Interactive Checklist Items */}
      <ul className={compact ? 'space-y-2.5' : 'space-y-3'}>
        {tasks.map((task) => (
          <li key={task.id}>
            <button
              type="button"
              onClick={() => onToggleTask(task.id)}
              aria-pressed={task.completed}
              className={`w-full text-left flex items-start gap-3.5 rounded-xl border p-4 transition-all focus-visible:outline-2 focus-visible:outline-[#6366F1] ${
                task.completed
                  ? 'border-[#C7D2FE] bg-[#EEF2FF]/50'
                  : 'border-slate-200 bg-[#F8FAFC]/60 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <span className="mt-0.5 shrink-0 text-[#6366F1]" aria-hidden="true">
                {task.completed ? (
                  <CheckSquare className="h-5 w-5" />
                ) : (
                  <Square className="h-5 w-5 text-slate-400" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-mono font-medium np-tabular">
                    Step {String(task.order).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{task.category}</span>
                </span>
                <span
                  className={`mt-1 block text-sm font-semibold ${
                    task.completed ? 'text-[#334155] line-through decoration-slate-400' : 'text-[#1E293B]'
                  }`}
                >
                  {task.title}
                </span>
                {!compact && (
                  <span className="mt-1 block text-xs sm:text-sm text-[#64748B] leading-relaxed">
                    {task.description}
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="flex items-start gap-2.5 rounded-xl border border-[#DBEAFE] bg-[#EFF6FF]/70 p-3.5 text-xs text-[#334155]">
        <Info className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          Completing this checklist helps you gather objective evidence, but it does not
          automatically certify an opportunity as genuine. Always rely on official institutional or
          employer confirmation.
        </p>
      </div>
    </div>
  );
}
