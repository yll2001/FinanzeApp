import { AddRowActions } from '@/components/order/add-row-actions';
import { CostChecks } from '@/components/order/cost-checks';
import { ExtraRows } from '@/components/order/extra-rows';
import { TemplateHint } from '@/components/order/template-hint';
import { Columns, Info, NumberField, Section, Segmented, Stepper, TotalRow, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import type { Label } from '@/i18n/translate';
import type { Fuel } from '@/types';
import { uid } from '@/utils/id';

/** Hapi 4: udhëtimi, shtesat dhe kostot tipike të zanatit. */
export function StepDrive({ title }: { title: Label }) {
  const { t, tr, f } = useI18n();
  const { order, calc, ctx, set, setCleaning, addRow } = useOrder();
  const isTrade = order.branch === 'hw';
  const extrasTitle = isTrade ? (order.trade ? tr('o.h4', { x: tr(`trade.${order.trade}`) }) : t('os.4')) : t('k.extra');
  return (
    <>
      <Txt variant="h2" text={title} accessibilityRole="header" />
      <Stepper label={t('o.km')} step={10} value={order.km} onChange={(km) => set({ km })} info={<Info tip="o.kmTip" />} />
      <Segmented<Fuel>
        label={t('veh.fuelType')}
        value={order.fuel}
        options={[{ value: 'diesel', label: t('veh.diesel') }, { value: 'benzin', label: t('veh.benzin') }]}
        onChange={(fuel) => set({ fuel, fuelPrice: ctx.settings[fuel] })}
      />
      <Columns>
        <NumberField label={t('veh.cons')} value={order.cons} onChange={(cons) => set({ cons })} />
        <NumberField label={t('veh.price')} value={order.fuelPrice} onChange={(fuelPrice) => set({ fuelPrice })} />
      </Columns>
      <NumberField label={t('veh.wear')} value={order.wear} onChange={(wear) => set({ wear })} info={<Info tip="veh.wearTip" />} />
      <NumberField emptyZero label={t('veh.transport')} value={order.transport} onChange={(transport) => set({ transport })} info={<Info tip="veh.transportTip" />} />
      <TotalRow
        label={t('veh.total')}
        detail={`${tr('veh.fuelCost', { l: f.num(calc.fuelLiters), p: f.eur(order.fuelPrice) })} = ${f.eur(calc.fuelCost)}\n${tr('veh.wearCost', { km: f.num(order.km), r: f.eur(order.wear) })} = ${f.eur(calc.wearCost)}`}
        value={f.eur(calc.vehicle + calc.transport)}
      />
      <CostChecks only={['veh']} />
      {order.branch === 'clean' && (
        <Section title={t('cl.sur')}>
          <Columns>
            <NumberField label={t('cl.we')} value={order.cx.we} onChange={(we) => setCleaning({ we })} />
            <NumberField label={t('cl.night')} value={order.cx.night} onChange={(night) => setCleaning({ night })} />
            <NumberField label={t('cl.special')} value={order.cx.sp} onChange={(sp) => setCleaning({ sp })} />
          </Columns>
        </Section>
      )}
      <Section title={extrasTitle}>
        {isTrade && <Txt variant="note" text={tr('o.l4')} />}
        {!order.items.length && <TemplateHint part="items" />}
        <ExtraRows />
        <AddRowActions label="o.addItem" importTo="items" onAdd={() => addRow('items', { id: uid(), k: '', name: '', q: 1, unit: 'pausch', p: 0, hidden: true, on: true })} />
        {order.items.length > 0 && <TotalRow label={t(isTrade ? 'o.itemsTotal' : 'k.extra')} value={f.eur(calc.items)} />}
      </Section>
    </>
  );
}
