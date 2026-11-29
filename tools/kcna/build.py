"""Regenerate the original KCNA bank and question-specific source map."""
import json
from pathlib import Path
from collections import Counter
from items import ITEMS as PILOT
from fundamentals_extra import ITEMS as FUNDAMENTALS
from orchestration_extra import ITEMS as ORCHESTRATION
from delivery_extra import ITEMS as DELIVERY
from architecture_extra import ITEMS as ARCHITECTURE
ITEMS = PILOT + FUNDAMENTALS + ORCHESTRATION + DELIVERY + ARCHITECTURE
ROOT = Path(__file__).resolve().parents[2]
SEGMENTS = {"kcnaFundamentals":"FUN", "kcnaOrchestration":"ORC", "kcnaDelivery":"DEL", "kcnaArchitecture":"ARC"}
counts = Counter()
rows, mapping = [], {}
for i, (category, stem, key, wrong, why, sources) in enumerate(ITEMS):
    counts[category] += 1
    qid = f"KCNA-{SEGMENTS[category]}-{counts[category]:03d}"
    slot = i % 4
    options = list(wrong)
    options.insert(slot, key)
    rows.append(dict(type="KCNA", state="ALL", questionId=qid, category=category, question=stem,
                     **{f"option{letter}": text for letter,text in zip("ABCD",options)},
                     correctAnswer="ABCD"[slot], correctIndex=slot, explanation=why))
    mapping[qid] = sources
rows.sort(key=lambda q: (list(SEGMENTS).index(q["category"]),q["questionId"]))
path=ROOT / "data/kcna-questions.json"
path.parent.mkdir(exist_ok=True)
path.write_text(json.dumps(rows, ensure_ascii=False, indent=2)+"\n")
(ROOT / "tools/kcna/question-sources.json").write_text(json.dumps(mapping, indent=2)+"\n")
print(f"Built {len(rows)} original items: {dict(counts)}")
