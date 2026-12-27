import { Pressable } from 'react-native';
import { Columns, NumberField, Pill, Select } from '@/components/ui';
import { ToggleControl } from '@/components/ui/toggle-control';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import type { Unit } from '@/types';
import { LineRow } from './line-row';
import { useUnitOptions } from './material-rows';

/** Kostot tipike të zanatit: mund të fiken pa u fshirë. */
export function ExtraRows() {
  const { t, tr, f, itemName } = useI18n();
  const { order, setRow, removeRow } = useOrder();
  const units = useUnitOptions();
  return order.items.map((i) => (
    <LineRow
      key={i.id}
      dimmed={!i.on}
      leading={<ToggleControl value={i.on} onChange={(on) => setRow('items', i.id, { on })} accessibilityLabel={tr('o.include')} />}
      name={itemName(i)}
      onName={(name) => setRow('items', i.id, { name })}
      onRemove={() => removeRow('items', i.id)}
      amount={f.eur(i.on ? i.q * i.p : 0)}
      footer={
        <Pressable accessibilityRole="button" hitSlop={8} onPress={() => setRow('items', i.id, { hidden: !i.hidden })}>
          <Pill label={t(i.hidden ? 'o.forgotten' : 'o.visibleTag')} tone={i.hidden ? 'hidden' : 'neutral'} />
        </Pressable>
      }>
      <Columns>
        <NumberField label={t('o.qty')} value={i.q} onChange={(q) => setRow('items', i.id, { q })} />
        <Select<Unit> label={t('o.unit')} value={i.unit} options={units} onChange={(unit) => setRow('items', i.id, { unit })} />
        <NumberField label={t('o.unitPrice')} value={i.p} onChange={(p) => setRow('items', i.id, { p })} />
      </Columns>
    </LineRow>
  ));
}
