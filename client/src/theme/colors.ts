import { alpha, chromaOf, mix, tone } from '@/utils/color';
import type { Kit } from './kit';
import { SEEDS, type Accent, type ThemeMode } from './palette';

export interface Colors {
  accent: string;
  onAccent: string;
  /** Ngjyra kryesore si tekst ose ikonë mbi sfond të çelët. */
  accentInk: string;
  accentSoft: string;
  onAccentSoft: string;
  bg: string;
  surface: string;
  surface2: string;
  surface3: string;
  /** Pjesa e zgjedhur te kontrolli me segmente. */
  raised: string;
  field: string;
  secondary: string;
  tertiary: string;
  onTertiary: string;
  text: string;
  muted: string;
  line: string;
  ok: string;
  okSoft: string;
  low: string;
  lowSoft: string;
  bad: string;
  badSoft: string;
  info: string;
  infoSoft: string;
  costVisible: string;
  costHidden: string;
  /** Skaji i ndritshëm i xhamit. */
  rim: string;
  glassTint: string;
  /** Njollat me ngjyra pas xhamit në iOS. */
  glow: [string, string, string, string];
  scrim: string;
}

function iosColors(seed: string, dark: boolean): Colors {
  const pick = (light: string, night: string) => (dark ? night : light);
  return {
    accent: seed,
    onAccent: '#ffffff',
    accentInk: pick(mix(seed, '#00103a', 0.88), mix(seed, '#ffffff', 0.52)),
    accentSoft: alpha(seed, dark ? 0.24 : 0.14),
    onAccentSoft: pick('#15161b', '#f6f7fb'),
    bg: pick('#ffffff', '#0b0d14'),
    surface: pick('rgba(255,255,255,0.5)', 'rgba(255,255,255,0.085)'),
    surface2: pick('rgba(255,255,255,0.62)', 'rgba(255,255,255,0.09)'),
    surface3: pick('rgba(90,90,115,0.13)', 'rgba(255,255,255,0.15)'),
    raised: pick('#ffffff', 'rgba(255,255,255,0.24)'),
    field: pick('rgba(255,255,255,0.72)', 'rgba(0,0,0,0.24)'),
    secondary: pick('rgba(255,255,255,0.6)', 'rgba(255,255,255,0.12)'),
    tertiary: pick('rgba(255,255,255,0.6)', 'rgba(255,255,255,0.12)'),
    onTertiary: pick('#15161b', '#f6f7fb'),
    text: pick('#15161b', '#f6f7fb'),
    muted: pick('#4b4e59', '#bcc1cf'),
    line: pick('rgba(30,30,50,0.15)', 'rgba(255,255,255,0.18)'),
    ok: pick('#08744a', '#41e6a6'),
    okSoft: pick('rgba(10,170,100,0.17)', 'rgba(46,229,157,0.17)'),
    low: pick('#8a5000', '#ffbd5c'),
    lowSoft: pick('rgba(255,170,40,0.26)', 'rgba(255,181,71,0.18)'),
    bad: pick('#c01c40', '#ff7890'),
    badSoft: pick('rgba(235,40,80,0.15)', 'rgba(255,77,109,0.2)'),
    info: pick('#2449bf', '#a5c0ff'),
    infoSoft: pick('rgba(60,110,255,0.15)', 'rgba(76,125,255,0.24)'),
    costVisible: pick('#7d869c', '#8d98b3'),
    costHidden: pick('#c4530b', '#ff9a55'),
    rim: pick('rgba(255,255,255,0.9)', 'rgba(255,255,255,0.18)'),
    glassTint: pick('rgba(255,255,255,0.72)', 'rgba(58,63,84,0.62)'),
    glow: [alpha(seed, dark ? 0.42 : 0.3), 'rgba(255,196,60,0.3)', 'rgba(60,205,235,0.28)', alpha(seed, dark ? 0.34 : 0.24)],
    scrim: 'rgba(10,12,24,0.32)',
  };
}

/** Tonet Material 3: gjithçka del nga ngjyra bazë, siç bën Android vetë. */
function androidColors(seed: string, accent: Accent, dark: boolean): Colors {
  const pick = (light: [number, number], night: [number, number]) => tone(seed, ...(dark ? night : light));
  const either = (light: string, night: string) => (dark ? night : light);
  const main = pick([0.5, Math.min(chromaOf(seed), 0.21)], [0.83, 0.105]);
  const accentColor = accent === 'coral' ? either('#c2410c', '#ffb59b') : main;
  return {
    accent: accentColor,
    onAccent: dark ? tone(seed, 0.24, 0.06) : '#ffffff',
    accentInk: accentColor,
    accentSoft: pick([0.925, 0.045], [0.39, 0.085]),
    onAccentSoft: pick([0.3, 0.08], [0.93, 0.055]),
    bg: dark ? tone(seed, 0.175, 0.01) : '#ffffff',
    surface: pick([0.973, 0.009], [0.222, 0.013]),
    surface2: pick([0.952, 0.014], [0.265, 0.015]),
    surface3: pick([0.928, 0.019], [0.31, 0.018]),
    raised: accentColor,
    field: pick([0.945, 0.016], [0.275, 0.016]),
    secondary: pick([0.9, 0.035], [0.36, 0.035]),
    tertiary: either('#ffe08a', '#574400'),
    onTertiary: either('#3d2e00', '#ffe8a8'),
    text: pick([0.22, 0.012], [0.92, 0.01]),
    muted: pick([0.41, 0.025], [0.81, 0.02]),
    line: pick([0.78, 0.025], [0.43, 0.02]),
    ok: either('#176b43', '#7fdca8'),
    okSoft: either('#c9f0d6', '#1d4a32'),
    low: either('#7a4d00', '#ffca7a'),
    lowSoft: either('#ffe6bd', '#4d3710'),
    bad: either('#b3261e', '#ffb4ab'),
    badSoft: either('#ffdad6', '#601410'),
    info: either('#2a4a9c', '#b9cbff'),
    infoSoft: either('#dbe3ff', '#2c3f73'),
    costVisible: either('#79808f', '#9aa2b3'),
    costHidden: either('#b9510f', '#ffa36a'),
    rim: 'transparent',
    glassTint: 'transparent',
    glow: ['transparent', 'transparent', 'transparent', 'transparent'],
    scrim: 'rgba(0,0,0,0.36)',
  };
}

export function createColors(kit: Kit, accent: Accent, mode: ThemeMode): Colors {
  const seed = SEEDS[kit][accent];
  return kit === 'ios' ? iosColors(seed, mode === 'dark') : androidColors(seed, accent, mode === 'dark');
}

/** Karta kryesore në Android ka sfond me ngjyrë, prandaj edhe teksti brenda saj ndryshon. */
export function heroColors(c: Colors): Colors {
  return {
    ...c,
    text: c.onAccentSoft,
    muted: mix(c.onAccentSoft, c.accentSoft, 0.86),
    surface2: mix(c.accentSoft, c.bg, 0.5),
    surface3: mix(c.accentSoft, c.bg, 0.3),
    field: mix(c.accentSoft, c.bg, 0.25),
  };
}
