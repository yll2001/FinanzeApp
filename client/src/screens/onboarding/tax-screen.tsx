import { useRouter } from 'expo-router';
import { PageTitle } from '@/components/blocks';
import { TaxFields } from '@/components/firm/tax-fields';
import { FooterActions, Screen } from '@/components/layout';
import { TextButton } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';

export function TaxStepScreen() {
  const { t, tr } = useI18n();
  const router = useRouter();
  const next = () => router.push('/onboarding/plan');
  return (
    <Screen belowLayoutHeader footer={<FooterActions primary={{ label: t('btn.next'), iconEnd: 'next', onPress: next }} />}>
      <PageTitle title={t('ob.s3')} lead={tr('ob.l3')} />
      <TaxFields />
      <TextButton center label={t('btn.later')} onPress={next} />
    </Screen>
  );
}
