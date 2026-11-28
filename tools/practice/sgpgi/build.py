"""Rebuild Singapore PGI original questions and their primary-source map."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
HERE = Path(__file__).resolve().parent
SPEC = json.loads((HERE / 'spec.json').read_text())


def assemble(paths):
    groups = {c['key']: [] for c in SPEC['categories']}
    for path in paths:
        rows = json.loads(path.read_text())
        if not isinstance(rows, list):
            raise ValueError(f'Expected source-row list: {path}')
        for row in rows:
            if len(row) != 8 or not all(isinstance(v, str) and v for v in row):
                raise ValueError(f'Invalid source row: {path}')
            if not row[7].startswith('https://') or ' | ' not in row[7]:
                raise ValueError(f'Missing primary URL or locator: {path}')
            groups[row[0]].append(row[1:])
    bank, sources = [], {}
    for category in SPEC['categories']:
        for index, (stem, key, a, b, c, explanation, source) in enumerate(groups[category['key']]):
            slot = len(bank) % 4
            options = [a, b, c]
            options.insert(slot, key)
            if len(set(options)) != 4:
                raise ValueError(f'Duplicate options: {stem}')
            qid = f"{SPEC['prefix']}-{category['segment']}-{index + 1:03}"
            bank.append(dict(type=SPEC['stateCode'], state='ALL', questionId=qid,
                             category=category['key'], question=stem,
                             **dict(zip(['optionA', 'optionB', 'optionC', 'optionD'], options)),
                             correctAnswer='ABCD'[slot], correctIndex=slot, explanation=explanation))
            sources[qid] = source
    return bank, sources


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--pilot', action='store_true')
    args = parser.parse_args()
    paths = [HERE / 'pilot-rows.json'] if args.pilot else sorted(p for p in HERE.glob('*-rows.json') if p.name != 'pilot-rows.json')
    bank, sources = assemble(paths)
    if not args.pilot:
        for category in SPEC['categories']:
            actual = sum(q['category'] == category['key'] for q in bank)
            if actual != category['pool']:
                raise ValueError(f"{category['key']}: {actual}, expected {category['pool']}")
    target = HERE / 'pilot.json' if args.pilot else ROOT / 'data/sgpgi-questions.json'
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(bank, indent=2) + '\n')
    (HERE / ('pilot-fact-map.json' if args.pilot else 'fact-map.json')).write_text(json.dumps(sources, indent=2) + '\n')
    print(f'Built {len(bank)} original Singapore PGI questions: {target}')
