/** Llojet e të dhënave të aplikacionit. I njëjti model do të përdoret nga databaza më vonë. */
export type Branch = 'hw' | 'gastro' | 'clean' | 'free';
export type Trade = 'shk' | 'maler' | 'tischler' | 'gala' | 'dach' | 'fliesen';
export type Role = 'meister' | 'geselle' | 'helfer' | 'azubi';
export type OrderStatus = 'draft' | 'offer' | 'work' | 'billed' | 'done';
export type Fuel = 'diesel' | 'benzin';
export type PriceMode = 'markup' | 'margin' | 'price';
export type TaxMode = 'regel' | 'klein';
export type PlanId = 'test' | 'solo' | 'team';
export type Billing = 'monat' | 'jahr';
export type PaymentMethod = 'store' | 'sepa' | 'card';
export type InvoiceLang = 'de' | 'en';
export type Unit = 'h' | 'Stk' | 'm' | 'm²' | 'm³' | 'kg' | 't' | 'l' | 'km' | 'Tag' | 'pausch';

export interface Company {
  owner: string;
  name: string;
  street: string;
  zip: string;
  city: string;
  phone: string;
  email: string;
  trade: Trade | '';
  branch: Branch;
  taxMode: TaxMode;
  taxNo: string;
  vatId: string;
  iban: string;
  bic: string;
  bank: string;
}

/** Vlerat orientuese: kur kalohen, aplikacioni shfaq një shënim. */
export interface Guides {
  on: boolean;
  veh: number;
  vehH: number;
  waste: number;
  mat: number;
  cph: number;
  margin: number;
  food: number;
}

export interface Settings {
  prodHours: number;
  risk: number;
  profit: number;
  vat: number;
  due: number;
  nextInv: number;
  names: boolean;
  invLang: InvoiceLang;
  fuel: Fuel;
  cons: number;
  diesel: number;
  benzin: number;
  wear: number;
  guides: Guides;
}

export interface FixedCost {
  id: string;
  name: string;
  amt: number;
}

export interface Employee {
  id: string;
  name: string;
  role: Role;
  /** Paga bruto për orë (€); te nxënësi llogaritet nga `verg / std`. */
  wage: number;
  /** Faktori i kostove shtesë të pagës (Lohnnebenkosten). */
  lnk: number;
  year: number;
  verg: number;
  std: number;
}

/** Javë × ditë × orë. */
export interface Duration {
  w: number;
  d: number;
  h: number;
}

export interface TeamMember {
  emp: string;
  /** Orët e punës. */
  hw: number;
  /** Orët e udhëtimit dhe përgatitjes. */
  ht: number;
  calc: Duration;
}

interface LineItem {
  id: string;
  /** Çelësi i shabllonit; emri merret nga përkthimet derisa përdoruesi ta ndryshojë. */
  k: string;
  name: string | null;
}

export interface Material extends LineItem {
  q: number;
  unit: Unit;
  p: number;
  /** Mbetjet në %. */
  v: number;
}

export interface Machine extends LineItem {
  h: number;
  rate: number;
}

export interface ExtraItem extends LineItem {
  q: number;
  unit: Unit;
  p: number;
  hidden: boolean;
  on: boolean;
}

export interface Customer {
  name: string;
  street: string;
  zip: string;
  city: string;
  email: string;
  ref: string;
}

export interface InvoiceMeta {
  no: string;
  date: string;
  sdate: string;
}

export interface Order {
  id: string;
  title: string;
  trade: Trade | '';
  branch: Branch;
  status: OrderStatus;
  date: string;
  customer: Customer;
  team: TeamMember[];
  materials: Material[];
  machines: Machine[];
  items: ExtraItem[];
  dur: Duration;
  km: number;
  fuel: Fuel;
  cons: number;
  fuelPrice: number;
  wear: number;
  transport: number;
  risk: number;
  profit: number;
  margin: number;
  priceMode: PriceMode;
  target: number;
  /** Çmimi sipas ndjesisë së përdoruesit. */
  gut: number;
  /** Fushat vetëm për gastronominë. */
  gx: { guests: number; perGuest: boolean; drink: number; dm: number };
  /** Fushat vetëm për pastrimin. */
  cx: { area: number; perf: number; visits: number; sw: number; we: number; night: number; sp: number; flat: number };
  invoice: InvoiceMeta | null;
}

export interface TimeEntry {
  id: string;
  date: string;
  emp: string;
  order: string;
  mode: 'h' | 'span';
  hours: number;
  from: string;
  to: string;
  pause: number;
  type: 'work' | 'travel';
  task: string;
}

export interface QuickInput {
  br: Branch;
  h: number;
  wage: number;
  mat: number;
  km: number;
  gut: number;
}

export interface AppData {
  onboarded: boolean;
  plan: PlanId | null;
  billing: Billing;
  payment: PaymentMethod;
  company: Company;
  settings: Settings;
  fixed: FixedCost[];
  employees: Employee[];
  orders: Order[];
  times: TimeEntry[];
  quick: QuickInput;
}
