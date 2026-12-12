import { useEffect, useId, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Eraser,
  Eye,
  Loader2,
  ScanSearch,
  ShieldAlert,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { ErrorState } from '../components/ErrorState';
import { FileUploader } from '../components/FileUploader';
import { ANALYSIS_STAGES, LoadingState } from '../components/LoadingState';
import { ScannerTabs } from '../components/ScannerTabs';
import { useToast } from '../hooks/useToast';
import { MainLayout } from '../layouts/MainLayout';
import { noticeProofApi } from '../services/api';
import type { OpportunityType, ScannerInputMode } from '../types';
import { isValidEmail, isValidOptionalUrl } from '../utilities/validation';

const OPPORTUNITY_TYPES: OpportunityType[] = [
  'Internship',
  'Job',
  'Scholarship',
  'Training programme',
  'Certification course',
  'Other',
];

const MAX_TEXT_CHARS = 8000;

export function ScanOpportunityPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useToast();

  const initialTab = searchParams.get('tab');
  const resolvedTab: ScannerInputMode =
    initialTab === 'screenshot' || initialTab === 'pdf' ? initialTab : 'text';

  const [activeMode, setActiveMode] = useState<ScannerInputMode>(resolvedTab);

  // Paste Text state
  const [opportunityTitle, setOpportunityTitle] = useState('');
  const [opportunityType, setOpportunityType] = useState<OpportunityType>('Internship');
  const [claimedOrganization, setClaimedOrganization] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [applicationUrl, setApplicationUrl] = useState('');
  const [rawText, setRawText] = useState('');

  // File upload states
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [screenshotError, setScreenshotError] = useState<string | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);

  // Privacy & submission state
  const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serviceNotice, setServiceNotice] = useState<{ message: string; endpoint?: string } | null>(
    null
  );

  // Component preview state (strictly labeled as UI test preview)
  const [showLoadingPreview, setShowLoadingPreview] = useState(false);
  const [previewStage, setPreviewStage] = useState(0);

  const titleId = useId();
  const typeId = useId();
  const orgId = useId();
  const emailId = useId();
  const urlId = useId();
  const textId = useId();
  const privacyId = useId();

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    if (paramTab === 'text' || paramTab === 'screenshot' || paramTab === 'pdf') {
      setActiveMode(paramTab);
    }
  }, [searchParams]);

  const handleTabChange = (mode: ScannerInputMode) => {
    setActiveMode(mode);
    setValidationError(null);
    setServiceNotice(null);
    setSearchParams({ tab: mode }, { replace: true });
  };

  const handleClearTextForm = () => {
    setOpportunityTitle('');
    setClaimedOrganization('');
    setSenderEmail('');
    setApplicationUrl('');
    setRawText('');
    setValidationError(null);
    setServiceNotice(null);
    showToast({
      title: 'Input cleared',
      description: 'Text fields have been reset.',
      variant: 'info',
    });
  };

  const validateSubmission = (): boolean => {
    if (activeMode === 'text') {
      if (!rawText.trim() || rawText.trim().length < 20) {
        setValidationError(
          'Please paste at least 20 characters of the opportunity email, message, or notice before analyzing.'
        );
        return false;
      }
      if (senderEmail.trim() && !isValidEmail(senderEmail)) {
        setValidationError('Please enter a valid sender email address or leave the field blank.');
        return false;
      }
      if (applicationUrl.trim() && !isValidOptionalUrl(applicationUrl)) {
        setValidationError('Please enter a valid application URL or leave the field blank.');
        return false;
      }
    } else if (activeMode === 'screenshot') {
      if (!screenshotFile) {
        setValidationError('Please select a PNG, JPG, or JPEG screenshot to submit.');
        return false;
      }
    } else if (activeMode === 'pdf') {
      if (!pdfFile) {
        setValidationError('Please select a PDF document to submit.');
        return false;
      }
    }

    if (!privacyAcknowledged) {
      setValidationError(
        'Please acknowledge the privacy reminder confirming sensitive personal credentials have been removed.'
      );
      return false;
    }

    setValidationError(null);
    return true;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServiceNotice(null);

    if (!validateSubmission()) return;

    setIsSubmitting(true);
    try {
      const response = await noticeProofApi.analyzeOpportunity({
        inputMode: activeMode,
        opportunityTitle: opportunityTitle.trim() || undefined,
        opportunityType,
        claimedOrganization: claimedOrganization.trim() || undefined,
        senderEmail: senderEmail.trim() || undefined,
        applicationUrl: applicationUrl.trim() || undefined,
        rawText: activeMode === 'text' ? rawText : undefined,
        file:
          activeMode === 'screenshot'
            ? screenshotFile
            : activeMode === 'pdf'
              ? pdfFile
              : undefined,
        privacyAcknowledged,
      });

      if (!response.ok && response.error) {
        setServiceNotice({
          message: response.error.message,
          endpoint: response.error.endpoint,
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <MainLayout
      pageTitle="Scan Opportunity"
      breadcrumbs={[
        { label: 'Workspace', to: '/dashboard' },
        { label: 'Scan Opportunity' },
      ]}
    >
      <div className="space-y-6">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#1E293B]">
              Analyze an Opportunity
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Upload or paste an opportunity to identify potential risks before applying.
            </p>
          </div>

          <Link
            to="/results?sample=true"
            className="inline-flex items-center gap-2 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF]/70 px-4 py-2 text-xs font-semibold text-[#4338CA] hover:bg-[#E0E7FF] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Preview Sample Report UI</span>
          </Link>
        </div>

        {/* Scanner Card */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-7 shadow-xs space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <ScannerTabs activeMode={activeMode} onChange={handleTabChange} />

            {activeMode === 'text' && (
              <button
                type="button"
                onClick={handleClearTextForm}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#334155] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6366F1]"
              >
                <Eraser className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                <span>Clear Input</span>
              </button>
            )}
          </div>

          {/* Opportunity Metadata Fields (useful across text & file modes) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
            <div>
              <label htmlFor={typeId} className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                Opportunity type
              </label>
              <select
                id={typeId}
                value={opportunityType}
                onChange={(e) => setOpportunityType(e.target.value as OpportunityType)}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC]/70 px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#6366F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20"
              >
                {OPPORTUNITY_TYPES.map((typeOption) => (
                  <option key={typeOption} value={typeOption}>
                    {typeOption}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={titleId} className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                Opportunity title <span className="font-normal text-[#64748B]">(optional)</span>
              </label>
              <input
                id={titleId}
                type="text"
                value={opportunityTitle}
                onChange={(e) => setOpportunityTitle(e.target.value)}
                placeholder="e.g., Summer Data Analyst Intern"
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC]/70 px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#6366F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20"
              />
            </div>

            <div>
              <label htmlFor={orgId} className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                Claimed organization <span className="font-normal text-[#64748B]">(optional)</span>
              </label>
              <input
                id={orgId}
                type="text"
                value={claimedOrganization}
                onChange={(e) => setClaimedOrganization(e.target.value)}
                placeholder="Organization or foundation name"
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC]/70 px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#6366F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20"
              />
            </div>
          </div>

          {/* Tab Panel Content */}
          {activeMode === 'text' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor={emailId}
                    className="block text-xs font-semibold text-[#1E293B] mb-1.5"
                  >
                    Sender email address{' '}
                    <span className="font-normal text-[#64748B]">(optional)</span>
                  </label>
                  <input
                    id={emailId}
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="recruiter@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC]/70 px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#6366F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor={urlId}
                    className="block text-xs font-semibold text-[#1E293B] mb-1.5"
                  >
                    Application URL <span className="font-normal text-[#64748B]">(optional)</span>
                  </label>
                  <input
                    id={urlId}
                    type="text"
                    value={applicationUrl}
                    onChange={(e) => setApplicationUrl(e.target.value)}
                    placeholder="https://careers.example.com/apply"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC]/70 px-3.5 py-2.5 text-sm font-mono text-[#1E293B] placeholder:text-slate-400 focus:border-[#6366F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label htmlFor={textId} className="block text-xs font-semibold text-[#1E293B]">
                    Email, WhatsApp, Telegram, or notice text
                  </label>
                  <span className="text-xs text-[#64748B] np-tabular">
                    {rawText.length} / {MAX_TEXT_CHARS} characters
                  </span>
                </div>
                <textarea
                  id={textId}
                  rows={8}
                  maxLength={MAX_TEXT_CHARS}
                  value={rawText}
                  onChange={(e) => {
                    setRawText(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="Paste the complete internship, scholarship, job, or training message here..."
                  className="w-full rounded-2xl border border-slate-200 bg-[#F8FAFC]/70 p-4 text-sm text-[#1E293B] placeholder:text-slate-400 leading-relaxed focus:border-[#6366F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20"
                />
              </div>
            </div>
          )}

          {activeMode === 'screenshot' && (
            <FileUploader
              mode="screenshot"
              file={screenshotFile}
              onFileSelect={(file) => {
                setScreenshotFile(file);
                if (validationError) setValidationError(null);
              }}
              error={screenshotError}
              onErrorChange={setScreenshotError}
            />
          )}

          {activeMode === 'pdf' && (
            <FileUploader
              mode="pdf"
              file={pdfFile}
              onFileSelect={(file) => {
                setPdfFile(file);
                if (validationError) setValidationError(null);
              }}
              error={pdfError}
              onErrorChange={setPdfError}
            />
          )}

          {/* Privacy Warning & Required Acknowledgment */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5 space-y-3">
            <div className="flex items-start gap-3">
              <ShieldAlert className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                <p className="font-semibold text-[#1E293B]">Privacy &amp; Data Protection Warning</p>
                <p className="mt-1">
                  Before submitting text, screenshots, or PDFs, remove any passwords, OTPs, Aadhaar
                  numbers, PAN numbers, banking credentials, or unnecessary personal details.
                  Selected files remain strictly in your local browser during this frontend stage.
                </p>
              </div>
            </div>

            <label
              htmlFor={privacyId}
              className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm font-medium text-[#1E293B] cursor-pointer"
            >
              <input
                id={privacyId}
                type="checkbox"
                checked={privacyAcknowledged}
                onChange={(e) => {
                  setPrivacyAcknowledged(e.target.checked);
                  if (validationError) setValidationError(null);
                }}
                className="mt-0.5 h-4 w-4 rounded border-amber-400 text-[#6366F1] focus:ring-[#6366F1]"
              />
              <span>
                I confirm that I have redacted sensitive credentials (OTPs, passwords, Aadhaar, and
                bank details) from this submission.
              </span>
            </label>
          </div>

          {validationError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
            >
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" aria-hidden="true" />
              <span>{validationError}</span>
            </div>
          )}

          {serviceNotice && (
            <ErrorState
              title="Analysis Service Awaiting Integration"
              message={`${serviceNotice.message} During this frontend-only stage, no files are transmitted externally and no AI risk assessment is fabricated.`}
              endpoint={serviceNotice.endpoint}
            />
          )}

          {/* Submit Action */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
            <p className="text-xs text-[#64748B]">
              Configurable prototype file size limit: <span className="font-semibold">10 MB</span>
            </p>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-[#6366F1]/25 hover:bg-[#4F46E5] disabled:opacity-65 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Checking Service...</span>
                </>
              ) : (
                <>
                  <ScanSearch className="h-4 w-4" aria-hidden="true" />
                  <span>Analyze Opportunity</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Separately Labeled Loading Interface Preview for Design Testing */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-[#1E293B]">
                Analysis Loading Interface Preview (Component Test)
              </h3>
              <p className="text-xs text-[#64748B]">
                Test how the reusable 5-stage progress indicator renders when driven by backend
                processing events.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowLoadingPreview((prev) => !prev)}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-xs font-medium text-[#334155] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0"
            >
              {showLoadingPreview ? 'Hide Component Preview' : 'Inspect Loading Component'}
            </button>
          </div>

          {showLoadingPreview && (
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-[#64748B]">Test Stage:</span>
                {ANALYSIS_STAGES.map((stage, idx) => (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => setPreviewStage(idx)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      previewStage === idx
                        ? 'bg-[#6366F1] text-white'
                        : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#E0E7FF]'
                    }`}
                  >
                    Stage {idx + 1}
                  </button>
                ))}
              </div>
              <LoadingState activeStageIndex={previewStage} isPreview />
            </div>
          )}
        </section>
      </div>
    </MainLayout>
  );
}
