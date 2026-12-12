import { useId, useState, type FormEvent } from 'react';
import { ArrowLeft, KeyRound, Loader2, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ErrorState } from '../components/ErrorState';
import { AuthenticationLayout } from '../layouts/AuthenticationLayout';
import { noticeProofApi } from '../services/api';
import { isValidEmail } from '../utilities/validation';

export function ForgotPasswordPage() {
  const emailId = useId();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serviceNotice, setServiceNotice] = useState<{ message: string; endpoint?: string } | null>(
    null
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServiceNotice(null);

    if (!email.trim()) {
      setEmailError('Please enter the email address associated with your account.');
      return;
    }

    if (!isValidEmail(email)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setEmailError(null);
    setIsSubmitting(true);
    try {
      const response = await noticeProofApi.resetPassword({ email: email.trim() });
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
    <AuthenticationLayout>
      <div className="text-center">
        <div className="mx-auto mb-3 h-11 w-11 rounded-2xl bg-[#EEF2FF] text-[#6366F1] flex items-center justify-center">
          <KeyRound className="h-5 w-5" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#1E293B]">Forgot your password?</h1>
        <p className="mt-1.5 text-sm text-[#64748B] leading-relaxed">
          Enter your email address to request account recovery once backend authentication is active.
        </p>
      </div>

      {serviceNotice && (
        <div className="mt-5">
          <ErrorState
            title="Password Recovery Service Unavailable"
            message={`${serviceNotice.message} No password reset email has been sent during this frontend-only preview stage.`}
            endpoint={serviceNotice.endpoint}
          />
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor={emailId} className="block text-sm font-medium text-[#1E293B] mb-1.5">
            Email address
          </label>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              id={emailId}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError(null);
              }}
              placeholder="name@institution.edu"
              aria-invalid={Boolean(emailError)}
              className={`w-full rounded-xl border bg-white/95 pl-10 pr-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6366F1]/25 ${
                emailError
                  ? 'border-rose-400 focus:border-rose-500'
                  : 'border-slate-200 focus:border-[#6366F1]'
              }`}
            />
          </div>
          {emailError && (
            <p className="mt-1.5 text-xs text-rose-600" role="alert">
              {emailError}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#6366F1]/25 hover:bg-[#4F46E5] disabled:opacity-65 disabled:cursor-not-allowed transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Checking Service...</span>
            </>
          ) : (
            <span>Reset Password</span>
          )}
        </button>
      </form>

      <div className="mt-6 text-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6366F1] hover:text-[#4F46E5] transition-colors focus-visible:outline-2 focus-visible:outline-[#6366F1] rounded"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Sign In</span>
        </Link>
      </div>
    </AuthenticationLayout>
  );
}
