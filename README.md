# Matt Steele: Portfolio

My [personal site](https://mattsteele.dev), built with [Next.js](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/). Exported as static files and hosted on [Cloudflare Pages](https://pages.cloudflare.com/).

Its sibling is [Western Code](https://github.com/mattsteele/westerncode), which shares its stack, tokens and rules.

## Commands

Run from the root of the project:

| Command                   | Action                                                  |
| :------------------------ | :------------------------------------------------------ |
| `npm install`             | Install dependencies                                    |
| `npm run dev`             | Start the dev server at `localhost:3000`                |
| `npm run build`           | Build the static site to `./dist/`                      |
| `npx serve dist`          | Preview the build locally                               |
| `npm run check`           | Run every check and the build; must pass before commits |
| `npm test`                | Run the browser tests on the last build                 |
| `npm run lint`            | Check the code with ESLint                              |
| `npm run check:tokens`    | Check for raw colors and sizes outside the token file   |
| `npm run check:contrast`  | Check WCAG AA contrast for every color pair             |
| `npm run format`          | Format files with Prettier                              |
| `npm run format:check`    | Check formatting without changing files                 |
| `npm run resume:pdf`      | Make the résumé PDF from the last build                 |
| `npm run resume:linkedin` | Make the LinkedIn Experience text from the résumé       |
| `npm run share:image`     | Make the share image from the last build                |

The first time, run `npx playwright install` to download the test browsers.

## How it's built

The rules for this project live in [`AGENTS.md`](AGENTS.md) and [`.steering/`](.steering/): accessibility, both themes, tokens, speed, content and release. They are also shown on the site, at [/system/agents](https://mattsteele.dev/system/agents/).
