import { DICTIONARIES, type TKey } from '@/i18n/languages';
import { INVOICE_TEXTS } from '@/i18n/invoice-texts';
import type { Order, Unit } from '@/types';
import { addDays, today } from '../date';
import { round2, sum } from '../number';
import type { CalcContext, OrderCalc } from './types';

type LineKind = 'work' | 'travel' | 'surcharge' | 'material' | 'drink' | 'vehicle' | 'transport' | 'machine' | 'item';

export interface InvoiceLine {
  name: string;
  qty: number;
  unit: Unit;
  unitPrice: number;
  amount: number;
  kind: LineKind;
}

export interface InvoiceCalc {
  lines: InvoiceLine[];
  net: number;
  tax: number;
  gross: number;
  rate: number;
  small: boolean;
  due: string;
}

/**
 * Çdo kosto direkte bëhet zë i faturës. Kostot e përgjithshme, rreziku dhe fitimi
 * shpërndahen me faktorin neto ÷ kosto direkte, që klienti të mos i shohë veç.
 */
export function calcInvoice(order: Order, c: OrderCalc, ctx: CalcContext): InvoiceCalc {
  const { settings } = ctx;
  const T = INVOICE_TEXTS[settings.invLang];
  const dictionary = DICTIONARIES[settings.invLang];
  const roles = order.branch === 'gastro' || order.branch === 'clean' ? T.roles2 : T.roles;
  const nameOf = (row: { name: string | null; k: string }) => row.name || dictionary[row.k as TKey] || '';

  const directTotal = c.direct + c.drinkCost;
  const factor = directTotal ? c.net / directTotal : 0;
  const lines: InvoiceLine[] = [];
  const add = (kind: LineKind, name: string, qty: number, unit: Unit, cost: number) => {
    if (qty <= 0 || cost <= 0) return;
    const unitPrice = round2(cost * factor);
    lines.push({ kind, name, qty, unit, unitPrice, amount: round2(qty * unitPrice) });
  };

  for (const x of c.team) {
    const year = x.employee.role === 'azubi' ? ` (${T.year.replace('{n}', String(x.employee.year))})` : '';
    const person = settings.names ? ` – ${x.employee.name}` : '';
    add('work', `${T.work} ${roles[x.employee.role]}${year}${person}`, x.member.hw, 'h', x.costPerHour);
  }
  if (c.travelHours > 0) add('travel', T.travel, c.travelHours, 'h', sum(c.team, (x) => x.member.ht * x.costPerHour) / c.travelHours);
  add('surcharge', T.sur, 1, 'pausch', c.staffSurcharge);
  order.materials.forEach((m) => add('material', nameOf(m), round2(m.q * c.multiplier), m.unit, m.p * (1 + m.v / 100)));
  add('drink', T.drinks, 1, 'pausch', c.drinkCost);
  if (order.km > 0) add('vehicle', T.veh, order.km, 'km', c.vehicle / order.km);
  add('transport', T.transport, 1, 'pausch', c.transport);
  order.machines.forEach((m) => add('machine', `${T.mach} ${nameOf(m)}`, m.h, 'h', m.rate));
  order.items.filter((i) => i.on).forEach((i) => add('item', nameOf(i), i.q, i.unit, i.p));

  // Dallimi nga rrumbullakimi hyn te zëri i fundit, që shuma = çmimi i ofertës.
  const diff = round2(round2(c.net) - sum(lines, (l) => l.amount));
  const last = lines.at(-1);
  if (last && diff && Math.abs(diff) < 5) {
    last.amount = round2(last.amount + diff);
    last.unitPrice = round2(last.amount / last.qty);
  }

  const net = round2(sum(lines, (l) => l.amount));
  const small = ctx.company.taxMode === 'klein';
  const rate = small ? 0 : settings.vat;
  const tax = round2((net * rate) / 100);
  return { lines, net, tax, gross: round2(net + tax), rate, small, due: addDays(order.invoice?.date ?? today(), settings.due) };
}

export interface OfferGroup {
  label: string;
  amount: number;
}

/** Klienti sheh vetëm grupe: puna, materiali, udhëtimi dhe shërbimet e tjera. */
export function offerGroups(invoice: InvoiceCalc, ctx: CalcContext): OfferGroup[] {
  const T = INVOICE_TEXTS[ctx.settings.invLang];
  const groups: [string, LineKind[]][] = [
    [T.grpWork, ['work', 'travel', 'surcharge']],
    [T.grpMat, ['material', 'drink']],
    [T.grpDrive, ['vehicle', 'transport']],
    [T.grpOther, ['machine', 'item']],
  ];
  return groups
    .map(([label, kinds]) => ({ label, amount: sum(invoice.lines.filter((l) => kinds.includes(l.kind)), (l) => l.amount) }))
    .filter((g) => g.amount > 0.004);
}
