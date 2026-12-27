import { Columns, NumberField, Select, Txt } from '@/components/ui';
import { UNITS } from '@/constants/catalog';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import type { Unit } from '@/types';
import { LineRow } from './line-row';

export function useUnitOptions() {
  const { unit } = useI18n();
  return UNITS.map((u) => ({ value: u, label: unit(u) }));
}

export function MaterialRows() {
  const { t, tr, f, itemName } = useI18n();
  const { order, calc, setRow, removeRow } = useOrder();
  const units = useUnitOptions();
  const isGastro = order.branch === 'gastro';
  const perGuest = isGastro && order.gx.perGuest;
  return order.materials.map((m) => (
    <LineRow
      key={m.id}
      name={itemName(m)}
      onName={(name) => setRow('materials', m.id, { name })}
      onRemove={() => removeRow('materials', m.id)}
      amount={f.eur(m.q * m.p * (1 + m.v / 100) * calc.multiplier)}
      footer={m.v > 0 && <Txt variant="note" text={tr('o.inclWaste', { v: f.num(m.v) })} />}>
      <Columns>
        <NumberField label={t(perGuest ? 'ga.qtyG' : 'o.qty')} value={m.q} onChange={(q) => setRow('materials', m.id, { q })} />
        <Select<Unit> label={t('o.unit')} value={m.unit} options={units} onChange={(unit) => setRow('materials', m.id, { unit })} />
      </Columns>
      <Columns>
        <NumberField label={t('o.unitPrice')} value={m.p} onChange={(p) => setRow('materials', m.id, { p })} />
        <NumberField label={t(isGastro ? 'ga.spoil' : 'o.waste')} value={m.v} onChange={(v) => setRow('materials', m.id, { v })} />
      </Columns>
    </LineRow>
  ));
}
