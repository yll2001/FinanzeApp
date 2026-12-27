import { StyleSheet, View } from 'react-native';
import { BrandTitle } from '@/components/home/brand-title';
import { Hero, Pill, Stat, Surface, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import { useColors } from '@/theme';
import { CostChecks } from './cost-checks';
import { CostStructure } from './cost-structure';
import { GutCheck } from './gut-check';
import { KeyFigures } from './key-figures';
import { MarginGauge } from './margin-gauge';

const STATUS = {
  ok: { key: 'k.statusOk', tone: 'ok' },
  low: { key: 'k.statusLow', tone: 'low' },
  loss: { key: 'k.statusLoss', tone: 'bad' },
} as const;

/** Faqja „Llogaritja“: gjithçka që duhet për të vendosur nëse çmimi është i mirë. */
export function CalculationView() {
  const { t, tr, f } = useI18n();
  const { order, calc, ctx } = useOrder();
  const c = useColors();
  const status = STATUS[calc.health];
  const color = { ok: c.ok, low: c.low, loss: c.bad }[calc.health];
  return (
    <>
      <View style={styles.head}>
        <BrandTitle title={t('k.title')} />
        <Pill label={t(`br.${order.branch}`)} />
        <Pill label={t(status.key)} tone={status.tone} />
      </View>
      <Hero style={styles.hero}>
        <View>
          <Txt variant="label" text={t('p2.offer')} />
          <Txt variant="price" text={f.eur(calc.net)} adjustsFontSizeToFit numberOfLines={1} />
          <Txt variant="note" text={t('p2.gross')}>
            {' '}
            <Txt variant="label" text={f.eur(calc.gross)} />
          </Txt>
        </View>
        <View style={styles.stats}>
          <Stat label={t(calc.profit < 0 ? 'k.loss' : 'p2.profit')} value={f.eur(calc.profit)} color={color} />
          <Stat label={t('o.margin')} value={f.pct(calc.margin)} color={color} />
          <Stat wide label={t('k.breakeven')} value={f.eur(calc.self)} note={tr('k.breakevenHint')} />
        </View>
      </Hero>
      <Surface style={styles.gauge}>
        <MarginGauge margin={calc.margin} target={ctx.settings.guides.margin / 100} label={`${tr('o.margin')}: ${f.pct(calc.margin)}`} />
        <View style={styles.gaugeText}>
          <Txt variant="note" text={t('o.margin')} />
          <Txt variant="figure" text={f.pct(calc.margin)} color={color} />
          <Txt variant="note" text={t('k.hidden')} />
          <Txt variant="amount" text={f.eur(calc.hidden)} />
        </View>
      </Surface>
      <CostChecks />
      <KeyFigures />
      <CostStructure />
      <GutCheck />
    </>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  hero: { gap: 14 },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  gauge: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  gaugeText: { flex: 1 },
});
