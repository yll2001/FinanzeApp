import { StyleSheet, View } from 'react-native';
import { Stat } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import type { TKey } from '@/i18n/languages';

/** Katër tregues sipas degës: gastronomia për mysafir, pastrimi për m². */
export function KeyFigures() {
  const { t, f, hours } = useI18n();
  const { order, calc } = useOrder();
  const per = (value: number, by: number) => (by ? f.eur(value / by) : '–');
  const { guests } = order.gx;
  const { area, visits } = order.cx;

  const figures: [TKey, string][] =
    order.branch === 'gastro'
      ? [
          ['ga.foodPct', calc.net ? f.pct((calc.materialBase + calc.waste + calc.drinkCost) / calc.net) : '–'],
          ['ga.db', f.eur(calc.contribution)],
          ['ga.perGuestPrice', per(calc.net, guests)],
          ['ga.dbGuest', per(calc.contribution, guests)],
        ]
      : order.branch === 'clean'
        ? [
            ['cl.perM2', per(calc.net, area * Math.max(1, visits))],
            ['cl.perH', per(calc.net, calc.hours)],
            ['cl.perVisit', per(calc.net, visits)],
            ['ga.db', f.eur(calc.contribution)],
          ]
        : [
            ['k.perH', per(calc.net, calc.hours)],
            ['k.hiddenShare', calc.self ? f.pct(calc.hidden / calc.self) : '–'],
            ['ga.db', f.eur(calc.contribution)],
            ['o.hours', hours(calc.hours)],
          ];
  return (
    <View style={styles.grid}>
      {figures.map(([key, value]) => (
        <Stat key={key} label={t(key)} value={value} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({ grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 } });
