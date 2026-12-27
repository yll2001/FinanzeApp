import type { Order } from '@/types';
import { clamp, sum, round2 } from '../number';
import type { CalcContext, Health, OrderCalc, TeamCost } from './types';
import { baseWage, costPerHour, overheadPerHour } from './wages';

/** Rrumbullakoset si në faturë, që oferta dhe fatura të kenë të njëjtin total. */
export const grossOf = (net: number, vat: number) => round2(round2(net) + round2((round2(net) * vat) / 100));

export const healthOf = (margin: number, minMargin: number): Health =>
  margin < 0 ? 'loss' : margin * 100 < minMargin - 0.05 ? 'low' : 'ok';

/** Llogaritja e plotë e një pune: nga kostot te çmimi neto, marzhi dhe fitimi. */
export function calcOrder(order: Order, ctx: CalcContext): OrderCalc {
  const team: TeamCost[] = order.team.flatMap((member) => {
    const employee = ctx.employees.find((e) => e.id === member.emp);
    if (!employee) return [];
    const base = baseWage(employee);
    const rate = costPerHour(employee);
    const hours = member.hw + member.ht;
    return [{ member, employee, costPerHour: rate, total: hours * rate, surcharge: hours * base * (employee.lnk - 1), travelWage: member.ht * base }];
  });

  const labor = sum(team, (x) => x.total);
  const hours = sum(team, (x) => x.member.hw + x.member.ht);
  const travelHours = sum(team, (x) => x.member.ht);

  // Gastronomia: sasitë mund të jenë për mysafir; pijet kanë shtesën e vet.
  const isGastro = order.branch === 'gastro';
  const multiplier = isGastro && order.gx.perGuest ? Math.max(0, order.gx.guests) : 1;
  const materialBase = sum(order.materials, (m) => m.q * m.p) * multiplier;
  const waste = sum(order.materials, (m) => (m.q * m.p * m.v) / 100) * multiplier;
  const drinkCost = isGastro ? order.gx.guests * order.gx.drink : 0;
  const drinkRevenue = drinkCost * (1 + order.gx.dm / 100);

  // Pastrimi: shtesat për fundjavë, natë dhe pastrim special mbi pagat.
  const staffSurcharge = order.branch === 'clean' ? (labor * (order.cx.we + order.cx.night + order.cx.sp)) / 100 : 0;

  const fuelLiters = (order.km * order.cons) / 100;
  const fuelCost = fuelLiters * order.fuelPrice;
  const wearCost = order.km * order.wear;
  const vehicle = fuelCost + wearCost;

  const machines = sum(order.machines, (m) => m.h * m.rate);
  const activeItems = order.items.filter((i) => i.on);
  const items = sum(activeItems, (i) => i.q * i.p);
  const hiddenItems = sum(activeItems.filter((i) => i.hidden), (i) => i.q * i.p);

  const direct = labor + staffSurcharge + materialBase + waste + vehicle + order.transport + machines + items;
  const overhead = hours * overheadPerHour(ctx);
  const risk = ((direct + overhead) * order.risk) / 100;
  const selfWithoutDrinks = direct + overhead + risk;
  const self = selfWithoutDrinks + drinkCost;

  const targetMargin = clamp(order.margin, 0, 90);
  const net =
    order.priceMode === 'price' && order.target > 0
      ? order.target
      : order.priceMode === 'margin'
        ? self / (1 - targetMargin / 100)
        : selfWithoutDrinks * (1 + order.profit / 100) + drinkRevenue;

  const profit = net - self;
  const margin = net ? profit / net : 0;
  const surcharges = sum(team, (x) => x.surcharge);
  const travelWage = sum(team, (x) => x.travelWage);
  const hidden = surcharges + travelWage + waste + wearCost + machines + hiddenItems + overhead + risk;
  const vat = ctx.company.taxMode === 'klein' ? 0 : ctx.settings.vat;

  return {
    team, labor, hours, travelHours, multiplier, materialBase, waste, drinkCost, drinkRevenue, staffSurcharge,
    fuelLiters, fuelCost, wearCost, vehicle, transport: order.transport, machines, items, direct, overhead, risk, self,
    wagePart: surcharges, travelWage, hidden, visible: self - hidden,
    net, gross: grossOf(net, vat), vat, profit, margin,
    health: healthOf(margin, ctx.settings.guides.margin),
    contribution: net - direct - drinkCost,
  };
}

export interface GutCheck {
  profit: number;
  margin: number;
  health: Health;
  /** Sa më lart është çmimi i rekomanduar. */
  difference: number;
}

/** Ndjesia vs. realiteti; `null` kur përdoruesi s'ka shkruar çmim. */
export function checkGut(order: Order, calc: OrderCalc, ctx: CalcContext): GutCheck | null {
  if (!order.gut) return null;
  const profit = order.gut - calc.self;
  const margin = profit / order.gut;
  return { profit, margin, health: healthOf(margin, ctx.settings.guides.margin), difference: calc.net - order.gut };
}

/** Pastrimi: orët për ndërhyrje dhe gjithsej, nga sipërfaqja dhe rendimenti. */
export function cleaningHours(order: Order) {
  const perVisit = order.cx.perf ? order.cx.area / order.cx.perf : 0;
  return { perVisit, total: perVisit * Math.max(1, order.cx.visits) };
}
