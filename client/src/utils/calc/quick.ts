import type { Branch, QuickInput } from '@/types';
import { sum } from '../number';
import { healthOf } from './order';
import type { CalcContext, Health } from './types';
import { overheadPerHour } from './wages';

const WASTE_PCT: Record<Branch, number> = { hw: 8, gastro: 6, clean: 0, free: 5 };
const DEFAULT_FACTOR = 1.75;
const DEFAULT_OVERHEAD = 12;

export interface QuickCalc {
  factor: number;
  wastePct: number;
  surcharge: number;
  overhead: number;
  waste: number;
  drive: number;
  risk: number;
  self: number;
  recommended: number;
  profit: number;
  margin: number;
  hidden: number;
  health: Health;
}

/** Llogaritësi i shpejtë në Kreu: pesë numra → a mjafton çmimi. */
export function calcQuick(q: QuickInput, ctx: CalcContext): QuickCalc {
  const { settings, employees } = ctx;
  const factor = employees.length ? sum(employees, (e) => e.lnk) / employees.length : DEFAULT_FACTOR;
  const wastePct = WASTE_PCT[q.br];
  const wages = q.h * q.wage;
  const surcharge = wages * (factor - 1);
  const overhead = q.h * (overheadPerHour(ctx) || DEFAULT_OVERHEAD);
  const waste = (q.mat * wastePct) / 100;
  const drive = q.km * ((settings.cons / 100) * settings[settings.fuel] + settings.wear);
  const base = wages + surcharge + overhead + q.mat + waste + drive;
  const risk = (base * settings.risk) / 100;
  const self = base + risk;
  const profit = q.gut - self;
  const margin = q.gut ? profit / q.gut : 0;
  return {
    factor, wastePct, surcharge, overhead, waste, drive, risk, self,
    recommended: self * (1 + settings.profit / 100),
    profit, margin,
    hidden: surcharge + overhead + waste + risk,
    health: q.gut ? healthOf(margin, settings.guides.margin) : 'low',
  };
}
