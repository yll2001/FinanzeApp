import { Group, Row } from '@/components/blocks';
import { PartPage } from '@/components/layout';
import { StackedBar, Surface } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useJobName } from '@/hooks/use-job-name';
import { useOrder } from '@/hooks/use-order';
import { useVerdict } from '@/hooks/use-verdict';
import { useColors } from '@/theme';

/** Ku shkon çdo euro e çmimit. */
export function MoneyScreen() {
  const { t, tr, f } = useI18n();
  const { calc } = useOrder();
  const c = useColors();
  const verdict = useVerdict();
  const rows = [
    ['v2.team', calc.labor + calc.staffSurcharge],
    ['v2.material', calc.materialBase + calc.waste + calc.machines + calc.drinkCost],
    ['v2.travel', calc.vehicle + calc.transport],
    ['v2.extras', calc.items],
    ['v2.fixed', calc.overhead],
    ['v2.reserve', calc.risk],
  ] as const;
  return (
    <PartPage title={t('v2.money')} lead={tr('v2.moneyLead')} from={useJobName()}>
      <Surface>
        <StackedBar label={tr('v2.money')} parts={[{ value: calc.self, color: c.costVisible }, { value: Math.max(0, calc.profit), color: c.ok }]} />
      </Surface>
      <Group>
        {rows.filter(([, value]) => value > 0).map(([key, value]) => <Row key={key} title={t(key)} value={f.eur(value)} />)}
        <Row title={t('v2.profit')} value={f.eur(calc.profit)} status={verdict.status(calc.health)} />
      </Group>
      <Group>
        <Row title={t('v2.priceNet')} value={f.eur(calc.net)} />
      </Group>
    </PartPage>
  );
}
