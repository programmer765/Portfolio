# Aviprit Shah’s portfolio

A single-page portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS and Motion. The contact form sends plain-text email through Resend.

## Local development

Use Node.js 22 or 24 and pnpm 10. Install dependencies on the same operating system where you run Next.js. Windows and Linux require different native packages.

```sh
pnpm install --frozen-lockfile
cp env.example .env.local
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The page works without email credentials.

## Configuration

Set production values in the hosting environment. Keep secrets out of Git.

| Variable | Purpose |
| --- | --- |
| RESEND_API_KEY | Server-side Resend key for sending mail |
| TO_EMAIL | Inbox for portfolio messages |
| FROM_EMAIL | Sender on a verified domain. Defaults to the Resend testing sender for development. |
| SITE_URL | Absolute public origin including HTTPS, used at build time for sharing, canonical links and the sitemap. Falls back to the Vercel production domain when available. |

The contact route limits outgoing attempts to ten per minute per running process. For a shared quota across replicas or protection against repeated submissions, configure rate limiting at the hosting layer. A successful response indicates provider acceptance. Confirm inbox delivery after configuring the sender.

## Verification

```sh
pnpm lint
pnpm exec tsc --noEmit
pnpm test
pnpm build
pnpm start
```

The contact tests mock the email provider and send no mail. A production build needs access to Google Fonts for Geist.

## Editing content

Update projects, experience, technologies and coding profiles in `src/data`. Ratings and streaks are manually maintained snapshots. The résumé link lives in `src/components/Navigation.tsx`. Store project screenshots in `public`.
