import { StyleSheet, View } from 'react-native';
import { NumberField, Surface, Txt, useTone } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import { useColors } from '@/theme';
import { checkGut } from '@/utils/calc';

/** Ndjesia vs. realiteti: çmimi që kishe në mendje kundrejt kostove. */
export function GutCheck() {
  const { t, tr, f } = useI18n();
  const { order, calc, ctx, set } = useOrder();
  const c = useColors();
  const result = checkGut(order, calc, ctx);
  const tone = useTone(result?.health === 'loss' ? 'bad' : result?.health === 'low' ? 'low' : 'ok');
  const scale = Math.max(order.gut, calc.self, calc.net, 1);
  const bars = [
    { key: 'gut.est', value: order.gut, color: c.info },
    { key: 'gut.real', value: calc.self, color: c.costHidden },
    { key: 'gut.rec', value: calc.net, color: c.ok },
  ] as const;
  return (
    <Surface style={styles.card}>
      <Txt variant="strong" text={t('gut.title')} />
      <NumberField emptyZero label={t('gut.input')} placeholder={tr('gut.ph')} value={order.gut} onChange={(gut) => set({ gut })} />
      {bars.map((bar) => (
        <View key={bar.key} style={styles.bar}>
          <View style={styles.head}>
            <Txt variant="note" color={c.text} text={t(bar.key)} style={styles.grow} />
            <Txt variant="label" text={bar.value ? f.eur(bar.value) : '–'} />
          </View>
          <View style={[styles.track, { backgroundColor: c.surface3 }]}>
            <View style={[styles.fill, { width: `${(bar.value / scale) * 100}%`, backgroundColor: bar.color }]} />
          </View>
        </View>
      ))}
      {result && (
        <View style={[styles.message, { backgroundColor: tone.background }]}>
          <Txt
            variant="label"
            color={tone.ink}
            text={`${tr(`gut.${result.health}`, { x: f.eur(Math.abs(result.profit)), m: f.pct(result.margin) })} ${tr('gut.diff', {
              x: `${result.difference >= 0 ? '+' : '−'}${f.eur(Math.abs(result.difference))}`,
            })}`}
          />
        </View>
      )}
    </Surface>
  );
}

const styles = StyleSheet.create({
  card: { gap: 12 },
  bar: { gap: 5 },
  head: { flexDirection: 'row', gap: 12 },
  grow: { flex: 1 },
  track: { height: 9, borderRadius: 5, overflow: 'hidden' },
  fill: { height: 9, borderRadius: 5 },
  message: { borderRadius: 18, padding: 13 },
});
