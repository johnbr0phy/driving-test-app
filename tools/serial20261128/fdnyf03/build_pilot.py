"""Build the original 20-item pilot from editable category sources."""
import argparse
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
CATEGORIES = ('f03Assembly', 'f03Theatres', 'f03Temporary', 'f03Protection')


def build():
    bank = []
    for category in CATEGORIES:
        rows = json.loads((HERE / f'{category}.json').read_text())
        if len(rows) != 5:
            raise ValueError(f'Pilot requires five items in {category}')
        for row in rows:
            options = list(row['options'])
            if len(options) != 4 or len(set(options)) != 4:
                raise ValueError(row['questionId'])
            index = len(bank) % 4
            key = options.pop(0)
            options.insert(index, key)
            bank.append(dict(type='FDNYF03', state='ALL',
                questionId=row['questionId'], category=category,
                question=row['question'],
                **{f'option{letter}': value for letter, value in zip('ABCD', options)},
                correctAnswer='ABCD'[index], correctIndex=index,
                explanation=row['explanation']))
    return bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('output', type=Path, help='Private pilot output path')
    args = parser.parse_args()
    args.output.write_text(json.dumps(build(), indent=2, ensure_ascii=False) + '\n')
    print(f'Wrote 20 original pilot items to {args.output}')
