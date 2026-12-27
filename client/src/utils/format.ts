import { type Lang } from '@/i18n/languages';
import { parseIso } from './date';

/** Hermes dhe disa shfletues nuk e njohin shqipen: numrat si në Gjermani, emrat e ditëve me dorë. */
const LOCALE_OVERRIDE: Partial<Record<Lang, string>> = { de: 'de-DE', sq: 'de-DE', en: 'en-GB' };
const DAYS_SQ = ['E diel', 'E hënë', 'E martë', 'E mërkurë', 'E enjte', 'E premte', 'E shtunë'];
const MONTHS_SQ = ['janar', 'shkurt', 'mars', 'prill', 'maj', 'qershor', 'korrik', 'gusht', 'shtator', 'tetor', 'nëntor', 'dhjetor'];

function resolveLocale(lang: Lang): string {
  const wanted = LOCALE_OVERRIDE[lang] ?? lang;
  try {
    const known = Intl.NumberFormat.supportedLocalesOf([wanted]).length > 0;
    return `${known ? wanted : 'de-DE'}-u-nu-latn`;
  } catch {
    return 'de-DE';
  }
}

export interface Formatter {
  eur: (x: number) => string;
  /** Euro pa cent, për listat. */
  eur0: (x: number) => string;
  /** 0,107 → „10,7 %“ */
  pct: (x: number) => string;
  num: (x: number) => string;
  /** Për fushat e shkrimit: pa ndarës mijëshesh. */
  input: (x: number) => string;
  date: (iso: string) => string;
  longDate: (d: Date) => string;
}

function build(locale: string, lang?: Lang): Formatter {
  const nf = (options: Intl.NumberFormatOptions) => new Intl.NumberFormat(locale, options);
  const eur = nf({ style: 'currency', currency: 'EUR' });
  const eur0 = nf({ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const pct = nf({ style: 'percent', maximumFractionDigits: 1 });
  const num = nf({ maximumFractionDigits: 2 });
  const input = nf({ maximumFractionDigits: 2, useGrouping: false });
  const date = new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric' });
  const long = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' });
  return {
    eur: (x) => eur.format(x || 0),
    eur0: (x) => eur0.format(x || 0),
    pct: (x) => pct.format(x || 0),
    num: (x) => num.format(x || 0),
    input: (x) => input.format(x || 0),
    date: (iso) => date.format(parseIso(iso)),
    longDate: (d) => (lang === 'sq' ? `${DAYS_SQ[d.getDay()]}, ${d.getDate()} ${MONTHS_SQ[d.getMonth()]}` : long.format(d)),
  };
}

const cache = new Map<string, Formatter>();

export function formatterFor(lang: Lang): Formatter {
  let f = cache.get(lang);
  if (!f) cache.set(lang, (f = build(resolveLocale(lang), lang)));
  return f;
}

/** Fatura ka gjuhën e vet (de-DE ose en-GB). */
export function formatterForLocale(locale: string): Formatter {
  let f = cache.get(locale);
  if (!f) cache.set(locale, (f = build(locale)));
  return f;
}
