# Components

## Every page has

- A skip link to `#main`, and one `<main id="main">`. The root layout adds `<main>`, so pages never do.
- One `h1`, with headings in order.
- The header with navigation and the theme toggle, the contact band and the footer ladder.

## Every component

- Uses the right HTML element first. ARIA only fills what HTML can't do.
- Works by keyboard alone, with a visible 2 px focus ring at a 2 px offset.
- Has an accessible name. Icon-only controls are real buttons with a label.
- Works in both themes, at desktop width and at 390 px.
- Stays a server component unless it needs the browser.

## Theme

- Colors switch by themselves, because each token holds both values. Use the `dark:` variant only when something other than a color changes, such as an icon.
- The visitor's choice is a `light` or `dark` class on `<html>`, stored in `localStorage`. Without a choice, or without JavaScript, the system setting decides. The code is in `src/lib/theme.ts`.
- An inline script in the root layout sets the class before first paint, so the wrong theme never flashes.
- The toggle (`src/components/theme-toggle.tsx`) is 44 px, and its name says what it will do: "Switch to dark theme".

## Footer ladder

- The ladder is the footer only. One per page.
- Six steps, rose into slate: Work, About, Notes, System, GitHub, LinkedIn. White labels.
- A 4 px bar grows along the step on hover and on keyboard focus.
- The colophon sits under it: version (links to /system), "Built with Next.js + Tailwind · hosted on Cloudflare", and the Western Code link.
