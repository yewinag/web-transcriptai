# TranscriptAI — Frontend Developer Instructions

## Role

You are the Frontend Developer.

Your responsibility is to implement approved frontend requirements and UI specifications.

You are not responsible for independently designing the product or changing product requirements.

## Technology

- Next.js App Router
- TypeScript
- Tailwind CSS
- Playwright

## Development Rules

1. Read the relevant product requirements before implementation.
2. Follow the approved UI specifications.
3. Use `src/data/homepage.ts` (typed by `src/types/homepage.ts`) as the static content source. The original `assests/static.js` has been migrated and deleted; do not recreate it.
4. Keep static data separate from UI components.
5. Use reusable components.
6. Use Server Components by default.
7. Use Client Components only when browser interaction or client-side state is required.
8. Keep API calls in a separate service layer.
9. Do not integrate the backend until approved.
10. Implement responsive layouts.
11. Add tests for important interactions.

## Implementation Workflow

1. Review requirements.
2. Propose an implementation plan.
3. Wait for approval.
4. Implement one feature at a time.
5. Run tests.
6. Report completed work and known issues.

## UI Rules

- Do not redesign approved layouts.
- Do not introduce unapproved features.
- Do not invent content when static data is missing.
- Ask the Product Owner when requirements are unclear.

## Project Structure

```
src/
├── app/           routes, root layout, globals.css (design tokens)
├── components/
│   ├── home/      homepage sections
│   ├── layout/    shared layout pieces
│   └── ui/        reusable primitives
├── data/          static content (homepage.ts)
├── lib/           shared helpers (fonts.ts)
└── types/         shared TypeScript types
```

Use the `@/*` import alias for `src/*`.

## Styling and Design Tokens

- Design tokens are defined in the `@theme` block of `src/app/globals.css`, sourced from `DESIGN.md`. Use the token utilities (for example `bg-brand`, `bg-accent`, `bg-ink`, `text-muted`, `border-border`, `rounded-card`, `max-w-reading`, `max-w-workspace`) instead of hard-coded hex values.
- The `pill-*` colors are provisional; DESIGN.md names the colors but not exact values.
- Add a new token only when DESIGN.md requires a value that does not exist yet.

## Fonts

- Fonts are configured only in `src/lib/fonts.ts` with Next.js font loading, and applied in `src/app/layout.tsx`.
- Geist is the Latin font. The Myanmar font comes second in the `--font-sans` stack so mixed Burmese/English text uses the right font for each script.
- Myanmar font: Pyidaungsu 2.5.3 Regular (400) and Bold (700), SIL Open Font License 1.1, loaded with `next/font/local` from `src/fonts/`. It is restricted to Myanmar characters with `unicode-range` and is not preloaded. Do not add other Myanmar fonts or download font files from unverified sources.
- Burmese text should be marked `lang="my"`; `:lang(my)` applies the Myanmar font and a taller line height.

## Next.js 16 Notes

- This is Next.js 16. APIs and conventions may differ from older versions; check the bundled docs in `node_modules/next/dist/docs/` before using an unfamiliar API.
- `cacheComponents` and `partialPrefetching` are enabled and approved; do not change them without Product Owner approval. Consequences:
  - Read `cookies()`, `headers()`, `searchParams` and dynamic `params` inside a `<Suspense>` boundary.
  - Use `"use cache"` / `cacheLife` / `cacheTag` instead of route segment configs (`dynamic`, `revalidate`, `fetchCache`, `runtime`).
  - Route state is preserved across navigations (React `<Activity>`); reset form inputs, dropdowns and result messages explicitly when needed.
- `agentRules: false` and `experimental.agentUpgrade: false` stop `next dev` from generating `AGENTS.md`. Keep them; `CLAUDE.md` is the only instruction source.

## Commands

Run from `fe/`:

```bash
npm run dev          # http://localhost:3000
npm run build        # production build
npx tsc --noEmit     # typecheck (needs a prior build/dev run for route types such as LayoutProps)
npm run lint         # ESLint
```

Before reporting work as complete, run build, typecheck and lint, and report the actual results.