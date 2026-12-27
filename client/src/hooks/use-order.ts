import { useLocalSearchParams } from 'expo-router';
import { useAppStore } from '@/store/app-store';
import type { ExtraItem, Machine, Material, Order } from '@/types';
import { calcOrder, type CalcContext, type OrderCalc } from '@/utils/calc';
import { useCalcContext } from './use-calc-context';

export type RowList = 'materials' | 'machines' | 'items';
type RowOf = { materials: Material; machines: Machine; items: ExtraItem };

export interface OrderEditor {
  order: Order;
  calc: OrderCalc;
  ctx: CalcContext;
  set: (patch: Partial<Order>) => void;
  setCustomer: (patch: Partial<Order['customer']>) => void;
  setCatering: (patch: Partial<Order['gx']>) => void;
  setCleaning: (patch: Partial<Order['cx']>) => void;
  setRow: <L extends RowList>(list: L, id: string, patch: Partial<RowOf[L]>) => void;
  addRow: <L extends RowList>(list: L, row: RowOf[L]) => void;
  removeRow: (list: RowList, id: string) => void;
}

/** Puna e hapur (nga adresa /order/[id]) bashkë me llogaritjen e saj live. */
export function useOrder(): OrderEditor {
  const { id } = useLocalSearchParams<{ id: string }>();
  const order = useAppStore((s) => s.orders.find((o) => o.id === id));
  const update = useAppStore((s) => s.updateOrder);
  const ctx = useCalcContext();
  if (!order) throw new Error('Puna nuk u gjet: order/[id]/_layout duhet ta kthejë përdoruesin.');

  return {
    order, ctx,
    calc: calcOrder(order, ctx),
    set: (patch) => update(order.id, patch),
    setCustomer: (patch) => update(order.id, (o) => ({ customer: { ...o.customer, ...patch } })),
    setCatering: (patch) => update(order.id, (o) => ({ gx: { ...o.gx, ...patch } })),
    setCleaning: (patch) => update(order.id, (o) => ({ cx: { ...o.cx, ...patch } })),
    setRow: (list, rowId, patch) =>
      update(order.id, (o) => ({ [list]: o[list].map((r) => (r.id === rowId ? { ...r, ...patch } : r)) })),
    addRow: (list, row) => update(order.id, (o) => ({ [list]: [...o[list], row] })),
    removeRow: (list, rowId) => update(order.id, (o) => ({ [list]: o[list].filter((r) => r.id !== rowId) })),
  };
}
