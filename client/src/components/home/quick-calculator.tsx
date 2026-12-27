import { StyleSheet, View } from 'react-native';
import { Button, Collapsible, Columns, Hero, NumberField, Segmented, StackedBar, Stat, Txt } from '@/components/ui';
import { BRANCHES } from '@/constants/catalog';
import { newEmployee } from '@/data/defaults';
import { useCalcContext } from '@/hooks/use-calc-context';
import { useI18n } from '@/hooks/use-i18n';
import { useNewOrder } from '@/hooks/use-new-order';
import { useAppStore } from '@/store/app-store';
import { useColors } from '@/theme';
import type { TKey } from '@/i18n/languages';
import { calcQuick, type QuickCalc } from '@/utils/calc';
import { uid } from '@/utils/id';
import { BrandTitle } from './brand-title';

const RESULT_TEXT = { ok: 'gut.ok', low: 'gut.low', loss: 'gut.loss' } as const satisfies Record<string, TKey>;

function QuickResult({ calc }: { calc: QuickCalc }) {
  const { t, tr, f } = useI18n();
  const c = useColors();
  const color = { ok: c.ok, low: c.low, loss: c.bad }[calc.health];
  const hidden: [TKey, number][] = [
    ['qc.hiddenL', calc.surcharge], ['qc.ovhL', calc.overhead], ['qc.wasteL', calc.waste], ['qc.driveL', calc.drive], ['qc.riskL', calc.risk],
  ];
  return (
    <>
      <View>
        <Txt variant="label" text={t(calc.profit < 0 ? 'k.loss' : 'p2.profit')} />
        <Txt variant="price" text={f.eur(calc.profit)} color={color} />
        <Txt variant="note" text={tr(RESULT_TEXT[calc.health], { x: f.eur(Math.abs(calc.profit)), m: f.pct(calc.margin) })} />
      </View>
      <StackedBar
        label={`${tr('o.visible')}, ${tr('o.hidden')}, ${tr('p2.profit')}`}
        parts={[
          { value: calc.self - calc.hidden, color: c.costVisible },
          { value: calc.hidden, color: c.costHidden },
          { value: Math.max(0, calc.profit), color: c.ok },
        ]}
      />
      <Columns>
        <Stat label={t('qc.cost')} value={f.eur(calc.self)} />
        <Stat label={t('qc.rec')} value={f.eur(calc.recommended)} color={c.ok} />
      </Columns>
      <Collapsible title={t('k.hidden')} value={f.eur(calc.hidden)}>
        {hidden.map(([key, value]) => (
          <View key={key} style={styles.line}>
            <Txt variant="note" text={t(key)} style={styles.grow} />
            <Txt variant="label" text={f.eur(value)} />
          </View>
        ))}
      </Collapsible>
    </>
  );
}

/** Pesë numra → a mjafton çmimi? Prej këtu mund të krijohet një punë e vërtetë. */
export function QuickCalculator() {
  const { t, tr } = useI18n();
  const c = useColors();
  const q = useAppStore((s) => s.quick);
  const update = useAppStore((s) => s.updateQuick);
  const employees = useAppStore((s) => s.employees);
  const newOrder = useNewOrder();
  const calc = calcQuick(q, useCalcContext());

  const takeAsOrder = () => {
    let worker = employees.find((e) => e.role !== 'azubi');
    if (!worker) {
      worker = { ...newEmployee('geselle'), name: tr('qc.defEmp'), wage: q.wage, lnk: calc.factor };
      useAppStore.setState({ employees: [...employees, worker] });
    }
    newOrder(
      {
        branch: q.br, title: tr('qc.title'), gut: q.gut, km: q.km,
        ...(q.br !== 'hw' && { trade: '' }),
        materials: q.mat ? [{ id: uid(), k: '', name: tr('qc.matName'), q: 1, unit: 'pausch', p: q.mat, v: calc.wastePct }] : [],
        team: [{ emp: worker.id, hw: q.h, ht: 0, calc: { w: 1, d: 5, h: 8 } }],
      },
      4,
    );
  };

  return (
    <Hero style={styles.hero}>
      <BrandTitle title={t('qc.title')} />
      <Txt variant="note" text={t('qc.lead')} />
      <Segmented value={q.br} options={BRANCHES.map((b) => ({ value: b, label: t(`br.${b}S`) }))} onChange={(br) => update({ br })} />
      <Columns>
        <NumberField label={t('qc.hours')} value={q.h} onChange={(h) => update({ h })} />
        <NumberField label={t('qc.wage')} value={q.wage} onChange={(wage) => update({ wage })} />
      </Columns>
      <Columns>
        <NumberField label={t('qc.mat')} value={q.mat} onChange={(mat) => update({ mat })} />
        <NumberField label={t('qc.km')} value={q.km} onChange={(km) => update({ km })} />
      </Columns>
      <NumberField big label={t('qc.gut')} labelColor={c.accentInk} value={q.gut} onChange={(gut) => update({ gut })} />
      <QuickResult calc={calc} />
      <Button variant="primary" label={t('qc.take')} iconEnd="next" onPress={takeAsOrder} />
    </Hero>
  );
}

const styles = StyleSheet.create({
  hero: { gap: 14 },
  line: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  grow: { flex: 1 },
});
