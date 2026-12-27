import type { Employee } from '@/types';
import { parseNumber, sum } from '../number';
import type { CalcContext } from './types';

/** Baza e orës: paga bruto; te nxënësi paga e praktikës ÷ orët e muajit. */
export const baseWage = (e: Employee) => (e.role === 'azubi' ? (e.std ? e.verg / e.std : 0) : e.wage);

/** Kostoja e brendshme për orë = baza × faktori i kostove shtesë. */
export const costPerHour = (e: Employee) => baseWage(e) * e.lnk;

export const fixedTotal = (ctx: Pick<CalcContext, 'fixed'>) => sum(ctx.fixed, (f) => parseNumber(f.amt));

/** Kostot e përgjithshme për orë produktive. */
export const overheadPerHour = (ctx: Pick<CalcContext, 'fixed' | 'settings'>) =>
  ctx.settings.prodHours ? fixedTotal(ctx) / ctx.settings.prodHours : 0;

/** Propozimi i tarifës së faturimit për orë. */
export const billingRate = (e: Employee, ctx: Pick<CalcContext, 'fixed' | 'settings'>) =>
  (costPerHour(e) + overheadPerHour(ctx)) * (1 + ctx.settings.risk / 100) * (1 + ctx.settings.profit / 100);
