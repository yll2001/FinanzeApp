import { randomUUID } from 'node:crypto';
import { importJWK, SignJWT } from 'jose';
import request from 'supertest';
import { inject } from 'vitest';
import { app } from '../src/app.js';

type Method = 'get' | 'post' | 'patch' | 'delete';

export async function token(claims: { sub?: string; audience?: string; issuer?: string; expires?: string; anonymous?: boolean } = {}) {
  return new SignJWT({ email: 'max@example.de', is_anonymous: claims.anonymous ?? false })
    .setProtectedHeader({ alg: 'ES256', kid: 'test' })
    .setSubject(claims.sub ?? randomUUID())
    .setIssuer(claims.issuer ?? `${inject('supabaseUrl')}/auth/v1`)
    .setAudience(claims.audience ?? 'authenticated')
    .setExpirationTime(claims.expires ?? '1h')
    .sign(await importJWK(inject('privateKey'), 'ES256'));
}

/** Calls the API as one logged-in user. */
export async function login() {
  const bearer = await token();
  return (method: Method, path: string, body?: object) => {
    const call = request(app)[method](`/api${path}`).set('Authorization', `Bearer ${bearer}`);
    return body ? call.send(body) : call;
  };
}

/** A new user who already has a company. */
export async function newCompany(body: object = { name: 'Schreiner Holzbau', branch: 'hw', trade: 'tischler' }) {
  const api = await login();
  const { status } = await api('post', '/company', body);
  if (status !== 201) throw new Error(`Company was not created: ${status}`);
  return api;
}

export const line = (patch: object = {}) => ({ name: 'Arbeit', qty: 10, unit: 'h', unitPrice: 50, amount: 500, kind: 'work', ...patch });
