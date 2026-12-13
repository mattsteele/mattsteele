# Tokens

Values live in `docs/design-foundations.md`. The code source is `src/app/globals.css`, the only file where raw values are allowed.

## Rules

- Define every color, space, radius, duration and easing as a Tailwind v4 theme variable (`@theme`). Tailwind's own defaults for these are turned off, so a class without a token does nothing.
- Colors get semantic names that switch per theme (`--color-bg`, `--color-text-muted`, `--color-accent-text`). Define both values at once: `light-dark(light, dark)`. Components use the semantic names only: no Tailwind palette classes such as `bg-slate-800`, no hex, no arbitrary values such as `w-[37px]`.
- The hex values in `design/` are mockup values. Map them to a token; don't copy them.
- Need a value that isn't a token? Propose a token to Matt first.

## Color

- The class is the property plus the token: `bg-surface`, `text-text-muted`, `border-border-strong`.
- On the footer ladder and inverse areas, add `focus-ring-inverse`. The rose ring can't be seen there.
- `border` and `border-medium` are decorative. Controls use `border-strong`.
- Two ramps: slate for grounds, text and borders, rose as the only accent.
- Text contrast is at least 4.5:1, and meaningful borders and icons at least 3:1, in both themes. `npm run check:contrast` tests every pair listed in `scripts/check-contrast.mjs`. Using a new pair? Add it there.

- One exception: the swatches on /system use the palette (`--slate-100`) directly, because they show it.

## Type and space

- Geist for reading. Geist Mono for the name, labels, dates and the ladder. Weights 400 and 600 only.
- Spacing follows the 4 px scale. Prefer the named spaces (`section`, `gutter`, `content`, `grid`, `card`, `card-gap`): they change size on phones by themselves.
- Sizes are in rem, so text and space follow the reader's font size setting.
- No shadows; 1 px borders.

## Motion

- Durations 250, 400 and 750 ms, with one easing.
- Every transition and animation is off under `prefers-reduced-motion: reduce`.

## Exceptions

If a raw value can't be avoided, such as a browser setting that can't read CSS variables, add `token-check-ignore: <reason>` in a comment on that line. `npm run check:tokens` fails on anything else.
