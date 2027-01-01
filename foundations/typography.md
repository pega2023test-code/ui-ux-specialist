# Typography

## Choosing type
- Pick a typeface deliberately for each app and note why. The system stack in the tokens is a fallback, not a decision.
- One family is enough for most products. Add a second only when it has a clear job, such as editorial headings or code.
- Give each weight one job, with three at most: 400 for text, 500 for labels and names, 600 for headings.

## Scale
| Token | Size | Use |
|---|---|---|
| `--text-xs` | 12 | Captions, table metadata. Never essential instructions |
| `--text-sm` | 14 | Dense UI: tables, sidebars, buttons, labels |
| `--text-md` | 16 | Body copy, and all inputs on touch devices |
| `--text-lg` | 20 | Section headings, lead text |
| `--text-xl` | 24 | App page titles |
| `--text-2xl` | 32 | Marketing sections, key figures |
| `--text-display` | 40-64 | One per marketing page |

- Use at most five sizes per app screen, six on a marketing page. If two levels look alike, skip a step instead of inventing a size.
- App pages rarely need anything above 24px. Oversized titles waste working space.
- Inputs below 16px make iOS Safari zoom on focus.

## Setting
- Line height: 1.15 for display and headings, 1.4 for UI, 1.55 for prose.
- Tracking: about -0.02em at 32px and above, 0 for body. Avoid all-caps labels; if the brand needs them, add 0.05em.
- Measure: 45-75 characters. Use `max-width: 65ch` for prose, and narrower for helper text.
- Numbers that are compared or updated: `font-variant-numeric: tabular-nums`, right-aligned in tables. Check the typeface first: some fonts also widen the period and colon, which turns 07:30 into "07 : 30". Render a price and a time before choosing.
- Use `text-wrap: balance` on headings and `text-wrap: pretty` on prose.
- Left-align by default. Center only short, isolated text.
