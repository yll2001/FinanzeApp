import type { Company, Employee, FixedCost, Order, Settings, TeamMember } from '@/types';

/** Gjithçka që i duhet llogaritjes jashtë vetë punës. */
export interface CalcContext {
  company: Pick<Company, 'branch' | 'taxMode'>;
  settings: Settings;
  fixed: FixedCost[];
  employees: Employee[];
}

export type Health = 'ok' | 'low' | 'loss';

export interface TeamCost {
  member: TeamMember;
  employee: Employee;
  costPerHour: number;
  total: number;
  /** Pjesa e kostove shtesë të pagës. */
  surcharge: number;
  /** Paga e pastër për udhëtimin. */
  travelWage: number;
}

export interface OrderCalc {
  team: TeamCost[];
  labor: number;
  hours: number;
  travelHours: number;
  multiplier: number;
  materialBase: number;
  waste: number;
  drinkCost: number;
  drinkRevenue: number;
  staffSurcharge: number;
  fuelLiters: number;
  fuelCost: number;
  wearCost: number;
  vehicle: number;
  transport: number;
  machines: number;
  items: number;
  direct: number;
  overhead: number;
  risk: number;
  /** Kostoja vetjake: pika e barazimit. */
  self: number;
  wagePart: number;
  travelWage: number;
  hidden: number;
  visible: number;
  net: number;
  gross: number;
  vat: number;
  profit: number;
  margin: number;
  health: Health;
  contribution: number;
}

export type { Order };
