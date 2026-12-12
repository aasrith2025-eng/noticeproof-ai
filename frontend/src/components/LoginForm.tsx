import { useId, useState, type FormEvent } from 'react';
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ErrorState } from './ErrorState';
import { useAuthSession } from '../hooks/useAuthSession';
import { useToast } from '../hooks/useToast';
import { noticeProofApi } from '../services/api';
import { isValidEmail } from '../utilities/validation';

export function LoginForm() {
  const emailId = useId();
  const passwordId = useId();
  const rememberId = useId();
  const navigate = useNavigate();
const { enterDemoWorkspace, loginUser } = useAuthSession();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [serviceNotice, setServiceNotice] = useState<{ message: string; endpoint?: string } | null>(
    null
  );

  const validate = (): boolean => {
    const errors: { email?: string; password?: string } = {};
    if (!email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!isValidEmail(email)) {
      errors.email = 'Please enter a valid email address (for example, student@college.edu).';
    }

    if (!password) {
      errors.password = 'Please enter your password.';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServiceNotice(null);

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await noticeProofApi.login({
        email: email.trim(),
        password,
        rememberMe,
      });

      // Clear password from component state immediately after validation/submission attempt
      setPassword('');
      if (response.ok && response.data) {
  loginUser(response.data.user, response.data.token);

  showToast({
    title: 'Login successful',
    description: 'Welcome to NoticeProof AI!',
    variant: 'info',
  });

  navigate('/dashboard', { replace: true });
  return;
}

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

  const handleEnterDemo = () => {
    enterDemoWorkspace();
    showToast({
      title: 'Entered Demo Workspace',
      description: 'Frontend preview mode active. No real authentication or backend data is stored.',
      variant: 'info',
    });
    navigate('/dashboard');
  };

  return (
    <div>
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight text-[#1E293B]">Welcome back</h1>
        <p className="mt-1.5 text-sm text-[#64748B]">
          Sign in to verify internship, scholarship, and job notices safely.
        </p>
      </div>

      {serviceNotice && (
        <div className="mt-5">
          <ErrorState
            title="Sign In Failed"
            message={serviceNotice.message}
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
                if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="name@institution.edu"
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? `${emailId}-error` : undefined}
              className={`w-full rounded-xl border bg-white/95 pl-10 pr-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#6366F1]/25 ${
                fieldErrors.email
                  ? 'border-rose-400 focus:border-rose-500'
                  : 'border-slate-200 focus:border-[#6366F1]'
              }`}
            />
          </div>
          {fieldErrors.email && (
            <p id={`${emailId}-error`} className="mt-1.5 text-xs text-rose-600" role="alert">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={passwordId} className="block text-sm font-medium text-[#1E293B] mb-1.5">
            Password
          </label>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              id={passwordId}
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) {
                  setFieldErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              placeholder="Enter your password"
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={fieldErrors.password ? `${passwordId}-error` : undefined}
              className={`w-full rounded-xl border bg-white/95 pl-10 pr-11 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#6366F1]/25 ${
                fieldErrors.password
                  ? 'border-rose-400 focus:border-rose-500'
                  : 'border-slate-200 focus:border-[#6366F1]'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9] transition-colors focus-visible:outline-2 focus-visible:outline-[#6366F1]"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {fieldErrors.password && (
            <p id={`${passwordId}-error`} className="mt-1.5 text-xs text-rose-600" role="alert">
              {fieldErrors.password}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <label
            htmlFor={rememberId}
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#334155] cursor-pointer select-none"
          >
            <input
              id={rememberId}
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-[#6366F1] focus:ring-[#6366F1]"
            />
            <span>Remember me</span>
          </label>

          <Link
            to="/forgot-password"
            className="text-xs sm:text-sm font-medium text-[#6366F1] hover:text-[#4F46E5] transition-colors focus-visible:outline-2 focus-visible:outline-[#6366F1] rounded"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#6366F1]/25 hover:bg-[#4F46E5] disabled:opacity-65 disabled:cursor-not-allowed transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Signing In...</span>
            </>
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      {/* Separate, clearly labeled Demo Workspace button for frontend testing */}
      <div className="mt-5 pt-5 border-t border-slate-200/80 space-y-3">
        <button
          type="button"
          onClick={handleEnterDemo}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF]/80 px-4 py-2.5 text-sm font-semibold text-[#4338CA] hover:bg-[#E0E7FF] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#6366F1]"
        >
          <Sparkles className="h-4 w-4 text-[#6366F1]" aria-hidden="true" />
          <span>Enter Demo Workspace</span>
        </button>
        <p className="text-[11px] text-center text-[#64748B]">
          Preview the full dashboard UI without creating an account or storing credentials.
        </p>
      </div>

      <p className="mt-5 text-center text-sm text-[#64748B]">
        New to NoticeProof?{' '}
        <Link
          to="/register"
          className="font-semibold text-[#6366F1] hover:text-[#4F46E5] transition-colors focus-visible:outline-2 focus-visible:outline-[#6366F1] rounded"
        >
          Create Account
        </Link>
      </p>
    </div>
  );
}
