# nojeger: deferred 2026-12-08, blind review stage

The exam is live and not a duplicate. Sources are recorded in sources.md, and the question drafts (q_*.py, facts.py, keysources.json, spec.json, topics.json) were written. It stopped because the blind review failed: the reader never wrote a complete answers file, in two attempts, so the questions were not checked.

What the next run should do first:

1. Do not rewrite the research. Keep sources.md, facts.py and the q_*.py drafts.
2. Rerun the blind review with a fresh reader. Have it write each answer to the answers file as it goes (one question at a time), so a partial run still leaves a usable file. Check the file holds an answer for every question before comparing it to the keys.
3. Fix any question where the reader's answer differs from the key, using the source recorded in keysources.json, then build and wire the exam as normal.
