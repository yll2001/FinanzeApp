import { existsSync } from 'node:fs';
import { z } from 'zod';

if (existsSync('.env')) process.loadEnvFile('.env');

const schema = z.object({
  PORT: z.coerce.number().int().default(4000),
  DATABASE_URL: z.string().min(1),
  SUPABASE_URL: z.url().transform((url) => url.replace(/\/+$/, '')),
  /** Browser addresses that may call the API, separated by commas. The phone apps don't need this. */
  CORS_ORIGINS: z.string().default('').transform((list) => list.split(',').map((x) => x.trim()).filter(Boolean)),
});

const result = schema.safeParse(process.env);
if (!result.success) {
  // Names only: the values are secrets.
  const names = result.error.issues.map((issue) => issue.path.join('.')).join(', ');
  throw new Error(`Missing or wrong settings in server/.env: ${names}. See .env.example.`);
}

export const env = result.data;
