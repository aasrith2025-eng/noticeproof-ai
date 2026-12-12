import { useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  ClipboardCheck,
  Clock,
  FileText,
  History,
  Image as ImageIcon,
  Lightbulb,
  RefreshCw,
  ScanSearch,
  ShieldCheck,
  Type,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { DashboardCard } from '../components/DashboardCard';
import { EmptyState } from '../components/EmptyState';
import { MainLayout } from '../layouts/MainLayout';
import { CYBER_SAFETY_TIPS } from '../utilities/safetyContent';

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Submit an opportunity',
    description: 'Paste message text or upload a screenshot or PDF circular.',
  },
  {
    step: '02',
    title: 'Extract relevant information',
    description: 'Structure claimed organization, sender domain, fees, and URLs.',
  },
  {
    step: '03',
    title: 'Identify suspicious indicators',
    description: 'Check against cybersecurity patterns and rule-based red flags.',
  },
  {
    step: '04',
    title: 'Review evidence',
    description: 'Inspect matched indicators alongside original supporting excerpts.',
  },
  {
    step: '05',
    title: 'Verify independently',
    description: 'Confirm via official portals and your college placement cell.',
  },
];

export function DashboardPage() {
  const navigate = useNavigate();
  const [tipIndex, setTipIndex] = useState(0);

  const cycleTip = () => {
    setTipIndex((prev) => (prev + 1) % CYBER_SAFETY_TIPS.length);
  };

  return (
    <MainLayout
      pageTitle="Dashboard"
      breadcrumbs={[{ label: 'Workspace' }, { label: 'Dashboard' }]}
    >
      <div className="space-y-7">
        {/* Welcome Header & Primary CTA */}
        <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#1E293B]">
              Welcome to NoticeProof
            </h2>
            <p className="mt-1 text-sm sm:text-base text-[#64748B]">
              Your next opportunity deserves a second look.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/scan')}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-[#6366F1]/25 hover:bg-[#4F46E5] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
          >
            <ScanSearch className="h-4 w-4" aria-hidden="true" />
            <span>Scan New Opportunity</span>
          </button>
        </section>

        {/* Soft Pastel Welcome Banner */}
        <section
          aria-label="Platform introduction"
          className="rounded-2xl border border-[#E0E7FF] bg-gradient-to-r from-[#EEF2FF] via-[#EFF6FF] to-[#F0FDFA] p-5 sm:p-6"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                Student &amp; Graduate Opportunity Verification
              </p>
              <h3 className="mt-1 text-lg font-semibold text-[#1E293B]">
                Analyze internship, scholarship, job, and training announcements before you apply
              </h3>
              <p className="mt-1.5 text-sm text-[#334155] leading-relaxed">
                Received an offer via college email, WhatsApp, Telegram, or social media? Inspect
                for upfront fee traps, impersonated domains, and credential-theft cues, then verify
                using our 10-step checklist.
              </p>
            </div>
            <Link
              to="/verify"
              className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#C7D2FE] px-4 py-2.5 text-sm font-medium text-[#1E293B] hover:bg-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 self-start md:self-center focus-visible:outline-2 focus-visible:outline-[#6366F1]"
            >
              <ClipboardCheck className="h-4 w-4 text-[#6366F1]" aria-hidden="true" />
              <span>Open Checklist</span>
            </Link>
          </div>
        </section>

        {/* Dashboard Statistic Cards (Zero values when no real analysis data exists) */}
        <section aria-label="Analysis overview statistics">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <DashboardCard
              title="Total Opportunities Analyzed"
              value={0}
              subtitle="Live totals appear once analysis history is connected."
              icon={ScanSearch}
              tone="lavender"
            />
            <DashboardCard
              title="Low-Risk Findings"
              value={0}
              subtitle="No low-risk submissions recorded in this session."
              icon={ShieldCheck}
              tone="mint"
            />
            <DashboardCard
              title="High-Risk Findings"
              value={0}
              subtitle="Submissions flagged with severe risk indicators."
              icon={AlertOctagon}
              tone="pink"
            />
            <DashboardCard
              title="Pending Verification"
              value={0}
              subtitle="Opportunities awaiting independent confirmation."
              icon={Clock}
              tone="blue"
            />
          </div>
        </section>

        {/* Quick Actions */}
        <section aria-label="Quick actions" className="space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-[#1E293B]">Quick Actions</h3>
            <span className="text-xs text-[#64748B]">Choose an input method or checklist</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              type="button"
              onClick={() => navigate('/scan?tab=text')}
              className="group text-left rounded-2xl bg-white border border-slate-200/90 p-5 hover:border-[#C7D2FE] hover:shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-[#6366F1]"
            >
              <div className="h-10 w-10 rounded-xl bg-[#E0E7FF] text-[#4F46E5] flex items-center justify-center">
                <Type className="h-5 w-5" aria-hidden="true" />
              </div>
              <h4 className="mt-4 text-sm font-semibold text-[#1E293B] group-hover:text-[#4F46E5] transition-colors">
                Analyze Email or Text
              </h4>
              <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                Paste forwarded WhatsApp, Telegram, or email text for review.
              </p>
            </button>

            <button
              type="button"
              onClick={() => navigate('/scan?tab=screenshot')}
              className="group text-left rounded-2xl bg-white border border-slate-200/90 p-5 hover:border-blue-200 hover:shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-[#6366F1]"
            >
              <div className="h-10 w-10 rounded-xl bg-[#DBEAFE] text-blue-700 flex items-center justify-center">
                <ImageIcon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h4 className="mt-4 text-sm font-semibold text-[#1E293B] group-hover:text-blue-700 transition-colors">
                Upload Screenshot
              </h4>
              <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                Select a PNG, JPG, or JPEG capture of a job post or flyer.
              </p>
            </button>

            <button
              type="button"
              onClick={() => navigate('/scan?tab=pdf')}
              className="group text-left rounded-2xl bg-white border border-slate-200/90 p-5 hover:border-teal-200 hover:shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-[#6366F1]"
            >
              <div className="h-10 w-10 rounded-xl bg-[#CCFBF1] text-teal-700 flex items-center justify-center">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <h4 className="mt-4 text-sm font-semibold text-[#1E293B] group-hover:text-teal-700 transition-colors">
                Upload PDF
              </h4>
              <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                Inspect an internship offer letter or scholarship circular PDF.
              </p>
            </button>

            <button
              type="button"
              onClick={() => navigate('/verify')}
              className="group text-left rounded-2xl bg-white border border-slate-200/90 p-5 hover:border-pink-200 hover:shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-[#6366F1]"
            >
              <div className="h-10 w-10 rounded-xl bg-[#FCE7F3] text-pink-700 flex items-center justify-center">
                <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h4 className="mt-4 text-sm font-semibold text-[#1E293B] group-hover:text-pink-700 transition-colors">
                Verify an Opportunity
              </h4>
              <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                Walk through the 10-step independent verification checklist.
              </p>
            </button>
          </div>
        </section>

        {/* Recent Analysis + Cyber Safety Tip */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Analysis Empty State */}
          <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-base font-semibold text-[#1E293B]">Recent Analysis</h3>
                <p className="text-xs text-[#64748B]">
                  Submitted opportunity reports will appear here once connected.
                </p>
              </div>
              <Link
                to="/history"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#6366F1] hover:text-[#4F46E5] transition-colors"
              >
                <span>View History</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <EmptyState
              icon={History}
              title="No analyses recorded yet"
              description="Zero real analyses have been run in this frontend-only preview. You can test the scanner input workflow or inspect an illustrative sample report layout."
              action={
                <Link
                  to="/scan"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4F46E5] transition-colors whitespace-nowrap"
                >
                  <ScanSearch className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Go to Scanner</span>
                </Link>
              }
              secondaryAction={
                <Link
                  to="/results?sample=true"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-[#334155] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap"
                >
                  <span>View Illustrative Sample Report</span>
                </Link>
              }
            />
          </div>

          {/* Cyber Safety Tip Card */}
          <div className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <div className="h-9 w-9 rounded-xl bg-[#CCFBF1] text-teal-700 flex items-center justify-center">
                    <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-[#1E293B]">Cyber Safety Tip</h3>
                </div>
                <span className="text-xs text-[#64748B] np-tabular">
                  {tipIndex + 1} / {CYBER_SAFETY_TIPS.length}
                </span>
              </div>

              <p className="mt-4 text-sm text-[#334155] leading-relaxed">
                {CYBER_SAFETY_TIPS[tipIndex]}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={cycleTip}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#334155] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#6366F1]"
              >
                <RefreshCw className="h-3.5 w-3.5 text-[#6366F1]" aria-hidden="true" />
                <span>Next Tip</span>
              </button>
              <Link
                to="/safety"
                className="text-xs font-semibold text-[#6366F1] hover:text-[#4F46E5] transition-colors whitespace-nowrap"
              >
                Explore Safety Center
              </Link>
            </div>
          </div>
        </section>

        {/* How NoticeProof Works */}
        <section
          aria-label="How NoticeProof Works"
          className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6"
        >
          <div className="mb-5">
            <h3 className="text-base font-semibold text-[#1E293B]">How NoticeProof Works</h3>
            <p className="mt-1 text-xs sm:text-sm text-[#64748B]">
              A transparent, five-stage workflow combining evidence extraction with independent
              verification.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-4 flex flex-col"
              >
                <span className="text-xs font-mono font-semibold text-[#6366F1] np-tabular">
                  {item.step}
                </span>
                <h4 className="mt-2 text-sm font-semibold text-[#1E293B]">{item.title}</h4>
                <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
