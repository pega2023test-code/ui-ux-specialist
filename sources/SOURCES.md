# Sources and decisions

## 1. Designer Skills Pack
- https://github.com/Owl-Listener/designer-skills at commit `42241ae`
- MIT License, Copyright (c) 2026 MC Dean
- **Read in full:** 42 of the 111 skills, covering color, type, spacing, layout, dark mode, forms, navigation, search, feedback, motion, tokens, critique and UX writing.
- **Not used:** research, strategy and design-ops plugins (outside building UI); and two of the four companion collections, UX program management and design leadership. The other two are section 3.
- Rules are rewritten and condensed, not copied.

### Conflicts and corrections
| Topic | Source | Decision |
|---|---|---|
| Large-text contrast | `critique-color` says 18px, or 14px bold | WCAG defines it in points: 24px, or 18.66px bold |
| Loading under 400ms | `loading-states` shows an indicator from 100ms; `doherty-threshold` says never under 400ms | Acknowledge the press within 100ms; indicator only after 400ms |
| Minimum body size on mobile | `typography-scale` says 16px; `critique-typography` allows 14px | 16px for prose and touch inputs; 14px for dense UI |
| Destructive actions | `error-handling-ux` says confirm; `feedback-patterns` says undo | Undo if reversible, confirm if not |
| Destructive button size | `fitts-law` says both larger and smaller | Normal size, separated by distance |
| Stagger length | 700ms in one skill, 500ms in another | 300ms |
| Toast duration | 3-5 seconds | At least 5 seconds, pausing on hover and focus |
| Spacing scale | Jumps from 8 to 16 | Added 12, which compact controls need |

### Added here, not from this source
The anti-slop table, the token values, the contrast script, and engineering details such as URL state, focus on route change and container queries. These are this repo's own positions and can be challenged by later sources.

## 2. UX laws and design skill repositories
Supplied as a ChatGPT-written list of 14 repositories. All 14 exist and were cloned and inspected; none was installed. Rules here are written fresh.

| Repository | Commit | License | Use |
|---|---|---|---|
| FasalZein/laws-of-ux | `053b2ed` | MIT | Read in full. Laws |
| keysjoao/laws-of-ux-skills | `acceefa` | MIT | Component-to-law mapping read; code samples rejected (below) |
| AmirGhl/ui-ux-laws | `f11b3a2` | MIT | Most read. Priorities, permissions, input protection |
| kushal-commits/ux-skills | `aeb7d7f` | MIT | Cognitive load file read. Best source on where laws are misapplied |
| shahab7e/ux-skill | `39025e6` | MIT | Dashboards, AI and deceptive pattern files read. Strongest of this batch |
| rogertinch/claude-skills | `117942f` | MIT | Component, table and layout files read |
| nicohodt/claude-code-ui-ux-skill | `54780ca` | MIT | AI tells and compositions read. Adapted from nextlevelbuilder/ui-ux-pro-max-skill |
| anthropics/skills | `719bc4d` | Apache-2.0 for `frontend-design` | `frontend-design` read. Direction step and several anti-slop rows |
| aladicf/better-web-ui | `af21dcf` | Custom, share-alike | Component anatomy, tables, disabled buttons read for ideas only. **Do not copy text or code from it:** modified versions must carry its license |
| uxdudu/design-critique | `d413e2e` | MIT per README | Most read. Little that was new |
| cuellarfr/design-skills | `7e25e66` | MIT | `design-elevation` read. Its stock Tailwind look was not adopted |
| AlexJoom/laws-of-ux-examples | `1a30a8b` | MIT | One of 21 before/after demos sampled |
| rastian/ux-laws | `408f8c9` | MIT | Inventoried, not read. Same 30 laws |
| RoleModel/skills | `6ca3ab2` | MIT | Descriptions only. Mostly Rails workflow |

### Conflicts and corrections
| Topic | Source | Decision |
|---|---|---|
| "At most 7 nav items" | Several cite Miller's Law | Rejected. Miller concerns memory, not visible lists |
| Artificial progress ("You're already 20% done") | FasalZein suggests it | Rejected as misleading. Count only real progress |
| Added delay so work feels valuable | FasalZein suggests 200-300ms | Rejected |
| Small or faded destructive buttons | keysjoao, FasalZein | Rejected. Normal size, moved apart, with undo |
| Red delete buttons | rogertinch says never red | Quiet trigger, red only on the final confirmation |
| When to validate | FasalZein says on submit only | Kept: on blur after input, and again on submit |
| Wide tables on phones | rogertinch calls sideways scroll an anti-pattern | List for inspecting, contained scroll for comparing |
| Dashboard opening | cuellarfr starts with a KPI bar | Start with what needs action |
| Cancel in confirmations | rogertinch says it can be dropped | Kept, and given initial focus |
| `transition: all`, hover lift | keysjoao code samples | Rejected |
| Large text size | uxdudu repeats the 18px error | 24px, or 18.66px bold |
| WCAG 2.4.11 | uxdudu calls it "Focus Appearance" | 2.4.11 is Focus Not Obscured (AA); Focus Appearance is 2.4.13 (AAA) |

### Not adopted
- **Style, palette and font catalogs** (84 styles, 195 palettes, 82 pairings). Picking a look by industry gives every app in that industry the same look.
- **"Report which laws were applied"** on every task. It rewards naming laws over fixing problems. The checklist tests outcomes instead.

## 3. Inclusive design and AI product design
Companion collections to the Designer Skills Pack. Both MIT, Copyright (c) 2026 MC Dean. Rules are rewritten and condensed.

| Repository | Commit | Read | Use |
|---|---|---|---|
| Owl-Listener/inclusive-design-skills | `6e0740f` | All 58 skills | `foundations/accessibility.md`, writing, forms, motion, checklist. Led to more-contrast and high-contrast support in the components |
| Owl-Listener/ai-design-skills | `f41b650` | All 44 skills and 3 of 18 commands | `patterns/ai.md`: confidence wording, correction, memory, refusal, handover, voice |

### Conflicts and corrections
| Topic | Source | Decision |
|---|---|---|
| 44px touch targets | Called WCAG 2.2 AA | AA is 24px (2.5.8); 44px is AAA (2.5.5). We keep 44px on touch by choice |
| Reflow | Tested at 200% zoom | WCAG 1.4.10 means 320px wide, or 400% zoom at 1280px. Our tests use 320px |
| Undo | At least 10 seconds for any action | 10 seconds when a toast has an action; others stay at 6 |
| Horizontal scrolling in tables | Both forbidden and allowed | Kept: allowed inside the table's own container |
| Zebra stripes | Recommended for all tables | Kept: only very wide rows |
| Reduced motion | Remove every transition | Kept: collapse to 1ms, keep essential progress |
| Frustration scoring from capitals and punctuation | Points per signal, then a change of tone | Rejected as guesswork about people. Kept the part that is observable: after two failed attempts, change route |
| No reply to an approval | Take a "safe default action" | Only ever the option that changes nothing |

### Not used
Personas, user stories, stakeholder communication, debt tracking and compliance paperwork; prompt writing, evaluation programs and multi-agent architecture. They are useful, but they don't decide how an interface looks or behaves.

## 4. Component code
Written for this repo. It builds on these packages, installed through npm and not copied:

| Package | License | Use |
|---|---|---|
| @base-ui/react | MIT | Keyboard, focus and screen reader behaviour |
| lucide-react | ISC | Icons |
| tailwindcss, tailwind-merge, clsx | MIT | Styling |
| @fontsource-variable/hanken-grotesk | OFL-1.1 | Gallery typeface |
| @axe-core/playwright | MPL-2.0 | Tests only |

**Typeface:** nine were measured in Chrome. Schibsted Grotesk was dropped because its tabular figures widen the period and colon to a full digit. Hanken Grotesk keeps them narrow and tells apart 1, l and I.
