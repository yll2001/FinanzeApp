import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { PageTitle } from '@/components/blocks/page-title';
import { useI18n } from '@/hooks/use-i18n';
import type { Label } from '@/i18n/translate';
import { FooterActions } from './footer-actions';
import { Screen } from './screen';
import { TopBar } from './top-bar';

/** Shablloni i çdo nënfaqeje: një titull, një temë, „Gati“. */
export function PartPage({ title, lead, from, children }: { title: Label; lead?: string; from: Label; children: ReactNode }) {
  const { t } = useI18n();
  const router = useRouter();
  return (
    <Screen
      header={<TopBar onBack={() => router.back()} title={from} />}
      footer={<FooterActions primary={{ label: t('btn.done'), icon: 'check', onPress: () => router.back() }} />}>
      <PageTitle title={title} lead={lead} />
      {children}
    </Screen>
  );
}
