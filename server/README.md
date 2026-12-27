# Kostenklar server

Node, Express and Prisma on Supabase Postgres. Supabase also does the login: the app logs in at Supabase and sends its token with every request.

## Folders

```
prisma/          schema.prisma and migrations
scripts/         local database, setup check
test/            tests on a real, temporary Postgres
src/
  routers/       which address goes to which controller
  middleware/    login, company, checking the body, errors
  validators/    what a request may contain (zod)
  controllers/   request in, response out
  services/      the logic
  models/        only database queries
  config/        settings from .env, the Prisma client
  utils/         small helpers
```

A request goes: router → middleware → controller → service → model.

## Start with Supabase

1. Create a project at supabase.com (region Frankfurt fits Germany).
2. Copy `.env.example` to `.env` and fill it in. `.env` never goes into git or into a chat.
3. `npm install`
4. `npm run db:deploy` creates the tables.
5. `npm run db:check` checks everything.
6. `npm run dev`

## Start without Supabase

`npm run db:local` runs a database on this computer and prints the two addresses for `.env`. Then, in a second terminal, `npm run db:deploy` and `npm run dev`. Logging in still needs a Supabase project.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Server that restarts after every change |
| `npm run check` | Types and tests |
| `npm run db:migrate -- --name what_changed` | New migration after a change in `schema.prisma` (local database only) |
| `npm run db:deploy` | Runs the open migrations |
| `npm run db:check` | Checks `.env`, database, Row Level Security, login keys |
| `npm run build`, `npm start` | For a real server |

## Addresses

All under `/api`, all with `Authorization: Bearer <Supabase token>`. The fields are the ones in `client/src/types/index.ts`.

| Address | Methods |
| --- | --- |
| `/company` | POST (once, at the end of the registration), GET, PATCH |
| `/app-data` | GET: everything at once, for the start of the app |
| `/settings` | GET, PATCH |
| `/fixed-costs`, `/employees`, `/times` | GET, POST; `/:id` PATCH, DELETE |
| `/orders` | GET, POST; `/:id` GET, PATCH, DELETE |
| `/orders/:id/invoice` | POST: issues the invoice; a second call returns the same one |
| `/invoices` | GET; `/:id` GET |

`GET /health` works without a login. Errors look like `{ "error": { "code": "not_found", "message": "…" } }`.

## Rules

- Every query is limited to `companyId`. It comes from the login, never from the request.
- Every new table needs `ENABLE ROW LEVEL SECURITY` in its migration; a test checks this. Supabase would otherwise open it to the internet.
- Money is `Decimal`.
- An issued invoice is a snapshot and never changes. Its number comes from the server.
- Prisma stays on version 7 for now. Version 8 is a complete rewrite from December 2026 with other commands and queries.
