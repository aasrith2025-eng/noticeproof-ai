import { useId } from 'react';
import { Bell, Lock, LogOut, RotateCcw, Shield, Sliders, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ErrorState } from '../components/ErrorState';
import { useAuthSession } from '../hooks/useAuthSession';
import { usePreferences } from '../hooks/usePreferences';
import { useToast } from '../hooks/useToast';
import { MainLayout } from '../layouts/MainLayout';

export function SettingsPage() {
  const navigate = useNavigate();
  const { user, logoutDemoWorkspace } = useAuthSession();
  const { preferences, updatePreference, resetPreferences } = usePreferences();
  const { showToast } = useToast();

  const densityId = useId();
  const motionId = useId();
  const sidebarId = useId();
  const notifChecklistId = useId();
  const notifSafetyId = useId();

  const handleToggle = (
    key: keyof typeof preferences,
    value: boolean,
    label: string
  ) => {
    updatePreference(key, value);
    showToast({
      title: 'Preference saved locally',
      description: `${label} ${value ? 'enabled' : 'disabled'} in your browser UI preferences.`,
      variant: 'success',
    });
  };

  const handleResetAppearance = () => {
    resetPreferences();
    showToast({
      title: 'Preferences restored',
      description: 'Light appearance and motion settings reset to defaults.',
      variant: 'info',
    });
  };

  const handleLogout = () => {
    logoutDemoWorkspace();
    showToast({
      title: 'Logged out of Demo Workspace',
      description: 'Returned to Sign In.',
      variant: 'info',
    });
    navigate('/login', { replace: true });
  };

  return (
    <MainLayout
      pageTitle="Settings & Profile"
      breadcrumbs={[
        { label: 'Account', to: '/settings' },
        { label: 'Settings' },
      ]}
    >
      <div className="space-y-6 max-w-4xl">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#1E293B]">
            Settings &amp; Profile
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Manage local light-theme appearance preferences and inspect account integration status.
          </p>
        </div>

        {/* Profile Card (Read-only Demo Profile — honest about backend status) */}
        <section className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-[#6366F1] text-white text-lg font-bold flex items-center justify-center shrink-0">
                {user?.avatarInitials ?? 'DW'}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#1E293B]">
                  {user?.fullName ?? 'Demo Workspace User'}
                </h3>
                <p className="text-sm text-[#64748B]">
                  {user?.email ?? 'demo.preview@noticeproof.local'}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-1.5 text-xs font-semibold text-[#4338CA]">
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Demo Preview Session</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">Full name</label>
              <input
                type="text"
                readOnly
                value={user?.fullName ?? 'Demo Workspace User'}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#334155] cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">Email address</label>
              <input
                type="email"
                readOnly
                value={user?.email ?? 'demo.preview@noticeproof.local'}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#334155] cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">
                College or institution
              </label>
              <input
                type="text"
                readOnly
                value={user?.institution ?? 'Frontend Preview Environment'}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#334155] cursor-not-allowed"
              />
            </div>
          </div>

          <ErrorState
            title="Profile Editing Awaiting Backend Integration"
            message="Server-side profile updates are disabled during this frontend-only stage so we never falsely claim your account details were saved. Connect GET /api/profile and PATCH /api/profile to enable profile editing."
            endpoint="/api/profile"
          />
        </section>

        {/* Local Appearance Preferences */}
        <section className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-[#E0E7FF] text-[#4F46E5] flex items-center justify-center">
                <Sliders className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#1E293B]">
                  Light Appearance &amp; Layout Preferences
                </h3>
                <p className="text-xs text-[#64748B]">
                  Non-sensitive UI preferences stored locally in your browser.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetAppearance}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#334155] hover:bg-[#F1F5F9] transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Defaults</span>
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            <div className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <label htmlFor={densityId} className="text-sm font-medium text-[#1E293B] block">
                  Compact workspace spacing
                </label>
                <p className="text-xs text-[#64748B]">
                  Slightly reduces vertical padding inside main content pages.
                </p>
              </div>
              <input
                id={densityId}
                type="checkbox"
                checked={preferences.compactDensity}
                onChange={(e) =>
                  handleToggle('compactDensity', e.target.checked, 'Compact spacing')
                }
                className="h-4 w-4 rounded border-slate-300 text-[#6366F1] focus:ring-[#6366F1]"
              />
            </div>

            <div className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <label htmlFor={motionId} className="text-sm font-medium text-[#1E293B] block">
                  Reduce background &amp; UI motion
                </label>
                <p className="text-xs text-[#64748B]">
                  Pauses continuous background particle drift and decorative CSS motion.
                </p>
              </div>
              <input
                id={motionId}
                type="checkbox"
                checked={preferences.reduceMotion}
                onChange={(e) =>
                  handleToggle('reduceMotion', e.target.checked, 'Reduced motion')
                }
                className="h-4 w-4 rounded border-slate-300 text-[#6366F1] focus:ring-[#6366F1]"
              />
            </div>

            <div className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <label htmlFor={sidebarId} className="text-sm font-medium text-[#1E293B] block">
                  Collapse desktop sidebar by default
                </label>
                <p className="text-xs text-[#64748B]">
                  Starts desktop sessions in icon-only sidebar mode.
                </p>
              </div>
              <input
                id={sidebarId}
                type="checkbox"
                checked={preferences.sidebarDefaultCollapsed}
                onChange={(e) =>
                  handleToggle(
                    'sidebarDefaultCollapsed',
                    e.target.checked,
                    'Default collapsed sidebar'
                  )
                }
                className="h-4 w-4 rounded border-slate-300 text-[#6366F1] focus:ring-[#6366F1]"
              />
            </div>
          </div>
        </section>

        {/* Local Notification Preferences */}
        <section className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-[#DBEAFE] text-blue-700 flex items-center justify-center">
              <Bell className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#1E293B]">Notification Preferences</h3>
              <p className="text-xs text-[#64748B]">
                Local preference flags ready for future alert synchronization.
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            <div className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <label
                  htmlFor={notifChecklistId}
                  className="text-sm font-medium text-[#1E293B] block"
                >
                  Verification checklist reminders
                </label>
                <p className="text-xs text-[#64748B]">
                  Show reminder cues to review the 10-step checklist before applying.
                </p>
              </div>
              <input
                id={notifChecklistId}
                type="checkbox"
                checked={preferences.notifyChecklistReminders}
                onChange={(e) =>
                  handleToggle(
                    'notifyChecklistReminders',
                    e.target.checked,
                    'Checklist reminders'
                  )
                }
                className="h-4 w-4 rounded border-slate-300 text-[#6366F1] focus:ring-[#6366F1]"
              />
            </div>

            <div className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <label
                  htmlFor={notifSafetyId}
                  className="text-sm font-medium text-[#1E293B] block"
                >
                  Cyber safety advisories
                </label>
                <p className="text-xs text-[#64748B]">
                  Opt into future student scam advisory alerts once backend alerts launch.
                </p>
              </div>
              <input
                id={notifSafetyId}
                type="checkbox"
                checked={preferences.notifySafetyAdvisories}
                onChange={(e) =>
                  handleToggle('notifySafetyAdvisories', e.target.checked, 'Safety advisories')
                }
                className="h-4 w-4 rounded border-slate-300 text-[#6366F1] focus:ring-[#6366F1]"
              />
            </div>
          </div>
        </section>

        {/* Privacy & Account Management */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-[#CCFBF1] text-teal-700 flex items-center justify-center">
                <Shield className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#1E293B]">Privacy Information</h3>
            </div>
            <p className="text-sm text-[#334155] leading-relaxed">
              NoticeProof never stores passwords or sensitive personal documents in browser storage.
              Uploaded screenshots and PDFs remain strictly local in memory during this
              frontend-only stage.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-[#FCE7F3] text-pink-700 flex items-center justify-center">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-[#1E293B]">Account Management</h3>
              </div>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                Password changes and account deletion will become available once backend
                authentication is connected.
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700 hover:bg-rose-100 transition-colors whitespace-nowrap"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Logout of Demo Workspace</span>
            </button>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
