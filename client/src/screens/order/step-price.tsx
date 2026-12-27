import { useRouter } from 'expo-router';
import { Breakdown } from '@/components/order/breakdown';
import { CostChecks } from '@/components/order/cost-checks';
import { LoggedHoursHint } from '@/components/order/logged-hours-hint';
import { PriceCard } from '@/components/order/price-card';
import { PriceControl } from '@/components/order/price-control';
import { Button, NumberField, Surface, TextButton, Txt, useTone } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import { useAppStore } from '@/store/app-store';

/** Pastrimi: a mjafton paushalli i objektit? */
function FlatComparison() {
  const { t, tr, f } = useI18n();
  const { order, calc, setCleaning } = useOrder();
  const { flat } = order.cx;
  const over = flat - calc.net;
  const tone = useTone(flat < calc.self ? 'bad' : over < 0 ? 'low' : 'ok');
  return (
    <Surface style={{ gap: 12 }}>
      <Txt variant="strong" text={t('cl.flatHint')} />
      <NumberField emptyZero label={t('cl.flat')} value={flat} onChange={(value) => setCleaning({ flat: value })} />
      {flat > 0 && <Txt variant="label" color={tone.ink} text={tr(over >= 0 ? 'cl.flatOver' : 'cl.flatUnder', { x: f.eur(Math.abs(over)) })} />}
    </Surface>
  );
}

/** Hapi 5: çmimi, kontrolli dhe kostot në detaje. */
export function StepPrice() {
  const { t, tr } = useI18n();
  const router = useRouter();
  const { order } = useOrder();
  const remove = useAppStore((s) => s.removeOrder);
  return (
    <>
      <LoggedHoursHint />
      <Txt variant="h2" text={order.title || tr('o.newTitle')} accessibilityRole="header" />
      <Txt variant="lead" text={order.customer.name || '–'} />
      <PriceCard />
      <CostChecks />
      {order.branch === 'clean' && <FlatComparison />}
      <PriceControl />
      <Breakdown />
      <Button icon="chat" label={t('of.btn')} onPress={() => router.push({ pathname: '/order/[id]/offer', params: { id: order.id } })} />
      <TextButton danger center label={t('o.del')} onPress={() => remove(order.id)} />
    </>
  );
}
