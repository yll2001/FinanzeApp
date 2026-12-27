import { useRouter } from 'expo-router';
import { PageTitle } from '@/components/blocks';
import { PlanFields } from '@/components/firm/plan-fields';
import { FooterActions, Screen } from '@/components/layout';
import { useI18n } from '@/hooks/use-i18n';

export function PlanStepScreen() {
  const { t, tr } = useI18n();
  const router = useRouter();
  return (
    <Screen belowLayoutHeader footer={<FooterActions primary={{ label: t('btn.next'), iconEnd: 'next', onPress: () => router.push('/onboarding/payment') }} />}>
      <PageTitle title={t('plans')} lead={tr('v2.planLead')} />
      <PlanFields />
    </Screen>
  );
}
