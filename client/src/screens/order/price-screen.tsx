import { Verdict } from '@/components/blocks';
import { PartPage } from '@/components/layout';
import { CostChecks } from '@/components/order/cost-checks';
import { PriceControl } from '@/components/order/price-control';
import { Info, NumberField, Stepper, Surface, Txt, useTone } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useJobName } from '@/hooks/use-job-name';
import { useOrder } from '@/hooks/use-order';
import { useVerdict } from '@/hooks/use-verdict';

/** Pastrimi: a mjafton paushalli i objektit? */
function FlatComparison() {
  const { t, tr, f } = useI18n();
  const { order, calc, setCleaning } = useOrder();
  const { flat } = order.cx;
  const over = flat - calc.net;
  const tone = useTone(flat < calc.self ? 'bad' : over < 0 ? 'low' : 'ok');
  return (
    <Surface style={{ gap: 12 }}>
      <Txt variant="strong" text={t('cl.flatHint')} />
      <NumberField emptyZero label={t('cl.flat')} value={flat} onChange={(value) => setCleaning({ flat: value })} />
      {flat > 0 && <Txt variant="label" color={tone.ink} text={tr(over >= 0 ? 'cl.flatOver' : 'cl.flatUnder', { x: f.eur(Math.abs(over)) })} />}
    </Surface>
  );
}

export function PriceScreen() {
  const { t, f } = useI18n();
  const { order, calc, set } = useOrder();
  const sentence = useVerdict().sentence(calc);
  return (
    <PartPage title={t('v2.price')} from={useJobName()}>
      <Verdict label={t('v2.priceNet')} value={f.eur(calc.net)} sentence={sentence} health={calc.health} bar={{ cost: calc.self, profit: calc.profit, label: sentence }} />
      <PriceControl />
      {order.branch === 'clean' && <FlatComparison />}
      <CostChecks />
      <Stepper label={t('o.risk')} value={order.risk} onChange={(risk) => set({ risk })} info={<Info term="risk" />} />
    </PartPage>
  );
}
