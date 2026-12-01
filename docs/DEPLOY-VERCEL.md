# Hosting on Vercel

Live site: **https://qualitysteelmetals.com** (admin: https://qualitysteelmetals.com/admin/login/).
For a server of your own instead, the same code builds a standalone Node.js server (Docker, `output: "standalone"`).

## One-time setup

1. Import the GitHub repo in Vercel (preset: Next.js; leave build settings empty).
   `npm run vercel-build` runs automatically: `prisma generate` → `prisma migrate deploy`
   → `scripts/seed-if-empty.ts` (starting content, **only** into an empty database) → `next build`.
2. Environment variables (Production and Preview):
   - `ADMIN_EMAIL`, `ADMIN_PASSWORD` (12+ characters), optional `ADMIN_NAME`: every deploy
     makes this account an active admin with this password (creating it if needed). Remove
     `ADMIN_PASSWORD` once signed in, so later deploys leave users alone.
   - (Alternative) `ADMIN_SETUP_TOKEN`: unlocks `/admin/setup/` once to create the first admin.
   - `IP_HASH_SALT`: random string; anonymises visitor IPs for rate limits.
   - `SITE_URL=https://qualitysteelmetals.com` (Production): canonical links, sitemap and link previews.
   - Optional:
     `SMTP_URL`, `MAIL_FROM`, `LEAD_NOTIFY_TO` (enquiry emails; without them enquiries are
     still saved in the admin).
3. Storage tab: a Postgres database (Neon or Prisma Postgres) and a **Blob store (private)**,
   both connected to the project. The code picks the first `postgres://` address among
   `DATABASE_URL`, `POSTGRES_URL`, `DATABASE_URL_UNPOOLED`, `POSTGRES_URL_NON_POOLING`
   (migrations prefer the unpooled one).
4. Redeploy after connecting Blob. A store connected the newer way sets `BLOB_STORE_ID` and the
   site signs in with the deployment's own token; files up to 4.5 MB then go through the server.
   With `BLOB_READ_WRITE_TOKEN` set **at build time**, forms upload straight from the browser,
   up to 20 MB (Vercel rejects request bodies over 4.5 MB).
5. Sign in at `https://qualitysteelmetals.com/admin/login/` with ADMIN_EMAIL / ADMIN_PASSWORD
   (or use `/admin/setup/` with the setup token). Both close for good once a user exists.

## Custom domain (qualitysteelmetals.com)

The domain is registered with Spaceship and added to the Vercel project, with
`www.qualitysteelmetals.com` redirecting (308) to the main address. DNS records at Spaceship:

| Type | Host | Value |
|---|---|---|
| A | `@` | `216.198.79.1` |
| A | `@` | `64.29.17.1` |
| CNAME | `www` | `8071e9827b20734f.vercel-dns-017.com` |

Vercel issues and renews the HTTPS certificate (Let's Encrypt) automatically.

## How files work on Vercel

- Every file (gallery, logos, PDFs, enquiry drawings) is stored **private** in Blob and served
  only through `/files/[key]` (published content only) and `/admin/uploads/[id]` (staff only).
- The browser asks `/api/uploads/` for a one-file upload permission (staff-only for site media,
  rate-limited per IP for enquiry drawings), uploads to `incoming/<uuid>/<name>`, then the form
  sends that path. The server re-checks type, size and file signature, moves it to its final
  place and deletes the temporary copy. Unclaimed temporary uploads are swept after a day.
