import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createServer } from 'node:net';
import path from 'node:path';
import EmbeddedPostgres from 'embedded-postgres';

export function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer().once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address() as { port: number };
      server.close(() => resolve(port));
    });
  });
}

/** A real Postgres on this computer, without Docker and without an installation. Used by the tests and by db:local. */
export async function startPostgres(databaseDir: string, port: number, persistent: boolean) {
  const postgres = new EmbeddedPostgres({
    databaseDir, port, persistent, user: 'postgres', password: 'local',
    initdbFlags: ['--encoding=UTF8', '--locale=C'], onLog: () => {}, onError: () => {},
  });
  if (!existsSync(path.join(databaseDir, 'PG_VERSION'))) await postgres.initialise();
  await postgres.start();
  return { url: `postgresql://postgres:local@127.0.0.1:${port}/postgres`, stop: () => postgres.stop() };
}

export function runPrisma(args: string[], directUrl: string) {
  execFileSync(process.execPath, ['node_modules/prisma/build/index.js', ...args], {
    env: { ...process.env, DIRECT_URL: directUrl }, stdio: ['ignore', 'pipe', 'pipe'],
  });
}
