# Plain language

A learner should understand every stem and option on the first read. Tigertest questions test the
subject, not reading stamina. The Google Cloud Generative AI Leader bank (Nov 29 2026, #1109) failed
this: it passed every mechanical check, then read like a riddle on a phone ("Which landscape
component is that algorithm?", "Whether arithmetic differences express a quantity"). Its
grade level and abstract-word rate were the worst of about 570 English banks. It was rewritten on
Dec 1 2026.

## How it goes wrong

Cue fixes and echo rules push a writer to swap plain words for abstract ones: the key cannot repeat
the stem, so "number" becomes "quantity"; a distractor sounds too wrong, so every option turns into
a nominalised category ("Equality of lifetime profitability"). Each fix passes a check and the item
gets harder to read without getting harder to answer. **Fix a cue by changing the distractors or the
facts they carry, never by making the wording more abstract.**

## Rules

- **Write like a good teacher talking.** Everyday words, concrete nouns, active verbs. Keep the
  exam's own terms exactly (fine-tuning, encapsulation, servient tenement); cut the filler around
  them, not the jargon the candidate must learn.
- **Ask directly.** "What does loss measure?", "Which service should the team use?", "Is a customer
  ID numerical data?" Avoid category-labelling stems: "Which arrangement / pairing / representation
  / component / landscape layer is X?", "What distinguishes X from Y?", "What does X establish?",
  "Which offering is positioned as...".
- **Options say a thing, not a category of things.** "Rotated copies of photos", not "Creation of
  transformed image variants". Prefer verbs and concrete objects to -tion / -ity / -ment nouns.
  No "Whether..." options unless the stem is a yes/no condition and nothing simpler works.
- **One idea per option.** No stacked modifiers ("A separately commissioned human rating panel").
- **Read it aloud.** If you would not say it to a student across a table, rewrite it.

| Stilted | Plain |
|---|---|
| A customer identifier contains digits. Which test determines whether it should be treated as numerical data? | A customer ID is made of digits. When should it be treated as a number? |
| Whether arithmetic differences express a quantity | When doing math on it gives a real amount |
| What does membership in the same customer cluster establish about those customers? | What do customers in the same cluster have in common? |
| Similarity on selected features | They look alike on the chosen features |
| An AI application calls a learned algorithm to produce responses. Which landscape component is that algorithm? | An app sends prompts to a trained model that writes replies. Which layer of the AI stack is the model? |

## Checks

- The blind reviewer (`tools/blind_answers.py`) tags each item `read: ok|reread`; `score` lists
  the reread items. Each is rewritten in plain words before the bank ships, like a disagreement.
  This is the gate: only a reader can tell exam jargon from stilted wording.
- `python3 -I tools/check_plain_language.py <bank>` reports grade level and abstract-filler rate
  against the site and flags STILTED when a bank is in the top 5% on both. It is a warning, not a
  CI gate: legal, audit and medical terms raise both numbers on banks that read fine. Run it
  before review; a STILTED flag means reread the whole bank yourself first.
- A Dec 1 2026 survey (70 banks, screened by these numbers, judged by a reader) found 10 more banks
  as stilted as genaileader was: ukr01, hklesfi8, kcsa, zafirearm, fdnyf03, fllifeonly, sgpgi,
  appraiser (v1) and apcsp, securityx (v2). They are queued for the same rewrite.
