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

Not covered yet: v2 exams, state variants and translated banks (those keep their own tools).
