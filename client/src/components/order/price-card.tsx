import { StyleSheet, View } from 'react-native';
import { Columns, Hero, StackedBar, Stat, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import { useColors } from '@/theme';

/** Çmimi i ofertës me kostot, fitimin dhe pjesën e fshehur. */
export function PriceCard() {
  const { t, tr, f } = useI18n();
  const { calc } = useOrder();
  const c = useColors();
  const profitColor = { ok: c.ok, low: c.low, loss: c.bad }[calc.health];
  return (
    <Hero style={styles.hero}>
      <View>
        <Txt variant="label" text={t('p2.offer')} />
        <Txt variant="price" text={f.eur(calc.net)} adjustsFontSizeToFit numberOfLines={1} />
        <Txt variant="note" text={t('p2.gross')}>
          {' '}
          <Txt variant="label" text={f.eur(calc.gross)} />
          {!calc.vat && ` ${tr('o.noVat')}`}
        </Txt>
      </View>
      <Columns>
        <Stat label={t('p2.cost')} value={f.eur(calc.self)} />
        <Stat label={t('p2.profit')} value={f.eur(calc.profit)} note={f.pct(calc.margin)} color={profitColor} />
      </Columns>
      <StackedBar
        label={`${tr('o.visible')}, ${tr('o.hidden')}, ${tr('p2.profit')}`}
        parts={[
          { value: calc.visible, color: c.costVisible },
          { value: calc.hidden, color: c.costHidden },
          { value: Math.max(0, calc.profit), color: c.ok },
        ]}
      />
    </Hero>
  );
}

const styles = StyleSheet.create({ hero: { gap: 14 } });
