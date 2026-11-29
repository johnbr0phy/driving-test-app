"""Rebuild the original F-03 bank from its four category source files."""
import argparse
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
POOLS = {'f03Assembly': 56, 'f03Theatres': 40, 'f03Temporary': 44, 'f03Protection': 60}
PHASES = {'f03Assembly': 0, 'f03Theatres': 1, 'f03Temporary': 2, 'f03Protection': 3}


def build(category=None):
    bank = []
    for cat, size in POOLS.items():
        if category and cat != category:
            continue
        rows = json.loads((HERE / f'{cat}.json').read_text())
        if len(rows) != size:
            raise ValueError(f'{cat}: expected {size} source rows, found {len(rows)}')
        for offset, row in enumerate(rows):
            options = list(row['options'])
            if len(options) != 4 or len(set(options)) != 4:
                raise ValueError(row['questionId'])
            index = (PHASES[cat] + offset) % 4
            options.insert(index, options.pop(0))
            bank.append(dict(type='FDNYF03', state='ALL', questionId=row['questionId'],
                category=cat, question=row['question'],
                **{f'option{letter}': value for letter, value in zip('ABCD', options)},
                correctAnswer='ABCD'[index], correctIndex=index, explanation=row['explanation']))
    return bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--category', choices=list(POOLS))
    parser.add_argument('--output', type=Path, default=ROOT / 'data/fdnyf03-questions.json')
    parser.add_argument('--pilot-reference', type=Path)
    args = parser.parse_args()
    bank = build(args.category)
    if args.pilot_reference:
        indexed = {row['questionId']: row for row in bank}
        for row in json.loads(args.pilot_reference.read_text()):
            if not args.category or row['category'] == args.category:
                if indexed.get(row['questionId']) != row:
                    raise ValueError(f'Pilot changed: {row["questionId"]}')
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(bank, indent=2, ensure_ascii=False) + '\n')
    print(f'Built {len(bank)} original F-03 items in {args.output}')
