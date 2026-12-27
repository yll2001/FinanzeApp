import { Columns, Field } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';

/** Fushat e biznesit: të njëjtat te regjistrimi dhe te Biznesi. */
export function PersonFields() {
  const { t, tr } = useI18n();
  const company = useAppStore((s) => s.company);
  const update = useAppStore((s) => s.updateCompany);
  return (
    <>
      <Field label={t('f.owner')} placeholder={tr('ph.owner')} autoComplete="name" value={company.owner} onChange={(owner) => update({ owner })} />
      <Field label={t('f.phone')} placeholder={tr('ph.phone')} autoComplete="tel" keyboardType="phone-pad" value={company.phone} onChange={(phone) => update({ phone })} />
      <Field label={t('f.email')} placeholder={tr('ph.email')} autoComplete="email" keyboardType="email-address" autoCapitalize="none" value={company.email} onChange={(email) => update({ email })} />
    </>
  );
}

export function AddressFields() {
  const { t, tr } = useI18n();
  const company = useAppStore((s) => s.company);
  const update = useAppStore((s) => s.updateCompany);
  return (
    <>
      <Field label={t('f.company')} placeholder={tr('ph.company')} autoComplete="organization" value={company.name} onChange={(name) => update({ name })} />
      <Field label={t('f.street')} placeholder={tr('ph.street')} autoComplete="street-address" value={company.street} onChange={(street) => update({ street })} />
      <Columns weights={[1, 2]}>
        <Field label={t('f.zip')} placeholder="12345" autoComplete="postal-code" keyboardType="number-pad" value={company.zip} onChange={(zip) => update({ zip })} />
        <Field label={t('f.city')} placeholder={tr('ph.city')} value={company.city} onChange={(city) => update({ city })} />
      </Columns>
    </>
  );
}
