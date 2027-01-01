# Motion

Motion explains a change: where something came from, or what just happened. If removing it loses no information, remove it.

| Token | Time | Use |
|---|---|---|
| `--duration-fast` | 120ms | Hover, press, toggle, tooltip |
| `--duration-base` | 200ms | Menus, popovers, disclosure |
| `--duration-slow` | 320ms | Dialogs, drawers, large movement |

- `--ease-enter` for arriving, `--ease-exit` for leaving, `--ease-standard` for moving. Linear is only for continuous loops.
- Exits run faster than entrances.
- Animate `transform` and `opacity`. Small exceptions: accordion height, progress and tab-indicator width. Never use `transition: all`.
- Popovers grow from their trigger. Dialogs fade with a small scale from 0.98.
- Motion must be interruptible and never delay input.
- Frequent and keyboard-driven actions, such as command menus and tab switches, get little or no animation.
- Stagger only on a first reveal: 30ms apart, 300ms in total.
- Nothing flashes more than three times a second. Anything that moves by itself for over 5 seconds can be paused.
- Avoid parallax, scroll-jacking and full-screen zooms. They make some people ill.
- No scroll-triggered fade-ins on product screens.

## Reduced motion
The tokens collapse to 1ms under `prefers-reduced-motion`. JavaScript animation must check the setting itself. Keep essential progress indicators, but swap movement for a fade or text.
