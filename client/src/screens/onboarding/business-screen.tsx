import { useRouter } from 'expo-router';
import { BranchFields } from '@/components/firm/branch-fields';
import { AddressFields } from '@/components/firm/company-fields';
import { FooterActions, Screen } from '@/components/layout';
import { Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';

export function BusinessStepScreen() {
  const { t, tr } = useI18n();
  const router = useRouter();
  const { branch, trade } = useAppStore((s) => s.company);
  const update = useAppStore((s) => s.updateCompany);
  return (
    <Screen belowLayoutHeader footer={<FooterActions primary={{ label: t('btn.next'), iconEnd: 'next', onPress: () => router.push('/onboarding/tax') }} />}>
      <Txt variant="h1" text={t('ob.s2')} accessibilityRole="header" />
      <Txt variant="lead" text={tr('ob.l2')} />
      <AddressFields />
      <BranchFields hints branch={branch} trade={trade} onChange={update} />
    </Screen>
  );
}
