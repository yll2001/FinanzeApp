import { useRouter } from 'expo-router';
import { Amount, Group, PageTitle, Row, Verdict } from '@/components/blocks';
import { FooterActions, Screen, TopBar } from '@/components/layout';
import { useCalcContext } from '@/hooks/use-calc-context';
import { useI18n } from '@/hooks/use-i18n';
import { useNewOrder } from '@/hooks/use-new-order';
import { useVerdict } from '@/hooks/use-verdict';
import { useAppStore } from '@/store/app-store';
import type { QuickInput } from '@/types';
import { calcQuick } from '@/utils/calc';
import { uid } from '@/utils/id';

/** Pesë numra, një përgjigje. */
export function QuickScreen() {
  const { t, tr, f, hours } = useI18n();
  const router = useRouter();
  const newOrder = useNewOrder();
  const verdict = useVerdict();
  const { quick: q, updateQuick, employees } = useAppStore();
  const calc = calcQuick(q, useCalcContext());

  const row = (key: 'h' | 'wage' | 'mat' | 'km' | 'gut', label: 'v2.hours' | 'v2.wage' | 'v2.mat' | 'v2.km' | 'v2.yourPrice', text: string, step: number) => (
    <Row title={t(label)} control={<Amount name={tr(label)} value={q[key]} text={text} step={step} onChange={(v) => updateQuick({ [key]: v } as Partial<QuickInput>)} />} />
  );
  const take = () => {
    const worker = employees.find((e) => e.role !== 'azubi');
    newOrder({
      gut: q.gut, km: q.km, priceMode: 'price', target: q.gut,
      materials: q.mat ? [{ id: uid(), k: '', name: tr('v2.mat'), q: 1, unit: 'pausch', p: q.mat, v: calc.wastePct }] : [],
      team: worker ? [{ emp: worker.id, hw: q.h, ht: 0, calc: { w: 1, d: 5, h: 8 } }] : [],
    });
  };
  return (
    <Screen
      header={<TopBar onBack={() => router.back()} title={t('v2.quick')} />}
      footer={<FooterActions primary={{ label: t('v2.take'), iconEnd: 'next', onPress: take }} />}>
      <PageTitle title={t('v2.quick')} lead={tr('v2.quickLead')} />
      <Verdict label={t('v2.profit')} value={f.eur(calc.profit)} sentence={verdict.sentence(calc)} health={calc.health} />
      <Group title={t('v2.numbers')}>
        {row('gut', 'v2.yourPrice', f.eur0(q.gut), 50)}
        {row('h', 'v2.hours', hours(q.h), 1)}
        {row('wage', 'v2.wage', f.eur0(q.wage), 1)}
        {row('mat', 'v2.mat', f.eur0(q.mat), 25)}
        {row('km', 'v2.km', `${f.num(q.km)} km`, 10)}
      </Group>
      <Group>
        <Row title={t('v2.should')} value={f.eur0(calc.recommended)} />
      </Group>
    </Screen>
  );
}
