# mattsteele.dev: guide for Claude

The project rules live in the files below, which load with this one. Follow them in every session. To change a rule, edit its file; don't repeat it here.

@AGENTS.md
@.steering/north-star.md
@.steering/tokens.md
@.steering/components.md
@.steering/content.md
@.steering/release.md

## For Claude

- If a request conflicts with a steering file, say so and ask before going ahead.
- `.claude/settings.json` runs `npm run check` before every commit and blocks merge, rebase, and deleting or moving tags. Never work around either one.
- If Matt changes a rule in conversation, update its steering file in the same change.
- Private notes are in `CLAUDE.local.md`, which is not in git. Never copy them into tracked files, commit messages or the site.
