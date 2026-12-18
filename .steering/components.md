# Components

## Every page has

- A skip link to `#main`, and one `<main id="main">`. The root layout adds `<main>`, so pages never do.
- One `h1`, with headings in order.
- The header with navigation and the theme toggle, the contact band and the footer ladder.

## Page titles and sharing

- Every page sets its `metadata` with `pageMetadata()` (`src/lib/metadata.ts`): a title, a description of 50 to 160 characters taken from the page's own copy, and its address.
- A new page goes in `src/app/sitemap.ts`. `tests/seo.spec.ts` checks every page for both.
- The share image is `src/assets/share.png`: the favicon tile beside the name, the title and the six ladder steps, in the dark theme. `npm run share:image` makes it again from the built site's fonts and colors, so run `npm run build` first. Western Code's share image is its cousin.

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

## Icons

- Every icon is in `src/lib/icons.ts`. Show one with `<Icon name="moon" />`; never draw an SVG icon in a component.
- The stroke is 1.5 px at every size. Set the size with a class such as `size-6`.
- A new icon is one path on a 24 px grid, with 2 px of padding and points on whole or half pixels. `tests/icons.spec.ts` checks it. Name it for what it shows, not what it does.
- Anything that copies text uses `useCopy` (`src/lib/use-copy.ts`), which also gives the message for the `role="status"` element.

## Header and phone menu

- The root layout adds the skip link and the header (`src/components/site-header.tsx`). The page list is in `src/lib/site.ts`.
- `NavLink` marks the current page with `aria-current="page"`, and the parent section of a deeper page with `aria-current="true"`.
- Below 768 px the links move into the phone menu: a full-width `surface` panel under the header, with 48 px rows and dividers. The page stays visible below it.
- The menu is a native popover. The browser handles Escape, taps outside, focus and the open or closed state, so it works without JavaScript. The button is always named "Menu".
- `Container` sets the page width and side padding. Use it for every full-width section.

## Contact band and buttons

- The root layout adds the contact band (`src/components/contact-band.tsx`) after `<main>`.
- `ButtonLink` is a link that looks like a button: `primary` (one per group) or `secondary`, 48 px tall.
- `ButtonLink` and `TextLink` use Next.js `Link` only for other pages on the site. Same-page (`#section`), email, outside and download links are plain `<a>`, so the browser handles them and `#section` scrolls on every click.
- Links to another site end with `ExternalArrow`, which screen readers skip. They open in the same tab.

## Page sections

- `SectionHeading` is the small mono label, the `h2` (`compact` for secondary sections) and an optional intro. `TextLink` is for links in or near text; pass `arrow` for "All work →".
- Each page's sections are in `src/components/<page>/`, and its `page.tsx` lists them in order.
- `SplitSection` puts a section's title on the left and its content beside it (case study, résumé).
- `LinkCard` is a card that is one large link. Only its title is the link's name. Cards that aren't links get no hover effect.
- The system stack, the review loop and the method diagram are each one image to screen readers (`role="img"` with a label). If the steps change, change the label too.

## System page

- `src/lib/tokens.ts` reads the token file during the build, so the swatches, the token count and the durations on /system are always right. The spacing bars and the component list are written by hand.
- The motion samples are the real components.
- A new shared component gets a row in `src/components/system/component-list.tsx`.
- History (`src/components/system/history.tsx`) is a personal record, not a changelog. Add a line only for a change worth remembering, such as a new version or platform. Releases don't need one. An entry that starts a new version can have a screenshot.

## Résumé page

- All the text and dates are in `src/lib/resume.ts`. Import it on /resume only.
- `npm run resume:pdf` makes `public/resume/matt-steele-resume.pdf` from the built page. After any change to the page, text or design, run `npm run build && npm run resume:pdf`, look at the PDF, and commit it with `scripts/resume-pdf.json`. A test fails when the text has changed without a new PDF.
- On paper every page is light and drops the header, contact band and footer. Use the `print:` variant for anything else.
- The résumé is the source for the Experience section on LinkedIn: every role has at least one point, and its points are its LinkedIn description. After any change to a role, run `npm run resume:linkedin` and commit `docs/linkedin.txt`, then give Matt the changed text to paste. A test fails when the file is out of date. The LinkedIn About is longer than the summary and is not kept in sync.

## Steering files page

- /system/agents shows the real `AGENTS.md` and `.steering/` files, read during the build by `src/lib/steering.ts`. They are public, so keep private notes out of them.
- A new steering file needs a row in that list. North Star rules keep the form `1. **Title.** Text`, because the cards are made from it. The cards are left off /system/agents/north-star, which shows the file itself.

## Favicon

- `public/favicon/icon.svg` is the source: a white `>_` on a rose tile, from the header's terminal icon. The PNGs, the Apple icon and `public/favicon.ico` are made from it. The Apple icon is a full square, because iOS rounds the corners itself. Western Code's tile is its cousin.

## Images

- Import images from `src/assets/` and show them with `next/image`. Nothing resizes them, so save them as WebP at twice the size they are shown.

## Footer ladder

- The ladder is the footer only. One per page.
- Six steps, rose into slate: Work, About, System, Résumé, GitHub, LinkedIn. White labels.
- A 4 px bar grows along the step on hover and on keyboard focus.
- The focus ring is white and 8 px inside the step, because the steps touch and would cover an outside ring.
- The colophon sits under it: version (from `package.json`, links to /system), "Built with Next.js + Tailwind · hosted on Cloudflare", and the Western Code link.
