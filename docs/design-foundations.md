# mattsteele.dev — design foundations (decisions)

Canvas: https://claude.ai/artifact/GAjUtksb9NQY8nFQ3jKWRu — four canvas pages: Site pages, System, Diagrams, Foundations. Every page and diagram in dark (top row) and light (bottom row).

## Stack (2026-12-13)
Next.js 16 (App Router) + React + Tailwind CSS v4, TypeScript, hosted on Cloudflare. Same stack as at work. Static export (`output: 'export'`, `trailingSlash: true`) on the existing Cloudflare Pages project: the site needs no server. Colophon: "Built with Next.js + Tailwind · hosted on Cloudflare".

## Color logic
- Two Tailwind ramps only: **slate** (grounds, text, borders and the stepped ladder) and **rose** (accent). Switched from gray to slate neutrals 2026-12-12 so the page flows into the footer; still one accent.
- Light theme mirrors dark step for step; components use token names only. The code source is `src/app/globals.css`.

| token | dark | light |
|---|---|---|
| bg | slate-800 #1e293b | white #ffffff |
| surface | slate-900 #0f172a | slate-100 #f1f5f9 |
| surface-inverse | slate-950 #020617 | slate-800 #1e293b |
| border | slate-700 #334155 | slate-200 #e2e8f0 |
| border-medium | slate-600 #475569 | slate-300 #cbd5e1 |
| border-strong | slate-400 #94a3b8 | slate-600 #475569 |
| text | slate-200 #e2e8f0 | slate-800 #1e293b |
| text-strong | white | slate-900 #0f172a |
| text-secondary | slate-300 #cbd5e1 | slate-700 #334155 |
| text-muted | slate-400 #94a3b8 | slate-600 #475569 |
| accent-text | rose-400 #fb7185 | rose-700 #be123c |
| accent-text-hover | rose-300 #fda4af | rose-800 #9f1239 |
| accent-fill | rose-600 #e11d48 | rose-700 #be123c |
| on-accent | white | white |
| focus-ring | rose-400 #fb7185 | rose-700 #be123c |
| focus-ring-inverse | white | white |
| on-inverse | slate-200 #e2e8f0 | slate-200 #e2e8f0 |
| hover-on-accent | white at 18% | black at 18% |
| hover-on-bg | slate-400 at 20% | slate-400 at 20% |

Added 2026-12-13 from the boards: border-medium, text-secondary, accent-text-hover, the two hover fills. on-inverse is for text on surface-inverse, where the light theme's text color can't be seen. focus-ring-inverse replaces the rose ring on the footer ladder and inverse areas: rose against the ladder steps drops to 1.0:1, white is at least 4.7:1. border and border-medium are decorative only (under 3:1); anything that marks a control uses border-strong.

Contrast (dark): muted on bg 5.7, text on bg 11.9, rose-400 on bg 5.4. (Light): muted on white 7.6, rose-700 on surface 5.7. border-strong clears 3:1 in both themes.

## Stepped ladder — option F (chosen 2026-12-12)
Two rose steps flowing into slate, both themes; dark is the same walk, deeper. One label color in both themes: white.
- Dark: rose-600, rose-700, slate-500, slate-600, slate-700, slate-900. No step is slate-800, so none matches the slate-800 page. (2026-12-12: GitHub moved from slate-800 to slate-900. 2026-12-24: the last two steps moved from slate-900 and slate-950 to slate-700 and slate-900, because the two had been too close to tell apart.) Label ink: white on every step (changed 2026-12-12, top step was rose-500 with dark text).
- Light: rose-600, rose-700, slate-500, slate-600, slate-700, slate-800. Label ink: white on every step (changed 2026-12-12, was mixed dark/white). Contrast with white: 4.7, 6.3, 4.8, 7.6, 10.4, 14.6.
- Used once per page: the footer, on every page. Six links, one per step: Work, About, System, Résumé, GitHub, LinkedIn.
- Colophon under it: bg + text-muted, with the site version (links to /system) and a low-key Western Code ↗ link.

## Type — Geist + Geist Mono (chosen 2026-12-12)
Geist for reading; Geist Mono for the name, labels, dates and the ladder. Weights 400 and 600. Self-host with `next/font` (the `geist` package: `geist/font/sans`, `geist/font/mono`), so the fonts ship with the build and no request goes to a font CDN.
display mono 96/1.0 caps, weight 400 (phone 48), tracking −0.04em, word-spacing −0.3em (chosen 2026-12-12 so the name doesn't look loose; see the Name lockup board) · h1 56/1.1 (phone 40) · h2 40/1.15 (phone 28) · h2-compact 28/1.2 · h3 22/1.3 (phone 20) · intro 28/1.4 (phone 20/1.5, Home hero, added 2026-12-13) · lead 20/1.6 · body 17/1.65 · ui 16/1.5 · small 15/1.6 · label mono 14 · caption mono 13

## Spacing and rhythm
4 px scale (Tailwind steps): 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96, 112. Radius 8 / 12 / pill. No shadows; 1 px borders.
Section padding 112 (phone 56) · label→heading 12 · header→content 40 (32) · grid gap 24 (16) · card padding 32 (24) · gaps in a card 16 (12) · page side padding 32 (20)

## Motion (2026-12-12)
The stepped footer and its growing hover bar date back to v7 (2015, WordPress): red #D1625B → #B33D40 → blue #507796 → navy #1E2E3E, with an 8px bar growing over 0.4s. Carried over here, tokenized and reduced-motion safe.
- Tokens: duration-sm 250ms · duration-md 400ms · duration-lg 750ms · easing cubic-bezier(0.2, 0.7, 0.2, 1).
- Footer steps: a 4px bar (white at 55%) grows left to right along the bottom of the step, 400ms. Also on keyboard focus.
- Header nav: a 2px accent bar grows left to right under the link, 400ms. The current page keeps its static underline.
- Buttons: the fill wipes in from the left, 250ms, with the `wipe-*` class (primary: white at 18% over rose in light, black at 18% in dark; secondary: slate tint). The boards use white in both, but in dark that drops the label to 3.9:1 (changed 2026-12-13).
- Text links: thin underline at rest; a 2px underline grows in on hover, 250ms.
- Cards: the border turns to the accent, 250ms.
- Page load: the first section fades up 20px, 750ms.
- prefers-reduced-motion: reduce turns every transition and animation off; states appear instantly.
- Documented with live hover demos on /system#motion and the sticker sheet (07 / motion); rule in `.steering/tokens.md`.

## Accessibility shell (every page)
Skip link to #main · :focus-visible 2 px focus-ring outline, 2 px offset · prefers-reduced-motion respected · theme toggle (44 px, aria-label) in every header · icon-only controls are real buttons with names.

## Navigation and shared parts (v0.4.0)
- Header on every page: Work · About · System · Résumé · theme toggle.
- Phone menu, open (designed in code 2026-12-13, no board yet): a full-width `surface` panel under the header, 48 px rows with dividers, current page underlined, ✕ in place of ☰. Fades in over 250ms. Details in `.steering/components.md`.
- Differs from the boards: the home link is named "mattsteele.dev home" so it matches its visible text (WCAG 2.5.3), and the current page's underline uses `accent-text`.
- Contact band above the footer on every page: "Let's talk", Email me (mattsteele@outlook.com) + LinkedIn. No availability signal.
- Ladder text is 14 px, and 13 px on phones (the boards mix the two).
- Footer ladder links: GitHub github.com/mattsteele, LinkedIn linkedin.com/in/mattsteeledev.
- Lab folded into System; Home and the case study link to it.

## Positioning and copy decisions
Copy rules are in `.steering/content.md`. Rules about private details stay out of the repository.

## Page decisions (2026-12-12)
- No stats bar, no colleague quotes. Credibility lives in the headline, career copy, the case study, the public repo and published quality numbers.
- Lean on purpose (decided 2026-12-16): enough to earn an interview, with the details saved for it. Cut /system/icons, the Home timeline, the About sketchbook and people section, and Built in public on Work. Then the case study became /work/, How I work was cut, and the boards were retired.
- No Notes section, posts or RSS feed (decided 2026-12-14): the site shows finished work and has nothing that needs regular writing. The boards still show Notes.
- Home: hero (system stack as an outlined, stepped diagram) · how the work gets done (links to the case study, /system and /system/agents) · contact.
- Phones show the same copy as desktop (decided 2026-12-13). The phone boards have shorter text in places; the desktop boards win.
- Section labels are bare mono words (no numbers). AI is named in the Home headline, the case study and /system/agents; not in the contact band.
- Work is the case study (steering AI): problem, method diagram, the application, outcome. Old project URLs 301 here.
- About differs from the boards: the h1 uses the `h1` token (56, not 48), the first three career cards share one gray top edge, and on phones the text comes before the portrait, so the page starts with its heading.
- About: intro with the portrait, career chapters. The portrait is at most 256 px wide (`max-w-portrait`), because its largest file is 400 px (2026-12-22).
- /system/agents differs from its board: it lists the real files, each linked to GitHub, and shows the real North Star rules.
- The 404 was designed in code (2026-12-14, no board yet): the page heading and links to Home and the four main pages.
- /resume was designed in code (2026-12-13, no board yet): section titles on the left, content beside them, dates next to each role. On phones everything stacks. The PDF is the same page printed: US Letter, light, text at 80%.
- /system differs from the boards: it shows only the shades in the token file (the boards show all 22), counts the theme tokens during the build, says "in both themes" instead of "each with usage notes" until the component pages exist, and its motion samples are working links.
- /system: the site's own design system, versioned (v10.0.0: the tenth version of the site; one History timeline of versions v5–v10, with screenshots of v5–v9; it replaces the board's separate changelog and Earlier versions strip), with Quality, measured first after the intro (the accessibility statement as its intro, then four result tiles: a large mono value over a label), and /system/agents (AGENTS.md + .steering/, North Star).
- Every page mockup exists in both light and dark; Home, Work, About and System also have phone layouts.

See also: `.steering/north-star.md`, `docs/launch-checklist.md`.
