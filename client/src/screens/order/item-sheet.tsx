import { useLocalSearchParams, useRouter } from 'expo-router';
import { Sheet } from '@/components/layout';
import { Button, Columns, Field, Info, NumberField, Select, TextButton } from '@/components/ui';
import { UNITS } from '@/constants/catalog';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder, type RowList } from '@/hooks/use-order';
import type { Unit } from '@/types';

/** Një zë: material, vegël ose kosto tjetër. Vetëm fushat që i duhen. */
export function ItemSheet() {
  const { t, unit, itemName } = useI18n();
  const router = useRouter();
  const { list, row } = useLocalSearchParams<{ list: RowList; row: string }>();
  const { order, setRow, removeRow } = useOrder();
  const item = order[list].find((x) => x.id === row);
  if (!item) return null;
  const units = UNITS.map((u) => ({ value: u, label: unit(u) }));
  return (
    <Sheet title={itemName(item) || t(list === 'materials' ? 'o.newMat' : list === 'machines' ? 'o.newMach' : 'o.newItem')}>
      <Field label={t('o.itemName')} value={itemName(item)} onChange={(name) => setRow(list, row, { name })} />
      {'rate' in item ? (
        <Columns>
          <NumberField label={t('o.runH')} value={item.h} onChange={(h) => setRow('machines', row, { h })} />
          <NumberField label={t('o.rate')} value={item.rate} onChange={(rate) => setRow('machines', row, { rate })} />
        </Columns>
      ) : (
        <>
          <Columns>
            <NumberField label={t('o.qty')} value={item.q} onChange={(q) => setRow(list, row, { q })} />
            <Select<Unit> label={t('o.unit')} value={item.unit} options={units} onChange={(u) => setRow(list, row, { unit: u })} />
          </Columns>
          <NumberField label={t('o.unitPrice')} value={item.p} onChange={(p) => setRow(list, row, { p })} />
        </>
      )}
      {'v' in item && <NumberField label={t('o.waste')} value={item.v} onChange={(v) => setRow('materials', row, { v })} info={<Info term="waste" />} />}
      <Button variant="primary" icon="check" label={t('btn.done')} onPress={() => router.back()} />
      <TextButton
        danger
        center
        label={t('btn.remove')}
        onPress={() => {
          router.back();
          removeRow(list, row);
        }}
      />
    </Sheet>
  );
}
