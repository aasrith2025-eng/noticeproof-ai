import { useEffect, useRef, useState } from 'react';
import {
  Bell,
  HelpCircle,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  User,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';
import { Modal } from './Modal';
import type { UserProfile } from '../types';

interface HeaderProps {
  pageTitle: string;
  breadcrumbs: BreadcrumbItem[];
  sidebarCollapsed: boolean;
  onToggleSidebarDesktop: () => void;
  onOpenMobileDrawer: () => void;
  user: UserProfile | null;
  onLogout: () => void;
}

export function Header({
  pageTitle,
  breadcrumbs,
  sidebarCollapsed,
  onToggleSidebarDesktop,
  onOpenMobileDrawer,
  user,
  onLogout,
}: HeaderProps) {
  const navigate = useNavigate();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setNotificationsOpen(false);
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Left: Sidebar Toggle + Page Title + Breadcrumbs */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={onOpenMobileDrawer}
            aria-label="Open navigation drawer"
            className="lg:hidden rounded-xl p-2 text-[#334155] hover:bg-[#F1F5F9] transition-colors focus-visible:outline-2 focus-visible:outline-[#6366F1]"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Desktop Collapse Trigger */}
          <button
            type="button"
            onClick={onToggleSidebarDesktop}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden lg:inline-flex rounded-xl p-2 text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9] transition-colors focus-visible:outline-2 focus-visible:outline-[#6366F1]"
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-5 w-5" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-semibold text-[#1E293B] truncate leading-tight">
              {pageTitle}
            </h1>
            <div className="hidden sm:block mt-0.5">
              <Breadcrumbs items={breadcrumbs} />
            </div>
          </div>
        </div>

        {/* Right: Help, Notifications, Profile Dropdown */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Help Button */}
          <button
            type="button"
            onClick={() => setHelpOpen(true)}
            aria-label="Workspace information and help"
            className="rounded-xl p-2 text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9] transition-colors focus-visible:outline-2 focus-visible:outline-[#6366F1]"
          >
            <HelpCircle className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Notifications Popover */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setNotificationsOpen((prev) => !prev);
                setProfileMenuOpen(false);
              }}
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
              className="rounded-xl p-2 text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9] transition-colors focus-visible:outline-2 focus-visible:outline-[#6366F1]"
            >
              <Bell className="h-5 w-5" aria-hidden="true" />
            </button>

            {notificationsOpen && (
              <div
                role="region"
                aria-label="Notifications panel"
                className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-900/10"
              >
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                  <h2 className="text-sm font-semibold text-[#1E293B]">Notifications</h2>
                  <span className="text-xs text-[#64748B] np-tabular">0 unread</span>
                </div>
                <div className="py-6 text-center">
                  <div className="mx-auto h-10 w-10 rounded-xl bg-[#F1F5F9] text-[#64748B] flex items-center justify-center mb-2.5">
                    <Bell className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-[#1E293B]">No notifications yet</p>
                  <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                    Alerts for completed scans and safety advisories will appear here once backend
                    notifications are connected.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Dropdown */}
          <div ref={profileRef} className="relative ml-1">
            <button
              type="button"
              onClick={() => {
                setProfileMenuOpen((prev) => !prev);
                setNotificationsOpen(false);
              }}
              aria-expanded={profileMenuOpen}
              aria-label="Account menu"
              className="flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-[#F8FAFC] pl-1.5 pr-2.5 py-1 hover:bg-[#F1F5F9] transition-colors focus-visible:outline-2 focus-visible:outline-[#6366F1]"
            >
              <span className="h-7 w-7 rounded-lg bg-[#6366F1] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                {user?.avatarInitials ?? 'DW'}
              </span>
              <span className="hidden md:block text-left min-w-0 max-w-[140px]">
                <span className="block text-xs font-semibold text-[#1E293B] truncate">
                  {user?.fullName ?? 'Demo Workspace'}
                </span>
              </span>
            </button>

            {profileMenuOpen && (
              <div
                role="menu"
                aria-label="User profile options"
                className="absolute right-0 mt-2 w-60 rounded-2xl border border-slate-200 bg-white py-2 shadow-xl shadow-slate-900/10"
              >
                <div className="px-4 py-2.5 border-b border-slate-100">
                  <p className="text-sm font-semibold text-[#1E293B] truncate">
                    {user?.fullName ?? 'Demo Workspace User'}
                  </p>
                  <p className="text-xs text-[#64748B] truncate">
                    {user?.email ?? 'demo.preview@noticeproof.local'}
                  </p>
                </div>

                <div className="py-1">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      navigate('/settings');
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-[#334155] hover:bg-[#F8FAFC] hover:text-[#1E293B] transition-colors"
                  >
                    <User className="h-4 w-4 text-[#6366F1]" aria-hidden="true" />
                    <span>Profile</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      navigate('/settings');
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-[#334155] hover:bg-[#F8FAFC] hover:text-[#1E293B] transition-colors"
                  >
                    <Settings className="h-4 w-4 text-[#6366F1]" aria-hidden="true" />
                    <span>Settings</span>
                  </button>
                </div>

                <div className="pt-1 border-t border-slate-100">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-rose-700 hover:bg-rose-50 transition-colors"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <Modal
        isOpen={helpOpen}
        onClose={() => setHelpOpen(false)}
        title="About NoticeProof Demo Workspace"
        description="Frontend architecture & verification guidance"
        footer={
          <button
            type="button"
            onClick={() => setHelpOpen(false)}
            className="rounded-xl bg-[#6366F1] px-4 py-2 text-sm font-medium text-white hover:bg-[#4F46E5] transition-colors"
          >
            Got it
          </button>
        }
      >
        <div className="space-y-3 text-sm text-[#334155] leading-relaxed">
          <p>
            <strong>NoticeProof</strong> helps college students, fresh graduates, and jobseekers
            review suspicious internship, scholarship, job, and training offers before applying or
            making payments.
          </p>
          <p>
            You are currently viewing the <strong>frontend-only prototype</strong>. Backend AI
            analysis, authentication, and history storage are intentionally disconnected and prepared
            for upcoming REST API integration.
          </p>
          <p className="text-xs text-[#64748B]">
            Disclaimer: NoticeProof provides risk assessment and verification guidance. It does not
            guarantee the authenticity of an opportunity.
          </p>
        </div>
      </Modal>
    </>
  );
}
