# Layout, spacing and hierarchy

## Hierarchy
- Each view has one entry point and one primary action. Everything else is visibly quieter.
- Build emphasis in this order: position, space, size, weight, color. Reach for color last.
- Make a level change obvious: about 1.5x in size, or a clear shift in weight or tone.
- Squint test: with the screen blurred, the first thing you notice should be the thing the user came for.

## Spacing
- Between elements, use the token scale only: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96. Inside a control, 2px steps are fine for optical balance.
- Space inside a group must be clearly smaller than space between groups; aim for 1:2 or more. Example: label to input 8, field to field 24, section to section 48.
- Headings sit closer to their own content than to what comes before.
- Compact density drops one step throughout. Don't mix densities within a region.

## Grouping
Use the weakest tool that works, in this order: space, alignment, a divider, a background, a bordered card.
- A card is for a discrete object that can be opened, moved or selected as a unit. It isn't a default wrapper.
- Never put a card inside a card.
- Nested corners: inner radius = outer radius minus the padding between them, with a floor of 0.

## Grid and responsiveness
- Let content decide the columns. Uneven splits such as 2:1 or a fixed sidebar with a fluid main area usually beat equal thirds.
- Page margins: 16 on phones, 24-32 on tablets, 32-48 on desktop.
- Add a breakpoint where the content breaks, not at a device name. Use container queries for reusable components.
- Check 320, 360, 768, 1024 and 1440 wide, plus 200% zoom. The page itself must not scroll sideways.
- On small screens, reprioritize rather than only stacking. Wide tables scroll inside their own container or become lists.

## Targets
- Touch: 44x44px. Pointer: at least 24x24px. Grow the hit area with padding, not a bigger icon.
- Place actions next to what they affect. Separate destructive actions by distance, not by making them small.
