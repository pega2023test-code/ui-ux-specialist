# Quality gate

Render the screen and check it. Any "no" in **Must pass** means it isn't done. If you couldn't check something, say so.

## Must pass
- [ ] The main task works with the keyboard alone, and focus is always visible
- [ ] Text contrast is 4.5:1, and controls and focus rings are 3:1, in both themes
- [ ] Every input has a label, every icon-only button has a name, and headings are in order
- [ ] Nothing depends only on hover
- [ ] Touch targets are 44px
- [ ] Loading, empty, error and long-content states are built
- [ ] No sideways page scroll at 360px, and usable at 200% zoom
- [ ] Focused elements are not hidden behind sticky bars
- [ ] Reduced motion, more contrast and high contrast mode all work; no state vanishes when backgrounds do
- [ ] Still understandable in grayscale
- [ ] Dragging and gestures have a button or typed alternative
- [ ] Links and images make sense when read alone
- [ ] Main task checked with a screen reader
- [ ] Nothing in `patterns/trust.md` is violated
- [ ] No console errors, dead buttons, lorem ipsum or invented claims

## Craft
- [ ] One entry point and one primary action; survives the squint test
- [ ] Only token values for color, space, type, radius and motion
- [ ] At most five text sizes (six on a marketing page) and three weights
- [ ] Edges align, including icons with text baselines and numbers in columns
- [ ] Each border, card, shadow and icon has a job; try removing it
- [ ] Similar things look the same, and different things look different
- [ ] No unexplained hits in [anti-slop.md](anti-slop.md)
- [ ] The one deliberate idea is identifiable

To review an existing app or screen, follow [audit.md](audit.md).
