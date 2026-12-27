import { AddRowActions } from '@/components/order/add-row-actions';
import { CostChecks } from '@/components/order/cost-checks';
import { MachineRows } from '@/components/order/machine-rows';
import { MaterialRows } from '@/components/order/material-rows';
import { TemplateHint } from '@/components/order/template-hint';
import { Columns, Info, NumberField, Section, Surface, Toggle, TotalRow, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import type { Label } from '@/i18n/translate';
import { uid } from '@/utils/id';

/** Hapi 3: materiali (ose mallrat) dhe pajisjet. */
export function StepMaterial({ title }: { title: Label }) {
  const { t, tr, f } = useI18n();
  const { order, calc, addRow, setCatering } = useOrder();
  const isGastro = order.branch === 'gastro';
  const { gx } = order;
  return (
    <>
      <Txt variant="h2" text={title} accessibilityRole="header" />
      {(order.branch === 'hw' || order.branch === 'free') && (
        <>
          <Txt variant="lead" text={tr('o.l2')} />
          <Info term="waste" />
        </>
      )}
      {isGastro && (
        <>
          <Toggle label={t('ga.perGuest')} value={gx.perGuest} onChange={(perGuest) => setCatering({ perGuest })} />
          {gx.perGuest && <Txt variant="note" text={`${tr('ga.perGuestHint')} (${f.num(gx.guests)})`} />}
        </>
      )}
      {!order.materials.length && !order.machines.length && <TemplateHint part="materials" />}
      <MaterialRows />
      <AddRowActions
        label={isGastro ? 'ga.addFood' : 'o.addMat'}
        importTo="materials"
        onAdd={() => addRow('materials', { id: uid(), k: '', name: '', q: 1, unit: 'Stk', p: 0, v: 0 })}
      />
      {isGastro && (
        <Section title={t('ga.drinks')}>
          <Surface style={{ gap: 14 }}>
            <Columns>
              <NumberField label={t('ga.drinkCost')} value={gx.drink} onChange={(drink) => setCatering({ drink })} />
              <NumberField label={t('ga.drinkMarkup')} value={gx.dm} onChange={(dm) => setCatering({ dm })} />
            </Columns>
            <TotalRow label={t('ga.drinkRev')} value={f.eur(calc.drinkRevenue)} />
          </Surface>
        </Section>
      )}
      <Section title={t('o.machines')}>
        <Info term="machine" />
        <MachineRows />
        <AddRowActions label="o.addMach" onAdd={() => addRow('machines', { id: uid(), k: '', name: '', h: 1, rate: 0 })} />
      </Section>
      <TotalRow label={t('o.matTotal')} value={f.eur(calc.materialBase + calc.waste)} />
      <TotalRow label={t('o.machTotal')} value={f.eur(calc.machines)} />
      <CostChecks only={['food', 'waste', 'mat']} />
    </>
  );
}
