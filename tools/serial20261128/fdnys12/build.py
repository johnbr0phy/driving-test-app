"""Rebuild original S-12 questions from fact-mapped source rows."""
import argparse
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
CATEGORIES = ['s12Responsibilities', 's12Systems', 's12Equipment', 's12Maintenance']
SEGMENTS = ['ADM', 'SYS', 'EQP', 'MNT']
POOLS = [36, 48, 56, 60]


def build(pilot=False):
    result = []
    for phase, (category, segment, size) in enumerate(zip(CATEGORIES, SEGMENTS, POOLS)):
        rows = json.loads((HERE / (category + '.json')).read_text())
        if len(rows) != (5 if pilot else size):
            raise ValueError('Unexpected source count: ' + category)
        for offset, row in enumerate(rows):
            options = [row['key']] + row['distractors']
            if len(options) != 4 or len(set(options)) != 4:
                raise ValueError('Four distinct options required')
            index = (phase + offset) % 4
            options.insert(index, options.pop(0))
            result.append(dict(type='FDNYS12', state='ALL',
                questionId=f'S12-{segment}-{offset+1:03d}', category=category,
                question=row['question'],
                **{f'option{letter}': text for letter, text in zip('ABCD', options)},
                correctAnswer='ABCD'[index], correctIndex=index,
                explanation=row['explanation']))
    return result


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--pilot', action='store_true')
    parser.add_argument('--output', type=Path, default=ROOT / 'data/fdnys12-questions.json')
    args = parser.parse_args()
    rows = build(args.pilot)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(rows, indent=2, ensure_ascii=False) + '\n')
    print(f'Built {len(rows)} original S-12 items: {args.output}')
