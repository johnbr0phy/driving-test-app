# Deferred on 2026-12-21

## Why
`check_bank.py --require-facts` cannot print ALL PASS with the approved fact sheet. The topic "training and competency
records" has only 2 facts (F150 and F152). Each fact may carry at most 2 questions, so the topic tops out at 4
questions, while topics.json requires 6 to 10. The bank has 4 there. Every other gate passed.

## Next run, first
Research more facts for that topic from official sources and pass them through the fact sheet gate, then write at
least 2 more questions from them. Do not lower the topic minimum in topics.json to get a pass.
