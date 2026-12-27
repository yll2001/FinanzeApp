import { Stack } from 'expo-router/js-stack';
import { View } from 'react-native';
import { OnboardingHeader, ScreenBackground } from '@/components/layout';
import { stepTransition } from '@/components/layout/step-transition';
import { useI18n } from '@/hooks/use-i18n';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

/** Koka me hapat mbetet në vend; vetëm përmbajtja rrëshqet anash. */
export default function OnboardingLayout() {
  const { rtl } = useI18n();
  const reducedMotion = useReducedMotion();
  return (
    <View style={{ flex: 1, overflow: 'hidden' }}>
      <ScreenBackground />
      <OnboardingHeader />
      <Stack
        screenOptions={{
          ...stepTransition,
          headerShown: false,
          animation: reducedMotion ? 'none' : 'default',
          gestureEnabled: true,
          gestureDirection: rtl ? 'horizontal-inverted' : 'horizontal',
          cardStyle: { flex: 1, backgroundColor: 'transparent' },
          cardShadowEnabled: false,
          cardOverlayEnabled: false,
        }}
      />
    </View>
  );
}
