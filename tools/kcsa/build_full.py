#!/usr/bin/env python3
"""Build the original KCSA bank while preserving current pilot-source item content."""
import hashlib
import json
import runpy
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
subprocess.run([sys.executable, str(HERE / 'build.py')], check=True)
bank = json.loads((HERE / 'pilot-bank.json').read_text())
facts = json.loads((HERE / 'pilot-fact-map.json').read_text())
sources = json.loads((HERE / 'primary-sources.json').read_text())
rows = []
for filename in ['overview_threats.py', 'components_compliance.py', 'fundamentals_platform.py']:
    rows.extend(runpy.run_path(str(HERE / filename))['ROWS'])
assert len(rows) == 180
for i, (ident, category, stem, choices, explanation, source, section) in enumerate(rows):
    slot = i % 4
    options = list(choices[1:])
    options.insert(slot, choices[0])
    item = dict(type='Universal', state='ALL', questionId='KCSA-' + ident[:2] + '-' + ident[2:],
                category=category, question=stem,
                **{f'option{letter}': value for letter, value in zip('ABCD', options)},
                correctAnswer='ABCD'[slot], correctIndex=slot, explanation=explanation)
    bank.append(item)
    facts.append(dict(questionId=item['questionId'], source=sources[source]['url'], section=section,
                      proposition=explanation,
                      sha256=hashlib.sha256(json.dumps(item, sort_keys=True, separators=(',', ':')).encode()).hexdigest()))
order = {key: i for i, key in enumerate(['kcsaOverview', 'kcsaComponents', 'kcsaFundamentals', 'kcsaThreats', 'kcsaPlatform', 'kcsaCompliance'])}
bank.sort(key=lambda q: (order[q['category']], q['questionId']))
assert len(bank) == 200 and len({q['questionId'] for q in bank}) == 200
by_id = {q['questionId']: q for q in bank}
for item in json.loads((HERE / 'pilot-bank.json').read_text()):
    assert by_id[item['questionId']] == item
facts.sort(key=lambda f: (order[by_id[f['questionId']]['category']], f['questionId']))
(ROOT / 'data').mkdir(exist_ok=True)
(ROOT / 'data/kcsa-questions.json').write_text(json.dumps(bank, indent=2) + '\n')
(HERE / 'question-sources.json').write_text(json.dumps(facts, indent=2) + '\n')
print('Built 200 original KCSA items; preserved all 20 current pilot-source objects exactly.')
