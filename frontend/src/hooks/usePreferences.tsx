import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { AppearancePreferences } from '../types';

const PREFERENCES_STORAGE_KEY = 'noticeproof_ui_preferences_v1';

const DEFAULT_PREFERENCES: AppearancePreferences = {
  compactDensity: false,
  reduceMotion: false,
  sidebarDefaultCollapsed: false,
  notifyChecklistReminders: true,
  notifySafetyAdvisories: true,
};

interface PreferencesContextValue {
  preferences: AppearancePreferences;
  updatePreference: <K extends keyof AppearancePreferences>(
    key: K,
    value: AppearancePreferences[K]
  ) => void;
  resetPreferences: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function loadStoredPreferences(): AppearancePreferences {
  try {
    const raw = window.localStorage.getItem(PREFERENCES_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<AppearancePreferences>;
    return {
      compactDensity: Boolean(parsed.compactDensity),
      reduceMotion: Boolean(parsed.reduceMotion),
      sidebarDefaultCollapsed: Boolean(parsed.sidebarDefaultCollapsed),
      notifyChecklistReminders:
        parsed.notifyChecklistReminders !== undefined ? Boolean(parsed.notifyChecklistReminders) : true,
      notifySafetyAdvisories:
        parsed.notifySafetyAdvisories !== undefined ? Boolean(parsed.notifySafetyAdvisories) : true,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<AppearancePreferences>(() => loadStoredPreferences());

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore storage quota errors in restricted environments
    }

    if (preferences.reduceMotion) {
      document.documentElement.classList.add('reduce-motion');
    } else {
      document.documentElement.classList.remove('reduce-motion');
    }
  }, [preferences]);

  const updatePreference = <K extends keyof AppearancePreferences>(
    key: K,
    value: AppearancePreferences[K]
  ) => {
    setPreferences((prev) => ({ ...prev, [key]: value }));
  };

  const resetPreferences = () => {
    setPreferences(DEFAULT_PREFERENCES);
  };

  return (
    <PreferencesContext.Provider value={{ preferences, updatePreference, resetPreferences }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within PreferencesProvider');
  }
  return ctx;
}
