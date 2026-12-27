import { Amount, Group, Row } from '@/components/blocks';
import { PartPage } from '@/components/layout';
import { Info, NumberField, Segmented, Stepper } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useJobName } from '@/hooks/use-job-name';
import { useOrder } from '@/hooks/use-order';
import type { Fuel } from '@/types';

export function TravelScreen() {
  const { t, tr, f } = useI18n();
  const { order, calc, ctx, set } = useOrder();
  return (
    <PartPage title={t('v2.travel')} from={useJobName()}>
      <Stepper label={t('o.km')} step={10} value={order.km} onChange={(km) => set({ km })} info={<Info tip="o.kmTip" />} />
      <Group>
        <Row title={t('v2.travelCost')} value={f.eur(calc.vehicle + calc.transport)} />
      </Group>
      <Segmented<Fuel>
        label={t('veh.fuelType')}
        value={order.fuel}
        options={[{ value: 'diesel', label: t('veh.diesel') }, { value: 'benzin', label: t('veh.benzin') }]}
        onChange={(fuel) => set({ fuel, fuelPrice: ctx.settings[fuel] })}
      />
      <Group title={t('v2.car')}>
        <Row title={t('veh.cons')} control={<Amount name={tr('veh.cons')} step={0.5} value={order.cons} text={f.num(order.cons)} onChange={(cons) => set({ cons })} />} />
        <Row title={t('veh.price')} control={<Amount name={tr('veh.price')} step={0.05} value={order.fuelPrice} text={f.eur(order.fuelPrice)} onChange={(fuelPrice) => set({ fuelPrice })} />} />
        <Row title={t('veh.wear')} control={<Amount name={tr('veh.wear')} step={0.05} value={order.wear} text={f.eur(order.wear)} onChange={(wear) => set({ wear })} />} />
      </Group>
      <Info tip="veh.wearTip" />
      <NumberField emptyZero label={t('veh.transport')} value={order.transport} onChange={(transport) => set({ transport })} info={<Info tip="veh.transportTip" />} />
    </PartPage>
  );
}
