# ccnacyber: unfinished, stopped 2026-12-22

Cisco CCNA Cybersecurity 200-201, exam topics v1.2. Stopped to save credits, not because a gate failed.

**Done**
- Research and `sources.md`, `facts.py` (228 facts, each with its passage), `topics.json`, `spec.json`.
- `check_facts.py --evidence` and `review.py quotes` passed.

**Not done**
- The fact gate was running when it was stopped and returned nothing. No fact has been approved.
- No questions, bank, reads, evidence record or difficulty record.

**Next run**
- Pass the id in `ids`, not `resume` or `factsReady`: the research step builds on these files, then the fact gate reads the whole sheet.
- Add the backlog row from `tools/next100/it-cert-picks.md` first.
- NIST withdrew SP 800-61 Rev. 2 in April 2025, but the v1.2 topics still use its phases: name Rev. 2 in those stems. CVSS facts name v3.1.
- The outline gives no pass mark or question count, so `passPct` is null.
- Topics with no fact are listed in `sources.md`. Server profiling is thin.
- www.cisco.com refuses automated reads (403), so its certification page was not read.
