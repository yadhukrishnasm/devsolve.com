This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## CMS setup

### Demo content and stress testing

Run `pnpm dev:demo` and open `http://localhost:3100`. This starts a separate
development build with local dummy content and a scenario switcher. It never
inserts, updates, or deletes Supabase data, and cannot enable demo content in
production deployments. Your normal `pnpm dev` continues using real content.

For a Vercel demo preview, keep the Build Command as `pnpm build`. Add
`CMS_DEMO_MODE=mixed` in the project's environment variables, scoped to
**Preview** and the **yadhu/cms000** branch, then redeploy that branch.
Demo mode is allowed in local development and Vercel Preview deployments only;
it stays disabled when `VERCEL_ENV=production`. Preview builds use the standard
`.next` output directory; the separate `.next-demo` directory is for local development.

Scenarios: **mixed**, **empty**, **single**, **two**, **long**, **media**, **past**,
and **drafts**. Samples cover all CMS categories, YouTube, newspaper/article
links, documents, podcasts, missing optional fields, multilingual text, HTML
displayed as text, 140-character titles, 360-character summaries, long articles,
and deliberately unbroken words. Images include landscape JPEG, portrait PNG,
panoramic WebP, transparent PNG, tiny GIF, and an intentionally missing image.
External articles and videos are test references; they do not imply DevSolve
authorship, coverage, endorsement, or affiliation. Demo mode disables analytics
and marks pages noindex. Use the top scenario controls to explore each state.

`pnpm test` runs validation and content selection tests, including a 2,112-case
matrix. With the demo server running, `node scripts/check-demo.mjs` runs 94
read-only HTTP checks. `node scripts/create-demo-images.mjs` regenerates the
local test images. Authenticated Supabase mutations are intentionally not part
of these checks: validate uploads, duplicate-slug handling, and persistence in
a staging project before production use.

### Updating an existing CMS

Homepage publishing:

- **Works:** publish a project and select **Feature on homepage** to prioritise it.
  Assign a **Main area of work** to place it inside the matching homepage story card.
- **Programmes:** add a Training, Workshop, Event, Show, or other programme with dates.
  The earliest upcoming programmes appear on the homepage automatically.
- **Resources → Announcement:** publish a notice for the homepage notice board.
  Use **End date** to expire it from the board.
- **Resources → Podcast:** add an episode title, cover image, and a listening URL
  (Spotify, Apple Podcasts, etc.) or YouTube URL. Episodes appear under Listen & Watch.
- **Resources → Video:** publish a YouTube video for the video shelf.

Homepage sections without published content are hidden. Existing About, Services,
Offerings, and Governance pages remain linked throughout the site; the homepage
now prioritises work, notices, programmes, and media. Podcast, Announcement, Event,
and Show are categories using migration 0003's existing fields; they need no
additional database migration.

Run the files in `supabase/migrations/` in numerical order in the Supabase SQL Editor.
They preserve existing entries and administrator permissions. Migration 0003 adds
Works, Programmes, Resources, Careers, and homepage featuring; migration 0004 connects
work entries to the four homepage areas of work.
Deploy the code after running the migration. No service-role key is needed.

Editors choose a section, add a category, title, summary and details, attach an
image, YouTube video or document URL, and save. Entries start as drafts. Use
**Save and preview** to review saved content; check **Publish on website** when
ready. **Feature on homepage** prioritises published entries in highlights.
If no works are featured, the first three published works appear on the homepage.
Empty homepage sections are hidden. A course category appears publicly only
after a course has been published. Closed opportunities remain in the archive;
deadlines are evaluated using the India calendar date. Application and registration
buttons open the URL entered by the editor; the CMS does not collect applications.

Existing links and images now appear in Resources. The original institutional
pages remain accessible. All public content gets a detail page and sitemap entry.

### First-time setup

The `/admin` content manager uses Supabase Auth, Postgres, row-level security,
and Storage. To enable it:

1. Create a Supabase project and run the SQL files in `supabase/migrations/` in numerical order.
2. Copy `.env.example` to `.env.local` and fill in the project URL and publishable key.
3. In Supabase Authentication, disable public sign-ups and create the editor account manually.
  4. Find that user's UUID in Authentication → Users, then run:

```sql
insert into public.cms_admins (user_id) values ('THE-USER-UUID');
```

5. Add the same environment variables to the production deployment, then visit `/admin`.

Only users explicitly listed in `cms_admins` can create, edit, publish, delete,
or upload content. The public key is intentionally safe to expose; database and
storage access remain enforced by Supabase row-level policies.
