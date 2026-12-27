import { useRouter } from 'expo-router';
import { PersonFields } from '@/components/firm/company-fields';
import { BrandTitle } from '@/components/home/brand-title';
import { SamplePicker } from '@/components/home/sample-picker';
import { FooterActions, Screen } from '@/components/layout';
import { Hero, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';

export function PersonScreen() {
  const { t, tr } = useI18n();
  const router = useRouter();
  return (
    <Screen belowLayoutHeader footer={<FooterActions primary={{ label: t('btn.next'), iconEnd: 'next', onPress: () => router.push('/onboarding/business') }} />}>
      <Hero style={{ gap: 12 }}>
        <BrandTitle title={t('demo.title')} />
        <Txt variant="note" text={tr('demo.lead')} />
        <SamplePicker />
      </Hero>
      <Txt variant="h1" text={t('ob.h1')} accessibilityRole="header" style={{ marginTop: 8 }} />
      <Txt variant="lead" text={tr('ob.l1')} />
      <PersonFields />
    </Screen>
  );
}
