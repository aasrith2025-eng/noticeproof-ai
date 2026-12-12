import { useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import type { BreadcrumbItem } from '../components/Breadcrumbs';
import { Header } from '../components/Header';
import { Sidebar } from '../components/Sidebar';
import { useAuthSession } from '../hooks/useAuthSession';
import { usePreferences } from '../hooks/usePreferences';
import { useToast } from '../hooks/useToast';

interface MainLayoutProps {
  pageTitle: string;
  breadcrumbs: BreadcrumbItem[];
  children: ReactNode;
}

export function MainLayout({ pageTitle, breadcrumbs, children }: MainLayoutProps) {
  const navigate = useNavigate();
  const { user, logoutDemoWorkspace } = useAuthSession();
  const { preferences } = usePreferences();
  const { showToast } = useToast();

  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(
    preferences.sidebarDefaultCollapsed
  );
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const handleLogout = () => {
    logoutDemoWorkspace();
    showToast({
      title: 'Signed out of Demo Workspace',
      description: 'Session preview cleared. Returned to Sign In.',
      variant: 'info',
    });
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-[#334155] flex">
      <Sidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onLogout={handleLogout}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <Header
          pageTitle={pageTitle}
          breadcrumbs={breadcrumbs}
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebarDesktop={() => setSidebarCollapsed((prev) => !prev)}
          onOpenMobileDrawer={() => setMobileOpen(true)}
          user={user}
          onLogout={handleLogout}
        />

        <main
          className={`flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 ${
            preferences.compactDensity ? 'py-5' : 'py-6 sm:py-8'
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
