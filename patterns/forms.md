# Forms

## Structure
- First remove every field you can. Ask later for whatever isn't needed now.
- One column. Pair fields only when they are read as one value, such as city and postcode.
- Labels are visible and above the field. Placeholders show an example format and never replace a label.
- Helper text sits between label and field, so it is read before typing.
- Field width hints at the expected answer length.
- Mark the minority: if most fields are required, label the rest "(optional)".

## Choosing a control
| Data | Control |
|---|---|
| One of 2-5 options | Radio group |
| One of 6-15 | Select |
| One of more than 15 | Searchable combobox |
| Several of a few | Checkboxes |
| Setting that applies immediately | Switch |
| Setting that applies on save | Checkbox |
| Known date, such as a birthday | Typed day, month and year fields |
| Date to be chosen, such as a booking | Calendar picker that also accepts typing |

Set `type`, `inputmode` and `autocomplete` correctly. Never block pasting, including in password and code fields.

## Validation
- Validate on blur, and only after the user has entered something. Once a field shows an error, re-check it on each change so the error clears promptly.
- Never let blur validation move the layout during a click. Pressing Save blurs the field first; if an error message appears at that moment, the button moves and the click is lost. Wait for the press to end (`useAfterPress` in `components/field.tsx`).
- Keep submit enabled. On a failed submit, focus the first invalid field; for long forms, focus a summary that links to each error.
- Put the message directly under its field, with an icon. Say how to fix it: "Enter a date after 1 March", not "Invalid date".
- Never clear what the user typed.
- Never ask twice for something already given in the same task; fill it in or offer it.
- Accept common variations in phone numbers, dates and codes, then normalize them.
- Require only what people have at that moment. A forced field collects fake data.

## Submitting
- Name the outcome: "Create invoice", not "Submit".
- While pending, keep the button's width, show progress and prevent a double submit.
- Multi-step: name the steps, allow going back without loss, save progress, and add a review step when money, health or legal matters are involved.

## Accessibility
- `<label for>` on every field; `fieldset` and `legend` for groups.
- Errors use `aria-invalid` and `aria-describedby`.
- Tab order matches visual order. Enter submits.
