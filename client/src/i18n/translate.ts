import type { Branch } from '@/types';
import { DICTIONARIES, type Lang, type TKey } from './languages';

export type Vars = Record<string, string | number>;

/** Një etiketë dygjuhëshe: „Rruga“ + „Straße“. `tail` është njësia e përbashkët në fund, p.sh. „(€)“. */
export interface Bilingual {
  text: string;
  de?: string;
  tail?: string;
}
export type Label = string | Bilingual;

/** Çelësat pa kllapa: shembuj, të dhëna të ruajtura, njësi, tekste për lexuesin e ekranit dhe shpjegime. */
const WITHOUT_GERMAN = /^(ph|td|dm|tpl|unit|a11y|lang|app)\.|Ph$|^g\..*\.d$|\.ph$|^c\.(privacy|sampleWarn|resetWarn|optional)$/;
const VARS_WITH_GERMAN = new Set<TKey>(['team.year']);
/** Fjalitë më të gjata se kjo mbeten vetëm në gjuhën e përdoruesit. */
const MAX_GERMAN_LENGTH = 62;

const fill = (text: string, vars?: Vars) =>
  vars ? Object.entries(vars).reduce((acc, [k, v]) => acc.split(`{${k}}`).join(String(v)), text) : text;

/** Gastronomia dhe pastrimi përdorin role neutrale (Leitung, Fachkraft, Aushilfe). */
const roleKey = (key: TKey, branch: Branch): TKey =>
  (branch === 'gastro' || branch === 'clean') && /^roleS?\./.test(key) ? (key.replace('role', 'role2') as TKey) : key;

/** Vetëm gjuha e aplikacionit, pa kllapa. */
export function translate(lang: Lang, branch: Branch, key: TKey, vars?: Vars): string {
  const k = roleKey(key, branch);
  return fill(DICTIONARIES[lang][k] ?? DICTIONARIES.de[k] ?? k, vars);
}

const trailingUnit = (s: string) => s.match(/\s*(\([^()]*\)|%|:)$/)?.[0] ?? '';
const flattenParens = (s: string) => s.replace(/\s*\(([^()]*)\)/g, ' – $1');

/** Gjuha e aplikacionit + gjermanishtja në kllapa. */
export function translateBilingual(lang: Lang, branch: Branch, key: TKey, vars?: Vars): Bilingual {
  const text = translate(lang, branch, key, vars);
  if (lang === 'de' || WITHOUT_GERMAN.test(key)) return { text };
  if (vars && !VARS_WITH_GERMAN.has(key)) return { text };
  const raw = DICTIONARIES.de[roleKey(key, branch)];
  if (!raw || raw.length > MAX_GERMAN_LENGTH || /(?<!Nr)[.!…]$/.test(raw)) return { text };
  const german = fill(raw, vars);
  if (german.toLowerCase() === text.toLowerCase()) return { text };
  const unit = trailingUnit(text);
  const germanUnit = trailingUnit(german);
  if (unit && unit.trim() === germanUnit.trim()) {
    return {
      text: text.slice(0, -unit.length),
      de: flattenParens(german.slice(0, -germanUnit.length)),
      tail: unit,
    };
  }
  return { text, de: flattenParens(german) };
}

/** Kllapat e izoluara nga drejtimi i tekstit, që të mos përmbysen në arabisht (Unicode LRI … PDI). */
export const inBrackets = (german: string) => `\u2066(${german})\u2069`;

/** Për vendet që pranojnë vetëm tekst (accessibilityLabel, komponentët nativë). */
export function plain(label: Label): string {
  if (typeof label === 'string') return label;
  return `${label.text}${label.de ? ` ${inBrackets(label.de)}` : ''}${label.tail ?? ''}`;
}
