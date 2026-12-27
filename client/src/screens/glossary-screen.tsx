import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, TopBar } from '@/components/layout';
import { Surface, Txt } from '@/components/ui';
import { GLOSSARY } from '@/constants/catalog';
import { useI18n } from '@/hooks/use-i18n';

/** Termat e shpjeguar. Kur hapet nga një fushë, termi i saj del i pari. */
export function GlossaryScreen() {
  const { t, tr } = useI18n();
  const router = useRouter();
  const { term } = useLocalSearchParams<{ term?: string }>();
  const terms = [...GLOSSARY].sort((a, b) => Number(b === term) - Number(a === term));
  return (
    <Screen header={<TopBar title={t('gl.title')} onBack={() => router.back()} />}>
      <Txt variant="h1" text={t('gl.title')} accessibilityRole="header" />
      <Txt variant="lead" text={tr('gl.lead')} />
      {terms.map((key) => (
        <Surface key={key} style={{ gap: 6 }}>
          <Txt variant="h3" text={t(`g.${key}.t`)} accessibilityRole="header" />
          <Txt text={tr(`g.${key}.d`)} />
        </Surface>
      ))}
    </Screen>
  );
}
