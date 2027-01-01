# Tables and dashboards

These are used all day by people who become experts. Optimize for the hundredth use: density, keyboard access and kept state beat spaciousness.

## Is it a table?
Use one when people compare rows, or sort, filter and act in bulk. If they mostly read one item at a time, use a list with a detail pane.

## Table rules
- **Rows:** 48px by default, 36px compact. Offer the choice if use is heavy.
- **Alignment:** text left, numbers right with `tabular-nums`, header aligned with its column. One date format, one precision per column.
- **Emphasis:** the identifying column is strongest; supporting columns are muted.
- **Lines:** light horizontal rules only. No vertical rules, and zebra stripes only for very wide rows.
- **Width:** size columns to their content. Don't stretch three short columns across a wide screen.
- **Sticky:** header when scrolling down, identifying column when scrolling sideways. Both need an opaque background.
- **Sorting:** click the header, show the direction, and set `aria-sort`.
- **Long values:** truncate with the full value reachable by keyboard and touch, not only hover.
- **Row actions:** most common one visible, the rest in a menu.
- **Selection:** show the count, and separate "all 25 on this page" from "all 1,284 matching".
- **After an edit:** keep the same row, scroll position, filters and sort.
- **Paging:** use pages with a total for work tables. "Load more" suits browsing. Avoid infinite scroll where people need to return to a place or reach a footer.
- **Large sets:** virtualize when rendering slows, and check keyboard and screen reader use afterwards.
- **Markup:** use a real `<table>`. Use `role="grid"` only if you build full arrow-key navigation.

## Small screens
- Inspecting single items: turn rows into a list with the identifier, one or two facts and status.
- Comparing across columns: keep the table, scroll it inside its container and pin the first column.

## Dashboards
- Start from the question: what will someone do differently after looking? Remove widgets with no answer.
- Put work that needs attention first, and totals beside what they describe.
- Vary size by importance. Don't open with a row of equal stat tiles by default.
- Give every number a comparison: previous period, target or typical range.
- Let people open any number to see the records behind it.
- Show data age: "Updated 4 min ago". Say clearly when it is stale or disconnected.
- Reserve color for exceptions.

## Charts
| Question | Chart |
|---|---|
| How did it change? | Line |
| Which is bigger? | Horizontal bars, sorted |
| What is it made of? | Stacked bar; a donut only for 2-3 parts |
| Are these related? | Scatter |
| How is it spread? | Histogram |
| Many series over time? | Small multiples |

- Title the finding: "Refunds doubled in March", not "Refunds by month".
- Label lines directly instead of using a legend. Bars start at zero.
- Give the data as text or a table too.
