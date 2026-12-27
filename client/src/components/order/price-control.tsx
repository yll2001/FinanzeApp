import { Segmented, Slider, Stepper, Surface } from '@/components/ui';
import { useI18n } from '@/hooks/use-i18n';
import { useOrder } from '@/hooks/use-order';
import type { PriceMode } from '@/types';

const MODES: PriceMode[] = ['markup', 'margin', 'price'];

/** Çmimi caktohet me shtesë mbi kostot, me marzh të synuar ose si shumë fikse. */
export function PriceControl() {
  const { t } = useI18n();
  const { order, calc, set } = useOrder();
  return (
    <Surface style={{ gap: 14 }}>
      <Segmented
        label={t('p2.mode')}
        value={order.priceMode}
        options={MODES.map((m) => ({ value: m, label: t(`p2.${m}`) }))}
        onChange={(priceMode) => set({ priceMode, ...(priceMode === 'price' && !order.target && { target: Math.round(calc.net) }) })}
      />
      {order.priceMode === 'markup' && <Slider label={t('p2.markupL')} min={0} max={60} value={order.profit} onChange={(profit) => set({ profit })} />}
      {order.priceMode === 'margin' && <Slider label={t('p2.marginL')} min={0} max={60} value={order.margin} onChange={(margin) => set({ margin })} />}
      {order.priceMode === 'price' && <Stepper label={t('p2.priceL')} step={50} value={order.target} onChange={(target) => set({ target })} />}
    </Surface>
  );
}
