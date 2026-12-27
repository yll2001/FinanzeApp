import { rmSync, mkdtempSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { exportJWK, generateKeyPair, type JWK } from 'jose';
import type { TestProject } from 'vitest/node';
import { freePort, runPrisma, startPostgres } from '../../scripts/local-postgres.js';

declare module 'vitest' {
  interface ProvidedContext {
    databaseUrl: string;
    supabaseUrl: string;
    privateKey: JWK;
  }
}

/** A fresh Postgres with the real migrations and a small stand-in for Supabase's public login keys. */
export default async function setup(project: TestProject) {
  const dir = mkdtempSync(path.join(tmpdir(), 'kostenklar-test-'));
  const postgres = await startPostgres(path.join(dir, 'db'), await freePort(), true);

  const { publicKey, privateKey } = await generateKeyPair('ES256', { extractable: true });
  const jwks = JSON.stringify({ keys: [{ ...(await exportJWK(publicKey)), kid: 'test', alg: 'ES256', use: 'sig' }] });
  const supabase = createServer((_req, res) => res.setHeader('content-type', 'application/json').end(jwks));
  await new Promise<void>((resolve) => supabase.listen(0, '127.0.0.1', resolve));

  const teardown = async () => {
    supabase.close();
    await postgres.stop();
    rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  };
  try {
    runPrisma(['migrate', 'deploy'], postgres.url);
    // Fails when schema.prisma was changed without a new migration.
    runPrisma(['migrate', 'diff', '--from-config-datasource', '--to-schema', 'prisma/schema.prisma', '--exit-code'], postgres.url);
  } catch (error) {
    await teardown();
    throw new Error(`Migrations do not match the schema:\n${String((error as { stdout?: Buffer }).stdout ?? '')}${String((error as { stderr?: Buffer }).stderr ?? error)}`);
  }

  project.provide('databaseUrl', postgres.url);
  project.provide('supabaseUrl', `http://127.0.0.1:${(supabase.address() as AddressInfo).port}`);
  project.provide('privateKey', await exportJWK(privateKey));
  return teardown;
}
