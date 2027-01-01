# Agent instructions

- **Using this repo to build UI in another app:** start at [SKILL.md](SKILL.md). It routes you to the files you need.
- **Editing this repo:**
  - One rule lives in one file. Link to it; don't restate it.
  - Write rules as a value or a testable condition. "Use good spacing" is not a rule.
  - Resolve conflicts between sources and log the decision in [sources/SOURCES.md](sources/SOURCES.md).
  - After changing a color, run `npm run contrast`.
  - After changing code, run `npm run build` and `npm test`, and look at the changed part in the gallery in light and dark.
  - A new component needs a usage comment, a row in [components/INDEX.md](components/INDEX.md) and a place in the gallery.
  - Don't add placeholder files for work that hasn't been done.
