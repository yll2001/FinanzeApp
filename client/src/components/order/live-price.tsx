import { Pressable, StyleSheet, View } from 'react-native';
import { Surface, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import { useColors } from '@/theme';

/** Çmimi live lart në çdo hap; me prekje hap „Llogaritja“. */
export function LivePrice({ onPress }: { onPress: () => void }) {
  const { t, f } = useI18n();
  const { calc } = useOrder();
  const c = useColors();
  return (
    <Pressable accessibilityRole="button" onPress={onPress}>
      <Surface kind="control" interactive style={styles.row}>
        <View style={styles.grow}>
          <Txt variant="small" text={t('o.price')} />
          <Txt variant="amount" text={f.eur(calc.net)} />
        </View>
        <View>
          <Txt variant="small" text={t('o.margin')} />
          <Txt variant="amount" text={f.pct(calc.margin)} color={{ ok: c.ok, low: c.low, loss: c.bad }[calc.health]} />
        </View>
      </Surface>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 9 },
  grow: { flex: 1 },
});
