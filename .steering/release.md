# Release

## A change is done when

- It matches its board in `design/`, in both themes and at 390 px.
- `npm run check` passes and the exported page works from `dist/`.
- Anything interactive has been tested by keyboard and for its screen reader name and role, with reduced motion on and off.
- Its docs are updated: /system, `docs/` or `.steering/`.
- The commit message follows the format in `AGENTS.md`. The changelog on /system is written from these messages at release.

Report what was checked and what wasn't. Never call something done that wasn't tested.

## Versions

- Semantic versioning from 10.0.0: minor for new features or sections, patch for fixes, major for a redesign.
- Milestones before launch: `v10.0.0-alpha.1` (scaffold and tokens), `v10.0.0-beta.1` (every page built), `v10.0.0-rc.1` (content final, quality numbers in).
- Matt reviews in both themes, pushes, tags and releases. At launch, `v10` merges into `main`.

## Hosting

- Cloudflare Pages runs `npm run build` and serves `dist/`. Each pushed branch gets a preview at `<branch>.mattsteele.pages.dev`, except `archive/*`. Agents never change Cloudflare settings.
- No vinext (beta) and no OpenNext adapter (only for server features).
- `public/_redirects`: www to the apex, and the old `/work/<slug>/` pages to `/work/#earlier-work` (aces-editors, fly-brothers, orea, united-slings, white-weddle), all 301.
- `public/_headers`: keep X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, HSTS with preload and `frame-ancestors 'none'`. HTML is `max-age=0, must-revalidate`; hashed assets (`/_next/static/*`, fonts, images) are `max-age=31536000, immutable`.
- Sitemap: `app/sitemap.ts` with `dynamic = 'force-static'`, listing every public page, /work/ and /resume/ included. Leave out anything under "Hide until ready" in the checklist. `app/robots.ts` points to it.

## Analytics

- Google Analytics 4 and Cloudflare Web Analytics. The GA4 ID comes from `NEXT_PUBLIC_GA_ID`, never hard-coded, and stays out of inline script text.
- The security policy must allow:
  - `script-src`: `https://www.googletagmanager.com`, `https://static.cloudflareinsights.com`
  - `connect-src`: `https://www.google-analytics.com`, `https://www.google.com`, `https://cloudflareinsights.com`
  - `img-src`: `https://www.google-analytics.com`, `https://www.googletagmanager.com`

## Open decision: Content Security Policy

v9 listed a hash for each inline script. Next.js puts different inline scripts on every page and build, so a fixed list doesn't work, and nonces need a server. The options are `'unsafe-inline'` for `script-src` with the rest kept strict, or hashes generated after each build. Don't weaken the policy without Matt's decision. It must be settled before anything interactive ships.
