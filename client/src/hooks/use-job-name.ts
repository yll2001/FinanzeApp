import type { Label } from '@/i18n/translate';
import { useI18n } from './use-i18n';
import { useOrder } from './use-order';

/** Emri i punës për kokën e nënfaqeve. */
export function useJobName(): Label {
  const { t } = useI18n();
  const { order } = useOrder();
  return order.title || t('v2.new');
}
