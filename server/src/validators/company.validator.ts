import { z } from 'zod';
import { branch, fuel, hours, money, percent, rate, text, trade } from './common.js';

// No defaults here: a default would also be filled in on updates and overwrite saved values.
export const companyBody = z
  .strictObject({
    owner: text, name: text, street: text, zip: text, city: text, phone: text, email: text,
    trade, branch, taxMode: z.enum(['regel', 'klein']),
    taxNo: text, vatId: text, iban: text, bic: text, bank: text,
  })
  .partial();

const guides = z
  .strictObject({
    on: z.boolean(),
    veh: percent, vehH: money, waste: percent, mat: percent, cph: money, margin: percent, food: percent,
  })
  .partial();

export const settingsBody = z
  .strictObject({
    prodHours: hours, risk: percent, profit: percent, vat: z.number().min(0).max(100),
    due: z.int().min(0).max(365), nextInv: z.int().min(1).max(999_999), names: z.boolean(),
    invLang: z.enum(['de', 'en']), fuel, cons: rate, diesel: rate, benzin: rate, wear: rate, guides,
  })
  .partial();

export type CompanyBody = z.output<typeof companyBody>;
export type SettingsBody = z.output<typeof settingsBody>;
