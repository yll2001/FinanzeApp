import { useRouter } from 'expo-router';
import { Group, Row, Verdict } from '@/components/blocks';
import { Segmented } from '@/components/ui';
import { PLANS, PRICE_PLACEHOLDER } from '@/constants/catalog';
import { useI18n } from '@/hooks/use-i18n';
import { useAppStore } from '@/store/app-store';
import type { Billing, PlanId } from '@/types';

/** Zgjedhja e paketës: e njëjta te regjistrimi dhe te Biznesi. */
export function PlanFields() {
  const { t, tr } = useI18n();
  const router = useRouter();
  const { plan, billing, setPlan, setBilling } = useAppStore();
  const chosen = PLANS.find((p) => p.id === plan) ?? PLANS[0];
  const period = tr(chosen.free ? 'plans.days14' : billing === 'jahr' ? 'plans.year' : 'plans.month');
  return (
    <>
      <Segmented<PlanId> value={chosen.id} options={PLANS.map((p) => ({ value: p.id, label: p.name }))} onChange={setPlan} />
      {!chosen.free && (
        <Segmented<Billing> value={billing} options={[{ value: 'monat', label: t('plans.monthly') }, { value: 'jahr', label: t('plans.yearly') }]} onChange={setBilling} />
      )}
      <Verdict
        label={chosen.recommended ? t('plans.rec') : chosen.name}
        value={`${chosen.free ? '0 €' : PRICE_PLACEHOLDER} / ${period}`}
        sentence={tr(chosen.free ? 'v2.planFree' : 'v2.planPaid')}
      />
      <Group title={t('v2.planHas')}>
        {chosen.features.filter(([included]) => included).map(([, key]) => <Row key={key} icon="check" title={t(key)} />)}
      </Group>
      <Group>
        <Row icon="orders" title={t('plans.compare')} onPress={() => router.push('/plans')} />
      </Group>
    </>
  );
}
