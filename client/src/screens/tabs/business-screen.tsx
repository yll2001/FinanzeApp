import { useRouter } from 'expo-router';
import { AppearanceSection } from '@/components/firm/appearance-section';
import { BranchFields } from '@/components/firm/branch-fields';
import { AddressFields, PersonFields } from '@/components/firm/company-fields';
import { DefaultsSection } from '@/components/firm/defaults-section';
import { GuidesSection } from '@/components/firm/guides-section';
import { OverheadSection } from '@/components/firm/overhead-section';
import { ResetSection } from '@/components/firm/reset-section';
import { TaxFields } from '@/components/firm/tax-fields';
import { SamplePicker } from '@/components/home/sample-picker';
import { Screen } from '@/components/layout';
import { Button, Section, Surface, Txt } from '@/components/ui';
import { PLANS } from '@/constants/catalog';
import { useI18n } from '@/hooks/use-i18n';
import { languageInfo } from '@/i18n/languages';
import { useAppStore } from '@/store/app-store';

const CARD = { gap: 14 };

export function BusinessScreen() {
  const { t, tr, lang } = useI18n();
  const router = useRouter();
  const plan = useAppStore((s) => s.plan);
  const { branch, trade } = useAppStore((s) => s.company);
  const update = useAppStore((s) => s.updateCompany);
  const language = languageInfo(lang);
  return (
    <Screen inTabs>
      <Txt variant="h1" text={t('nav.firm')} accessibilityRole="header" />
      <Section title={t('firm.lang')}>
        <Button variant="outline" iconEnd="chevron" label={`${language.native} (${language.german})`} onPress={() => router.push('/language')} />
      </Section>
      <AppearanceSection />
      <Section title={t('firm.data')}>
        <Surface style={CARD}>
          <PersonFields />
          <AddressFields />
        </Surface>
      </Section>
      <Section title={t('br.title')}>
        <Surface style={CARD}>
          <BranchFields hints branch={branch} trade={trade} onChange={update} />
        </Surface>
      </Section>
      <Section title={t('firm.tax')}>
        <Surface style={CARD}>
          <TaxFields />
        </Surface>
      </Section>
      <OverheadSection />
      <DefaultsSection />
      <GuidesSection />
      <Section title={t('firm.more')}>
        <Button label={tr('firm.plan', { x: PLANS.find((p) => p.id === plan)?.name ?? PLANS[0].name })} onPress={() => router.push('/plans')} />
        <Button label={t('firm.glossary')} onPress={() => router.push('/glossary')} />
      </Section>
      <Section title={t('demo.title')}>
        <SamplePicker />
      </Section>
      <ResetSection />
    </Screen>
  );
}
