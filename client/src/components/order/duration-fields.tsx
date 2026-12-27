import { Columns, NumberField } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import type { Duration } from '@/types';
import { round2 } from '@/utils/number';

export const durationHours = (d: Duration) => round2(d.w * d.d * d.h);

/** Javë × ditë në javë × orë në ditë. */
export function DurationFields({ value, onChange }: { value: Duration; onChange: (value: Duration) => void }) {
  const { t } = useI18n();
  return (
    <Columns>
      <NumberField label={t('t2.weeks')} value={value.w} onChange={(w) => onChange({ ...value, w })} />
      <NumberField label={t('t2.days')} value={value.d} onChange={(d) => onChange({ ...value, d })} />
      <NumberField label={t('t2.hpd')} value={value.h} onChange={(h) => onChange({ ...value, h })} />
    </Columns>
  );
}
