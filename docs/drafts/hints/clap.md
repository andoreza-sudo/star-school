# Hint: clap

status: reviewed owner 2026-11-19
made: 2026-11-18 by tools/author.js --hints-draft (xAI API); read and fixed by hand
edited: 2026-12-07 owner 2026-12-07: part -> syllable ("Clap once for each part you say." is now "...each syllable you say."; no other word changed)

<!-- For the owner: read the examples below, change the line in the JSON if you like, then replace "unreviewed" above with
     "reviewed <your name> <date>" (or run: node tools/author.js --hints-approve <code> --by <your name>). Until then this
     mistake shows the generic hint: tools/build.py copies reviewed lines only (src/js/39n-hintw.js). -->

## What the child did

claps one beat too many or too few. Grades: Pre-K, 1.

## As the child sees it

- Syllable Claps (syl1): "bicycle. How many claps in bicycle?" answered 2: "Clap once for each syllable you say. Try it slowly."

## Checks

- All checks pass (slots, numbers, themes, kid-safe, the pet's tone for every grade it shows in).

## Words

```json
{
 "code": "clap",
 "line": "Clap once for each syllable you say. Try it slowly.",
 "api": "Count the syllables in the word again for {v}.",
 "notes": "Draft said \"for {v}\" (the child's answer)."
}
```
