import type { Branch, OrderStatus, PlanId, Role, Trade, Unit } from '@/types';

export const BRANCHES: Branch[] = ['hw', 'gastro', 'clean', 'free'];
export const TRADES: Trade[] = ['shk', 'maler', 'tischler', 'gala', 'dach', 'fliesen'];
export const ROLES: Role[] = ['meister', 'geselle', 'helfer', 'azubi'];
export const STATUSES: OrderStatus[] = ['draft', 'offer', 'work', 'billed', 'done'];
export const UNITS: Unit[] = ['h', 'Stk', 'm', 'm²', 'm³', 'kg', 't', 'l', 'km', 'Tag', 'pausch'];

export const GLOSSARY = [
  'cph', 'bill', 'lnk', 'travel', 'waste', 'ovh', 'risk', 'machine', 'hidden', 'klein', 'einv', 'leit', 'gobd',
] as const;
export type GlossaryKey = (typeof GLOSSARY)[number];

export const ORDER_STEPS = 5;
export const INTRO_SLIDES = 5;

/** Paketat. Çmimet mungojnë ende: vendosen kur të caktohen nga pronari i projektit. */
export const PLANS = [
  {
    id: 'test', name: 'Test', free: true, recommended: false,
    features: [[true, 'pf.allTeam'], [true, 'pf.max3'], [true, 'pf.einvTest'], [false, 'pf.afterTest']],
  },
  {
    id: 'solo', name: 'Solo', free: false, recommended: false,
    features: [[true, 'pf.unlimited'], [true, 'pf.calc'], [true, 'pf.einv'], [true, 'pf.emp3'], [false, 'pf.logins']],
  },
  {
    id: 'team', name: 'Team', free: false, recommended: true,
    features: [[true, 'pf.allSolo'], [true, 'pf.empAll'], [true, 'pf.hours'], [true, 'pf.logins'], [true, 'pf.tpl'], [true, 'pf.stats']],
  },
] as const satisfies readonly { id: PlanId; name: string; free: boolean; recommended: boolean; features: readonly (readonly [boolean, string])[] }[];

export const PRICE_PLACEHOLDER = '[PREIS] €';
