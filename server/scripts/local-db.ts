// npm run db:local: a local database in server/.local-db, for work without Supabase. Stop it with Ctrl+C.
import { startPostgres } from './local-postgres.js';

const { url, stop } = await startPostgres('.local-db', 54329, true);
console.log(`Local database is running. For server/.env:\nDATABASE_URL="${url}"\nDIRECT_URL="${url}"\n\nThen, in a second terminal: npm run db:deploy`);
process.once('SIGINT', () => void stop().then(() => process.exit(0)));
setInterval(() => {}, 1 << 30);
