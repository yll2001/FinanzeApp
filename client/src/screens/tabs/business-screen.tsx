import { useRouter } from 'expo-router';
import { Group, PageTitle, Row } from '@/components/blocks';
import { ResetSection } from '@/components/firm/reset-section';
import { Screen } from '@/components/layout';
import { ToggleControl } from '@/components/ui/toggle-control';
import { PLANS } from '@/constants/catalog';
import { useCalcContext } from '@/hooks/use-calc-context';
import { useI18n } from '@/hooks/use-i18n';
import { languageInfo } from '@/i18n/languages';
import { useAppStore } from '@/store/app-store';
import { usePrefsStore } from '@/store/prefs-store';
import { byKit } from '@/theme';
import { fixedTotal } from '@/utils/calc';
import type { SettingsSection } from '../settings-screen';

/** Biznesi si listë cilësimesh: çdo rresht hap një temë të vetme. */
export function BusinessScreen() {
  const { t, tr, f, lang } = useI18n();
  const router = useRouter();
  const company = useAppStore((s) => s.company);
  const settings = useAppStore((s) => s.settings);
  const plan = useAppStore((s) => s.plan);
  const payment = useAppStore((s) => s.payment);
  const chosen = PLANS.find((p) => p.id === plan) ?? PLANS[0];
  const paidBy = payment === 'store' ? byKit({ ios: 'App Store', android: 'Google Play' }) : tr(payment === 'sepa' ? 'v2.paySepa' : 'v2.payCard');
  const { mode, accent, setMode } = usePrefsStore();
  const ctx = useCalcContext();
  const open = (section: SettingsSection) => () => router.push({ pathname: '/settings/[section]', params: { section } });
  return (
    <Screen inTabs>
      <PageTitle title={t('nav.firm')} />
      <Group title={t('v2.company')}>
        <Row icon="firm" title={t('firm.data')} note={company.name || tr('v2.empty')} onPress={open('company')} />
        <Row icon={`branch-${company.branch}`} title={t('br.title')} note={tr(`br.${company.branch}`)} onPress={open('branch')} />
        <Row icon="lock" title={t('firm.tax')} note={company.bank || tr('v2.empty')} onPress={open('tax')} />
      </Group>
      <Group title={t('v2.planPay')}>
        <Row icon="check" title={t('v2.plan')} note={chosen.name} onPress={open('plan')} />
        <Row icon="card" title={t('v2.pay')} note={chosen.free ? tr('plans.noPay') : paidBy} onPress={open('payment')} />
      </Group>
      <Group title={t('v2.calc')}>
        <Row icon="start" title={t('firm.fixed')} note={f.eur0(fixedTotal(ctx))} onPress={open('overhead')} />
        <Row icon="orders" title={t('firm.defaults')} note={`${tr('v2.profit')}: ${f.num(settings.profit)} %`} onPress={open('defaults')} />
        <Row icon="warning" title={t('rw.title')} onPress={open('guides')} />
      </Group>
      <Group title={t('v2.app')}>
        <Row icon="globe" title={t('firm.lang')} note={languageInfo(lang).native} onPress={() => router.push('/language')} />
        <Row icon="info" title={t('v2.dark')} control={<ToggleControl accessibilityLabel={tr('v2.dark')} value={mode === 'dark'} onChange={(on) => setMode(on ? 'dark' : 'light')} />} />
        <Row icon="trade-maler" title={t('v2.color')} note={tr(`th.${accent}`)} onPress={open('color')} />
        <Row icon="branch-free" title={t('v2.samples')} onPress={open('samples')} />
        <Row icon="search" title={t('gl.title')} onPress={() => router.push('/glossary')} />
      </Group>
      <ResetSection />
    </Screen>
  );
}
