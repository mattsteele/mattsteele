# mattsteele.dev v10: project guide for Claude

Personal site of Matt Steele, Senior Software Engineer on an enterprise design systems team. v10 is a full redesign and a move from Astro (v9) to Next.js. Read this file, then `docs/` and `design/README.md`, before starting any task.

## Where things are

- `docs/north-star.md`: the six rules that win every tie. Read first.
- `docs/design-foundations.md`: stack, tokens (color, type, spacing, motion), the footer ladder, accessibility shell, copy and positioning rules, page decisions.
- `docs/launch-checklist.md`: what's done, what's open, git strategy, versioning, site history.
- `design/`: read-only mockups exported from the claude.ai design canvas, dark and light for every page, plus phone layouts. See `design/README.md`.

## North Star (summary; full text in docs/north-star.md)

1. Tokens, never raw values. If a color or space isn't a token, it doesn't ship.
2. Both themes, every time. A page isn't done until it works in light and dark.
3. Accessible by default: WCAG 2.2 AA, semantic HTML first, full keyboard support, visible focus, reduced motion respected, 4.5:1 contrast in both themes.
4. Current, not experimental: latest stable releases only. No betas, canary, feature flags or experimental APIs in production.
5. Docs ship with the change. A component change without its docs is half a change.
6. A person approves the release. Claude drafts and checks; Matt reviews and merges.

## Stack

- Next.js 16 (App Router), React, TypeScript (strict), Tailwind CSS v4. Same stack Matt uses at work.
- Static export: `output: 'export'` and `distDir: 'dist'` in `next.config.ts`. The build writes plain files to `dist/`, the folder the Cloudflare Pages project already serves.
- `trailingSlash: true`, so URLs keep the v9 form (`/about/`, `/resume/`).
- Dynamic routes (Notes posts, /system component pages) use `generateStaticParams`.
- Fonts: `next/font` via the `geist` package (Geist and Geist Mono, weights 400 and 600). Self-hosted at build; no font CDN at runtime.
- Hosting: the existing Cloudflare Pages project for mattsteele.dev. Build command `npm run build`, output directory `dist`, shared by every branch: `main` (v9, Astro) and `v10` (Next.js) both build there until launch. Each branch gets a preview at `<branch>.mattsteele.pages.dev`; `archive/*` branches are excluded. `_headers` and `_redirects` go in `public/` and are copied into `dist/`. Never change Cloudflare settings yourself.
- Not used: vinext (beta) and the OpenNext adapter (only needed for server features). Both break rule 4 or add a server the site doesn't need.

## Commands

```sh
npm run dev           # local dev server (localhost:3000)
npm run build         # static export to dist/
npm run lint          # ESLint
npm run format        # Prettier, writes changes
npm run format:check  # Prettier, check only
npx serve dist        # check the exported build locally (trailing slashes, 404)
```

`npm run dev` also writes to `dist/` (in `dist/dev`), so run a fresh `npm run build` before checking the export.

## Package management (carried over from v9)

- npm, `package-lock.json` committed. Latest stable versions; when touching code whose dependency has a newer major, flag it instead of silently leaving it behind.
- Prefer few dependencies. Static site: nothing needs to run on a server.

## Design implementation rules

- Tokens: define every color, space, radius, duration and easing from `docs/design-foundations.md` as Tailwind v4 theme variables (`@theme`) and semantic CSS variables (`--color-bg`, `--color-text-muted`, `--color-accent-text`…) that switch per theme. Components use the semantic names only. The hex values in `design/` boards are mockup values, not something to copy into components.
- Theme: class-based dark mode (`@custom-variant dark`), toggled by the header button, stored in `localStorage`, falling back to `prefers-color-scheme`. Set the class with a small inline script in the root layout before paint, so there's no flash of the wrong theme.
- Footer ladder: six stepped links (Work, About, Notes, System, GitHub, LinkedIn), rose into slate, white labels, a 4 px bar that grows on hover and focus. Colophon under it: version (links to /system), "Built with Next.js + Tailwind · hosted on Cloudflare", Western Code ↗.
- Motion: tokens 250 / 400 / 750 ms, easing cubic-bezier(0.2, 0.7, 0.2, 1). Everything off under `prefers-reduced-motion: reduce`.
- Accessibility shell on every page: skip link to `#main`, 2 px focus ring with 2 px offset, 44 px theme toggle with an accessible name, icon-only controls as real buttons.
- Check both themes and the 390 px phone width for every change.

## Copy rules (never break these)

- Title: "Senior Software Engineer". "Design engineer" only as self-description.
- The current employer is never named on the site, except on /resume/. Use "a large enterprise", "my current company", "in-house, at enterprise scale".
- "Enterprise", never "Fortune 100". No exact team size: small team, company-wide reach.
- Tenure: "10+ years in software", "with my current company since 2017".
- Never "I own". The team collectively owns the system; "much of my work goes into documentation and icons" is fine.
- Never "art school"; never state proportions of design vs engineering.
- Brand Iron: listed, never featured, no role description. Western Code: a low-key link in the colophon only.
- Keep the site non-technical; one story for every audience. Claims must be verifiable.
- Don't write new marketing copy without asking. Copy comes from the boards or from Matt.

## Carried over from v9 (Cloudflare)

- `public/_redirects`: 301 `https://www.mattsteele.dev/*` to the apex. Old `/work/<slug>/` pages 301 to `/work/#earlier-work` (list the five slugs: aces-editors, fly-brothers, orea, united-slings, white-weddle).
- `public/_headers`: keep X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, HSTS with preload, `frame-ancestors 'none'`. HTML with `max-age=0, must-revalidate`; hashed assets (`/_next/static/*`, fonts, images) with `max-age=31536000, immutable`.
- Analytics: keep both Google Analytics 4 and Cloudflare Web Analytics (decided 2026-12-13). Read the GA4 measurement ID from the build variable `NEXT_PUBLIC_GA_ID` (set in Cloudflare Pages; v9 used `PUBLIC_GA_ID`), never hard-coded. Keep the GA measurement ID out of inline script text (v9 read it from a `<meta>` tag at runtime), so inline scripts don't change between builds. The CSP must allow `https://www.googletagmanager.com` and `https://static.cloudflareinsights.com` in `script-src`; `https://www.google-analytics.com`, `https://www.google.com` (GA4's beacon endpoint is `www.google.com/g/collect`) and `https://cloudflareinsights.com` in `connect-src`; GA hosts in `img-src`.
- Sitemap: a new `app/sitemap.ts` listing every public page, including /work/ and /resume/ (decided 2026-12-13; v9's exclusions don't carry over). Mark it `export const dynamic = 'force-static'` so it builds in the static export. Leave out anything under "Hide until ready" in the checklist. Add `app/robots.ts` pointing to it.

## Open decision: Content Security Policy

v9 used SHA-256 hashes for its six inline scripts instead of `'unsafe-inline'`. A Next.js App Router static export inlines page-specific scripts (`self.__next_f.push(...)`) on every page, whose content changes with each page and build, so a hash list is not practical, and nonces need a server. Don't silently weaken the CSP: propose options to Matt (for example `'unsafe-inline'` for `script-src` with everything else kept strict, or generating hashes per build in a post-build step) and let him choose.

## Git workflow

- `main` serves the live site (v9 until launch). Never commit to `main` directly.
- `v10` is the integration branch for the new site. Work happens on short task branches off `v10`, named by type: `feat/tokens`, `feat/footer-ladder`, `fix/…`, `docs/…`, `chore/…`. One task per branch, one Claude session per branch.
- Commit messages in Conventional Commits style (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`). They feed the changelog on /system.
- Claude commits on task branches. Claude never pushes, merges, tags, rebases shared branches or force-pushes. Matt opens and merges pull requests into `v10`.
- Never touch `archive/*` branches or the `v8-final`, `v9-final`, `resume-final` tags.
- Milestone tags on `v10` (set by Matt): `v10.0.0-alpha.1` (scaffold and tokens), `v10.0.0-beta.1` (every page built), `v10.0.0-rc.1` (content final, quality numbers in). Launch: merge `v10` into `main`, tag `v10.0.0`.
- Use plan mode for anything bigger than a small fix, and get Matt's OK on the plan before writing code.

## Definition of done for a task

- Matches the board in `design/` in both themes and at phone width.
- Tokens only; no raw hex or pixel values in components outside the token layer.
- Keyboard and screen-reader check on anything interactive; reduced motion respected.
- `npm run build` passes and the exported page works from `dist/`.
- Docs updated: the /system page or `docs/` if a token, component or rule changed; a changelog line in the commit message.
