import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { FloatingNewOrder, Screen } from '@/components/layout';
import { OrderCard } from '@/components/order/order-card';
import { Button, Chips, EmptyState, Txt } from '@/components/ui';
import { STATUSES } from '@/constants/catalog';
import { useCalcContext } from '@/hooks/use-calc-context';
import { useI18n } from '@/hooks/use-i18n';
import { useNewOrder } from '@/hooks/use-new-order';
import { useAppStore } from '@/store/app-store';
import { byKit } from '@/theme';
import type { OrderStatus } from '@/types';
import { calcOrder } from '@/utils/calc';

type Filter = OrderStatus | 'all';

export function OrdersScreen() {
  const { t, tr } = useI18n();
  const ctx = useCalcContext();
  const newOrder = useNewOrder();
  const orders = useAppStore((s) => s.orders);
  const [filter, setFilter] = useState<Filter>('all');
  const list = orders.filter((o) => filter === 'all' || o.status === filter);
  return (
    <View style={styles.fill}>
      <Screen inTabs>
        <Txt variant="h1" text={t('nav.orders')} accessibilityRole="header" />
        <Chips<Filter> value={filter} onChange={setFilter} options={[{ value: 'all', label: t('btn.all') }, ...STATUSES.map((s) => ({ value: s, label: t(`status.${s}`) }))]} />
        <View style={styles.list}>
          {list.map((order) => <OrderCard key={order.id} order={order} calc={calcOrder(order, ctx)} />)}
        </View>
        {!list.length && (
          <EmptyState text={tr(orders.length ? 'orders.none' : 'home.empty')}>
            {!orders.length && <Button variant="primary" icon="plus" label={t('btn.newOrder')} onPress={() => newOrder()} />}
          </EmptyState>
        )}
      </Screen>
      <FloatingNewOrder extended />
    </View>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 }, list: { gap: byKit({ ios: 12, android: 8 }) } });
