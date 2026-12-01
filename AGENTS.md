# Kamran Portfolio

Next.js App Router, React 19, TypeScript, and Tailwind CSS v4.

## Development

- Install dependencies with `pnpm install --frozen-lockfile`.
- Retrieve tracked media with `git lfs pull`.
- `pnpm dev` starts the development server.
- `pnpm build`, `pnpm typecheck`, and `pnpm preview` verify and serve the production build.
- See `docs/release.md` for the production domain, SEO verification, and content approval requirements.

## Source structure

- `src/app/(english)` and `src/app/(persian)/fa`: App Router route groups with localized HTML layouts.
- `src/views`: page compositions ported from the approved Figma design.
- `src/components`: navigation, shared layout, and interactive editorial motion.
- `src/data/projects.ts`: documented bilingual work archive and filmography (single source of truth).
- `src/seo.ts`: page metadata and structured data.
- `src/index.css`: shared design tokens, global styling, and animation behavior.

Preserve the English root routes and corresponding Persian `/fa` routes. Use the existing near-monochrome palette and sparse red signal accent. Do not invent biography details, project credits, or media attributions. Keep the approved visual baseline in `docs/baseline` intact.
