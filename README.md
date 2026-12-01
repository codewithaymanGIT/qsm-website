# Quality Steel and Metals — Website

Product catalogue and enquiry website for Quality Steel and Metals (QSM), a tool and die steel stockist in Pune, with a private admin panel for staff.

**Live site:** https://qualitysteelmetals.com · **Admin:** https://qualitysteelmetals.com/admin/login/

- **Public site:** home, products, 9 grade pages, services, steel weight calculator, quote form with drawing upload, about, clients and contact.
- **Admin panel (`/admin`):** enquiries, products, categories, services, gallery, customer and mill logos, downloads, contact details, SEO and staff users, with Admin, Editor and Sales roles.

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, PostgreSQL with Prisma 7, Vitest and Playwright.

## Open in VS Code

1. Install [Node.js 22](https://nodejs.org) and [PostgreSQL 16](https://www.postgresql.org/download/) (or run Postgres in Docker).
2. Open this folder in VS Code (**File → Open Folder**). Accept the recommended extensions when VS Code offers them.
3. Copy `.env.example` to `.env` and fill in `DATABASE_URL` for your local database.
4. In the VS Code terminal:

```bash
npm install                    # also generates the Prisma client
npx prisma migrate deploy      # creates the tables
npx tsx scripts/seed-if-empty.ts   # loads the starting catalogue
npm run admin:create           # creates your admin login
npm run dev                    # http://localhost:3000
```

## Tests

```bash
npx playwright install chromium   # first time only
npm test                          # unit tests (Vitest), then browser tests (Playwright)
```

Tests use a separate database named `qsm_test`; set `E2E_DATABASE_URL` if yours differs.

## Folder guide

| Folder | What is in it |
|---|---|
| `src/app/(site)` | Public pages |
| `src/app/(admin)` | Admin panel pages and actions |
| `src/app/api` | Enquiry and upload endpoints |
| `src/components` | Shared UI, forms, calculator, admin components |
| `src/lib` | Content loaders, SEO, weight formula, validation |
| `src/lib/server` | Server-only logic: database, login, uploads, enquiries, rate limits |
| `prisma` | Database schema, migrations and starting content |
| `tests` | Unit tests (`tests/unit`) and browser tests (`tests/e2e`) |
| `docs` | Deployment guide, planning notes and sample files for a test run |

Deployment: see `docs/DEPLOY-VERCEL.md`.
