import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { Pill, STATUS_TONE, Surface, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import type { Order } from '@/types';
import type { OrderCalc } from '@/utils/calc';

export function OrderCard({ order, calc }: { order: Order; calc: OrderCalc }) {
  const { t, tr, f } = useI18n();
  const router = useRouter();
  return (
    <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/order/[id]', params: { id: order.id } })}>
      <Surface kind="row" interactive style={styles.row}>
        <View style={styles.text}>
          <Txt variant="strong" text={order.title || tr('o.newTitle')} />
          <Txt variant="note" text={`${order.customer.name || '–'} · ${f.eur0(calc.net)}`} />
          <Txt variant="note" text={t('o.margin')}>{` ${f.pct(calc.margin)}`}</Txt>
        </View>
        <Pill label={t(`status.${order.status}`)} tone={STATUS_TONE[order.status]} stacked />
      </Surface>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16 },
  text: { flex: 1, gap: 1 },
});
