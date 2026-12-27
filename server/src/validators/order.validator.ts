import { z } from 'zod';
import { branch, day, fuel, hours, money, newId, percent, rate, text, trade, unit } from './common.js';

const duration = z.strictObject({ w: hours, d: hours, h: hours });
const row = { id: z.string().max(60), k: z.string().max(60), name: text.nullable() };
const quantity = z.number().min(0).max(10_000_000);

const order = z.strictObject({
  title: text, trade, branch,
  status: z.enum(['draft', 'offer', 'work', 'billed', 'done']),
  date: day,
  customer: z.strictObject({ name: text, street: text, zip: text, city: text, email: text, ref: text }).partial(),
  team: z
    .array(z.strictObject({ emp: z.uuid(), hw: hours, ht: hours, calc: duration }))
    .max(200)
    .refine((team) => new Set(team.map((m) => m.emp)).size === team.length, 'an employee is in the team twice'),
  materials: z.array(z.strictObject({ ...row, q: quantity, unit, p: money, v: percent })).max(500),
  machines: z.array(z.strictObject({ ...row, h: hours, rate: money })).max(500),
  items: z.array(z.strictObject({ ...row, q: quantity, unit, p: money, hidden: z.boolean(), on: z.boolean() })).max(500),
  dur: duration,
  km: z.number().min(0).max(1_000_000), fuel, cons: rate, fuelPrice: rate, wear: rate, transport: money,
  risk: percent, profit: percent, margin: percent, priceMode: z.enum(['markup', 'margin', 'price']), target: money, gut: money,
  gx: z.strictObject({ guests: quantity, perGuest: z.boolean(), drink: money, dm: percent }),
  cx: z.strictObject({
    area: quantity, perf: quantity, visits: quantity, sw: percent, we: percent, night: percent, sp: percent, flat: money,
  }),
});
export const orderUpdate = order.partial();
export const orderCreate = orderUpdate.extend(newId);

export const invoiceCreate = z.strictObject({
  date: day.optional(),
  sdate: day.optional(),
  lines: z
    .array(
      z.strictObject({
        name: text.min(1), qty: z.number().positive().max(10_000_000), unit, unitPrice: money, amount: money,
        kind: z.enum(['work', 'travel', 'surcharge', 'material', 'drink', 'vehicle', 'transport', 'machine', 'item']),
      }),
    )
    .min(1)
    .max(1000),
});

export type OrderCreate = z.output<typeof orderCreate>;
export type OrderUpdate = z.output<typeof orderUpdate>;
export type InvoiceCreate = z.output<typeof invoiceCreate>;
