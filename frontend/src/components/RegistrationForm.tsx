import { useId, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthSession } from '../hooks/useAuthSession';
import { ErrorState } from './ErrorState';
import { noticeProofApi } from '../services/api';
import { evaluatePasswordStrength, isValidEmail } from '../utilities/validation';

export function RegistrationForm() {
    const navigate = useNavigate();
  const { loginUser } = useAuthSession();
  const fullNameId = useId();
  const emailId = useId();
  const institutionId = useId();
  const passwordId = useId();
  const confirmId = useId();
  const termsId = useId();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serviceNotice, setServiceNotice] = useState<{ message: string; endpoint?: string } | null>(
    null
  );

  const strength = evaluatePasswordStrength(password);

  const strengthBarColors: Record<number, string> = {
    0: 'bg-slate-200',
    1: 'bg-rose-500',
    2: 'bg-amber-500',
    3: 'bg-blue-500',
    4: 'bg-emerald-500',
  };

  const validate = (): boolean => {
    const errors: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    if (!email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!isValidEmail(email)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      errors.password = 'Please create a password.';
    } else if (
      password.length < 8 ||
password.length > 16 ||
      !strength.checks.hasUppercase ||
      !strength.checks.hasLowercase ||
      !strength.checks.hasNumber
    ) {
      errors.password =
        'Password must be 8–16 characters and include uppercase, lowercase, and a number.';
    }

    if (!confirmPassword) {
      errors.confirmPassword = 'Please confirm your password.';
    } else if (confirmPassword !== password) {
      errors.confirmPassword = 'Passwords do not match.';
    }

    if (!acceptedTerms) {
      errors.acceptedTerms = 'Please acknowledge the terms and privacy notice before continuing.';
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
      const response = await noticeProofApi.register({
        fullName: fullName.trim(),
        email: email.trim(),
        institution: institution.trim() || undefined,
        password,
        confirmPassword,
        acceptedTerms,
      });

      // Never store passwords or retain them unnecessarily
      setPassword('');
      setConfirmPassword('');
      if (response.ok && response.data) {
  loginUser(response.data.user, response.data.token);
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

  return (
    <div>
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight text-[#1E293B]">Create your account</h1>
        <p className="mt-1.5 text-sm text-[#64748B]">
          Register to save analysis reports and track opportunity verification steps.
        </p>
      </div>

      {serviceNotice && (
        <div className="mt-5">
          <ErrorState
            title="Registration Failed"
            message={serviceNotice.message}
            endpoint={serviceNotice.endpoint}
          />
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor={fullNameId} className="block text-sm font-medium text-[#1E293B] mb-1.5">
            Full name
          </label>
          <div className="relative">
            <User
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              id={fullNameId}
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (fieldErrors.fullName) setFieldErrors((p) => ({ ...p, fullName: '' }));
              }}
              placeholder="Ananya Sharma"
              aria-invalid={Boolean(fieldErrors.fullName)}
              className={`w-full rounded-xl border bg-white/95 pl-10 pr-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6366F1]/25 ${
                fieldErrors.fullName
                  ? 'border-rose-400 focus:border-rose-500'
                  : 'border-slate-200 focus:border-[#6366F1]'
              }`}
            />
          </div>
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs text-rose-600" role="alert">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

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
                if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
              }}
              placeholder="name@institution.edu"
              aria-invalid={Boolean(fieldErrors.email)}
              className={`w-full rounded-xl border bg-white/95 pl-10 pr-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6366F1]/25 ${
                fieldErrors.email
                  ? 'border-rose-400 focus:border-rose-500'
                  : 'border-slate-200 focus:border-[#6366F1]'
              }`}
            />
          </div>
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-rose-600" role="alert">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={institutionId} className="block text-sm font-medium text-[#1E293B] mb-1.5">
            College or institution <span className="font-normal text-[#64748B]">(optional)</span>
          </label>
          <div className="relative">
            <Building2
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              id={institutionId}
              type="text"
              autoComplete="organization"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              placeholder="University or Placement Cell"
              className="w-full rounded-xl border border-slate-200 bg-white/95 pl-10 pr-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#6366F1] focus:outline-none focus:ring-2 focus:ring-[#6366F1]/25"
            />
          </div>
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
              autoComplete="new-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: '' }));
              }}
              placeholder="Create a strong password"
              aria-invalid={Boolean(fieldErrors.password)}
              className={`w-full rounded-xl border bg-white/95 pl-10 pr-11 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6366F1]/25 ${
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
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          {/* Password strength indicator */}
          <div className="mt-2 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#64748B]">Password strength</span>
              <span className="font-medium text-[#1E293B]">{strength.label}</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
              {[1, 2, 3, 4].map((segment) => (
                <div
                  key={segment}
                  className={`h-1.5 rounded-full transition-colors ${
                    strength.score >= segment ? strengthBarColors[strength.score] : 'bg-slate-200'
                  }`}
                />
              ))}
            </div>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-[#64748B]">
              <li className="flex items-center gap-1">
                <Check
                  className={`h-3 w-3 ${(password.length >= 8 && password.length <= 16) ? 'text-emerald-600' : 'text-slate-300'}`}
                  aria-hidden="true"
                />
                <span>8–16 characters</span>
              </li>
              <li className="flex items-center gap-1">
                <Check
                  className={`h-3 w-3 ${
                    strength.checks.hasUppercase && strength.checks.hasLowercase
                      ? 'text-emerald-600'
                      : 'text-slate-300'
                  }`}
                  aria-hidden="true"
                />
                <span>Upper &amp; lowercase</span>
              </li>
              <li className="flex items-center gap-1">
                <Check
                  className={`h-3 w-3 ${strength.checks.hasNumber ? 'text-emerald-600' : 'text-slate-300'}`}
                  aria-hidden="true"
                />
                <span>Includes a number</span>
              </li>
              <li className="flex items-center gap-1">
                <Check
                  className={`h-3 w-3 ${strength.checks.hasSpecial ? 'text-emerald-600' : 'text-slate-300'}`}
                  aria-hidden="true"
                />
                <span>Symbol (recommended)</span>
              </li>
            </ul>
          </div>

          {fieldErrors.password && (
            <p className="mt-1.5 text-xs text-rose-600" role="alert">
              {fieldErrors.password}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={confirmId} className="block text-sm font-medium text-[#1E293B] mb-1.5">
            Confirm password
          </label>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              id={confirmId}
              type={showConfirmPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (fieldErrors.confirmPassword) {
                  setFieldErrors((p) => ({ ...p, confirmPassword: '' }));
                }
              }}
              placeholder="Re-enter your password"
              aria-invalid={Boolean(fieldErrors.confirmPassword)}
              className={`w-full rounded-xl border bg-white/95 pl-10 pr-11 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6366F1]/25 ${
                fieldErrors.confirmPassword
                  ? 'border-rose-400 focus:border-rose-500'
                  : 'border-slate-200 focus:border-[#6366F1]'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9] transition-colors focus-visible:outline-2 focus-visible:outline-[#6366F1]"
            >
              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {fieldErrors.confirmPassword && (
            <p className="mt-1.5 text-xs text-rose-600" role="alert">
              {fieldErrors.confirmPassword}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={termsId}
            className="flex items-start gap-2.5 text-xs text-[#334155] cursor-pointer leading-relaxed"
          >
            <input
              id={termsId}
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => {
                setAcceptedTerms(e.target.checked);
                if (fieldErrors.acceptedTerms) {
                  setFieldErrors((p) => ({ ...p, acceptedTerms: '' }));
                }
              }}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#6366F1] focus:ring-[#6366F1]"
            />
            <span>
              I understand NoticeProof provides risk guidance without guaranteeing opportunity
              authenticity, and I agree to handle personal data responsibly.
            </span>
          </label>
          {fieldErrors.acceptedTerms && (
            <p className="mt-1.5 text-xs text-rose-600" role="alert">
              {fieldErrors.acceptedTerms}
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
              <span>Creating Account...</span>
            </>
          ) : (
            <>
              <span>Create Account</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-[#64748B]">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-[#6366F1] hover:text-[#4F46E5] transition-colors focus-visible:outline-2 focus-visible:outline-[#6366F1] rounded"
        >
          Sign In
        </Link>
      </p>
    </div>
  );
}
