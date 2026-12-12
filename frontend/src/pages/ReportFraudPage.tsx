import { useState } from 'react';
import {
  Ban,
  Building,
  Check,
  Copy,
  ExternalLink,
  FileArchive,
  KeyRound,
  PhoneCall,
  ShieldAlert,
} from 'lucide-react';
import { useToast } from '../hooks/useToast';
import { MainLayout } from '../layouts/MainLayout';

const RESPONSE_STEPS = [
  {
    step: '01',
    title: 'Stop all payments and transfers immediately',
    icon: Ban,
    description:
      'Do not pay additional "processing", "security deposit", "certificate release", or "refund verification" fees. Fraudsters frequently escalate demands once an initial fee is paid.',
  },
  {
    step: '02',
    title: 'Preserve all relevant evidence before blocking',
    icon: FileArchive,
    description:
      'Capture full screenshots of the offer email, WhatsApp/Telegram chat threads, sender email headers, payment UPI IDs, bank transaction UTR numbers, and exact URLs.',
  },
  {
    step: '03',
    title: 'Secure potentially compromised accounts',
    icon: KeyRound,
    description:
      'If you shared a password, OTP, or logged into an unfamiliar portal, immediately change passwords on your email, college portal, and banking apps, and enable two-factor authentication.',
  },
  {
    step: '04',
    title: 'Alert your bank and college placement cell',
    icon: Building,
    description:
      'If money was transferred or banking details were exposed, contact your bank’s fraud helpline right away to freeze transactions. Inform your Training & Placement Office if campus students were targeted.',
  },
];

export function ReportFraudPage() {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopyHelpline = async () => {
    try {
      await navigator.clipboard.writeText('1930');
      setCopied(true);
      showToast({
        title: 'Helpline number copied',
        description: 'Financial cyber fraud helpline 1930 copied to clipboard.',
        variant: 'success',
      });
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast({
        title: 'Copy unavailable',
        description: 'Please dial 1930 manually for financial cyber fraud assistance.',
        variant: 'warning',
      });
    }
  };

  return (
    <MainLayout
      pageTitle="Report Fraud"
      breadcrumbs={[
        { label: 'Resources', to: '/safety' },
        { label: 'Report Fraud' },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#1E293B]">
            Suspected Fraud Response &amp; Reporting Guidance
          </h2>
          <p className="mt-1 text-sm text-[#64748B] max-w-3xl leading-relaxed">
            If you believe an internship, job, scholarship, or training notice is fraudulent—or if
            you have already shared funds or sensitive details—follow these immediate containment
            and official reporting steps.
          </p>
        </div>

        {/* Immediate Actions Cards */}
        <section aria-label="Immediate response steps" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {RESPONSE_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.step}
                className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-[#EEF2FF] text-[#6366F1] flex items-center justify-center">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#64748B] np-tabular">
                    Step {item.step}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#1E293B]">{item.title}</h3>
                <p className="text-sm text-[#334155] leading-relaxed">{item.description}</p>
              </article>
            );
          })}
        </section>

        {/* Official Reporting Channels */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* National Cyber Crime Reporting Portal */}
          <div className="rounded-2xl border border-[#C7D2FE] bg-[#EEF2FF]/70 p-6 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                Official Government Reporting Portal
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-[#1E293B]">
                National Cyber Crime Reporting Portal
              </h3>
              <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                Submit official cybercrime complaints, upload preserved evidence, and track status
                directly on the Ministry of Home Affairs portal.
              </p>
            </div>

            <div>
              <a
                href="https://cybercrime.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#4F46E5] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
              >
                <span>Open cybercrime.gov.in</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Financial Cyber Fraud Helpline 1930 */}
          <div className="rounded-2xl border border-[#CCFBF1] bg-[#F0FDFA] p-6 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-800">
                24x7 Financial Cyber Fraud Helpline (India)
              </p>
              <div className="mt-2 flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-white border border-teal-200 text-teal-700 flex items-center justify-center shrink-0">
                  <PhoneCall className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-3xl font-extrabold tracking-tight text-[#1E293B] np-tabular">
                    1930
                  </span>
                  <p className="text-xs text-[#64748B]">
                    National Cyber Fraud Reporting Helpline
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-[#334155] leading-relaxed">
                Call <strong>1930</strong> immediately if you made an unauthorized or deceptive UPI,
                card, or bank transfer—early reporting improves the chance of freezing funds.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={handleCopyHelpline}
                className="inline-flex items-center gap-2 rounded-xl bg-white border border-teal-300 px-4 py-2.5 text-sm font-semibold text-[#1E293B] hover:bg-teal-50 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#6366F1]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    <span>Copied 1930</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-teal-700" aria-hidden="true" />
                    <span>Copy Helpline Number</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Honest Boundary Note */}
        <div
          role="note"
          className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 text-xs sm:text-sm text-[#334155]"
        >
          <ShieldAlert className="h-5 w-5 text-[#6366F1] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Important Notice:</strong> NoticeProof provides educational guidance and
            direct links to official channels. NoticeProof does <strong>not</strong> automatically
            submit fraud reports to law enforcement or government portals on your behalf.
          </p>
        </div>
      </div>
    </MainLayout>
  );
}
