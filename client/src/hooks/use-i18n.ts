import { useMemo } from 'react';
import { languageInfo, type Lang, type TKey } from '@/i18n/languages';
import { translate, translateBilingual, type Bilingual, type Vars } from '@/i18n/translate';
import { useAppStore } from '@/store/app-store';
import { usePrefsStore } from '@/store/prefs-store';
import type { Unit } from '@/types';
import type { Message, MessageValue } from '@/utils/calc';
import { formatterFor, type Formatter } from '@/utils/format';

export interface I18n {
  lang: Lang;
  rtl: boolean;
  /** Etiketë me gjermanishten në kllapa: „Rruga (Straße)“. Rregulli bazë për çdo tekst dhe fushë. */
  t: (key: TKey, vars?: Vars) => Bilingual;
  /** Vetëm gjuha e aplikacionit: navigimi poshtë, shembujt, të dhënat e ruajtura. */
  tr: (key: TKey, vars?: Vars) => string;
  f: Formatter;
  hours: (x: number) => string;
  unit: (u: Unit) => string;
  /** Emri i një zëri: i shkruar nga përdoruesi, përndryshe nga shablloni. */
  itemName: (row: { name: string | null; k: string }) => string;
  message: (m: Message) => string;
}

export function useI18n(): I18n {
  const lang = usePrefsStore((s) => s.lang);
  const branch = useAppStore((s) => s.company.branch);

  return useMemo(() => {
    const f = formatterFor(lang);
    const tr: I18n['tr'] = (key, vars) => translate(lang, branch, key, vars);
    const itemName: I18n['itemName'] = (row) => row.name ?? (row.k ? tr(row.k as TKey) : '');
    const value = (v: MessageValue): string => {
      switch (v.kind) {
        case 'eur': return f.eur(v.value);
        case 'ratio': return f.pct(v.value);
        case 'share': return f.pct(v.value / 100);
        case 'num': return f.num(v.value);
        case 'text': return v.value || tr('emp.new');
        case 'waste': return `${itemName(v.item) || '–'}: ${f.eur(v.value)}`;
      }
    };
    return {
      lang, rtl: languageInfo(lang).rtl, f, tr, itemName,
      t: (key, vars) => translateBilingual(lang, branch, key, vars),
      hours: (x) => `${f.num(x)} ${tr('unit.h')}`,
      unit: (u) => (u === 'Stk' || u === 'pausch' || u === 'Tag' ? tr(`unit.${u}`) : u),
      message: (m) => tr(m.key, m.vars && Object.fromEntries(Object.entries(m.vars).map(([k, v]) => [k, value(v)]))),
    };
  }, [lang, branch]);
}
