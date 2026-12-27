import { useRouter } from 'expo-router';
import { Group, NextStep, Row } from '@/components/blocks';
import { PartPage } from '@/components/layout';
import { ToggleControl } from '@/components/ui/toggle-control';
import { hasTemplate, templateRows } from '@/data/templates';
import { useI18n } from '@/hooks/use-i18n';
import { useJobName } from '@/hooks/use-job-name';
import { useOrder } from '@/hooks/use-order';
import { uid } from '@/utils/id';

export function ExtrasScreen() {
  const { t, tr, f, itemName } = useI18n();
  const router = useRouter();
  const { order, calc, set, setRow, addRow } = useOrder();
  const { branch, trade } = order;
  const open = (row: string) => router.push({ pathname: '/order/[id]/item', params: { id: order.id, list: 'items', row } });
  return (
    <PartPage title={t('v2.extras')} lead={tr('v2.extraLead')} from={useJobName()}>
      {!order.items.length && hasTemplate(branch, trade) && (
        <NextStep title={t('v2.typical')} text={tr('v2.typicalText')} action={t('v2.typical')} onPress={() => set({ items: templateRows(branch, trade).items })} />
      )}
      <Group>
        {order.items.map((i) => {
          const name = itemName(i) || tr('o.newItem');
          return (
            <Row
              key={i.id}
              title={name}
              note={f.eur(i.q * i.p)}
              onPress={() => open(i.id)}
              control={<ToggleControl accessibilityLabel={name} value={i.on} onChange={(on) => setRow('items', i.id, { on })} />}
            />
          );
        })}
        <Row
          add
          title={t('o.addItem')}
          onPress={() => {
            const id = uid();
            addRow('items', { id, k: '', name: '', q: 1, unit: 'pausch', p: 0, hidden: true, on: true });
            open(id);
          }}
        />
        <Row icon="import" title={t('imp.btn')} onPress={() => router.push({ pathname: '/order/[id]/import', params: { id: order.id, list: 'items' } })} />
      </Group>
      <Group>
        <Row title={t('v2.extraCost')} value={f.eur(calc.items)} />
      </Group>
    </PartPage>
  );
}
