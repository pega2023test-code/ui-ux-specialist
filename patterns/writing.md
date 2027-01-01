# Interface writing

Write the copy before the layout; real words change the design.

- Sentence case everywhere.
- Buttons are a verb plus an object, and keep the same words through the flow: "Publish post" leads to "Post published".
- One name per concept across the app.
- Give the specific fact: "Saved 2 minutes ago", not "Up to date".
- Cut words that carry nothing: "please", "successfully", "simply", "in order to".
- Links say where they go, even when read alone: "View March invoice", never "Click here" or "Read more". Same words, same destination. Files show type and size: "Tide tables (PDF, 2 MB)".
- One idea per sentence, about 20 words at most. Active voice, everyday words, and no idioms, which don't translate.
- State the problem without blame: "We need a date after 1 March", not "You entered an invalid date".
- Match the moment. Routine events are plain, and jokes never appear in errors.

| Moment | Weak | Better |
|---|---|---|
| Error, system | Oops! Something went wrong. | We couldn't save your changes. They're still here. Try again. |
| Error, user | Invalid input | Enter an amount above 0 |
| Empty | No data | Invoices you send will appear here. |
| Confirm | Are you sure? | Delete "Q3 plan"? This can't be undone. |
| Button | Submit | Send invite |

## Marketing copy
- State what the product does and for whom. If a competitor could use the sentence unchanged, rewrite it.
- Never invent testimonials, customer logos or statistics. Use clearly marked placeholders and tell the user.

## Localization
Allow about 35% text growth, avoid text inside images, format dates and numbers with `Intl`, and use logical CSS properties such as `margin-inline-start`.
