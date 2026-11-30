# Fast build

A leaner pipeline for new v1 exams, beside `/build-tests` (which is unchanged). Entry point:
the `fast-build` skill (`.claude/skills/fast-build/SKILL.md`).

| File | What it does |
|---|---|
| `BUILDER.md` | The whole brief for a builder agent (replaces ~130 KB of skill and brief reading) |
| `SPEC.md` | The `spec.json` fields |
| `example.spec.json` | A full spec: Red Seal Truck and Transport (`carstruck`) |
| `build_bank.py` | `spec.json` + `q_<segment>.py` files -> the bank JSON (replaces per-exam build.py) |
| `check_bank.py` | Build + validator + length rank + stem length + sources, quiet on success; `--category` for one category |
| `scaffold.ts` | `spec.json` -> all app wiring and generated files, idempotent, validates first |
| `../../.claude/workflows/fast-build-tests.js` | Build -> review (cheaper model) -> fix -> integrate |

Verified on 2026-11-24 against `carstruck`: on the commit before its wiring, the scaffolder wrote
the same wrappers, an equivalent landing and every shared-file entry; `tsc`, lint and all 1,492
tests passed (the launch-date test after the usual `build-landing-dates.ts` commit), a rerun
changed nothing, and `build_bank.py` rebuilt the bank byte for byte.

First real run, 2026-11-30 (PR #1112): `mpre` and `foundreading` by fast build beside `adjuster`,
`caribo` and `plumberjourney` by `/build-tests`. About 22M to 24M tokens processed per test against
44M to 77M, with the same reviews. Fixed after it: `idBase: "auto"` missed quoted keys (gave a taken
block); `build-landing-dates.ts` rewrote every exam's date in a shallow clone (it now keeps existing
dates there); exam notes named a `build.py` that the fast build does not make; BUILDER.md now
lists the giveaway shapes behind MPRE's 22 rewrites.

Not covered yet: v2 exams, state variants and translated banks (those keep their own tools).
