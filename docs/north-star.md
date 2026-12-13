# mattsteele.dev — North Star (draft)

Source for `.steering/north-star.md` when the coding stage starts. These rules win every tie.

1. **Tokens, never raw values.** If a color or space isn't a token, it doesn't ship.
2. **Both themes, every time.** A page isn't done until it works in light and dark.
3. **Accessible by default.** Follow current a11y best practice: WCAG 2.2 AA, semantic HTML first, full keyboard support, visible focus, reduced motion respected, contrast 4.5:1 in both themes.
4. **Current, not experimental.** Stay on the latest stable releases (Next.js, React, Tailwind, the rest). No betas, feature flags or experimental APIs in production.
5. **Docs ship with the change.** A component change without its docs is half a change.
6. **A person approves the release.** Agents draft and check; Matt reviews and merges.

Related: `docs/design-foundations.md` (stack, tokens, ladder, type, spacing).
