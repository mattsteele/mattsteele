# AGENTS.md: mattsteele.dev

Personal site of Matt Steele, Senior Software Engineer. Version 10 is a full redesign: Next.js and Tailwind CSS, exported as static files, hosted on Cloudflare Pages.

## Before you change anything

- Read `.steering/north-star.md`. It wins every tie.
- Read the steering file for the work at hand:
  - `.steering/tokens.md`: color, type, spacing, motion
  - `.steering/components.md`: building blocks and accessibility
  - `.steering/content.md`: voice and claims
  - `.steering/release.md`: definition of done, hosting, shipping
- The built site is the design source. The boards in `design/` are a read-only record of the first designs and are no longer updated (decided 2026-12-16).
- `docs/design-foundations.md` holds the token values and page decisions. `docs/launch-checklist.md` holds what's done and what's open.
- For anything bigger than a small fix, show Matt a plan and get an OK before writing code.

## Stack

- Next.js 16 (App Router), React, TypeScript (strict), Tailwind CSS v4.
- Static export to `dist/` with trailing slashes. Nothing runs on a server. Dynamic routes use `generateStaticParams`.
- Fonts: Geist and Geist Mono from the `geist` package, self-hosted. Nothing else.
- npm, with `package-lock.json` committed. Keep dependencies few. From launch, the weekly update workflow takes package updates by itself (see `.steering/release.md`). Until then, run `npm outdated` at the start of a task and take safe updates in their own commit (North Star rule 5).
- On hold, kept by `scripts/update-packages.mjs`: TypeScript 7, until `typescript-eslint` supports it (it needs a version below 6.1). `@types/node` follows the Node major version in `.nvmrc` (26), not the newest release.

## Commands

```sh
npm run dev             # local dev server (localhost:3000)
npm run check           # everything below, in order; must pass before a commit
npm run lint            # ESLint
npm run check:tokens    # no raw colors or sizes outside the token file
npm run check:contrast  # WCAG AA contrast for every color pair, both themes
npm run check:sibling   # warns when Western Code's copies of shared parts differ
npm run format:check    # Prettier, check only (npm run format writes changes)
npm run build           # static export to dist/, then the script hashes and a placeholder check
npm test                # browser tests against the last build
npm run resume:pdf      # remake the résumé PDF from the last build
npm run resume:linkedin # remake the LinkedIn Experience text from the résumé
npm run share:image     # remake the share image from the last build
npx serve dist          # check the exported build locally
```

GitHub Actions runs `npm run check` and `npm test` on every push. The first time, run `npx playwright install` to download the test browsers. The test jobs install the browsers that match `@playwright/test`, so the two never drift.

`npm run dev` also writes to `dist/`, so run a fresh `npm run build` before checking the export.

## Git

- Commit directly to `main` (Matt, 2026-12-22). No task branches or pull requests.
- `main` is the live site: every push to it goes live. Run `npm run check` and `npm test` before asking Matt to push.
- One change per commit, in Conventional Commits style: `type(scope): Short, terse message`.
  - Type is usually `feat`, `fix` or `chore`. Other conventional types (`docs`, `refactor`, `style`, `test`, `perf`, `build`, `ci`, `revert`) are fine when they fit better.
  - The scope is required. The message starts with a capital letter, has no period, and the whole line is 72 characters at most.
  - Keep the message short and terse: a few words that name the change, never why or how. `refactor(site): Trim pages`, not `refactor(site): Trim pages to what earns an interview`.
  - Subject line only. Never a commit body, and no trailers such as `Co-Authored-By`.
  - Example: `feat(footer): Add stepped ladder`
- Agents commit, and push `main` only when Matt asks for that push, because that push is the release. Never create or push another branch, and never force-push.
- After a push Matt asked for, and once GitHub Actions passes, the agent tags that commit `v` plus the version in `package.json` (such as `v10.0.1`) and pushes the tag. Never move or delete a tag.
- The update workflow is the one exception: it pushes package updates to `main` by itself once every check and test passes.
- After a push, check that GitHub Actions passed and mattsteele.dev works.
- Never touch `archive/*` branches or the `*-final` tags.
