import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { DEFAULT_LANG, type Lang } from '@/i18n/languages';
import type { AccentChoice, ThemeMode } from '@/theme/palette';
import { safeStorage } from './safe-storage';

interface PrefsStore {
  lang: Lang;
  /** Aplikacioni hapet gjithmonë i çelët; i errët bëhet vetëm te Biznesi. */
  mode: ThemeMode;
  accent: AccentChoice;
  setLang: (lang: Lang) => void;
  setMode: (mode: ThemeMode) => void;
  setAccent: (accent: AccentChoice) => void;
}

/** Zgjedhjet e pajisjes: të vetmet që ruhen tani. */
export const usePrefsStore = create<PrefsStore>()(
  persist(
    (set) => ({
      lang: DEFAULT_LANG,
      mode: 'light',
      accent: 'auto',
      setLang: (lang) => set({ lang }),
      setMode: (mode) => set({ mode }),
      setAccent: (accent) => set({ accent }),
    }),
    { name: 'kostenklar-prefs', storage: createJSONStorage(() => safeStorage) },
  ),
);
