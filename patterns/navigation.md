# Navigation

| Situation | Use |
|---|---|
| Phone, 3-5 main destinations | Bottom tab bar with labels; with more, four plus "More" |
| Desktop app, many or nested sections | Sidebar |
| Marketing site or small tool, 4-7 links | Top bar |
| Three or more levels deep | Add breadcrumbs |
| Parallel views of one object | Tabs |
| 2-4 modes of the same content | Segmented control |
| Large app with frequent users | Add a command menu; never as the only route |

## Rules
- Use one visual treatment per level. Global and local navigation must not look the same.
- Show the current location with more than color: weight, a background or an indicator, plus `aria-current="page"`.
- Don't hide primary navigation behind a menu icon on desktop.
- Label with words users would say, not internal product names.
- Keep account, help and settings apart from main destinations, and quieter.
- Position and order never change between screens.
- Links navigate, buttons act. Use the matching element, so open-in-new-tab works.
- Put tabs, filters and selected items in the URL. Back should restore the previous view and its scroll position.
- Include a skip link. On route change, move focus to the new page's heading.
