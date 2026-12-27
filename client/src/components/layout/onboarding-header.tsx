import { usePathname, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { StepProgress } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useInsets } from '@/hooks/use-insets';
import { LanguageButton } from './language-button';
import { TopBar } from './top-bar';

const STEPS = ['person', 'business', 'tax', 'plan', 'payment'];
const TITLES = ['ob.s1', 'ob.s2', 'ob.s3', 'v2.plan', 'v2.pay'] as const;

/** Koka e përbashkët e regjistrimit: mbetet në vend, ndërsa hapat ndërrohen poshtë. */
export function OnboardingHeader() {
  const { t, tr } = useI18n();
  const router = useRouter();
  const insets = useInsets();
  const pathname = usePathname();
  const step = Math.max(0, STEPS.findIndex((s) => pathname.endsWith(s)));
  return (
    <View style={[styles.box, { paddingTop: insets.top + 8 }]}>
      <TopBar
        lead={tr('step', { n: step + 1, m: STEPS.length })}
        title={t(TITLES[step])}
        onBack={step > 0 ? () => router.back() : undefined}
        action={<LanguageButton />}>
        <StepProgress current={step} total={STEPS.length} />
      </TopBar>
    </View>
  );
}

const styles = StyleSheet.create({ box: { paddingHorizontal: 20, paddingBottom: 12, zIndex: 1 } });
