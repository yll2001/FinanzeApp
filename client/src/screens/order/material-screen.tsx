import { useRouter } from 'expo-router';
import { Group, NextStep, Row } from '@/components/blocks';
import { PartPage } from '@/components/layout';
import { Info } from '@/components/ui';
import { hasTemplate, templateRows } from '@/data/templates';
import { useI18n } from '@/hooks/use-i18n';
import { useJobName } from '@/hooks/use-job-name';
import { useOrder, type RowList } from '@/hooks/use-order';
import { uid } from '@/utils/id';

export function MaterialScreen() {
  const { t, tr, f, unit, itemName } = useI18n();
  const router = useRouter();
  const { order, calc, set, addRow } = useOrder();
  const { branch, trade, gx } = order;
  const perGuest = branch === 'gastro' && gx.perGuest;
  const open = (list: RowList, row: string) => router.push({ pathname: '/order/[id]/item', params: { id: order.id, list, row } });
  const add = (list: 'materials' | 'machines') => {
    const id = uid();
    if (list === 'materials') addRow('materials', { id, k: '', name: '', q: 1, unit: 'Stk', p: 0, v: 0 });
    else addRow('machines', { id, k: '', name: '', h: 1, rate: 0 });
    open(list, id);
  };
  const isEmpty = !order.materials.length && !order.machines.length;
  return (
    <PartPage title={t('v2.material')} lead={isEmpty ? undefined : tr('v2.matLead')} from={useJobName()}>
      {isEmpty && hasTemplate(branch, trade) && (
        <NextStep
          title={t('v2.typical')}
          text={tr('v2.typicalText')}
          action={t('v2.typical')}
          onPress={() => {
            const rows = templateRows(branch, trade);
            set({ materials: rows.materials, machines: rows.machines });
          }}
        />
      )}
      {perGuest && (
        <Group>
          <Row icon="team" title={t('ga.guests')} note={tr('ga.perGuestHint')} value={f.num(gx.guests)} onPress={() => router.push({ pathname: '/order/[id]/branch', params: { id: order.id } })} />
        </Group>
      )}
      <Group title={t('v2.material')}>
        {order.materials.map((m) => (
          <Row key={m.id} title={itemName(m) || tr('o.newMat')} note={`${f.num(m.q)} ${unit(m.unit)} × ${f.eur(m.p)}`} value={f.eur(m.q * m.p * (1 + m.v / 100) * calc.multiplier)} onPress={() => open('materials', m.id)} />
        ))}
        <Row add title={t(branch === 'gastro' ? 'ga.addFood' : 'o.addMat')} onPress={() => add('materials')} />
        <Row icon="import" title={t('imp.btn')} onPress={() => router.push({ pathname: '/order/[id]/import', params: { id: order.id, list: 'materials' } })} />
      </Group>
      <Group title={t('v2.tools')}>
        {order.machines.map((m) => (
          <Row key={m.id} title={itemName(m) || tr('o.newMach')} note={`${f.num(m.h)} ${tr('unit.h')} × ${f.eur(m.rate)}`} value={f.eur(m.h * m.rate)} onPress={() => open('machines', m.id)} />
        ))}
        <Row add title={t('o.addMach')} onPress={() => add('machines')} />
      </Group>
      <Group>
        <Row title={t('v2.matCost')} value={f.eur(calc.materialBase + calc.waste + calc.machines)} />
      </Group>
      <Info term="waste" />
    </PartPage>
  );
}
