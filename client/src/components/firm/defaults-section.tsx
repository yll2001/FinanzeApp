import { Columns, Info, NumberField, Section, Segmented, Stepper, Surface, Toggle, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';
import type { Fuel, InvoiceLang } from '@/types';

/** Vlerat që merr çdo punë e re. */
export function DefaultsSection() {
  const { t, tr } = useI18n();
  const s = useAppStore((state) => state.settings);
  const update = useAppStore((state) => state.updateSettings);
  return (
    <Section title={t('firm.defaults')}>
      <Surface style={{ gap: 14 }}>
        <Segmented<Fuel>
          label={t('firm.vehicle')}
          value={s.fuel}
          options={[{ value: 'diesel', label: t('veh.diesel') }, { value: 'benzin', label: t('veh.benzin') }]}
          onChange={(fuel) => update({ fuel })}
        />
        <Columns>
          <NumberField label={t('veh.dieselPrice')} value={s.diesel} onChange={(diesel) => update({ diesel })} />
          <NumberField label={t('veh.benzinPrice')} value={s.benzin} onChange={(benzin) => update({ benzin })} />
        </Columns>
        <Stepper label={t('veh.cons')} step={0.5} value={s.cons} onChange={(cons) => update({ cons })} />
        <Stepper label={t('veh.wear')} step={0.05} value={s.wear} onChange={(wear) => update({ wear })} info={<Info tip="veh.wearTip" />} />
        <Stepper label={t('o.risk')} value={s.risk} onChange={(risk) => update({ risk })} info={<Info term="risk" />} />
        <Stepper label={t('o.profit')} value={s.profit} onChange={(profit) => update({ profit })} />
        <Stepper label={t('firm.due')} value={s.due} onChange={(due) => update({ due })} />
        <Segmented<InvoiceLang>
          label={t('firm.invLang')}
          value={s.invLang}
          options={[{ value: 'de', label: 'Deutsch' }, { value: 'en', label: 'English' }]}
          onChange={(invLang) => update({ invLang })}
        />
        <Txt variant="note" text={tr('firm.invLangHint')} />
        <Toggle label={t('firm.names')} value={s.names} onChange={(names) => update({ names })} />
      </Surface>
    </Section>
  );
}
