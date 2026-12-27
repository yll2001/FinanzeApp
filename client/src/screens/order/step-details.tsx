import { BranchFields } from '@/components/firm/branch-fields';
import { Columns, DateField, Field, Info, NumberField, Stepper, Surface, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import { cleaningHours } from '@/utils/calc';

/** Hapi 1: puna, klienti dhe dega. */
export function StepDetails() {
  const { t, tr, hours } = useI18n();
  const { order, set, setCustomer, setCatering, setCleaning } = useOrder();
  const { customer, branch, cx } = order;
  const cleaning = cleaningHours(order);
  return (
    <>
      <Txt variant="h2" text={t('o.h0')} accessibilityRole="header" />
      <Field label={t('o.title')} placeholder={tr('o.titlePh')} value={order.title} onChange={(title) => set({ title })} />
      <Field label={t('o.cust')} placeholder={tr('o.custPh')} value={customer.name} onChange={(name) => setCustomer({ name })} />
      <Field label={t('f.street')} placeholder={tr('ph.street')} value={customer.street} onChange={(street) => setCustomer({ street })} />
      <Columns weights={[1, 2]}>
        <Field label={t('f.zip')} placeholder="12345" keyboardType="number-pad" value={customer.zip} onChange={(zip) => setCustomer({ zip })} />
        <Field label={t('f.city')} placeholder={tr('ph.city')} value={customer.city} onChange={(city) => setCustomer({ city })} />
      </Columns>
      <Field label={t('o.email')} placeholder={tr('ph.email')} keyboardType="email-address" autoCapitalize="none" value={customer.email} onChange={(email) => setCustomer({ email })} />
      <Field label={t('o.ref')} value={customer.ref} onChange={(ref) => setCustomer({ ref })} info={<Info term="leit" />} />
      <DateField label={t('o.date')} value={order.date} onChange={(date) => set({ date })} />
      <BranchFields branch={branch} trade={order.trade} onChange={set} />
      {branch === 'gastro' && (
        <Surface>
          <Stepper label={t('ga.guests')} step={5} value={order.gx.guests} onChange={(guests) => setCatering({ guests })} />
        </Surface>
      )}
      {branch === 'clean' && (
        <Surface style={{ gap: 14 }}>
          <Columns>
            <NumberField label={t('cl.area')} value={cx.area} onChange={(area) => setCleaning({ area })} />
            <NumberField label={t('cl.perf')} value={cx.perf} onChange={(perf) => setCleaning({ perf })} />
          </Columns>
          <Stepper label={t('cl.visits')} value={cx.visits} onChange={(visits) => setCleaning({ visits })} />
          <Txt variant="note" text={tr('cl.hoursCalc', { h: hours(cleaning.perVisit), t: hours(cleaning.total) })} />
        </Surface>
      )}
    </>
  );
}
