import { useLocalSearchParams } from 'expo-router';
import type { ComponentType } from 'react';
import { AppearanceSection } from '@/components/firm/appearance-section';
import { BranchFields } from '@/components/firm/branch-fields';
import { AddressFields, PersonFields } from '@/components/firm/company-fields';
import { DefaultsSection } from '@/components/firm/defaults-section';
import { GuidesSection } from '@/components/firm/guides-section';
import { OverheadSection } from '@/components/firm/overhead-section';
import { PaymentFields } from '@/components/firm/payment-fields';
import { PlanFields } from '@/components/firm/plan-fields';
import { TaxFields } from '@/components/firm/tax-fields';
import { SamplePicker } from '@/components/home/sample-picker';
import { PartPage } from '@/components/layout';
import { useI18n } from '@/hooks/use-i18n';
import type { TKey } from '@/i18n/languages';
import { useAppStore } from '@/store/app-store';

function Company() {
  return (
    <>
      <AddressFields />
      <PersonFields />
    </>
  );
}

function BranchChoice() {
  const { branch, trade } = useAppStore((s) => s.company);
  const update = useAppStore((s) => s.updateCompany);
  return <BranchFields branch={branch} trade={trade} onChange={update} />;
}

const SECTIONS = {
  company: ['firm.data', Company],
  branch: ['br.title', BranchChoice],
  tax: ['firm.tax', TaxFields],
  plan: ['v2.plan', PlanFields],
  payment: ['v2.pay', PaymentFields],
  overhead: ['firm.fixed', OverheadSection],
  defaults: ['firm.defaults', DefaultsSection],
  guides: ['rw.title', GuidesSection],
  color: ['v2.color', AppearanceSection],
  samples: ['v2.samples', SamplePicker],
} as const satisfies Record<string, readonly [TKey, ComponentType]>;
export type SettingsSection = keyof typeof SECTIONS;

/** Një temë e Biznesit për faqe. */
export function SettingsScreen() {
  const { t } = useI18n();
  const { section } = useLocalSearchParams<{ section: SettingsSection }>();
  const [title, Content] = SECTIONS[section];
  return (
    <PartPage title={t(title)} from={t('nav.firm')}>
      <Content />
    </PartPage>
  );
}
