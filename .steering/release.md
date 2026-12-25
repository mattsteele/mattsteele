# Release

## A change is done when

- It works and looks right in both themes, at desktop width and at 390 px. Check with screenshots.
- `npm run check` passes, then `npm test` passes in Chromium, Firefox and WebKit. New pages are listed in `tests/pages.spec.ts`, and new behavior has its own test.
- Lighthouse has been run on every page that changed, on mobile and desktop, against the built site. The target is 100 in every category; explain anything lower.
- Anything interactive has been tested by keyboard and for its screen reader name and role, with reduced motion on and off.
- Its docs are updated: /system, `docs/` or `.steering/`.
- The commit message follows the format in `AGENTS.md`.

Report what was checked and what wasn't. Never call something done that wasn't tested.

## Placeholders

- Unknown copy and missing images are written in brackets, such as `[DATE]`. The live build fails while any are left, so they can't launch by accident. Previews still show them. `npm run check:placeholders` counts them in the last build; add `CF_PAGES_BRANCH=main` in front to list them.

## Versions

- The version lives in `package.json`, and the footer shows it.
- Every release that changes the site bumps the version in its own commit, before the push: patch for fixes, minor for features. Package updates from the update workflow don't.
- Semantic versioning from 10.0.0: minor for new features or sections, patch for fixes, major for a redesign.
- Milestones before launch: `v10.0.0-alpha.1` (scaffold and tokens), `v10.0.0-beta.1` (every page built), `v10.0.0-rc.1` (content final, quality numbers in).
- Matt reviews in both themes and approves each release by asking for the push. The agent then tags it (see `AGENTS.md`). v10 launched on 2026-12-22, when `v10` merged into `main`; work goes straight to `main` since then.

## Hosting

- `.nvmrc` pins the Node version for local work, GitHub Actions and Cloudflare.
- Cloudflare Pages runs `npm run build` and serves `dist/`. Each pushed branch gets a preview at `<branch>.mattsteele.pages.dev`, except `archive/*`. Agents never change Cloudflare settings.
- No vinext (beta) and no OpenNext adapter (only for server features).
- `public/_redirects`: paths on this site only. The old `/work/<slug>/` pages to `/work/` (aces-editors, fly-brothers, orea, united-slings, white-weddle) with a 301. www to the apex and HTTP to HTTPS are redirect rules in the Cloudflare dashboard, which only Matt changes.
- `public/_headers`: keep X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, HSTS with preload and `frame-ancestors 'none'`. HTML is `max-age=0, must-revalidate`; hashed assets (`/_next/static/*`, where Next.js puts every font and image) are `max-age=31536000, immutable`. The favicons (`/favicon.ico`, `/favicon/*`) are not hashed, so they are `max-age=86400`. Give each path one cache rule only: Cloudflare joins every rule that matches.
- Sitemap: `app/sitemap.ts` with `dynamic = 'force-static'`, listing every public page, /work/ and /resume/ included. Leave out anything under "Hide until ready" in the checklist. `app/robots.ts` points to it.

## Package updates

- `.github/workflows/update.yml` runs every Monday, or by hand from the Actions tab. It runs `scripts/update-packages.mjs`, then `npm run check` and `npm test` in every browser, and pushes `chore(deps): Update packages` to `main` only if all of them pass. That push deploys like any other (North Star rule 8 allows it).
- The script keeps the holds by itself: TypeScript stays within the range `typescript-eslint` supports, and `@types/node` stays on the Node major version in `.nvmrc`. Each hold lifts by itself once the newer version is supported.
- If a run fails, nothing is pushed and GitHub emails Matt. Fix the cause in its own commit; the next run picks up the updates.
- The script also moves `.nvmrc` to the newest Node release of the same major version. A new major (the next LTS) is a manual change to `.nvmrc`; then `@types/node` follows by itself.
- Scheduled workflows only run from `main`.

## Analytics

- Google Analytics 4 and Cloudflare Web Analytics. The GA4 ID comes from `NEXT_PUBLIC_GA_ID`, never hard-coded, and stays out of inline script text.
- Google Analytics (`src/components/google-analytics.tsx`) loads last, and only when Cloudflare builds `main`. Previews and local builds never load it. It adds about 180 KB per first visit, and Cloudflare's script about 11 KB (measured live, 2026-12-22); Lighthouse stayed at 100 when it was added (2026-12-14).
- Moves between pages are counted by GA4's "Page changes based on browser history events" setting, which is on by default. Keep it on.
- The security policy already allows both services. Keep it that way.

## Content Security Policy

- `npm run build` ends with `scripts/add-csp.mjs`, which adds a `script-src` policy to every page. It allows our own files, the two analytics hosts and that page's inline scripts by hash. Never add `'unsafe-inline'` to `script-src`.
- Anything that changes a page after `next build`, such as `scripts/measure-weight.mjs`, runs before `add-csp.mjs`, or the hashes no longer match.
- Every other directive is in `public/_headers`. `script-src` stays out of that file: Next.js puts different inline scripts on each page, and Cloudflare limits a header line to 2,000 characters.
- `npm run dev` has no policy, so test anything that adds a script, host or embed against the built site with its headers: `npx wrangler pages dev dist`.
