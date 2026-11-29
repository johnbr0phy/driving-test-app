"""Regenerate the original WSET2 bank and question-specific source map."""
import json
from pathlib import Path
from collections import Counter
from items import ITEMS
ROOT = Path(__file__).resolve().parents[2]
SEGMENTS = {"wsetVineyard":"VIN", "wsetWinemaking":"MAK", "wsetPrincipalBlack":"PBK", "wsetPrincipalWhite":"PWH", "wsetRegionalBlack":"RBK", "wsetRegionalWhite":"RWH", "wsetSpecial":"SPC", "wsetService":"SRV"}
counts = Counter()
rows, mapping = [], {}
for i, (category, stem, key, wrong, why, sources) in enumerate(ITEMS):
    counts[category] += 1
    qid = f"WSET2-{SEGMENTS[category]}-{counts[category]:03d}"
    slot = i % 4
    options = list(wrong)
    options.insert(slot, key)
    rows.append(dict(type="WSET2", state="ALL", questionId=qid, category=category, question=stem,
                     **{f"option{letter}": text for letter,text in zip("ABCD",options)},
                     correctAnswer="ABCD"[slot], correctIndex=slot, explanation=why))
    mapping[qid] = sources
path=ROOT / "data/wset2-questions.json"
path.parent.mkdir(exist_ok=True)
path.write_text(json.dumps(rows, ensure_ascii=False, indent=2)+"\n")
(ROOT / "tools/wset2/question-sources.json").write_text(json.dumps(mapping, indent=2)+"\n")
print(f"Built {len(rows)} original items: {dict(counts)}")
