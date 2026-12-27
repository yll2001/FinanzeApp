import { createContext, use, useMemo, type ReactNode } from 'react';
import { useAppStore } from '@/store/app-store';
import { usePrefsStore } from '@/store/prefs-store';
import { createColors, heroColors, type Colors } from './colors';
import { KIT } from './kit';
import { BRANCH_ACCENT, type ThemeMode } from './palette';

export interface Theme {
  mode: ThemeMode;
  colors: Colors;
}

const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const mode = usePrefsStore((s) => s.mode);
  const choice = usePrefsStore((s) => s.accent);
  const branch = useAppStore((s) => s.company.branch);
  const accent = choice === 'auto' ? BRANCH_ACCENT[branch] : choice;
  const theme = useMemo(() => ({ mode, colors: createColors(KIT, accent, mode) }), [mode, accent]);
  return <ThemeContext value={theme}>{children}</ThemeContext>;
}

/** Ndryshon ngjyrat për gjithçka brenda kartës kryesore në Android. */
export function HeroTheme({ children }: { children: ReactNode }) {
  const theme = useTheme();
  const inner = useMemo(() => ({ ...theme, colors: heroColors(theme.colors) }), [theme]);
  return <ThemeContext value={inner}>{children}</ThemeContext>;
}

export function useTheme(): Theme {
  const theme = use(ThemeContext);
  if (!theme) throw new Error('useTheme duhet të përdoret brenda ThemeProvider');
  return theme;
}

export const useColors = () => useTheme().colors;
