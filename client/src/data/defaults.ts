import type { AppData, Company, Employee, Guides, Order, Role, Settings, TimeEntry } from '@/types';
import { today } from '@/utils/date';
import { uid } from '@/utils/id';

export const DEFAULT_GUIDES: Guides = { on: true, veh: 8, vehH: 6, waste: 15, mat: 60, cph: 75, margin: 10, food: 35 };

export const DEFAULT_SETTINGS: Settings = {
  prodHours: 120, risk: 5, profit: 12, vat: 19, due: 14, nextInv: 1, names: false, invLang: 'de',
  fuel: 'diesel', cons: 9, diesel: 1.65, benzin: 1.75, wear: 0.25, guides: DEFAULT_GUIDES,
};

export const EMPTY_COMPANY: Company = {
  owner: '', name: '', street: '', zip: '', city: '', phone: '', email: '', trade: '', branch: 'hw',
  taxMode: 'regel', taxNo: '', vatId: '', iban: '', bic: '', bank: '',
};

export const emptyData = (): AppData => ({
  onboarded: false, plan: null, billing: 'monat', payment: 'store',
  company: EMPTY_COMPANY, settings: DEFAULT_SETTINGS,
  fixed: [], employees: [], orders: [], times: [],
  quick: { br: 'hw', h: 16, wage: 22, mat: 400, km: 30, gut: 1500 },
});

export function newOrder(company: Company, settings: Settings): Order {
  return {
    id: uid(), title: '', trade: company.branch === 'hw' ? company.trade : '', branch: company.branch,
    status: 'draft', date: today(),
    customer: { name: '', street: '', zip: '', city: '', email: '', ref: '' },
    team: [], materials: [], machines: [], items: [],
    dur: { w: 1, d: 5, h: 8 },
    km: 0, fuel: settings.fuel, cons: settings.cons, fuelPrice: settings[settings.fuel], wear: settings.wear, transport: 0,
    risk: settings.risk, profit: settings.profit, margin: 20, priceMode: 'markup', target: 0, gut: 0,
    gx: { guests: 0, perGuest: true, drink: 0, dm: 150 },
    cx: { area: 0, perf: 150, visits: 1, sw: 0, we: 0, night: 0, sp: 0, flat: 0 },
    invoice: null,
  };
}

export const newEmployee = (role: Role): Employee => ({
  id: uid(), name: '', role, wage: 0, lnk: 1.8, year: 1, verg: 0, std: 160,
});

export const newTimeEntry = (emp: string, order = ''): TimeEntry => ({
  id: uid(), date: today(), emp, order, mode: 'h', hours: 8, from: '07:00', to: '16:00', pause: 30, type: 'work', task: '',
});
