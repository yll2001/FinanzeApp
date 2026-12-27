import { randomUUID } from 'node:crypto';
import { expect, test } from 'vitest';
import { newCompany } from './helpers.js';

const row = { id: 'r1', k: 'td.m0', name: null };

test('a new company starts with the same values as the app', async () => {
  const api = await newCompany();
  const { body } = await api('get', '/app-data');
  expect(body).toMatchObject({ onboarded: true, plan: 'test', billing: 'monat', fixed: [], employees: [], orders: [], times: [] });
  expect(body.company).toMatchObject({ name: 'Schreiner Holzbau', trade: 'tischler', taxMode: 'regel' });
  expect(body.settings).toEqual({
    prodHours: 120, risk: 5, profit: 12, vat: 19, due: 14, nextInv: 1, names: false, invLang: 'de',
    fuel: 'diesel', cons: 9, diesel: 1.65, benzin: 1.75, wear: 0.25,
    guides: { on: true, veh: 8, vehH: 6, waste: 15, mat: 60, cph: 75, margin: 10, food: 35 },
  });
});

test('an update changes only what was sent', async () => {
  const api = await newCompany();
  await api('patch', '/settings', { profit: 20, guides: { margin: 15 } });
  const { body } = await api('patch', '/settings', { guides: { on: false } });
  expect(body).toMatchObject({ profit: 20, risk: 5, guides: { on: false, margin: 15, veh: 8 } });
  expect((await api('patch', '/company', { trade: '' })).body).toMatchObject({ trade: '', name: 'Schreiner Holzbau' });
  expect((await api('patch', '/company', { plan: 'team' })).status).toBe(400);
});

test('fixed costs: create, change, delete', async () => {
  const api = await newCompany();
  const { body } = await api('post', '/fixed-costs', { name: 'Miete', amt: 1400.55 });
  expect((await api('patch', `/fixed-costs/${body.id}`, { amt: 0.1 })).body).toEqual({ id: body.id, name: 'Miete', amt: 0.1 });
  expect((await api('delete', `/fixed-costs/${body.id}`)).status).toBe(204);
  expect((await api('get', '/fixed-costs')).body).toEqual([]);
});

test('an order keeps the shape of the app and its own defaults', async () => {
  const api = await newCompany();
  const id = randomUUID();
  const emp = (await api('post', '/employees', { role: 'geselle', name: 'Lena', wage: 21 })).body.id;
  const team = [{ emp, hw: 16, ht: 2.5, calc: { w: 1, d: 5, h: 8 } }];
  const created = await api('post', '/orders', { id, title: 'Schrank', team, customer: { name: 'Anna' }, fuel: 'benzin' });
  expect(created.status).toBe(201);
  expect(created.body).toMatchObject({
    id, title: 'Schrank', trade: 'tischler', branch: 'hw', status: 'draft', team, invoice: null,
    fuel: 'benzin', fuelPrice: 1.75, cons: 9, wear: 0.25, risk: 5, profit: 12, margin: 20, priceMode: 'markup',
    materials: [], dur: { w: 1, d: 5, h: 8 }, customer: { name: 'Anna', street: '', zip: '', city: '', email: '', ref: '' },
  });
  const materials = [{ ...row, q: 2.5, unit: 'm²', p: 38.9, v: 8 }];
  const { body } = await api('patch', `/orders/${id}`, { materials, customer: { city: 'Köln' }, km: 60 });
  expect(body).toMatchObject({ materials, km: 60, team, title: 'Schrank', customer: { name: 'Anna', city: 'Köln' } });
  expect((await api('patch', `/orders/${id}`, { team: [] })).body.team).toEqual([]);
  expect((await api('get', `/orders/${id}`)).body.materials).toEqual(materials);
  expect((await api('post', '/orders', { id })).status).toBe(409);
});

test('deleting works like in the app', async () => {
  const api = await newCompany();
  const emp = (await api('post', '/employees', { role: 'helfer' })).body.id;
  const order = (await api('post', '/orders', { team: [{ emp, hw: 1, ht: 0, calc: { w: 1, d: 1, h: 1 } }] })).body.id;
  const time = await api('post', '/times', { emp, order, date: '2026-12-01', from: '22:00', to: '02:00', mode: 'span' });
  expect(time.body).toMatchObject({ emp, order, date: '2026-12-01', hours: 8, pause: 30, type: 'work', task: '' });

  await api('delete', `/orders/${order}`);
  expect((await api('get', '/times')).body[0].order).toBe('');
  const second = (await api('post', '/orders', { team: [{ emp, hw: 1, ht: 0, calc: { w: 1, d: 1, h: 1 } }] })).body.id;
  await api('delete', `/employees/${emp}`);
  expect((await api('get', '/times')).body).toEqual([]);
  expect((await api('get', `/orders/${second}`)).body.team).toEqual([]);
});

test('wrong values are refused', async () => {
  const api = await newCompany();
  expect((await api('post', '/employees', {})).status).toBe(400);
  expect((await api('post', '/employees', { role: 'geselle', wage: -1 })).status).toBe(400);
  expect((await api('post', '/employees', { role: 'geselle', companyId: randomUUID() })).status).toBe(400);
  expect((await api('post', '/orders', { date: '2026-02-30' })).status).toBe(400);
  expect((await api('post', '/times', { emp: randomUUID() })).status).toBe(404);
});

test('a company never sees or changes the data of another one', async () => {
  const [mine, other] = await Promise.all([newCompany(), newCompany()]);
  const emp = (await mine('post', '/employees', { role: 'meister', name: 'Max' })).body.id;
  const order = (await mine('post', '/orders', { title: 'Mine' })).body.id;
  const time = (await mine('post', '/times', { emp })).body.id;
  const cost = (await mine('post', '/fixed-costs', { name: 'Miete' })).body.id;
  const invoice = (await mine('post', `/orders/${order}/invoice`, {
    lines: [{ name: 'Arbeit', qty: 1, unit: 'h', unitPrice: 5, amount: 5, kind: 'work' }],
  })).body.id;

  for (const path of [`/orders/${order}`, `/employees/${emp}`, `/times/${time}`, `/fixed-costs/${cost}`]) {
    expect((await other('patch', path, {})).status, path).toBe(404);
    expect((await other('delete', path)).status, path).toBe(404);
  }
  expect((await other('get', `/orders/${order}`)).status).toBe(404);
  expect((await other('get', `/invoices/${invoice}`)).status).toBe(404);
  expect((await other('post', `/orders/${order}/invoice`, {
    lines: [{ name: 'Arbeit', qty: 1, unit: 'h', unitPrice: 5, amount: 5, kind: 'work' }],
  })).status).toBe(404);
  // Nor link its own rows to them.
  const own = (await other('post', '/employees', { role: 'helfer' })).body.id;
  const team = [{ emp, hw: 1, ht: 0, calc: { w: 1, d: 1, h: 1 } }];
  expect((await other('post', '/orders', { team })).status).toBe(404);
  expect((await other('post', '/times', { emp: own, order })).status).toBe(404);
  const { body } = await other('get', '/app-data');
  expect([body.orders, body.times, body.fixed, body.employees.length]).toEqual([[], [], [], 1]);
  expect((await other('get', '/invoices')).body).toEqual([]);
  expect((await mine('get', `/orders/${order}`)).body.title).toBe('Mine');
});
