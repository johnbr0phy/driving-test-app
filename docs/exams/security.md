- **Security Guard** (unarmed guard card exam, `/security-guard/*`, landing `/security-guard-practice-test`): `data/security-guard-questions.json` (200 questions: role 32, legal 44, observation 40, reports 32, emergency 36, safety 16), test IDs 3601-3604, sets 3601-3605 (by topic), state `SECGUARD`, 70% pass. 8/11/10/8/9/4 per test. Universal portion only; hours and powers "vary by state". Exam id `security` (distinct from `secplus`).
- State family (Dec 12 2026): `security` is a state family (`lib/stateFamilies.ts`), with California, Florida and Texas as its first states (ID blocks 36000, 36050, 36100). The national exam keeps its ids, slug, landing and copy and is the family's "Other state" version. Its app pages moved from the shared `app/[slug]` routes to `app/security-guard/` (same metadata and theme). The national bank is rebuilt from `tools/security/national.json` by `python3 -I tools/statefamily/build.py security`; a state goes in `tools/security/states/<st>.json`, a row under `"security"` in `lib/stateVariantSpecs.json`, and sources in `docs/security-state-sources/<st>.md`.

## Official recheck for 2027

- 
