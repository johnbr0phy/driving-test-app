"""Build original Hungarian Category C practice from fact-mapped source rows."""
import argparse
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SPEC = json.loads((HERE / 'spec.json').read_text())


def build(pilot=False):
    paths = [HERE / 'pilot-rows.json'] if pilot else sorted(p for p in HERE.glob('*-rows.json') if p.name != 'pilot-rows.json')
    groups = {c['key']: [] for c in SPEC['categories']}
    seen = set()
    for path in paths:
        rows = json.loads(path.read_text())
        assert isinstance(rows, list), path
        for row in rows:
            assert row['sourceId'] not in seen, row['sourceId']
            seen.add(row['sourceId'])
            assert row['category'] in groups, row['category']
            assert isinstance(row['correct'], int) and 0 <= row['correct'] < 4
            assert len(row['options']) == len(set(row['options'])) == 4
            assert all(isinstance(v, str) and v.strip() for v in [row['question'], row['explanation'], *row['options']])
            assert all(row['source'].get(k) for k in ['url', 'title', 'locator', 'fact', 'readDate'])
            assert row['source']['url'].startswith('https://')
            assert not any(c in json.dumps(row, ensure_ascii=False) for c in ['\u2014', '\u2013', '\u2019']), (path.name, row['sourceId'], 'house punctuation')
            groups[row['category']].append(row)
    bank, facts, ids = [], {}, {}
    for cat in SPEC['categories']:
        rows = groups[cat['key']]
        if not pilot:
            assert len(rows) == cat['pool'], (cat['key'], len(rows), cat['pool'])
        for i, row in enumerate(rows):
            correct = row['options'][row['correct']]
            options = [s for n, s in enumerate(row['options']) if n != row['correct']]
            slot = len(bank) % 4
            options.insert(slot, correct)
            qid = f"{SPEC['prefix']}-{cat['segment']}-{i+1:03}"
            bank.append(dict(type=SPEC['stateCode'], state='ALL', questionId=qid, category=cat['key'], question=row['question'], **dict(zip(['optionA', 'optionB', 'optionC', 'optionD'], options)), correctAnswer='ABCD'[slot], correctIndex=slot, explanation=row['explanation']))
            facts[qid] = row['source']
            ids[qid] = row['sourceId']
    target = HERE / 'pilot.json' if pilot else ROOT / 'data/hutruck-questions.json'
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(bank, ensure_ascii=False, indent=2) + '\n')
    prefix = 'pilot-' if pilot else ''
    (HERE / (prefix + 'fact-map.json')).write_text(json.dumps(facts, ensure_ascii=False, indent=2) + '\n')
    (HERE / (prefix + 'source-ids.json')).write_text(json.dumps(ids, indent=2) + '\n')
    print(f'Built {len(bank)} Hungarian Category C items: {target}')


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('--pilot', action='store_true')
    build(p.parse_args().pilot)
