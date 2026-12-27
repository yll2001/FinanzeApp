import { Redirect } from 'expo-router';
import { useAppStore } from '@/store/app-store';

/** Hyrja: regjistrimi herën e parë, përndryshe Kreu. */
export default function Index() {
  const onboarded = useAppStore((s) => s.onboarded);
  return <Redirect href={onboarded ? '/(tabs)' : '/onboarding/person'} />;
}
