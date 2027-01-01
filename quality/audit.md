# Audit first, then suggest

Find out what the app is like before proposing changes. During the audit, change nothing in the app.

## Set the scope
| Request | Audit |
|---|---|
| "Audit", "improve" or "redesign" the app, or a request with no specific change | The whole app: the steps below, then stop for the user's choice |
| A specific change to an existing screen | That screen and the components it shares. Make the requested change, then list anything else you found without fixing it |
| A new screen in an existing app | Its nearest existing screens, for conventions to follow |
| A new app with nothing built | Nothing to audit; go to the workflow in `SKILL.md` |

## 1. Map the app
- List every route or screen, who uses it and the main task there. Take routes from the code, not only from the menu.
- Record the stack, the existing tokens, shared components and brand. Count distinct colors, text sizes, spacing values, and versions of the same component; duplicates are findings.
- With more than about ten screens, inspect the main tasks from start to finish plus one screen of each type. List the screens you skipped.

## 2. Look at it running
- Open each chosen screen at 360px and 1280px, and in each theme the app has. Take screenshots.
- Do the main task by mouse, then by keyboard alone.
- Trigger the loading, empty, error and long-content states. Read the code for any you cannot trigger.
- Use a development or test environment with sample data. Don't delete, pay, send or publish anything real.
- If the app won't run or needs a sign-in you don't have, ask for access. If that isn't possible, audit from the code and label the report "from code only".

## 3. Judge it
Check every screen against [checklist.md](checklist.md) and [anti-slop.md](anti-slop.md), then the pattern file for what is on it (table in `SKILL.md`).
- Each finding needs evidence: a screenshot, a measured value, or a file and line. If you suspect something but couldn't confirm it, say so.
- Report a cause shared by many screens once, with the list of screens.
- Note what already works, so it is kept.

**Severity**
- **Blocker:** someone cannot finish a main task, loses data or is misled; or a main task fails for keyboard or screen reader users.
- **Major:** the task can be done, but with errors, confusion or real delay; or any other "Must pass" failure.
- **Minor:** polish or inconsistency that doesn't slow the task.

## 4. Report and suggest
Put the report in your reply, in this order. Save it as a file only if asked.

1. **Verdict:** two or three sentences on the state of the app, and the three changes that matter most.
2. **Findings:** ordered by user impact.

   | # | Severity | Where | What is wrong, with evidence | Effect on the user | Exact fix | Effort |
   |---|---|---|---|---|---|---|

   Effort: S is one component or value, M is one screen, L is several screens or the structure.
3. **Enhancements:** improvements beyond fixing faults, such as a shorter flow, a missing state or feature, or the one deliberate idea the app lacks. Give each a user benefit and an effort. Mark them as judgment, not faults.
4. **Suggested order:** blockers first, then shared tokens and components, then screens, then polish.
5. **Keep:** what works and should not change.
6. **Not checked:** skipped screens, states, devices and tools.

Don't pad the list, and don't give an overall score. If a screen is fine, say so.

## 5. Ask, then build
End by asking which items to do, and recommend a first batch. Change the app only after the user chooses, unless they already asked you to fix what you find.

After building, repeat the same checks on the changed screens. Report each chosen item as fixed, partly fixed or not fixed, with a new screenshot or measurement.
