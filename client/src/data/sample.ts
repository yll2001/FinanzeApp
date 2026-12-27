import type { TKey } from '@/i18n/languages';
import type { AppData, Branch, Customer, Employee, Order, Role, TeamMember } from '@/types';
import { today } from '@/utils/date';
import { uid } from '@/utils/id';
import { emptyData, newOrder } from './defaults';
import { templateRows } from './templates';

type Tr = (key: TKey) => string;
export type SampleBranch = Exclude<Branch, 'free'>;

const customer = (name: string, street: string, email: string, ref = ''): Customer => ({
  name, street, zip: '12345', city: 'Musterstadt', email, ref,
});
const member = (emp: string, hw: number, ht: number): TeamMember => ({ emp, hw, ht, calc: { w: 1, d: 5, h: 8 } });
const employee = (id: string, name: string, role: Role, wage: number, lnk: number, extra?: Partial<Employee>): Employee => ({
  id, name, role, wage, lnk, year: 1, verg: 0, std: 160, ...extra,
});
const fixed = (amounts: number[], names: string[]) => amounts.map((amt, i) => ({ id: uid(), name: names[i], amt }));

/** Biznesi model për demonstrim. Të gjithë emrat dhe adresat janë të trilluar. */
export function sampleData(branch: SampleBranch, tr: Tr): AppData {
  const base = emptyData();
  const fixedNames = ([0, 1, 2, 3, 4, 5, 6] as const).map((i) => tr(`td.f${i}`));
  const bank = { bank: 'Musterbank', bic: 'MUSTDEXXXXX' };
  const place = { zip: '12345', city: 'Musterstadt' };

  if (branch === 'hw') {
    base.company = {
      ...base.company, ...place, ...bank, branch, trade: 'tischler', owner: 'Max Schreiner', name: 'Schreiner Holzbau', street: 'Werkstattweg 3',
      phone: '+49 170 0000000', email: 'info@schreiner-holzbau.example', taxNo: '12/345/67890', vatId: 'DE123456789', iban: 'DE00 0000 0000 0000 0000 00',
    };
    base.settings = { ...base.settings, prodHours: 480 };
    base.fixed = fixed([1400, 380, 690, 240, 300, 450, 150], fixedNames);
    base.employees = [
      employee('e1', 'Max Schreiner', 'meister', 28, 1.75),
      employee('e2', 'Lena Weber', 'geselle', 21, 1.8),
      employee('e3', 'Tim Kraus', 'helfer', 15, 1.8),
      employee('e4', 'Jonas Yilmaz', 'azubi', 0, 1.5, { year: 2, verg: 1050 }),
    ];
  } else if (branch === 'gastro') {
    base.company = {
      ...base.company, ...place, ...bank, branch, owner: 'Sophie Hartmann', name: 'Tafelwerk Catering', street: 'Marktplatz 7',
      phone: '+49 170 0000001', email: 'info@tafelwerk.example', taxNo: '12/345/67891', vatId: 'DE123456780', iban: 'DE00 0000 0000 0000 0000 01',
    };
    base.settings = { ...base.settings, prodHours: 520 };
    base.fixed = fixed([1800, 420, 590, 210, 280, 350, 160], [tr('dm.rentG'), ...fixedNames.slice(1)]);
    base.employees = [
      employee('e1', 'Sophie Hartmann', 'meister', 24, 1.7),
      employee('e2', 'Mehmet Arslan', 'geselle', 18.5, 1.75),
      employee('e3', 'Lisa Brandt', 'helfer', 13.5, 1.3),
      employee('e4', 'Nina Kowalski', 'azubi', 0, 1.5, { verg: 950 }),
    ];
  } else {
    base.company = {
      ...base.company, ...place, ...bank, branch, owner: 'Daniel Kraft', name: 'Glanzwerk Gebäudereinigung', street: 'Hafenstraße 21',
      phone: '+49 170 0000002', email: 'info@glanzwerk.example', taxNo: '12/345/67892', vatId: 'DE123456781', iban: 'DE00 0000 0000 0000 0000 02',
    };
    base.settings = { ...base.settings, prodHours: 600 };
    base.fixed = fixed([650, 380, 520, 190, 240, 280, 120], [tr('dm.rentC'), ...fixedNames.slice(1)]);
    base.employees = [
      employee('e1', 'Daniel Kraft', 'meister', 22, 1.7),
      employee('e2', 'Elena Popescu', 'geselle', 15.5, 1.7),
      employee('e3', 'Ahmet Demir', 'helfer', 13.9, 1.65),
      employee('e4', 'Julia Meyer', 'azubi', 0, 1.5, { year: 2, verg: 900 }),
    ];
  }

  const empty = newOrder(base.company, base.settings);
  const order = (title: TKey, who: Customer, team: TeamMember[], extra: Partial<Order>): Order => ({
    ...empty, ...templateRows(branch, base.company.trade), id: uid(), title: tr(title), customer: who, team, status: 'offer', ...extra,
  });

  if (branch === 'hw') {
    base.orders = [
      order('td.o0', customer('Anna Becker', 'Lindenweg 4', 'becker@example.de'), [member('e1', 6, 1), member('e2', 16, 2), member('e4', 16, 2)], { km: 60 }),
      order('td.o1', customer('Neumann Bau GmbH', 'Industriestraße 5', 'einkauf@neumann-bau.example', 'PO-2026-118'),
        [member('e1', 10, 1), member('e2', 30, 3), member('e3', 20, 3)], { km: 120, transport: 85, profit: 15, status: 'work' }),
      order('td.o2', customer('Jan Wolf', 'Am Hang 12', 'wolf@example.de'), [member('e2', 14, 2), member('e3', 14, 2)], { km: 60, profit: 3, risk: 0, status: 'draft' }),
    ];
  } else if (branch === 'gastro') {
    base.orders = [
      order('dm.g0', customer('Familie Roth', 'Rosenweg 2', 'roth@example.de'),
        [member('e1', 10, 4), member('e2', 14, 6), member('e3', 12, 2), member('e4', 10, 4)],
        { km: 40, profit: 15, gx: { guests: 80, perGuest: true, drink: 9.5, dm: 180 }, gut: 5200 }),
      order('dm.g1', customer('Kanzlei Weiß & Partner', 'Schlossallee 10', 'office@weiss-partner.example', 'KW-0425'),
        [member('e2', 5, 2), member('e3', 4, 1)], { km: 12, profit: 5, status: 'draft', gx: { guests: 25, perGuest: true, drink: 3, dm: 150 } }),
    ];
  } else {
    base.orders = [
      order('dm.c0', customer('Nordlicht Versicherung AG', 'Bürostraße 8', 'facility@nordlicht.example', 'FM-2027-01'),
        [member('e2', 20, 1.5), member('e3', 20, 1.5)],
        { km: 180, profit: 15, cx: { area: 600, perf: 180, visits: 12, sw: 15, we: 0, night: 0, sp: 0, flat: 1450 }, gut: 1450 }),
      order('dm.c1', customer('Zahnarztpraxis Dr. Lange', 'Parkweg 3', 'praxis@lange.example'),
        [member('e1', 2.5, 0.5), member('e2', 3.2, 0.5), member('e4', 3.2, 0.5)],
        { km: 18, profit: 18, status: 'draft', cx: { area: 220, perf: 25, visits: 1, sw: 0, we: 25, night: 0, sp: 20, flat: 0 } }),
    ];
  }

  const first = base.orders[0].id;
  const shift = { date: today(), order: first, from: '07:00', to: '15:30', pause: 30, hours: 8, task: tr('td.h0') } as const;
  if (branch === 'hw') {
    base.times = [
      { ...shift, id: uid(), emp: 'e2', mode: 'span', type: 'work' },
      { ...shift, id: uid(), emp: 'e4', mode: 'span', type: 'work' },
      { ...shift, id: uid(), emp: 'e2', mode: 'h', type: 'travel', hours: 1, task: tr('td.h1') },
    ];
  }
  base.onboarded = true;
  base.plan = 'test';
  base.quick = { ...base.quick, br: branch };
  return base;
}
