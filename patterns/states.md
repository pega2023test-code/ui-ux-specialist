# States and feedback

Design these before calling a screen finished.

| State | Requirement |
|---|---|
| Loading | Matches the final layout, with no shift when content arrives |
| Empty, first use | What belongs here, plus one action to start |
| Empty, filtered | What was filtered, plus a way to clear it |
| Partial | Whatever loaded stays usable; the failed part has its own retry |
| Error | What happened, what to do, and input preserved |
| No permission | What access is needed and who can grant it |
| Extreme content | Long names, 0, 1 and 10,000 items, missing images |

Controls also need default, hover, focus-visible, active, disabled and, where relevant, selected and pending.
Model the screen as one status value (`idle | loading | success | error`), not separate booleans that can contradict each other.

## Waiting
| Expected wait | Show |
|---|---|
| Any | A pressed or changed state within 100ms |
| Under 400ms | Nothing more; a flashing spinner feels slower |
| 400ms to 3s | Skeleton if the layout is known, otherwise a small spinner |
| Over 3s | Real progress or named steps |
| Over 10s | Let the user leave, and notify them when it finishes |

- Delay indicators by about 400ms. Once shown, keep them at least 300ms.
- Update optimistically when failure is rare and reversible, and roll back with an explanation. Never do so for payments or deletion.

## Confirming
- Prefer feedback at the point of action over a toast.
- If the change is already visible on screen, don't add a toast.
- Toasts last at least 5 seconds, or 10 with an action such as Undo, pause on hover and focus, and are announced politely. They are never the only place important information appears.
- Announce changes that are only visible as movement, such as a card changing column.
- Errors stay until resolved or dismissed.

## Destructive actions
- Reversible: do it at once and offer undo.
- Irreversible: confirm in a dialog that names the object and consequence, with a verb on the button: "Delete workspace".
- Require typing a name only for severe, wide-reaching loss.
