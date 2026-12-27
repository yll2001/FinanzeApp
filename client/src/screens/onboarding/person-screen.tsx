import { useRouter } from 'expo-router';
import { Group, PageTitle, Row } from '@/components/blocks';
import { PersonFields } from '@/components/firm/company-fields';
import { FooterActions, Screen } from '@/components/layout';
import { useI18n } from '@/hooks/use-i18n';
import { useLoadSample } from '@/hooks/use-load-sample';

export function PersonScreen() {
  const { t, tr } = useI18n();
  const router = useRouter();
  const loadSample = useLoadSample();
  return (
    <Screen belowLayoutHeader footer={<FooterActions primary={{ label: t('btn.next'), iconEnd: 'next', onPress: () => router.push('/onboarding/business') }} />}>
      <PageTitle title={t('ob.h1')} lead={tr('ob.l1')} />
      <PersonFields />
      <Group>
        <Row icon="search" title={t('v2.samples')} note={tr('v2.samplesNote')} onPress={() => loadSample('hw')} />
      </Group>
    </Screen>
  );
}
