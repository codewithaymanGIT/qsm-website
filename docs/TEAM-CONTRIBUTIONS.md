# Team contributions: who explains which code

Live site: https://qualitysteelmetals.com

The project's code (about 11,333 lines in 194 files, excluding images and documents) is split into five parts of similar size. Each part matches one member's section of the presentation, so every member explains the code behind their own slides.

| Member | Part | Slides | Files | Lines |
|---|---|---|---|---|
| Misbah Abu Zahid Shaikh | 1. Problem, requirements and design | 4–6 and 24 | 39 | 2,168 |
| Mohammed Ayman Siddiqui | 2. Product catalogue, weight calculator and SEO | 7–10 | 35 | 2,365 |
| Mohit Agrawal | 3. Enquiries, safe uploads and lead tracking | 3, 11–13 and 25 | 39 | 2,352 |
| Atharva Narharshettiwar | 4. Admin panel, roles and security | 14–18 | 46 | 2,203 |
| Omeir Ibrahim Nore | 5. Architecture, deployment and testing | 19–23 | 35 | 2,245 |

Slides 1–2 (cover, running order) are shared. Slide 3 (the client) and slide 25 (conclusion) are presented by Mohit Agrawal, slide 14 (backend and database) by Atharva Narharshettiwar, slide 23 (results) by Omeir Ibrahim Nore, and slide 24 (challenges) by Misbah Abu Zahid Shaikh.

## Part 1: Problem, requirements and design

**Presenter:** Misbah Abu Zahid Shaikh · **Slides:** 4–6 and 24 (What buyers need · Quality targets · Definition and requirements · Challenges we solved)

The look and structure of the public site: layout, header and footer, phone call/WhatsApp bar, home page sections, about, contact, services and clients pages, and the colour and type system.

**Start here in the viva:**

- `src/app/globals.css`: colour tokens, fonts and shared styles for the whole site
- `src/components/layout/Header.tsx`: top navigation, phone number and quote button
- `src/components/layout/MobileActionBar.tsx`: fixed WhatsApp / Call / Get a quote bar on phones

<details><summary>Pages and routes (10 files, 757 lines)</summary>

| File | Lines |
|---|---|
| `src/app/(site)/about/page.tsx` | 122 |
| `src/app/(site)/clients-partners/page.tsx` | 19 |
| `src/app/(site)/contact/page.tsx` | 94 |
| `src/app/(site)/layout.tsx` | 40 |
| `src/app/(site)/page.tsx` | 42 |
| `src/app/(site)/services/[slug]/page.tsx` | 73 |
| `src/app/(site)/services/page.tsx` | 51 |
| `src/app/globals.css` | 265 |
| `src/app/layout.tsx` | 35 |
| `src/app/not-found.tsx` | 16 |

</details>

<details><summary>Components (26 files, 1,191 lines)</summary>

| File | Lines |
|---|---|
| `src/components/brand/Logo.tsx` | 63 |
| `src/components/customers/CustomerBadge.tsx` | 37 |
| `src/components/customers/MillLogos.tsx` | 25 |
| `src/components/home/CategoryCards.tsx` | 60 |
| `src/components/home/EnquiryBanner.tsx` | 37 |
| `src/components/home/FounderTimeline.tsx` | 56 |
| `src/components/home/Hero.tsx` | 107 |
| `src/components/home/InfrastructureGallery.tsx` | 34 |
| `src/components/home/ServicesPreview.tsx` | 45 |
| `src/components/home/Snapshot.tsx` | 33 |
| `src/components/home/TrustedBy.tsx` | 27 |
| `src/components/home/WhyChooseUs.tsx` | 55 |
| `src/components/layout/FloatingWhatsApp.tsx` | 28 |
| `src/components/layout/Footer.tsx` | 69 |
| `src/components/layout/Header.tsx` | 108 |
| `src/components/layout/MobileActionBar.tsx` | 36 |
| `src/components/layout/MobileMenu.tsx` | 88 |
| `src/components/layout/SmoothScroll.tsx` | 20 |
| `src/components/partners/PartnersView.tsx` | 51 |
| `src/components/ui/Button.tsx` | 32 |
| `src/components/ui/Container.tsx` | 7 |
| `src/components/ui/ImageSlot.tsx` | 15 |
| `src/components/ui/PageHero.tsx` | 59 |
| `src/components/ui/Reveal.tsx` | 20 |
| `src/components/ui/SectionHeading.tsx` | 21 |
| `src/components/ui/icons.tsx` | 58 |

</details>

<details><summary>Shared logic (1 files, 15 lines)</summary>

| File | Lines |
|---|---|
| `src/lib/nav.ts` | 15 |

</details>

<details><summary>Database, scripts and config (2 files, 205 lines)</summary>

| File | Lines |
|---|---|
| `scripts/build-preview.mjs` | 178 |
| `scripts/serve-out.mjs` | 27 |

</details>

## Part 2: Product catalogue, weight calculator and SEO

**Presenter:** Mohammed Ayman Siddiqui · **Slides:** 7–10 (Catalogue · Grade page · Weight calculator · Frontend and functionality)

Everything about products: category and grade pages, technical data tables, the weight calculator, starting catalogue data, search-engine metadata, and the admin screens for editing products, categories and SEO.

**Start here in the viva:**

- `src/lib/weight.ts`: the weight formula for 5 shapes at 8 g/cm³
- `src/app/(site)/grades/[slug]/page.tsx`: one grade page: equivalents, chemistry, heat treatment
- `src/lib/seo.ts`: page titles, descriptions and structured data for Google

<details><summary>Pages and routes (7 files, 461 lines)</summary>

| File | Lines |
|---|---|
| `src/app/(site)/grades/[slug]/page.tsx` | 197 |
| `src/app/(site)/products/[category]/page.tsx` | 101 |
| `src/app/(site)/products/page.tsx` | 30 |
| `src/app/(site)/weight-calculator/page.tsx` | 34 |
| `src/app/opengraph-image.tsx` | 80 |
| `src/app/robots.ts` | 9 |
| `src/app/sitemap.ts` | 10 |

</details>

<details><summary>Components (4 files, 274 lines)</summary>

| File | Lines |
|---|---|
| `src/components/calculator/WeightCalculator.tsx` | 152 |
| `src/components/product/GradeEnquiry.tsx` | 32 |
| `src/components/product/TechnicalData.tsx` | 84 |
| `src/components/seo/JsonLd.tsx` | 6 |

</details>

<details><summary>Shared logic (4 files, 253 lines)</summary>

| File | Lines |
|---|---|
| `src/content/types.ts` | 81 |
| `src/lib/format.ts` | 9 |
| `src/lib/seo.ts` | 109 |
| `src/lib/weight.ts` | 54 |

</details>

<details><summary>Admin panel (9 files, 566 lines)</summary>

| File | Lines |
|---|---|
| `src/app/(admin)/admin/(panel)/categories/actions.ts` | 25 |
| `src/app/(admin)/admin/(panel)/categories/page.tsx` | 96 |
| `src/app/(admin)/admin/(panel)/products/ProductForm.tsx` | 104 |
| `src/app/(admin)/admin/(panel)/products/[id]/page.tsx` | 108 |
| `src/app/(admin)/admin/(panel)/products/actions.ts` | 57 |
| `src/app/(admin)/admin/(panel)/products/new/page.tsx` | 30 |
| `src/app/(admin)/admin/(panel)/products/page.tsx` | 67 |
| `src/app/(admin)/admin/(panel)/seo/actions.ts` | 12 |
| `src/app/(admin)/admin/(panel)/seo/page.tsx` | 67 |

</details>

<details><summary>Database, scripts and config (5 files, 562 lines)</summary>

| File | Lines |
|---|---|
| `prisma/seed-data/categories.ts` | 60 |
| `prisma/seed-data/products.ts` | 345 |
| `prisma/seed-data/services.ts` | 44 |
| `prisma/seed-data/site.ts` | 62 |
| `prisma/seed.ts` | 51 |

</details>

<details><summary>Tests (6 files, 249 lines)</summary>

| File | Lines |
|---|---|
| `tests/e2e/calculator.spec.ts` | 41 |
| `tests/e2e/products.spec.ts` | 56 |
| `tests/e2e/seo.spec.ts` | 36 |
| `tests/unit/format.test.ts` | 17 |
| `tests/unit/seo.test.ts` | 71 |
| `tests/unit/weight.test.ts` | 28 |

</details>

## Part 3: Enquiries, safe uploads and lead tracking

**Presenter:** Mohit Agrawal · **Slides:** 3, 11–13 and 25 (The client · Enquiry flow · Safe uploads · Lead tracking · Conclusion)

The quote form, how drawings are uploaded and checked, how each enquiry gets a reference number and email alert, and the admin enquiry list, detail page and CSV export.

**Start here in the viva:**

- `src/components/forms/QuoteForm.tsx`: the quote form buyers fill in
- `src/lib/server/leads.ts`: saves an enquiry, reference number, spam and rate limits
- `src/lib/server/file-check.ts`: checks each file by its content, not its name

<details><summary>Pages and routes (4 files, 166 lines)</summary>

| File | Lines |
|---|---|
| `src/app/(site)/quote/page.tsx` | 56 |
| `src/app/api/leads/route.ts` | 43 |
| `src/app/api/uploads/route.ts` | 48 |
| `src/app/files/[key]/route.ts` | 19 |

</details>

<details><summary>Components (3 files, 334 lines)</summary>

| File | Lines |
|---|---|
| `src/components/forms/Enquiry.tsx` | 17 |
| `src/components/forms/FileField.tsx` | 67 |
| `src/components/forms/QuoteForm.tsx` | 250 |

</details>

<details><summary>Shared logic (7 files, 106 lines)</summary>

| File | Lines |
|---|---|
| `src/lib/direct-upload.ts` | 26 |
| `src/lib/lead-status.ts` | 12 |
| `src/lib/media-href.ts` | 2 |
| `src/lib/quote-schema.ts` | 18 |
| `src/lib/upload-rules.ts` | 15 |
| `src/lib/use-whatsapp-url.ts` | 11 |
| `src/lib/whatsapp.ts` | 22 |

</details>

<details><summary>Server logic (9 files, 756 lines)</summary>

| File | Lines |
|---|---|
| `src/lib/server/file-check.ts` | 41 |
| `src/lib/server/file-store.ts` | 50 |
| `src/lib/server/incoming.ts` | 54 |
| `src/lib/server/leads-admin.ts` | 104 |
| `src/lib/server/leads.ts` | 117 |
| `src/lib/server/mail.ts` | 59 |
| `src/lib/server/media-admin.ts` | 180 |
| `src/lib/server/media.ts` | 92 |
| `src/lib/server/storage.ts` | 59 |

</details>

<details><summary>Admin panel (6 files, 361 lines)</summary>

| File | Lines |
|---|---|
| `src/app/(admin)/admin/(panel)/leads/[id]/page.tsx` | 152 |
| `src/app/(admin)/admin/(panel)/leads/actions.ts` | 26 |
| `src/app/(admin)/admin/(panel)/leads/export/route.ts` | 18 |
| `src/app/(admin)/admin/(panel)/leads/page.tsx` | 126 |
| `src/app/(admin)/admin/uploads/[id]/route.ts` | 23 |
| `src/components/admin/StatusPill.tsx` | 16 |

</details>

<details><summary>Tests (10 files, 629 lines)</summary>

| File | Lines |
|---|---|
| `tests/e2e/admin-leads.spec.ts` | 70 |
| `tests/unit/blob-storage.test.ts` | 88 |
| `tests/unit/file-check.test.ts` | 33 |
| `tests/unit/leads-admin.test.ts` | 73 |
| `tests/unit/leads.test.ts` | 125 |
| `tests/unit/media-admin.test.ts` | 79 |
| `tests/unit/media.test.ts` | 58 |
| `tests/unit/quote-schema.test.ts` | 31 |
| `tests/unit/upload-rules.test.ts` | 31 |
| `tests/unit/whatsapp.test.ts` | 41 |

</details>

## Part 4: Admin panel, roles and security

**Presenter:** Atharva Narharshettiwar · **Slides:** 14–18 (Backend and database · Roles · Login · Threats · Validation and security)

Staff sign-in, sessions, password hashing, login lockout, the three roles and their permissions, first-admin setup, user management, and the admin screens for services, gallery, logos, downloads and contact details.

**Start here in the viva:**

- `src/lib/server/auth-core.ts`: sign-in, lockout after failures, sessions
- `src/lib/server/password.ts`: salted scrypt password hashing
- `src/components/admin/nav.ts`: one table that decides which role sees which section

<details><summary>Shared logic (2 files, 17 lines)</summary>

| File | Lines |
|---|---|
| `src/lib/action-result.ts` | 2 |
| `src/proxy.ts` | 15 |

</details>

<details><summary>Server logic (7 files, 287 lines)</summary>

| File | Lines |
|---|---|
| `src/lib/server/admin-action.ts` | 33 |
| `src/lib/server/auth-core.ts` | 70 |
| `src/lib/server/auth.ts` | 47 |
| `src/lib/server/first-admin.ts` | 27 |
| `src/lib/server/password.ts` | 29 |
| `src/lib/server/rate-limit.ts` | 13 |
| `src/lib/server/users-admin.ts` | 68 |

</details>

<details><summary>Admin panel (28 files, 1,387 lines)</summary>

| File | Lines |
|---|---|
| `src/app/(admin)/admin/(panel)/customers/actions.ts` | 25 |
| `src/app/(admin)/admin/(panel)/customers/page.tsx` | 89 |
| `src/app/(admin)/admin/(panel)/downloads/actions.ts` | 35 |
| `src/app/(admin)/admin/(panel)/downloads/page.tsx` | 101 |
| `src/app/(admin)/admin/(panel)/gallery/actions.ts` | 25 |
| `src/app/(admin)/admin/(panel)/gallery/page.tsx` | 89 |
| `src/app/(admin)/admin/(panel)/layout.tsx` | 22 |
| `src/app/(admin)/admin/(panel)/page.tsx` | 71 |
| `src/app/(admin)/admin/(panel)/services/[id]/page.tsx` | 73 |
| `src/app/(admin)/admin/(panel)/services/actions.ts` | 17 |
| `src/app/(admin)/admin/(panel)/services/page.tsx` | 36 |
| `src/app/(admin)/admin/(panel)/settings/actions.ts` | 28 |
| `src/app/(admin)/admin/(panel)/settings/page.tsx` | 109 |
| `src/app/(admin)/admin/(panel)/users/actions.ts` | 52 |
| `src/app/(admin)/admin/(panel)/users/page.tsx` | 105 |
| `src/app/(admin)/admin/login/LoginForm.tsx` | 37 |
| `src/app/(admin)/admin/login/actions.ts` | 21 |
| `src/app/(admin)/admin/login/page.tsx` | 20 |
| `src/app/(admin)/admin/setup/SetupForm.tsx` | 37 |
| `src/app/(admin)/admin/setup/actions.ts` | 22 |
| `src/app/(admin)/admin/setup/page.tsx` | 45 |
| `src/app/(admin)/layout.tsx` | 10 |
| `src/components/admin/ActionForm.tsx` | 64 |
| `src/components/admin/AdminNav.tsx` | 29 |
| `src/components/admin/RowsEditor.tsx` | 82 |
| `src/components/admin/actions.ts` | 9 |
| `src/components/admin/nav.ts` | 22 |
| `src/components/admin/ui.tsx` | 112 |

</details>

<details><summary>Database, scripts and config (2 files, 64 lines)</summary>

| File | Lines |
|---|---|
| `prisma/first-admin-from-env.ts` | 27 |
| `scripts/create-admin.ts` | 37 |

</details>

<details><summary>Tests (7 files, 448 lines)</summary>

| File | Lines |
|---|---|
| `tests/e2e/admin-auth.spec.ts` | 46 |
| `tests/e2e/admin-content.spec.ts` | 144 |
| `tests/e2e/admin-helpers.ts` | 10 |
| `tests/unit/auth.test.ts` | 70 |
| `tests/unit/first-admin-env.test.ts` | 35 |
| `tests/unit/first-admin.test.ts` | 36 |
| `tests/unit/users-admin.test.ts` | 107 |

</details>

## Part 5: Architecture, deployment and testing

**Presenter:** Omeir Ibrahim Nore · **Slides:** 19–23 (Architecture · Deployment · Testing · Debugging and modern tools · Results)

How the system fits together: database schema and migrations, data loading and caching, saving admin edits, file storage, build and deploy settings, the live domain, and the automated test setup and whole-site browser tests.

**Start here in the viva:**

- `prisma/schema.prisma`: the 14 database tables
- `src/lib/content.ts`: loads site content and caches it until staff edit something
- `tests/e2e/pages.spec.ts`: browser tests that open every public page

<details><summary>Shared logic (2 files, 197 lines)</summary>

| File | Lines |
|---|---|
| `src/lib/content.ts` | 182 |
| `src/lib/database-url.ts` | 15 |

</details>

<details><summary>Server logic (2 files, 258 lines)</summary>

| File | Lines |
|---|---|
| `src/lib/server/admin-content.ts` | 241 |
| `src/lib/server/db.ts` | 17 |

</details>

<details><summary>Database, scripts and config (18 files, 958 lines)</summary>

| File | Lines |
|---|---|
| `eslint.config.mjs` | 18 |
| `next.config.ts` | 29 |
| `playwright.config.ts` | 22 |
| `prisma.config.ts` | 14 |
| `prisma/content-updates.ts` | 189 |
| `prisma/migrations/20261022183305_init/migration.sql` | 260 |
| `prisma/migrations/20261022183315_lead_reference_sequence/migration.sql` | 2 |
| `prisma/migrations/20261022190907_partner_logo_optional_image/migration.sql` | 2 |
| `prisma/migrations/20261022191429_admin_sessions/migration.sql` | 32 |
| `prisma/migrations/20261025200000_partner_kind/migration.sql` | 4 |
| `prisma/schema.prisma` | 245 |
| `prisma/updates/2026-10-22-contact-details.ts` | 16 |
| `prisma/updates/2026-10-22-customer-logos.ts` | 14 |
| `prisma/updates/2026-10-22-customers-inhouse.ts` | 21 |
| `prisma/updates/2026-10-22-owner-answers.ts` | 24 |
| `prisma/updates/2026-10-22-sail-label.ts` | 13 |
| `scripts/seed-if-empty.ts` | 28 |
| `vitest.config.ts` | 25 |

</details>

<details><summary>Tests (13 files, 832 lines)</summary>

| File | Lines |
|---|---|
| `tests/e2e/global-setup.ts` | 30 |
| `tests/e2e/motion.spec.ts` | 80 |
| `tests/e2e/pages.spec.ts` | 172 |
| `tests/e2e/preview-host.spec.ts` | 107 |
| `tests/e2e/responsive.spec.ts` | 38 |
| `tests/setup/empty.ts` | 1 |
| `tests/setup/global.ts` | 43 |
| `tests/setup/next-cache.ts` | 4 |
| `tests/setup/reset-db.ts` | 7 |
| `tests/unit/admin-content.test.ts` | 146 |
| `tests/unit/content-updates.test.ts` | 65 |
| `tests/unit/content.test.ts` | 129 |
| `tests/unit/test-db-guard.test.ts` | 10 |

</details>
