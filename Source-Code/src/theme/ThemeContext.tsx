import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { getStoredJson, setStoredJson } from '@/services/storage';
import {
  TEXT_SCALE_FACTORS,
  THEMES,
  type TextSizeScale,
  type ThemeMode,
  type ThemePalette,
} from '@/theme/tokens';

const THEME_STORAGE_KEY = 'gramvia_theme_prefs_v1';

interface StoredThemePrefs {
  mode: ThemeMode;
  textSize: TextSizeScale;
  followSystem?: boolean;
}

interface ThemeContextValue {
  themeMode: ThemeMode;
  textSize: TextSizeScale;
  fontScale: number;
  colors: ThemePalette;
  isHighContrast: boolean;
  setThemeMode: (mode: ThemeMode) => void;
  setTextSize: (size: TextSizeScale) => void;
  scaleFont: (baseSize: number) => number;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>(
    systemScheme === 'dark' ? 'dark' : 'light',
  );
  const [textSize, setTextSizeState] = useState<TextSizeScale>('normal');
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    getStoredJson<StoredThemePrefs>(THEME_STORAGE_KEY).then((prefs) => {
      if (!active) return;
      if (prefs) {
        if (prefs.mode && THEMES[prefs.mode]) {
          setThemeModeState(prefs.mode);
        }
        if (prefs.textSize && TEXT_SCALE_FACTORS[prefs.textSize]) {
          setTextSizeState(prefs.textSize);
        }
      }
      setHasLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const persistPrefs = useCallback((mode: ThemeMode, size: TextSizeScale) => {
    void setStoredJson<StoredThemePrefs>(THEME_STORAGE_KEY, { mode, textSize: size });
  }, []);

  const setThemeMode = useCallback(
    (mode: ThemeMode) => {
      setThemeModeState(mode);
      if (hasLoaded) {
        persistPrefs(mode, textSize);
      } else {
        persistPrefs(mode, textSize);
      }
    },
    [hasLoaded, persistPrefs, textSize],
  );

  const setTextSize = useCallback(
    (size: TextSizeScale) => {
      setTextSizeState(size);
      persistPrefs(themeMode, size);
    },
    [persistPrefs, themeMode],
  );

  const fontScale = TEXT_SCALE_FACTORS[textSize];

  const scaleFont = useCallback(
    (baseSize: number) => Math.round(baseSize * fontScale * 10) / 10,
    [fontScale],
  );

  const value = useMemo<ThemeContextValue>(
    () => ({
      themeMode,
      textSize,
      fontScale,
      colors: THEMES[themeMode],
      isHighContrast: themeMode === 'high-contrast',
      setThemeMode,
      setTextSize,
      scaleFont,
    }),
    [themeMode, textSize, fontScale, setThemeMode, setTextSize, scaleFont],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useAppTheme must be used inside ThemeProvider');
  }
  return ctx;
}

