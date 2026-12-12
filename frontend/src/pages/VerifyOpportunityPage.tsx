import { useState } from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { VerificationChecklist } from '../components/VerificationChecklist';
import { MainLayout } from '../layouts/MainLayout';
import type { VerificationTask } from '../types';
import { DEFAULT_VERIFICATION_TASKS, TRUSTED_RESOURCES } from '../utilities/safetyContent';

export function VerifyOpportunityPage() {
  const [tasks, setTasks] = useState<VerificationTask[]>(() =>
    DEFAULT_VERIFICATION_TASKS.map((t) => ({ ...t }))
  );

  const handleToggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task))
    );
  };

  const handleReset = () => {
    setTasks(DEFAULT_VERIFICATION_TASKS.map((t) => ({ ...t, completed: false })));
  };

  return (
    <MainLayout
      pageTitle="Verify Opportunity"
      breadcrumbs={[
        { label: 'Workspace', to: '/dashboard' },
        { label: 'Verify Opportunity' },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#1E293B]">
            Verify an Opportunity Independently
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Use this structured 10-step verification checklist before submitting documents,
            attending paid interviews, or sharing personal information.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
          <div className="xl:col-span-2">
            <VerificationChecklist
              tasks={tasks}
              onToggleTask={handleToggleTask}
              onReset={handleReset}
            />
          </div>

          <aside className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-[#E0E7FF] text-[#4F46E5] flex items-center justify-center">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#1E293B]">
                  Trusted Verification Resources
                </h3>
                <p className="text-xs text-[#64748B]">Official public portals</p>
              </div>
            </div>

            <ul className="space-y-3">
              {TRUSTED_RESOURCES.map((resource) => (
                <li
                  key={resource.url}
                  className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5"
                >
                  <p className="text-[11px] font-medium text-[#64748B]">{resource.category}</p>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:underline focus-visible:outline-2 focus-visible:outline-[#6366F1] rounded"
                  >
                    <span>{resource.name}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                    {resource.description}
                  </p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </MainLayout>
  );
}
