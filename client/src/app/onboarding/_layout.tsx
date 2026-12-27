import { Stack } from 'expo-router';
import { View } from 'react-native';
import { OnboardingHeader, ScreenBackground } from '@/components/layout';

/** Koka me hapat mbetet në vend; vetëm përmbajtja ndërrohet. */
export default function OnboardingLayout() {
  return (
    <View style={{ flex: 1 }}>
      <ScreenBackground />
      <OnboardingHeader />
      <Stack screenOptions={{ headerShown: false, animation: 'fade', contentStyle: { backgroundColor: 'transparent' } }} />
    </View>
  );
}
