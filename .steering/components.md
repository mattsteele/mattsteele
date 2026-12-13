# Components

## Every page has

- A skip link to `#main`, and one `<main id="main">`.
- One `h1`, with headings in order.
- The header with navigation and the theme toggle, the contact band and the footer ladder.

## Every component

- Uses the right HTML element first. ARIA only fills what HTML can't do.
- Works by keyboard alone, with a visible 2 px focus ring at a 2 px offset.
- Has an accessible name. Icon-only controls are real buttons with a label.
- Works in both themes, at desktop width and at 390 px.
- Stays a server component unless it needs the browser.

## Theme

- Class-based dark mode (`@custom-variant dark`). The choice is stored in `localStorage` and falls back to `prefers-color-scheme`.
- The class is set before first paint, so the wrong theme never flashes.
- The toggle is 44 px with an accessible name.

## Footer ladder

- The ladder is the footer only. One per page.
- Six steps, rose into slate: Work, About, Notes, System, GitHub, LinkedIn. White labels.
- A 4 px bar grows along the step on hover and on keyboard focus.
- The colophon sits under it: version (links to /system), "Built with Next.js + Tailwind · hosted on Cloudflare", and the Western Code link.
