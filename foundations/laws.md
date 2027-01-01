# The 20 UX principles, applied

Use these to make or defend a decision, not as a list to tick off. Most screens turn on three or four of them. They are tendencies, not physics: if user evidence disagrees, follow the evidence.

"Limit" is where the principle is commonly misused.

## Deciding and navigating
| Principle | Do | Limit |
|---|---|---|
| **Hick's Law**: more equal choices, slower decisions | Rank, group and set a default. One primary action per view | Not a reason to delete options people need. A well-grouped list of 30 can beat a messy list of 8 |
| **Miller's Law**: working memory is small, nearer 4 items than 7 | Never make people carry a value between screens; show it again. Chunk long codes | Says nothing about visible lists. "Max 7 nav items" is folklore |
| **Jakob's Law**: people expect what they know from elsewhere | Standard places and behavior for navigation, search, forms and Back | Applies to behavior, not looks. It doesn't justify a generic visual style |
| **Recognition over recall** | Show recent items, current filters, examples and shortcuts beside their commands | Showing everything at once defeats it |
| **Progressive disclosure** | Common path first. Name what is hidden: "Shipping options (3)" | Never hide anything required, or a control experts use all day |
| **Tesler's Law**: some complexity can't be removed, only moved | Let the system absorb it: infer, default, parse, remember | First check the complexity is real, not a leaked database structure |
| **Occam's Razor** | Remove anything whose loss changes nothing | Simple to use, not merely sparse to look at |

## Seeing and grouping
| Principle | Do | Limit |
|---|---|---|
| **Visual hierarchy** | One entry point, then a clear second and third (`foundations/layout.md`) | Size isn't the only tool; try position and space first |
| **Proximity** | Gaps within a group at most half the gaps between groups | Even spacing everywhere says nothing |
| **Similarity** | Same function, same look, across the whole app | Static things must not resemble controls |
| **Common region** | Add a container when spacing alone can't show the group | Not every group needs a card |
| **Von Restorff**: the odd one out is noticed | Make one thing different per view | Two highlights cancel out. Never rely on color alone |
| **Serial position**: first and last are remembered | Put key items at the ends of short, unordered sets | Don't break a natural order such as dates, steps or alphabet |
| **Aesthetic-usability**: polish earns patience | Finish the empty, error and loading states too | Polish hides problems in testing. Watch what people do, not what they say |

## Acting and responding
| Principle | Do | Limit |
|---|---|---|
| **Fitts's Law**: near and large is faster | 44px touch targets, actions beside their object | Don't shrink destructive buttons; move them away and add undo |
| **Doherty Threshold**: stay under about 400ms | Acknowledge within 100ms; see `patterns/states.md` | It is about waiting. Never add fake delay to seem thorough |
| **Feedback loops** | Every action visibly changes something, at the point of action | A toast for everything is noise |
| **Postel's Law**: accept loosely, output strictly | Accept spaces, dashes, "+44" or "0"; normalize and show the result | Never guess when it's ambiguous: is 03/04 March or April? Ask |

## Remembering and finishing
| Principle | Do | Limit |
|---|---|---|
| **Peak-end rule** | Fix the worst moment first, then design the ending: what happened, what's next | A celebration doesn't repair a bad middle |
| **Goal-gradient**: effort rises near the end | Show real progress. Count steps already done, such as a prefilled address | No invented head start. If the bar says 20%, 20% is done |

## Which ones to check
| Building | Check first |
|---|---|
| Form | Tesler, Postel, proximity, feedback |
| Navigation | Jakob, Hick, recognition, similarity |
| Dashboard | Hierarchy, Von Restorff, common region |
| Table | Recognition, similarity, Fitts |
| Onboarding, checkout | Goal-gradient, peak-end, Tesler |
| Settings | Progressive disclosure, Hick, feedback |
| Landing page | Hierarchy, Von Restorff, Occam |

In a review, cite a principle only when it explains a specific problem and its fix.
