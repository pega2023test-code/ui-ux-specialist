# Components

React 19, TypeScript, Tailwind 4 and Base UI (keyboard and screen reader behaviour). Each file opens with when to use it. Read that comment before using or adapting the component.

## Add them to an app
1. Copy `components/`, `styles/` and `tokens/` side by side into one folder, such as `src/ui/`. Their relative imports then work as they are.
2. `npm i @base-ui/react lucide-react clsx tailwind-merge`, with Tailwind 4 set up in the build.
3. Import `styles/theme.css` once at the app root, in place of `@import "tailwindcss"`. If the app's own classes live outside the folder Tailwind scans, add an `@source` line.
4. Re-theme in `tokens/tokens.css`: accent, `--font-sans`, radius. Then run `scripts/check_contrast.py <path to that tokens.css>`.
5. Wrap the app in `<TooltipProvider>` and render `<Toaster />` once.

**`theme.css` removes Tailwind's default palette, radius, shadow and text sizes.** In an app that already uses classes like `bg-blue-500` or `text-3xl`, those stop working. There, keep the app's theme and take only the component you need, mapping its color names to the app's own.

Take only what you use, and follow the imports: most files need `cn.ts`, and many need `button.tsx`, `field.tsx` or `popup.ts`. In Next.js App Router, start each copied `.tsx` file with `"use client"`.

## Find a component
| Need | Component | File |
|---|---|---|
| Start an action | `Button`, `IconButton`; `buttonClass()` for links | `button.tsx` |
| Type a value | `Field` with `Input`, `InputWithUnit`, `Textarea`, `PasswordInput` | `field.tsx` |
| Validate when leaving a field | `useAfterPress` | `field.tsx` |
| Pick one of 2-5 | `RadioGroup` | `choice.tsx` |
| Pick one of 6-15 | `Select` | `select.tsx` |
| Pick one of many | `Combobox` | `combobox.tsx` |
| Pick several, or yes/no on save | `Checkbox` | `choice.tsx` |
| Turn on or off immediately | `Switch` | `choice.tsx` |
| Add files | `FileUpload` | `file-upload.tsx` |
| Short task over the page | `Dialog` | `dialog.tsx` |
| Confirm something irreversible | `ConfirmDialog` | `dialog.tsx` |
| Inspect one item beside its list | `SidePanel` | `side-panel.tsx` |
| List of actions, or small floating controls | `Menu`, `Popover` | `menu.tsx` |
| Name an icon | `Tooltip` | `tooltip.tsx` |
| Jump anywhere by keyboard | `CommandMenu` | `command-menu.tsx` |
| App frame with sidebar and phone bar | `AppShell`, `PageHeader` | `navigation.tsx` |
| Show place, or move through pages | `Breadcrumbs`, `Pagination` | `navigation.tsx` |
| Views of one object | `Tabs` | `tabs.tsx` |
| Modes of the same content | `SegmentedControl` | `tabs.tsx` |
| Compare and act on records | `DataTable`, `sortRows` | `table.tsx` |
| Change over time, or compare amounts | `LineChart`, `BarList` | `chart.tsx` |
| State of one record | `StatusLabel` | `status.tsx` |
| Message about a page or section | `Notice` | `status.tsx` |
| Confirm something not visible, or offer undo | `toast()`, `Toaster` | `toast.tsx` |
| Waiting | `Spinner`, `Skeleton`, `ProgressBar`, `useDelayed` | `loading.tsx` |
| Nothing to show | `EmptyState` | `content.tsx` |
| Label and value pairs | `DescriptionList` | `content.tsx` |
| Optional detail | `Accordion` | `content.tsx` |
| Ordered progress | `Steps` | `content.tsx` |
| A person | `Avatar` | `content.tsx` |

## See them used
`examples/` holds eight screens of Quayside, an invented marina product. Study how they are composed. Don't copy their look, wording or layout into a different product. They have no server: changes reset when you leave a screen.

| Screen | Shows |
|---|---|
| `landing.tsx` | A first screen that is a working demo |
| `sign-in.tsx` | Short form, failed attempt |
| `today.tsx` | Work queue, annotated chart, undo |
| `berths.tsx`, `berth-plan.tsx` | A custom visual as navigation, detail panel in the URL |
| `booking.tsx` | Steps, validation, saved draft, completion |
| `invoices.tsx` | Search, filter, sort, bulk action, payment |
| `letters.tsx` | AI writing with stop, restore and review |
| `settings.tsx` | Saved form beside instant switches, irreversible action |
