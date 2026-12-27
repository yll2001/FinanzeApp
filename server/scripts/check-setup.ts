// npm run db:check: checks server/.env, the database and Supabase. It never prints a secret.
import { env } from '../src/config/env.js';
import { prisma } from '../src/config/prisma.js';

let failed = false;
async function check(name: string, run: () => Promise<string | null>) {
  const problem = await run().catch((error: unknown) => {
    const code = (error as { code?: unknown }).code;
    return `no answer${typeof code === 'string' ? ` (${code})` : ''}`;
  });
  failed ||= problem !== null;
  console.log(`${problem === null ? 'OK   ' : 'ERROR'} ${name}${problem === null ? '' : `: ${problem}`}`);
}

await check('Database connection', async () => {
  await prisma.$queryRaw`SELECT 1`;
  return null;
});
await check('Row Level Security on every table', async () => {
  const open = await prisma.$queryRaw<{ name: string }[]>`
    SELECT c.relname AS name FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p') AND NOT c.relrowsecurity`;
  return open.length ? `off for ${open.map((t) => t.name).join(', ')}` : null;
});
await check('All tables are there', async () => {
  await prisma.company.count();
  await prisma.invoice.count();
  return null;
});
await check('Supabase login keys', async () => {
  const response = await fetch(`${env.SUPABASE_URL}/auth/v1/.well-known/jwks.json`, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) return `status ${response.status}`;
  const { keys } = (await response.json()) as { keys?: unknown[] };
  return keys?.length ? null : 'no signing keys: turn on JWT Signing Keys (ES256) in Supabase -> Settings -> JWT Keys';
});

await prisma.$disconnect();
process.exitCode = failed ? 1 : 0;
