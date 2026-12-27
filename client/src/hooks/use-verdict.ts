import type { Tone } from '@/components/ui';
import type { Health } from '@/utils/calc';
import { useI18n } from './use-i18n';

const WORD = { ok: 'v2.good', low: 'v2.small', loss: 'v2.loss' } as const;
const TONE = { ok: 'ok', low: 'low', loss: 'bad' } as const satisfies Record<Health, Tone>;

/** E kthen llogaritjen në fjalë të thjeshta. I njëjti tekst në çdo faqe. */
export function useVerdict() {
  const { tr, f } = useI18n();
  return {
    status: (health: Health) => ({ text: tr(WORD[health]), tone: TONE[health] }),
    sentence: (x: { profit: number; margin: number }) =>
      x.profit < 0 ? tr('v2.loses', { p: f.eur(-x.profit) }) : tr('v2.keeps', { p: f.eur(x.profit), m: f.pct(x.margin) }),
  };
}
