import {
  ClipboardCheck,
  Flag,
  History,
  LayoutDashboard,
  LogOut,
  ScanSearch,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { BrandLogo } from '../assets/BrandLogo';

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onLogout: () => void;
}

interface NavItemConfig {
  label: string;
  to: string;
  icon: typeof LayoutDashboard;
}

const WORKSPACE_ITEMS: NavItemConfig[] = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Scan Opportunity', to: '/scan', icon: ScanSearch },
  { label: 'Analysis History', to: '/history', icon: History },
  { label: 'Verify Opportunity', to: '/verify', icon: ClipboardCheck },
];

const RESOURCE_ITEMS: NavItemConfig[] = [
  { label: 'Cyber Safety Center', to: '/safety', icon: ShieldCheck },
  { label: 'Report Fraud', to: '/report-fraud', icon: Flag },
];

export function Sidebar({
  collapsed,
  mobileOpen,
  onCloseMobile,
  onLogout,
}: SidebarProps) {
  const renderNavContent = (isMobileDrawer: boolean) => {
    const isCompact = collapsed && !isMobileDrawer;

    return (
      <div className="flex h-full flex-col bg-white border-r border-slate-200/90">
        {/* Top Logo Header */}
        <div
          className={`flex items-center border-b border-slate-100 h-16 shrink-0 ${
            isCompact ? 'justify-center px-2' : 'justify-between px-4'
          }`}
        >
          <NavLink
            to="/dashboard"
            onClick={isMobileDrawer ? onCloseMobile : undefined}
            aria-label="NoticeProof Dashboard"
            className="focus-visible:outline-2 focus-visible:outline-[#6366F1] rounded-xl"
          >
            <BrandLogo
              size="sm"
              align="left"
              showTagline={!isCompact}
              compact={isCompact}
            />
          </NavLink>

          {isMobileDrawer && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="rounded-xl p-2 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#1E293B] transition-colors focus-visible:outline-2 focus-visible:outline-[#6366F1]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Navigation Groups */}
        <nav aria-label="Workspace navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {/* WORKSPACE */}
          <div>
            {!isCompact && (
              <p className="px-3 mb-2 text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                Workspace
              </p>
            )}
            <ul className="space-y-1">
              {WORKSPACE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={isMobileDrawer ? onCloseMobile : undefined}
                      title={isCompact ? item.label : undefined}
                      className={({ isActive }) =>
                        `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#6366F1] ${
                          isCompact ? 'justify-center' : ''
                        } ${
                          isActive
                            ? 'bg-[#E0E7FF]/70 text-[#1E293B] shadow-2xs'
                            : 'text-[#334155] hover:bg-[#F1F5F9] hover:text-[#1E293B]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            className={`h-[18px] w-[18px] shrink-0 transition-transform duration-150 group-hover:scale-105 ${
                              isActive ? 'text-[#4F46E5]' : 'text-[#6366F1]'
                            }`}
                            aria-hidden="true"
                          />
                          {!isCompact && <span className="truncate">{item.label}</span>}
                        </>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            {!isCompact && (
              <p className="px-3 mb-2 text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                Resources
              </p>
            )}
            <ul className="space-y-1">
              {RESOURCE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={isMobileDrawer ? onCloseMobile : undefined}
                      title={isCompact ? item.label : undefined}
                      className={({ isActive }) =>
                        `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#6366F1] ${
                          isCompact ? 'justify-center' : ''
                        } ${
                          isActive
                            ? 'bg-[#E0E7FF]/70 text-[#1E293B] shadow-2xs'
                            : 'text-[#334155] hover:bg-[#F1F5F9] hover:text-[#1E293B]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            className={`h-[18px] w-[18px] shrink-0 transition-transform duration-150 group-hover:scale-105 ${
                              isActive ? 'text-[#4F46E5]' : 'text-[#6366F1]'
                            }`}
                            aria-hidden="true"
                          />
                          {!isCompact && <span className="truncate">{item.label}</span>}
                        </>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* ACCOUNT */}
          <div>
            {!isCompact && (
              <p className="px-3 mb-2 text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                Account
              </p>
            )}
            <ul className="space-y-1">
              <li>
                <NavLink
                  to="/settings"
                  onClick={isMobileDrawer ? onCloseMobile : undefined}
                  title={isCompact ? 'Settings' : undefined}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#6366F1] ${
                      isCompact ? 'justify-center' : ''
                    } ${
                      isActive
                        ? 'bg-[#E0E7FF]/70 text-[#1E293B] shadow-2xs'
                        : 'text-[#334155] hover:bg-[#F1F5F9] hover:text-[#1E293B]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Settings
                        className={`h-[18px] w-[18px] shrink-0 transition-transform duration-150 group-hover:scale-105 ${
                          isActive ? 'text-[#4F46E5]' : 'text-[#6366F1]'
                        }`}
                        aria-hidden="true"
                      />
                      {!isCompact && <span className="truncate">Settings</span>}
                    </>
                  )}
                </NavLink>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => {
                    if (isMobileDrawer) onCloseMobile();
                    onLogout();
                  }}
                  title={isCompact ? 'Logout' : undefined}
                  className={`w-full group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#334155] hover:bg-rose-50 hover:text-rose-700 transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#6366F1] ${
                    isCompact ? 'justify-center' : ''
                  }`}
                >
                  <LogOut
                    className="h-[18px] w-[18px] shrink-0 text-[#6366F1] group-hover:text-rose-600 transition-colors"
                    aria-hidden="true"
                  />
                  {!isCompact && <span>Logout</span>}
                </button>
              </li>
            </ul>
          </div>
        </nav>

        {/* Bottom Demo Prototype Note */}
        {!isCompact && (
          <div className="p-3 border-t border-slate-100">
            <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 px-3 py-2.5 text-[11px] text-[#64748B] leading-relaxed">
              <span className="font-semibold text-[#334155] block">Demo Preview Route Guard</span>
              Frontend prototype mode active.
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Desktop Static Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-200 ${
          collapsed ? 'w-[76px]' : 'w-[260px]'
        }`}
      >
        <div className="sticky top-0 h-screen">{renderNavContent(false)}</div>
      </aside>

      {/* Mobile Slide-Out Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/35 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-50 w-[272px] max-w-[85vw] h-full shadow-2xl">
            {renderNavContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
