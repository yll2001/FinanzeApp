import { Verdict } from '@/components/blocks';
import { Info, Tiles } from '@/components/ui';
import { PLANS, PRICE_PLACEHOLDER } from '@/constants/catalog';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';
import { byKit } from '@/theme';

/** Sa paguan dhe si. Të dhënat e kartës nuk shkruhen kurrë këtu: i merr faqja e sigurt e pagesës. */
export function PaymentFields() {
  const { t, tr } = useI18n();
  const { plan, billing, payment, setPayment } = useAppStore();
  const chosen = PLANS.find((p) => p.id === plan) ?? PLANS[0];
  if (chosen.free) return <Verdict label={t('v2.payToday')} value="0 €" sentence={tr('v2.payFree')} />;
  return (
    <>
      <Verdict
        label={t('v2.payToday')}
        value={PRICE_PLACEHOLDER}
        sentence={`${chosen.name} · ${tr(billing === 'jahr' ? 'v2.payYear' : 'v2.payMonth')}`}
      />
      <Tiles
        label={t('v2.payHow')}
        value={payment}
        options={[
          { value: 'store', label: byKit({ ios: 'App Store', android: 'Google Play' }), icon: 'phone' },
          { value: 'sepa', label: t('v2.paySepa'), icon: 'bank' },
          { value: 'card', label: t('v2.payCard'), icon: 'card' },
        ]}
        onChange={setPayment}
      />
      <Info tip={`v2.payTip.${payment}`} />
    </>
  );
}
