import { z } from 'zod';
import { day, money, newId, text } from './common.js';

const fixedCost = z.strictObject({ name: text, amt: money });
export const fixedCostUpdate = fixedCost.partial();
export const fixedCostCreate = fixedCostUpdate.extend(newId);

const employee = z.strictObject({
  name: text,
  role: z.enum(['meister', 'geselle', 'helfer', 'azubi']),
  wage: money, lnk: z.number().min(0).max(100), year: z.int().min(1).max(10), verg: money, std: z.number().min(0).max(1000),
});
export const employeeUpdate = employee.partial();
export const employeeCreate = employeeUpdate.extend({ ...newId, role: employee.shape.role });

const clock = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'must look like 07:00');
const time = z.strictObject({
  date: day,
  emp: z.uuid(),
  /** '' means: not for a certain order. */
  order: z.union([z.uuid(), z.literal('')]),
  mode: z.enum(['h', 'span']),
  hours: z.number().min(0).max(24),
  from: clock, to: clock, pause: z.int().min(0).max(1440),
  type: z.enum(['work', 'travel']),
  task: text,
});
export const timeUpdate = time.partial();
export const timeCreate = timeUpdate.extend({ ...newId, emp: time.shape.emp });

export type FixedCostCreate = z.output<typeof fixedCostCreate>;
export type FixedCostUpdate = z.output<typeof fixedCostUpdate>;
export type EmployeeCreate = z.output<typeof employeeCreate>;
export type EmployeeUpdate = z.output<typeof employeeUpdate>;
export type TimeCreate = z.output<typeof timeCreate>;
export type TimeUpdate = z.output<typeof timeUpdate>;
