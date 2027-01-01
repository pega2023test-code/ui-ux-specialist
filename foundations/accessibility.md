# Accessibility

What people need beyond contrast, labels and keyboard use, which are covered in `foundations/color.md`, `patterns/forms.md` and `patterns/overlays.md`.

## Settings the person already chose
Respect the system setting. Don't ask for it again in the app. The tokens and components here already respond to the first four.

| Setting | Response |
|---|---|
| `prefers-color-scheme` | A designed dark theme, not inverted colors |
| `prefers-reduced-motion` | See `foundations/motion.md` |
| `prefers-contrast: more` | Text at 7:1, every border at 3:1, thicker focus ring |
| `forced-colors: active` (Windows high contrast) | The browser swaps in the person's colors and drops backgrounds, gradients and shadows |
| `prefers-reduced-transparency` | Solid surfaces instead of blur or see-through panels |
| Larger text | Sizes in rem; no fixed heights on anything that holds text |

**High contrast mode is where custom controls fail silently.** A state shown only by background, such as a selected radio, a switch, a chart bar or a highlighted option, disappears. Either draw an edge (a transparent border or outline becomes visible in this mode), or use `forced-color-adjust: none` with system colors such as `CanvasText` and `Highlight`. Check it: Chrome DevTools > Rendering > Emulate `forced-colors`.

## Content
- **Images:** the alt text says what would be lost if the image vanished. "Crack along the bottom of the hull", not "Photo of a boat". Decorative, or already described beside it: `alt=""`. A linked image names the destination.
- **Charts and diagrams:** alt text gives the finding; the data is nearby as text or a table.
- **Headings:** one `h1` that matches the link that led here, no skipped levels. Reading only the headings should tell you what the page holds.
- **Links:** make sense read alone (`patterns/writing.md`).
- **Page:** a unique `<title>`, `lang` set, and DOM order the same as visual order.
- **Video and audio:** captions checked by a person, a transcript beside the player, and no autoplay with sound.

## Input
- Anything done by dragging also works with single clicks or taps: "Move up" buttons, a menu, a typed number.
- Swipe, pinch, long press and shake are shortcuts. The same action has a visible control.
- Act on release, not on press, so people can slide away to cancel.
- Sliders, color pickers and maps also accept typing.
- Never disable zoom, lock orientation or block pasting. Sign-in must not depend on remembering or retyping something; allow password managers.
- Only a dialog keeps focus inside it. When the focused item is removed, move focus to its neighbour or the list heading.

## Time and attention
- Avoid time limits. If one is needed, warn at least 20 seconds ahead, extend with one action, and keep the work if it runs out.
- Don't change or reorder content while someone is reading it. Show "3 new" and let them load it.
- Offer help in the same place on every screen, using the words the interface uses.

## Check with a screen reader
Automated tools miss most problems of meaning and order. On a Mac, press Cmd+F5 for VoiceOver; VO is Ctrl+Option.
1. Move by heading (VO+Cmd+H). Does the outline make sense?
2. Do the main task with Tab and VO+arrows. Is every control named, with its state?
3. Make an error, then finish. Are the error and the result announced?

If you can't run it, report it as not checked. Best of all is watching disabled people use it with their own setup.

## Deciding under pressure
A blocked task outranks friction, however few people it affects. Never ship a task that can't be done by keyboard, or remove existing access to meet a date. Write down who is affected by any gap you leave.
