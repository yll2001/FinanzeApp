import { useRouter } from 'expo-router';
import { useAppStore } from '@/store/app-store';
import type { Order } from '@/types';

/** Krijon një punë dhe e hap; përdoret nga butoni „+“, Kreu dhe Punët. */
export function useNewOrder() {
  const router = useRouter();
  const addOrder = useAppStore((s) => s.addOrder);
  return (patch?: Partial<Order>, step = 0) => {
    const id = addOrder(patch);
    router.push({ pathname: '/order/[id]', params: { id, step: String(step) } });
  };
}
