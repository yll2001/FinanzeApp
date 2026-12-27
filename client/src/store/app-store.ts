import { create } from 'zustand';
import { emptyData, newEmployee, newOrder, newTimeEntry } from '@/data/defaults';
import type {
  AppData, Billing, Company, Employee, FixedCost, Guides, Order, PaymentMethod, PlanId, QuickInput, Role, Settings, TimeEntry,
} from '@/types';
import { invoiceNumber, today } from '@/utils/date';
import { loggedForOrder } from '@/utils/hours';
import { uid } from '@/utils/id';
import { round2 } from '@/utils/number';

/**
 * Të dhënat e aplikacionit, vetëm në memorie. Kur të vijë databaza, ndryshon vetëm ky skedar:
 * ekranet i thërrasin gjithmonë veprimet këtu dhe nuk e dinë ku ruhen të dhënat.
 */
interface AppActions {
  replaceAll: (data: AppData) => void;
  reset: () => void;
  finishOnboarding: () => void;
  setPlan: (plan: PlanId) => void;
  setBilling: (billing: Billing) => void;
  setPayment: (payment: PaymentMethod) => void;
  updateCompany: (patch: Partial<Company>) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  updateGuides: (patch: Partial<Guides>) => void;
  updateQuick: (patch: Partial<QuickInput>) => void;

  addFixed: () => void;
  updateFixed: (id: string, patch: Partial<FixedCost>) => void;
  removeFixed: (id: string) => void;

  addEmployee: (role: Role, orderId?: string) => string;
  updateEmployee: (id: string, patch: Partial<Employee>) => void;
  removeEmployee: (id: string) => void;

  addTime: (emp: string, orderId?: string) => string;
  updateTime: (id: string, patch: Partial<TimeEntry>) => void;
  removeTime: (id: string) => void;

  addOrder: (patch?: Partial<Order>) => string;
  updateOrder: (id: string, patch: Partial<Order> | ((order: Order) => Partial<Order>)) => void;
  removeOrder: (id: string) => void;
  /** Merr orët e regjistruara në fletën e orëve te ekipi i punës. */
  applyLoggedHours: (orderId: string) => void;
  /** Cakton numrin e faturës herën e parë dhe e shënon punën si të faturuar. */
  prepareInvoice: (orderId: string) => void;
}

export type AppStore = AppData & AppActions;

const patchById = <T extends { id: string }>(list: T[], id: string, patch: Partial<T>) =>
  list.map((x) => (x.id === id ? { ...x, ...patch } : x));

export const useAppStore = create<AppStore>()((set, get) => ({
  ...emptyData(),

  replaceAll: (data) => set(data),
  reset: () => set(emptyData()),
  finishOnboarding: () => set((s) => ({ onboarded: true, plan: s.plan ?? 'test' })),
  setPlan: (plan) => set({ plan }),
  setBilling: (billing) => set({ billing }),
  setPayment: (payment) => set({ payment }),
  updateCompany: (patch) => set((s) => ({ company: { ...s.company, ...patch } })),
  updateSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
  updateGuides: (patch) => set((s) => ({ settings: { ...s.settings, guides: { ...s.settings.guides, ...patch } } })),
  updateQuick: (patch) => set((s) => ({ quick: { ...s.quick, ...patch } })),

  addFixed: () => set((s) => ({ fixed: [...s.fixed, { id: uid(), name: '', amt: 0 }] })),
  updateFixed: (id, patch) => set((s) => ({ fixed: patchById(s.fixed, id, patch) })),
  removeFixed: (id) => set((s) => ({ fixed: s.fixed.filter((f) => f.id !== id) })),

  addEmployee: (role, orderId) => {
    const employee = newEmployee(role);
    set((s) => ({
      employees: [...s.employees, employee],
      orders: s.orders.map((o) =>
        o.id === orderId
          ? { ...o, team: [...o.team, { emp: employee.id, hw: round2(o.dur.w * o.dur.d * o.dur.h), ht: 0, calc: o.dur }] }
          : o,
      ),
    }));
    return employee.id;
  },
  updateEmployee: (id, patch) => set((s) => ({ employees: patchById(s.employees, id, patch) })),
  removeEmployee: (id) =>
    set((s) => ({
      employees: s.employees.filter((e) => e.id !== id),
      orders: s.orders.map((o) => ({ ...o, team: o.team.filter((m) => m.emp !== id) })),
      times: s.times.filter((x) => x.emp !== id),
    })),

  addTime: (emp, orderId) => {
    const entry = newTimeEntry(emp, orderId);
    set((s) => ({ times: [...s.times, entry] }));
    return entry.id;
  },
  updateTime: (id, patch) => set((s) => ({ times: patchById(s.times, id, patch) })),
  removeTime: (id) => set((s) => ({ times: s.times.filter((x) => x.id !== id) })),

  addOrder: (patch) => {
    const { company, settings } = get();
    const order = { ...newOrder(company, settings), ...patch };
    set((s) => ({ orders: [order, ...s.orders] }));
    return order.id;
  },
  updateOrder: (id, patch) =>
    set((s) => ({ orders: s.orders.map((o) => (o.id === id ? { ...o, ...(typeof patch === 'function' ? patch(o) : patch) } : o)) })),
  removeOrder: (id) =>
    set((s) => ({
      orders: s.orders.filter((o) => o.id !== id),
      times: s.times.map((x) => (x.order === id ? { ...x, order: '' } : x)),
    })),
  applyLoggedHours: (orderId) => {
    const logged = loggedForOrder(get().times, orderId);
    get().updateOrder(orderId, (o) => {
      const known = o.team.map((m) => {
        const hours = logged[m.emp];
        return hours ? { ...m, hw: hours.work || m.hw, ht: hours.travel || m.ht } : m;
      });
      const added = Object.entries(logged)
        .filter(([emp]) => !o.team.some((m) => m.emp === emp))
        .map(([emp, hours]) => ({ emp, hw: hours.work, ht: hours.travel, calc: o.dur }));
      return { team: [...known, ...added] };
    });
  },
  prepareInvoice: (orderId) => {
    const order = get().orders.find((o) => o.id === orderId);
    if (!order) return;
    const { settings, updateOrder, updateSettings } = get();
    if (!order.invoice) {
      updateOrder(orderId, { invoice: { no: invoiceNumber(settings.nextInv), date: today(), sdate: order.date } });
      updateSettings({ nextInv: settings.nextInv + 1 });
    }
    if (order.status !== 'done') updateOrder(orderId, { status: 'billed' });
  },
}));
