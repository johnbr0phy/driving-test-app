import json, sys, time
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from passages import Sources
live, t, bad = Sources(), time.monotonic(), 0
rows = json.loads(Path(__file__).with_name("urls.json").read_text())
for i, u, q in rows:
    try: live.verify(u, q)
    except ValueError as e: bad += 1; print("FAIL", i, type(e).__name__, e)
print(f"RESULT {len(rows)} quotes, {len(live.docs)} pages, {bad} failed, {time.monotonic()-t:.0f}s, limited {live.limited}")
