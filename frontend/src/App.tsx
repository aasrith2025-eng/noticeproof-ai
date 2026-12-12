import { type ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ToastNotification } from './components/ToastNotification';
import { AuthSessionProvider, useAuthSession } from './hooks/useAuthSession';
import { PreferencesProvider } from './hooks/usePreferences';
import { ToastProvider } from './hooks/useToast';
import { AnalysisHistoryPage } from './pages/AnalysisHistoryPage';
import { AnalysisResultsPage } from './pages/AnalysisResultsPage';
import { CyberSafetyCenterPage } from './pages/CyberSafetyCenterPage';
import { DashboardPage } from './pages/DashboardPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ReportFraudPage } from './pages/ReportFraudPage';
import { ScanOpportunityPage } from './pages/ScanOpportunityPage';
import { SettingsPage } from './pages/SettingsPage';
import { VerifyOpportunityPage } from './pages/VerifyOpportunityPage';

/**
 * Frontend-only demo route guard.
 * Note: This controls client-side UI navigation for the prototype and is NOT
 * real server-side authentication security.
 */
function DemoProtectedRoute({ children }: { children: ReactNode }) {
  const { isDemoAuthenticated } = useAuthSession();
  if (!isDemoAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function PublicAuthRoute({ children }: { children: ReactNode }) {
  const { isDemoAuthenticated } = useAuthSession();
  if (isDemoAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <PreferencesProvider>
      <ToastProvider>
        <AuthSessionProvider>
          <BrowserRouter>
            <Routes>
              {/* Login page MUST be the first page displayed when opened */}
              <Route
                path="/"
                element={
                  <PublicAuthRoute>
                    <LoginPage />
                  </PublicAuthRoute>
                }
              />
              <Route
                path="/login"
                element={
                  <PublicAuthRoute>
                    <LoginPage />
                  </PublicAuthRoute>
                }
              />
              <Route
                path="/register"
                element={
                  <PublicAuthRoute>
                    <RegisterPage />
                  </PublicAuthRoute>
                }
              />
              <Route
                path="/forgot-password"
                element={
                  <PublicAuthRoute>
                    <ForgotPasswordPage />
                  </PublicAuthRoute>
                }
              />

              {/* Demo Workspace Routes */}
              <Route
                path="/dashboard"
                element={
                  <DemoProtectedRoute>
                    <DashboardPage />
                  </DemoProtectedRoute>
                }
              />
              <Route
                path="/scan"
                element={
                  <DemoProtectedRoute>
                    <ScanOpportunityPage />
                  </DemoProtectedRoute>
                }
              />
              <Route
                path="/results"
                element={
                  <DemoProtectedRoute>
                    <AnalysisResultsPage />
                  </DemoProtectedRoute>
                }
              />
              <Route
                path="/history"
                element={
                  <DemoProtectedRoute>
                    <AnalysisHistoryPage />
                  </DemoProtectedRoute>
                }
              />
              <Route
                path="/verify"
                element={
                  <DemoProtectedRoute>
                    <VerifyOpportunityPage />
                  </DemoProtectedRoute>
                }
              />
              <Route
                path="/safety"
                element={
                  <DemoProtectedRoute>
                    <CyberSafetyCenterPage />
                  </DemoProtectedRoute>
                }
              />
              <Route
                path="/report-fraud"
                element={
                  <DemoProtectedRoute>
                    <ReportFraudPage />
                  </DemoProtectedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <DemoProtectedRoute>
                    <SettingsPage />
                  </DemoProtectedRoute>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <ToastNotification />
          </BrowserRouter>
        </AuthSessionProvider>
      </ToastProvider>
    </PreferencesProvider>
  );
}
