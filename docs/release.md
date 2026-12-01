# Portfolio release checklist

## Content

The seven public entries in `src/data/projects.ts` replace the mock projects. Credits are generated from the same data. The biography and timeline are based on the professional profile, with only specific credits retained. No unapproved photo is presented as an official project still; the About page uses a typographic mark until the owner supplies a portrait. The pre-existing homepage imagery is a visual reference and needs final owner approval before launch. The unverified email and inactive trailer buttons were removed.

Working references:

- [Kamran's professional profile](https://about.me/kamran.hosseinzadeh)
- [Filmography source](https://fa.everybodywiki.com/کامران_حسین_زاده)
- [Latent synopsis](https://nournews.ir/fa/news/205216)
- [Latent crew details](https://s4.soumashop.ir/news/6333282/)
- [Good, Bad, Love](https://www.tasnimnews.ir/fa/news/1403/10/04/3225203)
- [Cat on a Hot Tin Roof](https://khabarfarsi.com/u/186839019)

## Development and deployment

1. Install Git LFS and run `git lfs pull` to materialize homepage media.
2. `pnpm install --frozen-lockfile`
3. `pnpm dev` for local development; `pnpm build` then `pnpm preview` for production testing. To test SEO on a non-public origin, run `SITE_URL=https://portfolio.example pnpm build` and `SITE_URL=https://portfolio.example pnpm verify:release`.
4. Configure the Vercel project as Next.js. Set `SITE_URL` to the canonical production origin; Vercel's production-domain environment variable is also supported. Unconfigured builds and Vercel preview deployments are intentionally noindex.
5. Before deployment confirm the official domain, contact email, portrait, stills, trailer links, and official English spellings with Kamran. The old Figma baseline is retained for comparison, not replaced with the migrated screenshots.
6. On the final domain verify `/robots.txt`, `/sitemap.xml`, both language versions, and submit the sitemap in Search Console.

## Architecture

The Next.js App Router statically prerenders the English and Persian route trees with separate root layouts, server HTML locale/direction, unique page metadata, canonical/hreflang pairs, and Person JSON-LD. Existing cinematic interactions are client components with server-rendered initial content. Unknown route slugs return 404. Typography uses self-hosted Fontsource files; no Google Fonts request is needed. Browser smoke checks are available via `KAMRAN_CHROME_PATH=/path/to/chrome pnpm verify:browser`.
