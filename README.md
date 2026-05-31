# PhuDong App Library

Production-ready mini app-store for storing, organizing, searching, filtering, viewing, and managing links to applications and tools.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS + shadcn/ui-style local components
- Prisma ORM + PostgreSQL
- Secure credentials auth with HttpOnly signed session cookies
- bcrypt password hashing
- Zod validation
- Pluggable image upload provider, with local storage implemented

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example` and update values:

```bash
cp .env.example .env
```

3. Start PostgreSQL and run Prisma:

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

4. Run the app:

```bash
npm run dev
```

Default seeded admin:

- Email: value of `SEED_ADMIN_EMAIL`, default `admin@phudong.local`
- Password: value of `SEED_ADMIN_PASSWORD`, default `ChangeMe123!`

Change this password immediately in production.

## Features

- Public app-store-inspired homepage with search, category filter, and multi-tag filter
- App cards with logo, category, tags, featured badge, and locked badge
- App detail pages with gallery, markdown description, feature list, usage guide, links, stats, and similar apps
- Locked download workflow with bcrypt-hashed per-app password
- View, click, and download tracking
- Admin login and protected dashboard
- Role-based access for `ADMIN`, `EDITOR`, and `VIEWER`
- CRUD for apps, categories, and tags
- Logo, banner, and screenshot uploads through `/api/admin/upload`
- Dashboard statistics and audit log
- Input validation, markdown sanitization, upload type/size checks, safe URL checks, login/unlock rate limiting

## Upload Provider

Local uploads are implemented with `UPLOAD_PROVIDER=local` and saved to `public/uploads`.

To add S3, Cloudinary, R2, or another provider, implement the `StorageProvider` interface in `lib/uploads.ts` and select it with `UPLOAD_PROVIDER`.

## Vercel Deployment

1. Create a Vercel project from this repository.
2. Add a PostgreSQL database such as Vercel Postgres, Neon, Supabase, or Railway.
3. Set environment variables from `.env.example`.
4. Use a strong `SESSION_SECRET` with at least 32 characters.
5. Run migrations during deployment or from a trusted machine:

```bash
npm run db:migrate
npm run db:seed
```

6. For production image uploads, replace local storage with a persistent external provider. Vercel serverless storage is ephemeral and should not be used for permanent uploads.

## Security Notes

- Admin and app download passwords are hashed with bcrypt.
- Sessions are stored in HttpOnly cookies signed with `SESSION_SECRET`.
- Private environment variables are only read on the server.
- URLs are validated to allow only `http` and `https`.
- Markdown is sanitized before rendering.
- Uploads are restricted to common image MIME types and size-limited by `MAX_UPLOAD_MB`.

## Useful Commands

```bash
npm run dev
npm run build
npm run typecheck
npm run lint
npm run db:generate
npm run db:migrate
npm run db:seed
```
