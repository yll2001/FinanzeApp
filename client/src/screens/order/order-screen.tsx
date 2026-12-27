import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { FooterActions, Screen, TopBar } from '@/components/layout';
import { CalculationView } from '@/components/order/calculation-view';
import { LivePrice } from '@/components/order/live-price';
import { Segmented, StepProgress } from '@/components/ui';
import { ORDER_STEPS } from '@/constants/catalog';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import type { TKey } from '@/i18n/languages';
import { plain } from '@/i18n/translate';
import { useAppStore } from '@/store/app-store';
import type { Branch } from '@/types';
import { StepDetails } from './step-details';
import { StepDrive } from './step-drive';
import { StepMaterial } from './step-material';
import { StepPrice } from './step-price';
import { StepTeam } from './step-team';

const TRADE_STEPS: TKey[] = ['os.0', 'team.title', 'os2.mat', 'os2.drive', 'os2.price'];
const STEP_TITLES: Record<Branch, TKey[]> = {
  hw: TRADE_STEPS,
  free: TRADE_STEPS,
  gastro: ['ga.s0', 'team.title', 'ga.s2', 'ga.s3', 'os2.price'],
  clean: ['cl.s0', 'team.title', 'cl.s2', 'cl.s3', 'os2.price'],
};
type View = 'input' | 'calculation';

/** Puna në pesë hapa, me „Llogaritja“ një prekje larg. */
export function OrderScreen() {
  const { t, tr } = useI18n();
  const router = useRouter();
  const params = useLocalSearchParams<{ step?: string; view?: View }>();
  const { order } = useOrder();
  const prepareInvoice = useAppStore((s) => s.prepareInvoice);
  const [step, setStep] = useState(() => Math.min(ORDER_STEPS - 1, Number(params.step) || 0));
  const [view, setView] = useState<View>(params.view ?? 'input');

  const titles = STEP_TITLES[order.branch].map((key) => t(key));
  const last = step === ORDER_STEPS - 1;
  const goTo = (next: number) => {
    setStep(next);
    setView('input');
  };
  const openInvoice = () => {
    prepareInvoice(order.id);
    router.push({ pathname: '/order/[id]/invoice', params: { id: order.id } });
  };

  return (
    <Screen
      scrollKey={`${step}-${view}`}
      header={
        <>
          <TopBar lead={tr('step', { n: step + 1, m: ORDER_STEPS })} title={titles[step]} onBack={() => router.back()}>
            <StepProgress current={step} total={ORDER_STEPS} onSelect={goTo} labels={titles.map(plain)} />
          </TopBar>
          <Segmented<View>
            value={view}
            options={[{ value: 'input', label: t('k.input') }, { value: 'calculation', label: t('k.view') }]}
            onChange={setView}
          />
          {view === 'input' && !last && <LivePrice onPress={() => setView('calculation')} />}
        </>
      }
      footer={
        <FooterActions
          secondary={step ? { label: t('btn.back'), onPress: () => goTo(step - 1) } : { label: t('btn.close'), onPress: () => router.back() }}
          primary={last ? { label: t('btn.toInvoice'), iconEnd: 'next', onPress: openInvoice } : { label: t('btn.next'), iconEnd: 'next', onPress: () => goTo(step + 1) }}
        />
      }>
      {view === 'calculation' ? (
        <CalculationView />
      ) : (
        [<StepDetails key={0} />, <StepTeam key={1} />, <StepMaterial key={2} title={titles[2]} />, <StepDrive key={3} title={titles[3]} />, <StepPrice key={4} />][step]
      )}
    </Screen>
  );
}
