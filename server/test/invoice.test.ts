import { expect, test } from 'vitest';
import { line, newCompany } from './helpers.js';

const order = async (api: Awaited<ReturnType<typeof newCompany>>, body: object = {}) => (await api('post', '/orders', body)).body.id as string;

test('the server gives the number and does the sums', async () => {
  const api = await newCompany();
  const id = await order(api, { title: 'Schrank', customer: { name: 'Anna Becker' }, date: '2026-12-20' });
  const { status, body } = await api('post', `/orders/${id}/invoice`, {
    date: '2026-12-27', lines: [line(), line({ name: 'Eiche', qty: 3, unit: 'm²', unitPrice: 33.33, amount: 100, kind: 'material' })],
  });
  expect(status).toBe(201);
  expect(body).toMatchObject({
    number: 'RE-2026-0001', date: '2026-12-27', serviceDate: '2026-12-20', dueDate: '2027-01-10',
    net: 600, vatRate: 19, vat: 114, gross: 714, title: 'Schrank', customer: { name: 'Anna Becker' }, seller: { name: 'Schreiner Holzbau' },
  });
  expect((await api('get', `/orders/${id}`)).body).toMatchObject({
    status: 'billed', invoice: { no: 'RE-2026-0001', date: '2026-12-27', sdate: '2026-12-20' },
  });
});

test('many invoices at the same moment get different numbers without a gap', async () => {
  const api = await newCompany();
  const ids = await Promise.all(Array.from({ length: 8 }, () => order(api)));
  const answers = await Promise.all(ids.map((id) => api('post', `/orders/${id}/invoice`, { date: '2026-12-27', lines: [line()] })));
  expect(answers.map((a) => a.body.number).sort()).toEqual(ids.map((_, i) => `RE-2026-000${i + 1}`));
});

test('pressing twice gives one invoice', async () => {
  const api = await newCompany();
  const id = await order(api);
  const answers = await Promise.all([1, 2, 3].map(() => api('post', `/orders/${id}/invoice`, { lines: [line()] })));
  expect(new Set(answers.map((a) => a.body.id)).size).toBe(1);
  expect((await api('get', '/settings')).body.nextInv).toBe(2);
});

test('an issued invoice stays as it is', async () => {
  const api = await newCompany();
  const id = await order(api, { customer: { name: 'Anna' } });
  const { body } = await api('post', `/orders/${id}/invoice`, { lines: [line()] });
  await api('patch', '/company', { name: 'New name' });
  await api('patch', `/orders/${id}`, { customer: { name: 'Other' } });
  await api('delete', `/orders/${id}`);
  expect((await api('get', `/invoices/${body.id}`)).body).toEqual({ ...body, orderId: null });
});

test('a failed invoice loses no number', async () => {
  const api = await newCompany();
  const id = await order(api);
  const wrong = await api('post', `/orders/${id}/invoice`, { lines: [line({ amount: 5000 })] });
  expect([wrong.status, wrong.body.error.code]).toEqual([400, 'wrong_amount']);
  expect((await api('get', '/settings')).body.nextInv).toBe(1);

  await api('post', `/orders/${id}/invoice`, { lines: [line()] });
  await api('patch', '/settings', { nextInv: 1 });
  expect((await api('post', `/orders/${await order(api)}/invoice`, { lines: [line()] })).status).toBe(409);
});

test('small businesses show no VAT', async () => {
  const api = await newCompany({ name: 'Klein', taxMode: 'klein' });
  const { body } = await api('post', `/orders/${await order(api)}/invoice`, { lines: [line()] });
  expect(body).toMatchObject({ vatRate: 0, vat: 0, gross: 500 });
});
