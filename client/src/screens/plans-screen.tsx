import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Screen, TopBar } from '@/components/layout';
import { Button, Icon, Pill, Section, Segmented, Surface, Txt } from '@/components/ui';
import { PLANS, PRICE_PLACEHOLDER } from '@/constants/catalog';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';
import { useColors } from '@/theme';
import type { Billing, PlanId } from '@/types';

export function PlansScreen() {
  const { t, tr } = useI18n();
  const c = useColors();
  const router = useRouter();
  const { plan, billing, onboarded, setPlan, setBilling, finishOnboarding } = useAppStore();
  const choose = (id: PlanId) => {
    setPlan(id);
    if (onboarded) return router.back();
    finishOnboarding();
    router.dismissTo('/(tabs)');
  };
  const compare: [string, string, string, string][] = [
    [tr('nav.orders'), tr('cmp.upTo3'), tr('cmp.unlimited'), tr('cmp.unlimited')],
    [tr('cmp.emp'), tr('cmp.all'), tr('cmp.upTo3'), tr('cmp.unlimited')],
    [tr('pf.einv'), '✓', '✓', '✓'],
    [tr('pf.hours'), '✓', '–', '✓'],
    [tr('pf.logins'), '–', '–', '✓'],
    [tr('pf.tpl'), '–', '–', '✓'],
    [tr('cmp.price'), '0 €', PRICE_PLACEHOLDER, PRICE_PLACEHOLDER],
  ];
  return (
    <Screen header={<TopBar title={t('plans')} onBack={router.canGoBack() ? () => router.back() : undefined} />}>
      <Segmented<Billing> value={billing} options={[{ value: 'monat', label: t('plans.monthly') }, { value: 'jahr', label: t('plans.yearly') }]} onChange={setBilling} />
      {PLANS.map((p) => (
        <Surface key={p.id} style={[styles.plan, p.recommended && { borderWidth: 2, borderColor: c.accent }]}>
          <View style={styles.head}>
            <Txt variant="h2" text={p.name} style={styles.grow} />
            {p.recommended && <Pill tone="info" label={t('plans.rec')} />}
            {p.free && <Pill tone="ok" label={t('plans.noPay')} />}
          </View>
          <Txt variant="figure" text={p.free ? tr('plans.free') : PRICE_PLACEHOLDER}>
            <Txt variant="note" text={` / ${tr(p.free ? 'plans.days14' : billing === 'jahr' ? 'plans.year' : 'plans.month')}`} />
          </Txt>
          {p.features.map(([included, key]) => (
            <View key={key} style={styles.head}>
              <Icon name={included ? 'check' : 'close'} size={18} strokeWidth={3} color={included ? c.ok : c.muted} />
              <Txt text={t(key)} color={included ? undefined : c.muted} style={styles.grow} />
            </View>
          ))}
          <Button variant={p.recommended ? 'primary' : 'tonal'} label={plan === p.id ? t('btn.chosen') : tr('btn.choose', { x: p.name })} icon={plan === p.id ? 'check' : undefined} onPress={() => choose(p.id)} />
        </Surface>
      ))}
      <Section title={t('plans.compare')}>
        <Surface>
          {[['', ...PLANS.map((p) => p.name)], ...compare].map((row, i) => (
            <View key={i} style={[styles.line, { borderColor: c.line }]}>
              {row.map((cell, j) => (
                <Txt key={j} variant={i && j ? 'small' : 'label'} text={cell} align={j ? 'center' : undefined} style={j ? styles.cell : styles.name} />
              ))}
            </View>
          ))}
        </Surface>
        <Txt variant="note" text={tr('plans.note')} />
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  plan: { gap: 11, padding: 20 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  grow: { flex: 1 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth },
  name: { flex: 1.5 },
  cell: { flex: 1 },
});
