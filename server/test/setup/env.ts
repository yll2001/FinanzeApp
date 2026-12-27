import { inject } from 'vitest';

// Set before the app is imported. Values that exist already win over .env, so tests never reach the real database.
process.env.DATABASE_URL = inject('databaseUrl');
process.env.SUPABASE_URL = inject('supabaseUrl');
process.env.CORS_ORIGINS = '';
