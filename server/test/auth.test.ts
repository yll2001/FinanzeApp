import request from 'supertest';
import { expect, test } from 'vitest';
import { app } from '../src/app.js';
import { prisma } from '../src/config/prisma.js';
import { login, newCompany, token } from './helpers.js';

const withToken = (value: string) => request(app).get('/api/company').set('Authorization', `Bearer ${value}`);

test('without a valid login nothing opens', async () => {
  expect((await request(app).get('/api/company')).status).toBe(401);
  expect((await withToken('nonsense')).status).toBe(401);
  expect((await withToken(await token({ expires: '-1h' }))).status).toBe(401);
  expect((await withToken(await token({ audience: 'other' }))).status).toBe(401);
  expect((await withToken(await token({ issuer: 'https://evil.example/auth/v1' }))).status).toBe(401);
  expect((await withToken(await token({ anonymous: true }))).status).toBe(401);
});

test('a user without a company is asked to create one, and gets only one', async () => {
  const api = await login();
  expect((await api('get', '/app-data')).body.error.code).toBe('no_company');
  const answers = await Promise.all([api('post', '/company', { name: 'A' }), api('post', '/company', { name: 'B' })]);
  expect(answers.map((a) => a.status).sort()).toEqual([201, 409]);
  expect(await prisma.company.count({ where: { name: { in: ['A', 'B'] } } })).toBe(1);
});

test('Row Level Security is on for every table', async () => {
  const tables = await prisma.$queryRaw<{ name: string; rls: boolean }[]>`
    SELECT c.relname AS name, c.relrowsecurity AS rls FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p')`;
  expect(tables.length).toBeGreaterThan(9);
  expect(tables.filter((t) => !t.rls)).toEqual([]);
});

test('errors have a code and never show the inside', async () => {
  const api = await newCompany();
  expect((await request(app).get('/nothing')).body).toEqual({ error: { code: 'not_found', message: 'Not found' } });
  expect((await api('get', '/orders/not-a-uuid')).status).toBe(404);
  const broken = await request(app).post('/api/company').set('Authorization', `Bearer ${await token()}`).type('json').send('{"a":');
  expect(broken.status).toBe(400);
});
