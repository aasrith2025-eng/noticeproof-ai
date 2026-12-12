import { useState } from 'react';
import {
  AlertOctagon,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileSearch,
  Info,
  Lock,
  Save,
  ScanSearch,
  ShieldAlert,
} from 'lucide-react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { EvidenceCard } from '../components/EvidenceCard';
import { RiskBadge } from '../components/RiskBadge';
import { RiskScore } from '../components/RiskScore';
import { VerificationChecklist } from '../components/VerificationChecklist';
import { useToast } from '../hooks/useToast';
import { MainLayout } from '../layouts/MainLayout';
import type { AnalysisResponse, VerificationTask } from '../types';
import { formatShortDate } from '../utilities/formatters';
import { DEFAULT_VERIFICATION_TASKS } from '../utilities/safetyContent';
import { ILLUSTRATIVE_SAMPLE_REPORT } from '../utilities/sampleData';

export function AnalysisResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const { showToast } = useToast();

  const stateReport = (location.state as { report?: AnalysisResponse } | null)?.report ?? null;
  const isSampleMode = searchParams.get('sample') === 'true';

  const activeReport: AnalysisResponse | null = stateReport
    ? stateReport
    : isSampleMode
      ? ILLUSTRATIVE_SAMPLE_REPORT
      : null;

  const [tasks, setTasks] = useState<VerificationTask[]>(() =>
    DEFAULT_VERIFICATION_TASKS.map((t) => ({ ...t }))
  );

  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task))
    );
  };

  const resetTasks = () => {
    setTasks(DEFAULT_VERIFICATION_TASKS.map((t) => ({ ...t, completed: false })));
  };

  const scrollToChecklist = () => {
    const el = document.getElementById('results-verification-checklist');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDisabledBackendAction = (actionName: string) => {
    showToast({
      title: `${actionName} requires backend integration`,
      description:
        'Connect the NoticeProof REST API and database service to persist or export generated reports.',
      variant: 'warning',
    });
  };

  return (
    <MainLayout
      pageTitle="Analysis Results"
      breadcrumbs={[
        { label: 'Workspace', to: '/dashboard' },
        { label: 'Analysis Results' },
      ]}
    >
      {!activeReport ? (
        <div className="space-y-6">
          <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8">
            <EmptyState
              icon={FileSearch}
              title="No active opportunity analysis available"
              description="Submit an opportunity on the Scan Opportunity page once the backend service is connected, or inspect the separately labeled illustrative sample report to review the evidence-based report layout."
              action={
                <Link
                  to="/scan"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#4F46E5] transition-colors whitespace-nowrap"
                >
                  <ScanSearch className="h-4 w-4" aria-hidden="true" />
                  <span>Scan an Opportunity</span>
                </Link>
              }
              secondaryAction={
                <button
                  type="button"
                  onClick={() => setSearchParams({ sample: 'true' })}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-4 py-2.5 text-sm font-semibold text-[#4338CA] hover:bg-[#E0E7FF] transition-colors whitespace-nowrap"
                >
                  <span>Load Illustrative Sample Report</span>
                </button>
              }
            />
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Separately Labeled Sample Banner */}
          {activeReport.isSampleIllustrative && (
            <div
              role="note"
              className="rounded-2xl border border-[#C7D2FE] bg-[#EEF2FF] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-[#4F46E5] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm text-[#1E293B]">
                  <p className="font-semibold">
                    Illustrative Sample Report — Design Preview Only
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm text-[#334155]">
                    This is static illustrative JSON data demonstrating the future backend report
                    structure. It is not a real analysis of any submitted opportunity.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className="rounded-xl border border-[#C7D2FE] bg-white px-3.5 py-2 text-xs font-semibold text-[#4338CA] hover:bg-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                Exit Sample Preview
              </button>
            </div>
          )}

          {/* Top Summary & Action Bar */}
          <section className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-mono font-medium text-[#334155]">
                    {activeReport.analysisId}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeReport.extracted.opportunityType}</span>
                  <span aria-hidden="true">·</span>
                  <span className="np-tabular">{formatShortDate(activeReport.analyzedAt)}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#1E293B]">
                  {activeReport.extracted.opportunityTitle || 'Submitted Opportunity Report'}
                </h2>
                <p className="text-sm text-[#334155] leading-relaxed max-w-3xl">
                  {activeReport.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <RiskBadge level={activeReport.riskLevel} />
              </div>
            </div>

            {/* Report Actions */}
            <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-100">
              <Link
                to="/scan"
                className="inline-flex items-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4F46E5] transition-colors whitespace-nowrap shrink-0"
              >
                <ScanSearch className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Scan Another Opportunity</span>
              </Link>

              <button
                type="button"
                onClick={scrollToChecklist}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-[#1E293B] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0"
              >
                <ClipboardCheck className="h-3.5 w-3.5 text-[#6366F1]" aria-hidden="true" />
                <span>View Verification Checklist</span>
              </button>

              <button
                type="button"
                onClick={() => handleDisabledBackendAction('Download Report')}
                title="Disabled until backend report export service is connected"
                aria-disabled="true"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-xs font-medium text-[#64748B] cursor-not-allowed whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Report (Backend Required)</span>
              </button>

              <button
                type="button"
                onClick={() => handleDisabledBackendAction('Save Report')}
                title="Disabled until backend database storage is connected"
                aria-disabled="true"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-xs font-medium text-[#64748B] cursor-not-allowed whitespace-nowrap shrink-0"
              >
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save Report (Backend Required)</span>
              </button>
            </div>
          </section>

          {/* Risk Assessment Score + Verification Status */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <RiskScore score={activeReport.riskScore} riskLevel={activeReport.riskLevel} />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Verification Status
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <Lock className="h-4 w-4 text-[#6366F1]" aria-hidden="true" />
                  <span className="text-base font-semibold text-[#1E293B]">
                    {activeReport.verificationStatus}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  A low indicator score never guarantees an opportunity is genuine. Independent
                  confirmation on the official organization website is always required.
                </p>
              </div>
            </div>
          </section>

          {/* Critical Warnings */}
          {activeReport.criticalWarnings.length > 0 && (
            <section className="space-y-3" aria-label="Critical cybersecurity warnings">
              <div className="flex items-center gap-2">
                <AlertOctagon className="h-5 w-5 text-rose-600" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-[#1E293B]">Critical Warnings</h3>
              </div>
              <div className="space-y-3">
                {activeReport.criticalWarnings.map((warning) => (
                  <EvidenceCard key={warning.id} indicator={warning} isCritical />
                ))}
              </div>
            </section>
          )}

          {/* Detected Suspicious Indicators */}
          <section className="space-y-3" aria-label="Detected suspicious indicators">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-[#6366F1]" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-[#1E293B]">
                Detected Suspicious Indicators
              </h3>
            </div>
            <div className="space-y-3">
              {activeReport.indicators.map((indicator) => (
                <EvidenceCard key={indicator.id} indicator={indicator} />
              ))}
            </div>
          </section>

          {/* Extracted Opportunity Information Table */}
          <section
            aria-label="Extracted opportunity information"
            className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6"
          >
            <h3 className="text-lg font-semibold text-[#1E293B]">
              Opportunity Overview &amp; Extracted Details
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#64748B]">
              All fields—including URLs—are rendered safely as plain text so suspicious links are
              never executed or opened automatically.
            </p>

            <dl className="mt-4 divide-y divide-slate-100 border border-slate-200/80 rounded-xl overflow-hidden">
              {(
                [
                  ['Claimed organization', activeReport.extracted.claimedOrganization],
                  ['Opportunity type', activeReport.extracted.opportunityType],
                  ['Opportunity title', activeReport.extracted.opportunityTitle],
                  ['Sender email address', activeReport.extracted.senderEmail],
                  ['Salary or stipend', activeReport.extracted.salaryOrStipend],
                  ['Registration fee', activeReport.extracted.registrationFee],
                  ['Application deadline', activeReport.extracted.applicationDeadline],
                  ['Application URL (plain text)', activeReport.extracted.applicationUrl],
                  ['Recruitment process', activeReport.extracted.recruitmentProcess],
                ] as Array<[string, string | null]>
              ).map(([label, val]) => (
                <div
                  key={label}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3 bg-white text-sm"
                >
                  <dt className="font-medium text-[#64748B]">{label}</dt>
                  <dd
                    className={`sm:col-span-2 text-[#1E293B] break-words ${
                      label.includes('URL') || label.includes('email') ? 'font-mono text-xs sm:text-sm' : ''
                    }`}
                  >
                    {val || 'Not specified'}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Recommended Actions */}
          <section className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-[#1E293B]">Recommended Actions</h3>
            <ul className="mt-4 space-y-2.5">
              {activeReport.recommendedActions.map((actionItem, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80 px-4 py-3 text-sm text-[#334155]"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-[#6366F1] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{actionItem}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Interactive Verification Checklist */}
          <section id="results-verification-checklist">
            <VerificationChecklist
              tasks={tasks}
              onToggleTask={toggleTask}
              onReset={resetTasks}
            />
          </section>

          {/* Mandatory Disclaimer */}
          <footer className="rounded-2xl border border-slate-200 bg-[#F1F5F9] px-5 py-4 text-xs sm:text-sm text-[#334155] leading-relaxed">
            <strong>Disclaimer:</strong> {activeReport.disclaimer}
          </footer>
        </div>
      )}
    </MainLayout>
  );
}
