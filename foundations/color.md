# Color

Values live in [tokens.css](../tokens/tokens.css).

## Rules
- Neutrals cover roughly 90% of a product screen. Accent marks links, selection and focus. Status colors mark status.
- Primary buttons use `--action` (ink). Switch it to the brand color only if that color is central to the identity, and then stop using it decoratively.
- Name tokens by purpose (`--text-muted`), never by appearance (`--gray-500`).
- Never signal with color alone. Add an icon, a label or a change in shape.
- Tint neutrals slightly toward one temperature and keep it the same everywhere.

## Contrast (WCAG 2.2 AA)
| Element | Minimum |
|---|---|
| Text, including placeholders | 4.5:1 |
| Large text: 24px and up, or 18.66px and up in bold | 3:1 |
| Input outlines, meaningful icons, focus rings, chart marks | 3:1 |

Disabled controls are exempt, but should stay legible.

## Re-theming
1. Set `--accent` to the brand color. Darken it for light mode and lighten and desaturate it for dark mode until it passes.
2. Shift the neutrals' temperature to suit it.
3. Keep danger, warning and success distinguishable from the accent. If the brand is red or green, use ink for actions and make status rely on icons.
4. Run `python3 scripts/check_contrast.py <path-to-tokens.css>`.

## Dark mode
- Elevation is a lighter surface; shadows barely show.
- Avoid pure black canvases with pure white text.
- Desaturate accent and status colors. Light-mode values glare on dark.
- Check images, logos and charts separately. They don't follow tokens.
- Follow the OS setting, and offer a manual override.
