import type { Branch } from '@/types';
import type { Kit } from './kit';

export type ThemeMode = 'light' | 'dark';
export type Accent = 'cobalt' | 'coral' | 'teal' | 'violet';
export type AccentChoice = Accent | 'auto';

export const ACCENTS: Accent[] = ['cobalt', 'coral', 'teal', 'violet'];

/** Ngjyra që tregohet te zgjedhësi. */
export const SWATCH: Record<Accent, string> = { cobalt: '#1f5eff', coral: '#e64a25', teal: '#009682', violet: '#7343f5' };

/** Ngjyra bazë për çdo platformë; prej saj dalin të gjitha tonet. */
export const SEEDS: Record<Kit, Record<Accent, string>> = {
  ios: { cobalt: '#1f5eff', coral: '#d8401c', teal: '#00806f', violet: '#6d3df0' },
  android: { cobalt: '#1f5eff', coral: '#f0522d', teal: '#00a08a', violet: '#7a4dff' },
};

/** Me „Sipas degës“ çdo degë ka ngjyrën e vet. */
export const BRANCH_ACCENT: Record<Branch, Accent> = { hw: 'cobalt', gastro: 'coral', clean: 'teal', free: 'violet' };
