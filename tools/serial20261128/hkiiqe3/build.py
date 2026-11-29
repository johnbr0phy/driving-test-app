#!/usr/bin/env python3
"""Build Hong Kong long term insurance questions from individually sourced editable rows."""
import argparse
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
parser = argparse.ArgumentParser()
parser.add_argument('--pilot', action='store_true')
parser.add_argument('--out', type=Path, default=ROOT / 'data/hkiiqe3-questions.json')
args = parser.parse_args()
spec = json.loads((HERE / 'spec.json').read_text())
bank, facts = [], []
for category in spec['categories']:
    rows = json.loads((HERE / (category['key'] + '.json')).read_text())
    if not args.pilot:
        assert len(rows) == category['pool'], (category['key'], len(rows))
    for index, row in enumerate(rows):
        assert row['category'] == category['key']
        assert row['questionId'] == f"HKIIQE3-{category['segment']}-{index + 1:03d}"
        assert len(row['options']) == len(set(row['options'])) == 4
        key_index = (len(bank) if args.pilot else index) % 4
        options = row['options'][1:]
        options.insert(key_index, row['options'][0])
        bank.append(dict(type=spec['stateCode'], state='ALL',
            questionId=row['questionId'], category=row['category'], question=row['question'],
            **dict(zip(['optionA', 'optionB', 'optionC', 'optionD'], options)),
            correctAnswer='ABCD'[key_index], correctIndex=key_index, explanation=row['explanation']))
        facts.append(dict(questionId=row['questionId'], **row['source']))
args.out.parent.mkdir(parents=True, exist_ok=True)
args.out.write_text(json.dumps(bank, ensure_ascii=False, indent=2) + '\n')
if not args.pilot:
    (HERE / 'fact-map.json').write_text(json.dumps(facts, ensure_ascii=False, indent=2) + '\n')
print(f'{len(bank)} questions written to {args.out}')
