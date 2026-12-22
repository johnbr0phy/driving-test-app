# awsdop: deferred (2026-12-22)

After 3 fix rounds, a fresh read still found problems:

- Disagreements or flagged questions: none
- Questions whose wording or option shape gives the answer away: AWSDOP-MON-002
- Questions a reader new to the subject could answer correctly: AWSDOP-MON-002, AWSDOP-CFG-018, AWSDOP-INC-006, AWSDOP-CFG-032

The research and question sources are kept in this folder. The bank built under data/ is not committed, and the exam is not wired.

Next run, first:
1. Replace AWSDOP-MON-002 first (it fails both the form and the novice check), then rewrite or replace AWSDOP-CFG-018, AWSDOP-INC-006 and AWSDOP-CFG-032.
2. Keep the existing questions and change only the ones named above, then rebuild the bank.
3. Run a fresh novice and blind read on the changed questions.
