import { useRouter } from 'expo-router';
import { PageTitle } from '@/components/blocks';
import { PaymentFields } from '@/components/firm/payment-fields';
import { FooterActions, Screen } from '@/components/layout';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';
import { useToastStore } from '@/store/toast-store';

/** Hapi i fundit. Pagesa e vërtetë lidhet më vonë; tani vetëm hapet aplikacioni. */
export function PaymentStepScreen() {
  const { t, tr } = useI18n();
  const router = useRouter();
  const { plan, finishOnboarding } = useAppStore();
  const toast = useToastStore((s) => s.show);
  const paid = plan === 'solo' || plan === 'team';
  const done = () => {
    finishOnboarding();
    if (paid) toast(tr('v2.payDemo'));
    router.dismissTo('/(tabs)');
  };
  return (
    <Screen belowLayoutHeader footer={<FooterActions primary={{ label: t(paid ? 'v2.payStart' : 'v2.startFree'), icon: 'check', onPress: done }} />}>
      <PageTitle title={t('v2.pay')} />
      <PaymentFields />
    </Screen>
  );
}
