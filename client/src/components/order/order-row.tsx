import { useRouter } from 'expo-router';
import { Row } from '@/components/blocks';
import { useCalcContext } from '@/hooks/use-calc-context';
import { useI18n } from '@/hooks/use-i18n';
import { useVerdict } from '@/hooks/use-verdict';
import type { Order } from '@/types';
import { calcOrder } from '@/utils/calc';

export function OrderRow({ order }: { order: Order }) {
  const { tr, f } = useI18n();
  const router = useRouter();
  const verdict = useVerdict();
  const calc = calcOrder(order, useCalcContext());
  return (
    <Row
      title={order.title || tr('v2.new')}
      note={order.customer.name || '–'}
      value={f.eur0(calc.net)}
      status={calc.direct > 0 ? verdict.status(calc.health) : { text: tr('v2.empty'), tone: 'neutral' }}
      onPress={() => router.push({ pathname: '/order/[id]', params: { id: order.id } })}
    />
  );
}
