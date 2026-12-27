import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, Columns, Surface, TextButton, Txt } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';

/** Fshirja e të gjitha të dhënave, gjithmonë me konfirmim. */
export function ResetSection() {
  const { t, tr } = useI18n();
  const router = useRouter();
  const reset = useAppStore((s) => s.reset);
  const [asking, setAsking] = useState(false);
  if (!asking) return <TextButton danger center label={t('btn.reset')} onPress={() => setAsking(true)} />;
  return (
    <Surface style={{ gap: 12 }}>
      <Txt variant="strong" text={tr('c.resetWarn')} />
      <Columns>
        <Button size="sm" variant="outline" label={t('btn.cancel')} onPress={() => setAsking(false)} />
        <Button
          size="sm"
          variant="danger"
          label={t('btn.resetConfirm')}
          onPress={() => {
            reset();
            router.replace('/onboarding/person');
          }}
        />
      </Columns>
    </Surface>
  );
}
