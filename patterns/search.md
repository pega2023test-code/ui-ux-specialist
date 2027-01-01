# Search and filters

## Input
- The placeholder says what is searchable: "Search invoices or customers".
- Offer a clear button, and keep the query in the field after searching.
- Before typing, show recent searches. After 2 characters, show up to 8 suggestions and emphasize the matching text.
- Debounce around 150ms and discard out-of-date responses.
- Arrow keys move, Enter opens, Escape closes. Follow the ARIA combobox pattern.
- Include destinations such as Settings and Billing, not only records.

## Results
- Show the count, the sort order, and why each item matched.
- Use a list by default, and a grid only when the image is the deciding factor.
- Keep previous results visible, slightly dimmed, while new ones load.
- Tolerate typos, plurals and partial words.

## Filters
- Show active filters as individually removable items, with "Clear all" when there are two or more.
- Show counts per option where they are cheap to compute.
- Store filters in the URL.

## No results
Repeat the query, offer a correction or name the filter that excludes everything, and give one action: "No invoices match 'acme' in March. Clear date filter".
