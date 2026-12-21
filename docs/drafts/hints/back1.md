# Hint: back1

status: reviewed owner 2026-12-21
made: 2026-12-21 by hand (round-6 play-test W2, the wording the owner approved: "So close. Start at {a} and count back {b}.")

<!-- For the owner: read the examples below, change the line in the JSON if you like, then replace "unreviewed" above with
     "reviewed <your name> <date>" (or run: node tools/author.js --hints-approve <code> --by <your name>). Until then this
     mistake shows the generic hint: tools/build.py copies reviewed lines only (src/js/39n-hintw.js). -->

## What the child did

one too many or one too few when counting back (taking away). Grades: K, 1. Until 2026-12-21 this was on1's line, "So close.
Count again from {a}, one step for each of {b}.", which a child counts up with (round-6 play-test, C7).

## As the child sees it

- Take Away (sub1): "9 minus 1 equals what?" answered 7: "So close. Start at 9 and count back 1."
- Take Away (sub1): "9 minus 8 equals what?" answered 0: "So close. Start at 9 and count back 8."

## Checks

- Slots {a} (the start) and {b} (the amount taken away), as on1.

## Words

```json
{
 "code": "back1",
 "line": "So close. Start at {a} and count back {b}.",
 "notes": "Round-6 play-test W2, approved by the owner 2026-12-21. on1 keeps its line for adding."
}
```
