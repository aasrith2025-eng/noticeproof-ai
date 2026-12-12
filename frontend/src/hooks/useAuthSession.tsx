import { createContext, useContext, useState, type ReactNode } from 'react';
import type { UserProfile } from '../types';

/**
 * Frontend Demo Session Context
 * -----------------------------
 * IMPORTANT: This is frontend-only demo route protection for UI navigation and
 * hackathon preview. It is NOT real authentication security and never stores
 * passwords, tokens, or sensitive credentials in localStorage or sessionStorage.
 */

const DEMO_SESSION_FLAG_KEY = 'noticeproof_demo_workspace_active';

const DEMO_USER_PROFILE: UserProfile = {
  id: 'demo-workspace-preview',
  fullName: 'Demo Workspace User',
  email: 'demo.preview@noticeproof.local',
  institution: 'Frontend Preview Environment',
  role: 'student',
  avatarInitials: 'DW',
  isDemoUser: true,
};

interface AuthSessionContextValue {
  isDemoAuthenticated: boolean;
  user: UserProfile | null;
  enterDemoWorkspace: () => void;
  logoutDemoWorkspace: () => void;
}

const AuthSessionContext = createContext<AuthSessionContextValue | null>(null);

export function AuthSessionProvider({ children }: { children: ReactNode }) {
  const [isDemoAuthenticated, setIsDemoAuthenticated] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(DEMO_SESSION_FLAG_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const enterDemoWorkspace = () => {
    try {
      window.sessionStorage.setItem(DEMO_SESSION_FLAG_KEY, 'true');
    } catch {
      // Safe fallback in memory
    }
    setIsDemoAuthenticated(true);
  };

  const logoutDemoWorkspace = () => {
    try {
      window.sessionStorage.removeItem(DEMO_SESSION_FLAG_KEY);
    } catch {
      // Safe fallback in memory
    }
    setIsDemoAuthenticated(false);
  };

  return (
    <AuthSessionContext.Provider
      value={{
        isDemoAuthenticated,
        user: isDemoAuthenticated ? DEMO_USER_PROFILE : null,
        enterDemoWorkspace,
        logoutDemoWorkspace,
      }}
    >
      {children}
    </AuthSessionContext.Provider>
  );
}

export function useAuthSession(): AuthSessionContextValue {
  const ctx = useContext(AuthSessionContext);
  if (!ctx) {
    throw new Error('useAuthSession must be used within AuthSessionProvider');
  }
  return ctx;
}
