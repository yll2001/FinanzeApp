import { Columns, Field, Info, Segmented } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';
import type { TaxMode } from '@/types';

export function TaxFields() {
  const { t, tr } = useI18n();
  const company = useAppStore((s) => s.company);
  const update = useAppStore((s) => s.updateCompany);
  return (
    <>
      <Segmented<TaxMode>
        label={t('f.taxMode')}
        value={company.taxMode}
        options={[{ value: 'regel', label: t('f.regel') }, { value: 'klein', label: t('f.klein') }]}
        onChange={(taxMode) => update({ taxMode })}
      />
      <Info term="klein" />
      <Field label={t('f.taxNo')} placeholder={tr('ph.taxNo')} value={company.taxNo} onChange={(taxNo) => update({ taxNo })} />
      {company.taxMode === 'regel' && (
        <Field label={t('f.vatId')} placeholder="DE123456789" autoCapitalize="characters" value={company.vatId} onChange={(vatId) => update({ vatId })} />
      )}
      <Field label={t('f.iban')} placeholder="DE00 0000 0000 0000 0000 00" autoCapitalize="characters" value={company.iban} onChange={(iban) => update({ iban })} />
      <Columns>
        <Field label={t('f.bic')} placeholder="ABCDDEFFXXX" autoCapitalize="characters" value={company.bic} onChange={(bic) => update({ bic })} />
        <Field label={t('f.bank')} placeholder={tr('ph.bank')} value={company.bank} onChange={(bank) => update({ bank })} />
      </Columns>
    </>
  );
}
