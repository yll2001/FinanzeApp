import { View } from 'react-native';
import { Group, PageTitle } from '@/components/blocks';
import { FloatingNewOrder, Screen } from '@/components/layout';
import { OrderRow } from '@/components/order/order-row';
import { STATUSES } from '@/constants/catalog';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';

/** Punët, të ndara sipas gjendjes. Pa filtra. */
export function OrdersScreen() {
  const { t, tr } = useI18n();
  const orders = useAppStore((s) => s.orders);
  return (
    <View style={{ flex: 1 }}>
      <Screen inTabs>
        <PageTitle title={t('nav.orders')} lead={orders.length ? undefined : tr('home.empty')} />
        {STATUSES.map((status) => {
          const list = orders.filter((o) => o.status === status);
          return (
            list.length > 0 && (
              <Group key={status} title={t(`status.${status}`)}>
                {list.map((o) => <OrderRow key={o.id} order={o} />)}
              </Group>
            )
          );
        })}
      </Screen>
      <FloatingNewOrder extended />
    </View>
  );
}
