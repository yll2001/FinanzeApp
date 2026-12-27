import { PartPage } from '@/components/layout';
import { Columns, DateField, Field, Info } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useJobName } from '@/hooks/use-job-name';
import { useOrder } from '@/hooks/use-order';

export function ClientScreen() {
  const { t, tr } = useI18n();
  const { order, set, setCustomer } = useOrder();
  const { customer } = order;
  return (
    <PartPage title={t('v2.client')} from={useJobName()}>
      <Field label={t('o.title')} placeholder={tr('o.titlePh')} value={order.title} onChange={(title) => set({ title })} />
      <Field label={t('o.cust')} placeholder={tr('o.custPh')} value={customer.name} onChange={(name) => setCustomer({ name })} />
      <Field label={t('f.street')} placeholder={tr('ph.street')} value={customer.street} onChange={(street) => setCustomer({ street })} />
      <Columns weights={[1, 2]}>
        <Field label={t('f.zip')} placeholder="12345" keyboardType="number-pad" value={customer.zip} onChange={(zip) => setCustomer({ zip })} />
        <Field label={t('f.city')} placeholder={tr('ph.city')} value={customer.city} onChange={(city) => setCustomer({ city })} />
      </Columns>
      <Field label={t('o.email')} placeholder={tr('ph.email')} keyboardType="email-address" autoCapitalize="none" value={customer.email} onChange={(email) => setCustomer({ email })} />
      <DateField label={t('o.date')} value={order.date} onChange={(date) => set({ date })} />
      <Field label={t('o.ref')} value={customer.ref} onChange={(ref) => setCustomer({ ref })} info={<Info term="leit" />} />
    </PartPage>
  );
}
