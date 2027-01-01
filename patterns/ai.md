# AI features

The output will sometimes be wrong, and you can't know when. Design for that first.

## Before designing
- Name the slow or tedious task it removes. "Add AI" is not a task.
- Chat is not the default. If three clicks already work, keep them.
- Compare the cost of a wrong action with that of a missed one. This sets how much confirmation you need:

| If it's wrong | Behavior |
|---|---|
| Trivial and reversible | Do it, allow undo |
| Annoying | Suggest, and let the user accept |
| Costly or irreversible: sending, paying, deleting, publishing | Show exactly what will happen, and wait for approval |

The same table sets the wording. The higher the stakes and the lower the confidence, the less it should sound like an answer:

| Stakes | Confident | Unsure |
|---|---|---|
| Low | Just answer | "Best guess: C5" |
| Medium | Answer, with its source | Answer, with what it rests on and what to check |
| High | Answer, source, and how to verify it | Don't answer. Say why, and who can |

A caution on every answer is read on none.

## Input
- The empty state shows real examples from the user's own data, not generic prompts.
- Show what context is in use, and let people remove it.
- Ask one question first only when a wrong guess would waste real time. Otherwise act on a stated assumption: "Assumed you meant 2026".
- **Voice:** always offer typing too. Show listening, working and waiting as different states, show what was heard, and make it editable. Allow long pauses.

## Output
- Stream text, with Stop always reachable. Don't force scrolling once the user has scrolled up.
- If the result is a document, table or design, give it the main space and keep the conversation narrow.
- Make generated content look different from verified data, and link claims to sources.
- Express doubt as an action: "Check the total; two receipts were unreadable". Avoid bare percentages.
- Formatting must not claim more certainty than the content has: no bold verdict on a guess.
- Fixing part of a result must not mean starting over: edit in place, retry a section, restore a previous version.

- If it can build interface, limit it to your own components and tokens, with a plain text fallback.

## Being corrected
- Say what changed: "You're right, high water is 19:35. I've updated the letter." Don't switch answers silently, or give in when the first answer was right.
- One plain acknowledgement, then the fix. No string of apologies.
- After two failed attempts, stop rephrasing. Offer another route or a person.
- Learn from edits and retries before asking for ratings. Never interrupt to ask for one, and never announce how the user seems to feel.

## Memory
- Show what is remembered, where it came from, and let people edit or delete it.
- Ask separately before keeping preferences, past conversations, or anything shared with others.
- If earlier context has been lost, say so instead of guessing.

## Agents
- Show the plan for consequential work, and make it editable.
- Show named steps, not a spinner, and keep a record of what changed and who did it: person or agent.
- Silence is not approval. If nobody answers, take the option that changes nothing, and say so.
- Group similar approvals, so people keep reading them.
- Pause, stop and undo are always available.

## Failure
Design each separately: wrong, partial, refused, timed out and unavailable. Keep the user's prompt every time, and keep a manual route.
- **Refused:** say what it can't do, why, and the nearest thing it can.
- **Partial:** deliver what worked and name what didn't.
- **Handing over to a person:** pass on the whole conversation, and say what happens next and how long it takes.
- Always make clear that it is an AI, not a person.

## Look
No sparkles, purple gradients or glowing orbs. Label the feature by what it does: "Summarize thread", not "AI magic".
