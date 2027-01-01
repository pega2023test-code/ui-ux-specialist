# Dialogs, drawers, menus and tooltips

| Need | Use |
|---|---|
| Decide something before continuing | Dialog |
| View or edit an item while keeping its list in view | Side panel |
| Pick one action | Menu |
| Small, related controls | Popover |
| Name an icon or show a shortcut | Tooltip |
| Edit one value | Inline editing, no overlay |
| Long or multi-step work | A page with its own URL |

## Dialogs
- Title says the decision: "Delete Q3 plan?". Buttons repeat the verb: "Delete plan", "Cancel".
- Prefer native `<dialog>` with `showModal()`, or the app's existing accessible library.
- Focus moves inside on open, stays inside, and returns to the trigger on close. Escape closes.
- For destructive dialogs, put initial focus on Cancel.
- Clicking outside closes only if nothing would be lost. Otherwise ask before discarding.
- Handle pending and failure inside the dialog. Keep it open, with input intact, if the request fails.
- On phones, use a bottom sheet with a visible close button; swiping is an extra.
- Never stack dialogs. Use a step inside the same dialog, or a page.
- Don't open one that the user didn't ask for.

## Destructive color
The button that opens the flow, such as "Delete" in a menu or settings page, stays quiet. The final confirm button uses `--danger`, with the consequence in text above it. Red appears at the point of no return and nowhere before.

## Menus
- For actions only. Choosing a value is a select, and going somewhere is a link list.
- Order by use, group with dividers, and put destructive items last and apart.
- Arrow keys move, Enter activates, Escape closes and returns focus.

## Tooltips
- Short text only, never the sole home of needed information, never interactive content.
- Show on hover and keyboard focus. Hoverable and dismissible with Escape (WCAG 1.4.13).
- Touch has no hover, so icon buttons there need a visible label or an unmistakable icon, plus an accessible name.

## Layering
Use the browser's top layer (`<dialog>`, `popover`) before reaching for z-index. If you need z-index, use a short named scale, never 9999.
