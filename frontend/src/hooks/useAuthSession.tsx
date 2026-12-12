import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react';
import type { UserProfile } from '../types';

interface AuthSessionContextValue {
  isDemoAuthenticated: boolean;
  user: UserProfile | null;
  token: string | null;
  loginUser: (user: UserProfile, token: string) => void;
  enterDemoWorkspace: () => void;
  logoutDemoWorkspace: () => void;
}

const AuthSessionContext =
  createContext<AuthSessionContextValue | null>(null);

export function AuthSessionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] =
    useState<UserProfile | null>(null);

  const [token, setToken] =
    useState<string | null>(null);

  const loginUser = (
    profile: UserProfile,
    authToken: string
  ) => {
    setUser(profile);
    setToken(authToken);
  };

  const logoutDemoWorkspace = () => {
    setUser(null);
    setToken(null);
  };

  useEffect(() => {
    if (!token) return;

    const timer = window.setTimeout(
      logoutDemoWorkspace,
      60 * 60 * 1000
    );

    return () => window.clearTimeout(timer);
  }, [token]);

  const enterDemoWorkspace = () => {
    setToken(null);

    setUser({
      id: 'demo-workspace-preview',
      fullName: 'Demo Workspace User',
      email: 'demo.preview@noticeproof.local',
      role: 'student',
      avatarInitials: 'DW',
      isDemoUser: true,
    });
  };

  return (
    <AuthSessionContext.Provider
      value={{
        isDemoAuthenticated: Boolean(user),
        user,
        token,
        loginUser,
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
    throw new Error(
      'useAuthSession must be used within AuthSessionProvider'
    );
  }

  return ctx;
}