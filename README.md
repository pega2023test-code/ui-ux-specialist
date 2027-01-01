# UI/UX specialist

A design reference written for coding agents. An agent reads `SKILL.md`, audits the existing app and suggests enhancements, then opens the two or three files its task needs, builds with the tokens and components, and checks its work against a pass/fail list.

## Contents
- `foundations/`: color, typography, layout, motion, accessibility, and 20 UX principles with their limits
- `patterns/`: forms, navigation, search, tables and dashboards, overlays, AI features, honest design, page compositions, states, writing
- `quality/`: the [audit](quality/audit.md) that comes first, anti-slop rules and the final checklist
- `components/`: React components, with an [index](components/INDEX.md) of which to use when
- `examples/`: eight complete screens built from them
- `gallery/`: a page showing every component and state
- `tokens/tokens.css`: light and dark tokens, framework-neutral
- `styles/theme.css`: connects the tokens to Tailwind 4
- `tests/`: browser tests for accessibility, keyboard use, contrast settings, screen widths and touch size
- `scripts/check_contrast.py`: verifies token contrast in both themes, normal and increased
- `sources/SOURCES.md`: where the rules came from and which conflicts were settled

## See it

    npm install
    npm run dev

Open the address it prints. The gallery links to the example screens and switches between light and dark.

## Install it as a skill
One link per tool folder makes it available in every project. Run these from inside this folder:

    # Claude Code
    mkdir -p ~/.claude/skills && ln -s "$PWD" ~/.claude/skills/ui-ux-specialist

    # Codex and Cursor (they share this folder)
    mkdir -p ~/.agents/skills && ln -s "$PWD" ~/.agents/skills/ui-ux-specialist

The agent then uses it for interface work, or when you ask for it by name: `/ui-ux-specialist` in Claude Code and Cursor, `$ui-ux-specialist` in Codex. Restart the tool if it does not appear.

The links point here, so edits apply at once. If you move this folder, make the links again. To uninstall, run `rm ~/.claude/skills/ui-ux-specialist ~/.agents/skills/ui-ux-specialist`, which leaves this folder alone.

## Audit an app
Open the app's project in your agent and ask, for example:

    Use ui-ux-specialist to audit this app and suggest enhancements.

It reports problems and suggested enhancements in priority order, then waits for you to choose before changing anything.

## Use it with another agent
Point your agent at `SKILL.md`, for example from the app's `CLAUDE.md` or `AGENTS.md`:

    ## UI work
    Before building, changing or reviewing any UI, read <path-to-this-repo>/SKILL.md
    and follow its workflow. Open only the files it lists for the task.
    Before finishing, run quality/checklist.md against the rendered screen at phone and
    desktop widths. Fix failures, and report anything you could not check.

## Check a change

    npm run build        # types and production build
    npm run contrast     # token contrast in both themes
    npm test             # browser tests; needs Google Chrome

To add the engines behind Safari and Firefox:

    npx playwright install webkit firefox
    ALL_BROWSERS=1 npm test

`npm test` starts its own preview, so stop any `vite preview` already running for this project.

## Limits
- Tested in Chrome and in Playwright's builds of the Safari and Firefox engines. Not tested on real phones or with a real screen reader; check both before relying on it in production.
- The typeface (Hanken Grotesk) and blue accent belong to the gallery. Choose your own for each app.
- Code is React only. The rules and tokens work with any stack.
