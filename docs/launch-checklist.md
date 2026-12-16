# mattsteele.dev — launch checklist (v10.0.0, early 2027)

Ship v10.0.0 when everything under **Must have** is real. Anything under **Hide until ready** stays out of the build (not shown as a placeholder).

Order of work: **Before the build** (asset cleanup ✓, git archive ✓) → design handoff to VS Code ✓ → build v10 → launch → **After launch**.

## Stack (decided 2026-12-13)
- Next.js 16 (App Router) + React + Tailwind CSS v4, TypeScript. The same stack Matt uses at work; replaces Astro (v9).
- Hosted on Cloudflare. The site needs no server, so use static export (`output: 'export'` with `distDir: 'dist'`) on the existing Cloudflare Pages project (git-connected, a preview per branch, domain already attached). Writing to `dist` means the project's settings (`npm run build`, output `dist`) work for v9 on `main` and v10 on `v10` alike: no second project, nothing to switch at launch. Moving to Workers static assets is optional later.
- Not for launch: vinext (Cloudflare's Vite-based Next.js, in beta) and the OpenNext adapter (only needed for server features). Both conflict with "current, not experimental" or add a server the site doesn't need.
- `trailingSlash: true` keeps today's URLs (`/resume/`, `/work/`); old `/work/<slug>/` redirects go in a `_redirects` file.
- Fonts with `next/font` (the `geist` package). Theme toggle without a flash: an inline script in the root layout sets the theme before paint.
- Colophon: "Built with Next.js + Tailwind · hosted on Cloudflare" (canvas updated 2026-12-13).
- Analytics: keep Google Analytics 4 and Cloudflare Web Analytics (decided 2026-12-13). The GA4 ID is a Cloudflare Pages variable: v9 reads `PUBLIC_GA_ID` (Astro); v10 needs `NEXT_PUBLIC_GA_ID` with the same value, set on the live Pages project alongside `PUBLIC_GA_ID` (harmless to v9). Remove `PUBLIC_GA_ID` after launch.
- Sitemap: a new one listing every public page, /work/ and /resume/ included; v9's exclusions don't carry over (decided 2026-12-13).

## Before the build
Done first, so the new site starts with clean drawers and a clean repo.
- [x] Asset cleanup outside the repo (done 2026-12-13).
- [x] Git archive (done 2026-12-13): `archive/v8`, `archive/v9`, `archive/resume` and the `*-final` tags pushed; rulesets active (branches `archive/*`: restrict updates, deletions, force pushes; tags `*-final` and `v*`: same). Old repos renamed to `mattsteele-v8` and `resume-v8`, README pointers added, both archived on GitHub (2026-12-13).
- [x] Design handoff (done 2026-12-13): `v10` branch created and pushed with `CLAUDE.md`, `docs/`, `design/` as its first commit (ccbc38e). Cloudflare: one project for both; `v10` previews at `v10.mattsteele.pages.dev`.

## Must have
- [x] Email address for the contact band and About (mattsteele@outlook.com)
- [x] LinkedIn and GitHub URLs (footer ladder, contact band)
- [x] Career chapters with dates: agency and client work 2013–2017 (Q Digital Studio, Brand Iron, Clover Partners), in-house at enterprise scale since 2017
- [x] Tenure copy: "10+ years in software engineering" (history starts 2013)
- [x] Earlier work dated: all five sites are from Clover Partners, 2016–2017 (stated once in the section intro)
- [x] Western Code kept as a low-key link in the colophon line (westerncode.com)
- [x] Company scale described as "enterprise", not "Fortune 100"
- [x] Current employer not named anywhere on the site except /resume/
- [x] Kind words (colleague quotes) section removed from Home
- [x] Version set to v10.0.0 (tenth version of the site, confirmed by theme folders matt-steele-v6 and matt-steele-v7 in the Wayback Machine)
- [x] Earlier versions in History on /system: real screenshots of v5–v9 (Wayback captures Oct 2013, Oct 2016, Dec 2021; v6 from iCloud; v9 from the live site in both themes)
- [x] No "I own" language anywhere: the team owns the system together
- [x] Notes dropped (2026-12-14): no posts, no RSS feed. Home links to finished work, Work shows three principles, and Résumé takes the Notes step in the ladder
- [x] Neutrals switched from gray to slate; rose is the only accent
- [x] Motion: hover states and tokens (250 / 400 / 750 ms), off under reduced motion
- [x] About page built (2026-12-13), except the images and copy below
- [ ] Fresh pass at all copy, on every page (decided 2026-12-13)
- [ ] Design-background chapter: one or two sentences (About card 01). Possible material: the move from TV/video to the web ("A note to those making a career change", spring 2013; the 2012 site said "I work in video and Web")
- [x] Work page built (2026-12-13), except the items below
- [ ] Work: the case study's outcome line (`src/components/work/featured-case-study.tsx`)
- [x] Steering-AI case study page built with placeholders (2026-12-14)
- [ ] Steering-AI case study: fill every bracket (one real example, four approach lines, a verifiable outcome) in `src/app/work/steering-ai/page.tsx` and `src/components/case-study/approach.tsx`
- [x] Method diagram matches the real setup (confirmed 2026-12-14): the team reviews every change; the docs site is built and run by Matt; no icon box.
- [x] Home page built (2026-12-13)
- [ ] Designs still to mock up (both themes): case study page, /resume/, one component page (the open phone menu was designed in code 2026-12-13; add it to the boards)
- [x] Real `AGENTS.md` + `.steering/` files in the repo (done 2026-12-13)
- [ ] Update the /system/agents board to match the real files: North Star (now eight rules, performance added, accessibility first, best practices added), `AGENTS.md` text (it still says Astro 7)
- [ ] Before the repo goes public: decide how to handle private copy notes still in `docs/`, `design/` and git history
- [ ] Copy pass, Work: two "How I work" cards still read like teasers for posts ("What three years of prototyping taught me…", "Why a component change…")
- [ ] Remove Notes from the boards: header, ladder, Home, Work and sitemap
- [ ] Update the Icons and About boards: corrected `sun`, `link`, `rss`, `tag` and `agent`, who drew the icons, and no "I drew" claim on About
- [ ] Update the boards with the tokens added in the build: white focus ring on the footer ladder, the darker primary button hover in dark and the new color names (see `docs/design-foundations.md`)
- [x] Accessibility check: axe runs on every page in both themes (`npm test`, done 2026-12-13)
- [x] Redirect `www.mattsteele.dev` to the apex with a redirect rule in the Cloudflare dashboard (done 2026-12-13, live for v9 too)
- [x] v9's `public/robots.txt` replaced with `app/robots.ts` and `app/sitemap.ts` (2026-12-14)
- [x] 404 page (designed in code, no board), Google Analytics (live site only) and the launch guard for placeholders (2026-12-14)
- [ ] Check in Cloudflare that `NEXT_PUBLIC_GA_ID` is set for production and that Web Analytics is on
- [ ] After launch: confirm that visits show up in Google Analytics. v9's script probably sent nothing, because it passed plain arrays to `gtag`
- [ ] Decide on Cloudflare's managed `robots.txt` rules, which block AI training crawlers such as ClaudeBot and GPTBot
- [x] Social sharing tags (Open Graph) on every page, with one shared image (2026-12-14). Descriptions are part of the copy pass
- [ ] Site repo public on GitHub ("The code is public" on Work isn't true until then); point the "Source on GitHub" links (Work, /system) at the repo, not just the profile
- [x] Every bare page replaced with the real one (2026-12-14)
- [x] Icon set approved, five icons corrected, SVG zip built (2026-12-13)
- [x] Portrait for About: the illustrated portrait from v9 (400 px, the largest copy). Never credited: a former employer made one for each employee.
- [ ] 2–4 of your own sketches or process images for the About sketchbook. Then delete `src/components/image-placeholder.tsx`
- [x] /system/agents built (2026-12-13) from the real files
- [x] /system built (2026-12-13), except the items below
- [ ] Release date filled in on /system: intro, quality and History
- [ ] Quality numbers filled in on /system#quality: Lighthouse (mobile, every page), axe-core (both themes), home page weight; rerun every release
- [x] Résumé (built 2026-12-13, text still to review in the copy pass): keep `/resume/` as an HTML page (same URL as today) with a PDF download. The only place the current employer is named. Full role dates go here; Brand Iron as title and dates only
- [x] 301 redirects from `/work/<old-project>/` to `/work#earlier-work`
- [x] v9 card on /system links to `archive/v9` (works for visitors once the repo is public)
- [ ] Employer's social media / outside-publication policy checked for the case study and About copy
- [ ] North Star pass: tokens only, both themes, WCAG 2.2 AA, latest stable deps, docs updated

## Versioning
- Semantic versioning from launch: 10.0.0 at launch; minor (10.1.0) for new features or sections; patch (10.0.1) for fixes; 11.0.0 for the next redesign.
- Earlier versions are named by major only; no invented minors. A new platform with the same design (v7's 2017 rebuild, v8's move from Statamic to Eleventy) stays the same version.
- The numbering is Matt's own, from his files at the time: the matthew-v5 / matthew-v6 screenshots and the matt-steele-v6 / matt-steele-v7 theme folders. The archive has no theme folders older than v6.
- Site history (matt-steele.com until March 2019, then mattsteele.dev):
  - v1–v4: before mid-2013, not archived. Only trace: a WordPress blog relaunched on 2012-05-23 and captured unstyled in Sept 2012 ("Front-end Developer // Project Manager"), likely v4. Its launch post says it was built to learn responsive design. No captures between Sept 2012 and May 2013.
  - v5: live by May 2013 (earliest styled capture: May 17, 2013), until 2014. Built on ExpressionEngine. Bebas Neue, blog-first.
  - v6: 2014–2015 (first captured 2014-03-11, last 2015-04-23). Statamic, theme folder `_themes/matt-steele-v6/`.
  - v7: 2015–2019 (first captured 2015-10-26). WordPress, theme `wp-content/themes/matt-steele-v7/`, rebuilt Oct 2017 (`/dist/` build, HTTPS). "Design + Code for Agencies + Entrepreneurs." Roboto + Varela Round; red #D1625B, #B33D40, blue #507796, navy #1E2E3E. The first stepped footer and the 8px growing hover bar.
  - v8: 2019–2025. Launched Jan 2019 on matt-steele.com in Statamic (`site/themes/mattsteele/`, "Web Developer", "not currently accepting any freelance work"), then rebuilt in Eleventy on Netlify and moved to mattsteele.dev on 2019-03-05. Kept v7's red-to-navy footer; "Software Engineer" by 2021. Repo mattsteele-v8 (was mattsteele-archive).
  - v9: 2025–2026. Astro + Tailwind, monospace, footer in rose and slate (gray steps in dark). Repo mattsteele.
  - v10: 2027. This redesign.

## Copy rules confirmed
- Title: "Senior Software Engineer" (team: design systems) leads everywhere. "Design engineer" is a second label.
- Employer: never named on the site, only on /resume/. Use "a large enterprise", "private company repositories", "my current company", "In-house, at enterprise scale".
- Tenure: "10+ years in software", "with my current company since 2017" (never "~10 years" or "15+").
- Scale: "enterprise" ("an enterprise design system", "product teams across the company"); never "Fortune 100".
- Ownership: the team collectively owns every part of the system. Never say "I own". Components are built with the team; much of his work goes into documentation and icons.
- AI: named in the Home headline, the case study and /system/agents; not repeated in every section.
- Brand Iron: listed, never featured. No role description on the site.
- Prototyping (design → prototype → test → repeat) is a core strength in the story.
- One story for every audience; keep the site non-technical.
- Western Code was a side business alongside employment, not a career chapter.

## Code archive (git)
Old versions live in git history only. No archive subdomain: the old site is not served anywhere after launch. Its look is kept as screenshots (offline archive, /system) and a Wayback Machine "Save Page Now" capture taken just before launch.
- One repo, `mattsteele`, holds every version:
  - `main`: the live site (v10 after launch); Cloudflare's production branch.
  - `archive/v9`: the last v9 commit. Tag `v9-final`.
  - `archive/v8`: the full v8 history (97 commits, Jan 2019 – Apr 2025), brought in from `mattsteele-archive` (renamed `mattsteele-v8`). Tag `v8-final`.
  - `archive/resume`: the full history of `resume-archive` (renamed `resume-v8`; the Eleventy résumé site, 2021–2025). Tag `resume-final`.
  - Releases tagged by semver from launch: `v10.0.0`, `v10.1.0`…
  - Later, if old theme folders turn up: `archive/v5`, `archive/v6`, `archive/v7`, one commit each.
- Naming: branches use the `archive/` prefix so GitHub groups them, and are named by version so they never need renaming. Branches for browsing, tags as fixed markers.
- `mjs` (family site) is unrelated and stays as it is.
- Steps:
  1. Before any v10 work: `git tag -a v9-final -m "v9 (2025–2026), Astro + Tailwind" main` and `git branch archive/v9 v9-final`.
  2. v8: `git remote add v8 https://github.com/mattsteele/mattsteele-archive.git`, `git fetch v8`, `git tag -a v8-final -m "v8 (2019–2025), Eleventy on Netlify" v8/master`, `git branch archive/v8 v8-final`, `git remote remove v8`.
  3. Résumé: the same with `resume-archive` → tag `resume-final`, branch `archive/resume`.
  4. `git push origin archive/v8 archive/v9 archive/resume v8-final v9-final resume-final`.
  5. Build v10 on a `v10` branch while `main` keeps serving v9 (see **Working in VS Code**).
- Settings:
  - Cloudflare: archive branches never get preview builds (see **Working in VS Code** for the branch control settings). The three archive previews built on 2026-12-13 can be deleted from the Deployments list.
  - GitHub: ruleset on `archive/*` blocking deletion and force-push.
  - `mattsteele-v8` and `resume-v8` (renamed from `mattsteele-archive` and `resume-archive`): add a README line pointing to the new branch, then archive the repos on GitHub (read-only). Delete later only if wanted.
  - README on `main`: an "Earlier versions" table (version, years, branch).

## Working in VS Code (Claude Code)
- Move into the repo, so Claude Code can read them: `docs/` (design-foundations, this checklist, exported from the claude.ai project) and `design/` (the canvas boards as HTML + assets, read-only reference). The claude.ai canvas stays the design source; re-export after design changes.
- `AGENTS.md` is the briefing and `.steering/` holds the detail. `CLAUDE.md` imports them all, so they load in every session.
- Commit directly to `v10`; no task branches or pull requests (decided 2026-12-13). Plan mode for anything bigger than a small fix.
- Branches during the build:
  - `v10`: the integration branch for the new site, off `main`. Cloudflare preview deploys it; `main` keeps serving v9.
  - Commits follow the format in `AGENTS.md` (`type(scope): Message`, no body).
- Tags during the build: pre-releases on `v10` as milestones land, e.g. `v10.0.0-alpha.1` (scaffold + tokens), `v10.0.0-beta.1` (every page built), `v10.0.0-rc.1` (content final, quality numbers in).
- Launch: merge `v10` into `main`, tag `v10.0.0`, delete `v10`.
- After launch: trunk-based on `main`. Tag each release `v10.x.y`.
- First steps on `v10` (all done 2026-12-13): remove the Astro files, scaffold Next.js (`create-next-app`, App Router, TypeScript, Tailwind), set `output: 'export'`, `distDir: 'dist'` and `trailingSlash: true`, add `.next/` to `.gitignore`, confirm the build writes `dist/`, then tokens and the shell.
- Cloudflare during the build (decided 2026-12-13): one Pages project. Build `npm run build`, output `dist` for every branch, so `main` keeps deploying v9 and `v10` gets a preview at `<branch>.mattsteele.pages.dev`. Preview branches: custom, include `*`, exclude `archive/*`. Variables: `PUBLIC_GA_ID` (v9) and `NEXT_PUBLIC_GA_ID` (v10), same value. At launch: merge `v10` into `main`; no settings change. (A second Pages project was planned first but dropped: the dashboard's Create menu no longer offers Pages directly, and `distDir` makes it unnecessary.)
- Content Security Policy (decided 2026-12-13): hashes per page, added after each build by `scripts/add-csp.mjs`. Details in `.steering/release.md`.
- Handoff package built 2026-12-13: `CLAUDE.md`, `docs/`, `design/` (unzip at the repo root on the `v10` branch).

## Home sections (launch)
Hero · what I work on · the short version (timeline) · how the work gets done · contact

## After launch
- LinkedIn rewritten to match the site (the site is the source of truth): headline, About, current roles, Brand Iron trimmed. LinkedIn still names the employer.

## Next project: westerncode.com
- Update westerncode.com once the mattsteele.dev redesign has launched. Separate project; scope to be set then.
- Western Code is no longer an operating business; the updated site should not present it as one.
- The mattsteele.dev colophon links to it, so keep the link working through the update.
- Git (same pattern as mattsteele): Western Code v1 = 2019–2025 Eleventy site (repo `westerncode-archive`, renamed `westerncode-v1`), v2 = 2025 Astro site (repo `westerncode`, live). Done 2026-12-13: v1 imported into `westerncode` as `archive/v1` + tag `v1-final`, both rulesets active (`archive/*` branches; `*-final` and `v*` tags), `westerncode-v1` README pointer and clone/cd steps fixed, repo archived. When the redesign starts: tag `v2-final` on `main` and branch `archive/v2` before the first redesign commit; the redesign is v3.

## Hide until ready
- Component pages under /system (planned ×10)
- /colophon, /uses, /now

## Nice to have after launch
- Social preview images per page (Cloudflare)
- `llms.txt` and a machine-readable résumé
- `tokens.json` (W3C design tokens format)
- View transitions for the footer ladder (React `<ViewTransition>` / Next.js, once stable)
