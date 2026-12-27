import { Columns, NumberField } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import { LineRow } from './line-row';

export function MachineRows() {
  const { t, f, itemName } = useI18n();
  const { order, setRow, removeRow } = useOrder();
  return order.machines.map((m) => (
    <LineRow
      key={m.id}
      name={itemName(m)}
      onName={(name) => setRow('machines', m.id, { name })}
      onRemove={() => removeRow('machines', m.id)}
      amount={f.eur(m.h * m.rate)}>
      <Columns>
        <NumberField label={t('o.runH')} value={m.h} onChange={(h) => setRow('machines', m.id, { h })} />
        <NumberField label={t('o.rate')} value={m.rate} onChange={(rate) => setRow('machines', m.id, { rate })} />
      </Columns>
    </LineRow>
  ));
}
