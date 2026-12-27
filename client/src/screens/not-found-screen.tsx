import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout';
import { Button, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';

export function NotFoundScreen() {
  const { t, tr } = useI18n();
  const router = useRouter();
  return (
    <Screen>
      <Txt variant="h1" text={tr('app.notFound')} accessibilityRole="header" />
      <Button variant="primary" label={t('done.home')} onPress={() => router.replace('/')} />
    </Screen>
  );
}
