#!/usr/bin/env python3
"""Build lib/hsptSchools.ts from tools/hspt-schools/schools.json.

schools.json is the sourced list: every school there has an official school,
diocese or STS page saying it uses the HSPT (`source`). Only name, city and
state ship to the browser. Run: python3 -I tools/hspt-schools/build.py
(--check fails when the built file is out of date).
"""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC = ROOT / "tools/hspt-schools/schools.json"
OUT = ROOT / "lib/hsptSchools.ts"

schools = json.loads(SRC.read_text())
seen, rows = set(), []
for s in schools:
    for k in ("name", "city", "state", "source"):
        if not s.get(k):
            sys.exit(f"missing {k}: {s}")
    if not s["source"].startswith("https://") and not s["source"].startswith("http://"):
        sys.exit(f"bad source: {s}")
    key = (s["name"].lower(), s["city"].lower(), s["state"])
    if key in seen:
        continue
    seen.add(key)
    rows.append((s["state"], s["city"], s["name"]))
rows.sort()

body = "\n".join(f"  [{json.dumps(n, ensure_ascii=False)}, {json.dumps(c, ensure_ascii=False)}, {json.dumps(st)}]," for st, c, n in rows)
text = f"""// Built by tools/hspt-schools/build.py from tools/hspt-schools/schools.json. Do not edit.
// High schools whose official site (or diocese, or STS) says they use the HSPT:
// [name, city, state]. Search shows the HSPT when someone types one of them.
export const HSPT_SCHOOLS: [string, string, string][] = [
{body}
];
"""
if "--check" in sys.argv:
    if OUT.read_text() != text:
        sys.exit("lib/hsptSchools.ts is out of date: run python3 -I tools/hspt-schools/build.py")
    print(f"ok, {len(rows)} schools")
else:
    OUT.write_text(text)
    print(f"wrote {len(rows)} schools")
