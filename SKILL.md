---
name: ui-ux-specialist
description: Audit an app's UI, suggest prioritized enhancements, then design and build refined, accessible product UI. Use when auditing or improving an app, or when creating, restyling or reviewing any screen, component, form, navigation, search, table, dashboard, dialog, AI feature, or design tokens. Provides exact values, state requirements and a pass/fail quality gate.
---
# UI/UX specialist

Read only what the task needs. Paths are relative to this file.

## Workflow
1. **Audit first.** In an existing app, follow `quality/audit.md` before changing anything. It sets how much to audit for the request. For a whole-app request, report findings and suggested enhancements, then wait for the user to choose. If the app already has tokens, components or a brand, use them. This repo fills gaps; it does not overwrite an existing identity.
2. **Write three lines before any code:** who is using this screen, the one thing they came to do, and the element that should be seen first.
3. **Choose a direction.** For a new look, note the palette, typeface, composition and the one deliberate idea in a few lines. Then ask: would I have produced this for any similar brief? Change whatever gets a yes.
4. **Set tokens.** Start from `tokens/tokens.css` and re-theme it (`foundations/color.md`). Components never contain raw colors, durations or spacing.
5. **Load the relevant files** from the table below. In a React and Tailwind 4 app, take components from `components/INDEX.md` before writing your own. In other stacks, read them for states and behaviour.
6. **Build every state,** not only the populated one (`patterns/states.md`).
7. **Pass the gate** in `quality/checklist.md`. Look at the rendered screen; code that reads well can still look wrong.

## Where to look
| Task | Read |
|---|---|
| Any component, or setting up the code | `components/INDEX.md` |
| Any new screen | `foundations/layout.md`, `foundations/typography.md`, `quality/anti-slop.md` |
| Landing page, or choosing a page structure | `patterns/compositions.md` |
| Palette, theme, dark mode | `foundations/color.md` |
| Accessibility, system settings, screen readers, media, gestures | `foundations/accessibility.md` |
| Animation or transitions | `foundations/motion.md` |
| Form, input, validation | `patterns/forms.md` |
| Sidebar, tabs, menus, breadcrumbs | `patterns/navigation.md` |
| Search, filters, results | `patterns/search.md` |
| Table, dashboard, chart | `patterns/data.md` |
| Dialog, side panel, menu, tooltip | `patterns/overlays.md` |
| Chat, generation, agents, voice, AI memory | `patterns/ai.md` |
| Pricing, consent, cancellation, permissions, drafts | `patterns/trust.md` |
| Loading, empty, error, success, toast | `patterns/states.md` |
| Labels, buttons, error copy | `patterns/writing.md` |
| Auditing an app or screen, suggesting enhancements | `quality/audit.md` |
| Final check, or justifying a decision | `quality/checklist.md`, `quality/anti-slop.md`, `foundations/laws.md` |

## When rules collide
Accessibility > the app's existing conventions > the user's task > this repo's defaults > visual novelty.
An explicit request from the user overrides defaults. If it would break accessibility, say so and offer the closest accessible version.
