import { Section, Stepper, Surface, Toggle, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';

const GUIDES = [['margin', 1], ['veh', 1], ['vehH', 0.5], ['waste', 1], ['mat', 5], ['cph', 1], ['food', 1]] as const;

/** Vlerat orientuese që ndezin shënimet te puna. */
export function GuidesSection() {
  const { t, tr } = useI18n();
  const guides = useAppStore((s) => s.settings.guides);
  const update = useAppStore((s) => s.updateGuides);
  return (
    <Section title={t('rw.title')}>
      <Surface style={{ gap: 14 }}>
        <Txt variant="note" text={tr('rw.lead')} />
        <Toggle label={t('rw.on')} value={guides.on} onChange={(on) => update({ on })} />
        {guides.on && GUIDES.map(([key, step]) => <Stepper key={key} label={t(`rw.${key}`)} step={step} value={guides[key]} onChange={(v) => update({ [key]: v })} />)}
      </Surface>
    </Section>
  );
}
