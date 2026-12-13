# Tokens

Values live in `docs/design-foundations.md`. The code source is `src/app/globals.css`, the only file where raw values are allowed.

## Rules

- Define every color, space, radius, duration and easing as a Tailwind v4 theme variable (`@theme`).
- Colors get semantic names that switch per theme (`--color-bg`, `--color-text-muted`, `--color-accent-text`). Components use the semantic names only: no Tailwind palette classes such as `bg-slate-800`, no hex, no arbitrary values such as `w-[37px]`.
- The hex values in `design/` are mockup values. Map them to a token; don't copy them.
- Need a value that isn't a token? Propose a token to Matt first.

## Color

- Two ramps: slate for grounds, text and borders, rose as the only accent.
- Text contrast is at least 4.5:1, and meaningful borders and icons at least 3:1, in both themes.

## Type and space

- Geist for reading. Geist Mono for the name, labels, dates and the ladder. Weights 400 and 600 only.
- Spacing follows the 4 px scale. No shadows; 1 px borders.

## Motion

- Durations 250, 400 and 750 ms, with one easing.
- Every transition and animation is off under `prefers-reduced-motion: reduce`.

## Exceptions

If a raw value can't be avoided, such as a browser setting that can't read CSS variables, add `token-check-ignore: <reason>` in a comment on that line. `npm run check:tokens` fails on anything else.
