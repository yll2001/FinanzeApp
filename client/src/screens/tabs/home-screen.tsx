import { useRouter } from 'expo-router';
import { Group, NextStep, Row } from '@/components/blocks';
import { OrderRow } from '@/components/order/order-row';
import { HomeHeader, Screen } from '@/components/layout';
import { useCalcContext } from '@/hooks/use-calc-context';
import { useI18n } from '@/hooks/use-i18n';
import { useNewOrder } from '@/hooks/use-new-order';
import { useAppStore } from '@/store/app-store';
import { calcOrder } from '@/utils/calc';

/** Kreu: çfarë kërkon vëmendje, çfarë mund të bëj, çfarë është e hapur. */
export function HomeScreen() {
  const { t, tr, f } = useI18n();
  const router = useRouter();
  const newOrder = useNewOrder();
  const ctx = useCalcContext();
  const orders = useAppStore((s) => s.orders);
  const open = orders.filter((o) => o.status !== 'billed' && o.status !== 'done');
  const weak = open.map((order) => ({ order, calc: calcOrder(order, ctx) })).find((x) => x.calc.direct > 0 && x.calc.health !== 'ok');

  return (
    <Screen inTabs>
      <HomeHeader />
      {weak && (
        <NextStep
          tone={weak.calc.profit < 0 ? 'bad' : 'low'}
          title={t('v2.watch')}
          text={tr(weak.calc.profit < 0 ? 'v2.watchLoss' : 'v2.watchText', { x: weak.order.title || tr('v2.new'), p: f.eur(Math.abs(weak.calc.profit)) })}
          action={t('v2.fixPrice')}
          onPress={() => router.push({ pathname: '/order/[id]/price', params: { id: weak.order.id } })}
        />
      )}
      <Group title={t('v2.what')}>
        <Row icon="plus" title={t('v2.new')} note={tr('v2.newNote')} onPress={() => newOrder()} />
        <Row icon="orders" title={t('v2.quick')} note={tr('v2.quickNote')} onPress={() => router.push('/quick')} />
        <Row icon="clock" title={t('v2.log')} note={tr('v2.logNote')} onPress={() => router.push('/hours')} />
      </Group>
      {open.length > 0 && (
        <Group title={t('v2.open')}>
          {open.slice(0, 3).map((o) => <OrderRow key={o.id} order={o} />)}
        </Group>
      )}
    </Screen>
  );
}
