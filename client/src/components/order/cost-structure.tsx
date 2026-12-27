import { StyleSheet, View } from 'react-native';
import { Pill, Surface, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import type { TKey } from '@/i18n/languages';
import { useColors } from '@/theme';

/** Struktura e kostove si shirita, të gjithë në të njëjtën shkallë me çmimin. */
export function CostStructure() {
  const { t, f } = useI18n();
  const { order, calc } = useOrder();
  const c = useColors();
  const { branch } = order;
  const scale = Math.max(calc.net, calc.self, 1);
  const surcharges = calc.wagePart + calc.travelWage;
  const bars: { key: TKey; value: number; hidden?: boolean; color?: string }[] = [
    { key: 'k.labor', value: calc.labor - surcharges },
    { key: 'k.lnk', value: surcharges, hidden: true },
    ...(branch === 'clean' ? [{ key: 'cl.surL', value: calc.staffSurcharge } as const] : []),
    { key: branch === 'gastro' ? 'ga.foodCost' : branch === 'clean' ? 'cl.s2' : 'k.mat', value: calc.materialBase },
    { key: 'o.wasteL', value: calc.waste, hidden: true },
    ...(branch === 'gastro' ? [{ key: 'ga.drinks', value: calc.drinkCost } as const] : []),
    { key: 'k.drive', value: calc.vehicle + calc.transport },
    { key: 'k.mach', value: calc.machines, hidden: true },
    { key: 'k.extra', value: calc.items },
    { key: 'k.ovh', value: calc.overhead, hidden: true },
    { key: 'k.risk', value: calc.risk, hidden: true },
    { key: 'p2.profit', value: calc.profit, color: calc.profit < 0 ? c.bad : c.ok },
  ];
  return (
    <Surface style={styles.card}>
      <Txt variant="label" text={t('k.structure')} />
      {bars.map((bar) => (
        <View key={bar.key} style={styles.bar}>
          <View style={styles.head}>
            <View style={styles.name}>
              <Txt variant="note" color={c.text} text={t(bar.key)} />
              {bar.hidden && <Pill label={t('o.forgotten')} tone="hidden" />}
            </View>
            <Txt variant="label" text={f.eur(bar.value)} />
          </View>
          <View style={[styles.track, { backgroundColor: c.surface3 }]}>
            <View
              style={[
                styles.fill,
                { width: `${Math.min(100, (Math.abs(bar.value) / scale) * 100)}%`, backgroundColor: bar.color ?? (bar.hidden ? c.costHidden : c.costVisible) },
              ]}
            />
          </View>
        </View>
      ))}
    </Surface>
  );
}

const styles = StyleSheet.create({
  card: { gap: 14 },
  bar: { gap: 6 },
  head: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  name: { flex: 1, gap: 3 },
  track: { height: 9, borderRadius: 5, overflow: 'hidden' },
  fill: { height: 9, borderRadius: 5 },
});
