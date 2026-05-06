# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## What this project is

An artist portfolio site for Omar Radwan. The repo is currently a fresh `create-next-app` scaffold — the boilerplate in `app/page.tsx` and the default `metadata` in `app/layout.tsx` have not been replaced yet. The intended product is fully specified in `SPEC.MD`; consult it before adding features. Highlights:

- Routes to build: `/` (home), `/selected-work`, `/selected-work/[slug]`, `/bio`, `/contact`, plus `/api/contact` Route Handler.
- Artwork content is **manual**, kept in `data/artworks.ts` (typed `Artwork[]`); images live under `public/artworks/`. No CMS, no database — adding one is out of scope.
- Contact form sends through Resend (`RESEND_API_KEY`, `CONTACT_EMAIL` env vars), uses a hidden `website` honeypot field for spam (silently reject if filled).
- Visual direction is dark / minimal / atmospheric. Default to server components; only the contact form needs to be a client component.

`SPEC.MD` also defines the palette, typography pairing, and phased implementation plan — follow it rather than inventing a different structure.

## Stack and conventions

- **Next.js 16.2.4** (App Router) + **React 19.2.4** + **TypeScript 5** + **Tailwind v4**. Read `AGENTS.md` — the v16 breaking changes (async `params`/`searchParams`/`cookies`/`headers`, Turbopack-by-default, `revalidateTag` requiring a `cacheLife` arg, etc.) are not in your training data. Check the relevant doc under `node_modules/next/dist/docs/01-app/` before writing routing, caching, or metadata code.
- Path alias: `@/*` resolves to the **repo root** (no `src/` directory). Imports look like `@/data/artworks` or `@/components/Header`.
- Tailwind v4 is wired via `@tailwindcss/postcss` in `postcss.config.mjs` and `@import "tailwindcss"` in `app/globals.css` — there is no `tailwind.config.*` file. Theme tokens go in the `@theme inline { ... }` block in `globals.css`.
- ESLint uses flat config (`eslint.config.mjs`) extending `eslint-config-next/core-web-vitals` and `/typescript`. Run `npm run lint` (no path arg needed — flat config picks up the project).

## Commands

```bash
npm run dev     # next dev (Turbopack by default in v16)
npm run build   # next build
npm run start   # next start
npm run lint    # eslint via flat config
```

There is no test runner configured. Don't claim "tests pass" — there are none.
