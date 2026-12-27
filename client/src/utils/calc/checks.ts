import type { TKey } from '@/i18n/languages';
import type { Material, Order } from '@/types';
import type { CalcContext, OrderCalc } from './types';

/** Vlera në mesazh; formatohet te ekrani, sipas gjuhës. `share` është në % (8 → „8 %“). */
export type MessageValue =
  | { kind: 'eur' | 'ratio' | 'share' | 'num'; value: number }
  | { kind: 'text'; value: string }
  | { kind: 'waste'; item: Material; value: number };

export interface Message {
  key: TKey;
  vars?: Record<string, MessageValue>;
}

export type CheckId = 'margin' | 'cph' | 'food' | 'veh' | 'waste' | 'mat';

export interface CostCheck {
  id: CheckId;
  level: 'warn' | 'loss';
  title: Message;
  lines: Message[];
  reference: Message;
  /** Marzhi që propozohet me një prekje. */
  applyMargin?: number;
}

const eur = (value: number): MessageValue => ({ kind: 'eur', value });
const ratio = (value: number): MessageValue => ({ kind: 'ratio', value });
const share = (value: number): MessageValue => ({ kind: 'share', value });
const num = (value: number): MessageValue => ({ kind: 'num', value });
const text = (value: string): MessageValue => ({ kind: 'text', value });

const MAX_USUAL_CONSUMPTION = 14;

/** Kontrolli i vlerave orientuese: çfarë bie në sy te kjo punë. */
export function checkCosts(order: Order, c: OrderCalc, ctx: CalcContext): CostCheck[] {
  const g = ctx.settings.guides;
  if (!g.on) return [];
  const checks: CostCheck[] = [];
  const isGastro = order.branch === 'gastro';

  if (c.self > 0 && c.net > 0 && c.margin * 100 < g.margin - 0.05) {
    const loss = c.profit < 0;
    const missing = c.self / (1 - g.margin / 100) - c.net;
    const lines: Message[] = [
      { key: loss ? 'w.marginLoss' : 'w.marginLow', vars: { x: eur(Math.abs(c.profit)), m: ratio(c.margin), r: share(g.margin), d: eur(missing) } },
    ];
    if (c.labor / c.self > 0.5) lines.push({ key: 'w.labor', vars: { p: ratio(c.labor / c.self) } });
    checks.push({
      id: 'margin', level: loss ? 'loss' : 'warn', title: { key: loss ? 'w.marginLossT' : 'w.marginLowT' }, lines,
      reference: { key: 'w.rwMargin', vars: { p: share(g.margin) } }, applyMargin: g.margin,
    });
  }

  const expensive = c.team.filter((x) => x.costPerHour > g.cph && x.member.hw + x.member.ht > 0);
  if (expensive.length) {
    checks.push({
      id: 'cph', level: 'warn', title: { key: 'w.cphT' },
      lines: expensive.slice(0, 3).map((x) => ({ key: 'w.cph', vars: { n: text(x.employee.name), x: eur(x.costPerHour) } })),
      reference: { key: 'w.rwCph', vars: { x: eur(g.cph) } },
    });
  }

  const material = c.materialBase + c.waste;
  const food = material + c.drinkCost;
  if (isGastro && food > 0 && c.net > 0 && (food / c.net) * 100 > g.food) {
    checks.push({
      id: 'food', level: 'warn', title: { key: 'w.foodT' }, lines: [{ key: 'w.food', vars: { p: ratio(food / c.net) } }],
      reference: { key: 'w.rwFood', vars: { p: share(g.food) } },
    });
  }

  const drive = c.vehicle + c.transport;
  const workHours = c.hours - c.travelHours;
  const driveLines: Message[] = [];
  if (drive > 0 && c.net > 0 && (drive / c.net) * 100 > g.veh) driveLines.push({ key: 'w.vehShare', vars: { p: ratio(drive / c.net) } });
  if (drive > 0 && workHours > 0 && drive / workHours > g.vehH) driveLines.push({ key: 'w.vehHour', vars: { x: eur(drive / workHours) } });
  if (order.km > 0 && order.cons > MAX_USUAL_CONSUMPTION) driveLines.push({ key: 'w.vehCons', vars: { x: num(order.cons) } });
  if (driveLines.length) {
    checks.push({
      id: 'veh', level: 'warn', title: { key: 'w.vehT' }, lines: driveLines,
      reference: { key: 'w.rwVeh', vars: { p: share(g.veh), x: eur(g.vehH) } },
    });
  }

  const wasteful = order.materials.filter((m) => m.v > g.waste && m.q * m.p > 0);
  if (wasteful.length) {
    checks.push({
      id: 'waste', level: 'warn', title: { key: isGastro ? 'w.spoilT' : 'w.wasteT' },
      lines: wasteful.slice(0, 2).map((m) => ({
        key: isGastro ? 'w.spoil' : 'w.waste',
        vars: { p: share(m.v), x: { kind: 'waste', item: m, value: (m.q * m.p * m.v) / 100 } },
      })),
      reference: { key: 'w.rwWaste', vars: { p: share(g.waste) } },
    });
  }

  if (!isGastro && material > 0 && c.self > 0 && (material / c.self) * 100 > g.mat) {
    checks.push({
      id: 'mat', level: 'warn', title: { key: 'w.matT' }, lines: [{ key: 'w.mat', vars: { p: ratio(material / c.self) } }],
      reference: { key: 'w.rwMat', vars: { p: share(g.mat) } },
    });
  }
  return checks;
}

