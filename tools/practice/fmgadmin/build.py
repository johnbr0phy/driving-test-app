"""Build original FortiManager items and exact source mapping from editable rows."""
import argparse
import collections
import hashlib
import json
import random
from fractions import Fraction
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SPEC = json.loads((HERE / 'spec.json').read_text())
MATRIX_DOMAINS = {'fmgAdmin', 'fmgDevices', 'fmgObjects', 'fmgTrouble'}

def build(paths, pilot=False):
    groups = {c['key']: [] for c in SPEC['categories']}
    seen = set()
    for path in paths:
        rows = json.loads(path.read_text())
        assert isinstance(rows, list), path
        for row in rows:
            assert row['sourceId'] not in seen, row['sourceId']
            seen.add(row['sourceId'])
            assert row['domain'] in groups
            assert row['format'] in ('single', 'matrix')
            assert row['source']['url'].startswith('https://')
            assert all(row['source'].get(k) for k in ('title', 'locator', 'fact'))
            assert row['stem'].endswith(('?', ':')), row['sourceId']
            assert row['explanation'] and row['skill']
            if row['format'] == 'single':
                assert len(row['options']) == len(set(row['options'])) == 4
                assert len(row['correct']) == 1 and 0 <= row['correct'][0] < 4
            else:
                assert len(row['rows']) == len(set(row['rows'])) == 4
                assert len(row['columns']) == len(set(row['columns'])) == 4
                assert len(row['correct']) == 4 and all(0 <= k < 4 for k in row['correct'])
            groups[row['domain']].append(row)
    assigned = []
    for cat in SPEC['categories']:
        rows = groups[cat['key']]
        if pilot:
            assigned.extend((1, row) for row in rows)
            continue
        assert len(rows) == cat['pool'], (cat['key'], len(rows), cat['pool'])
        single = [q for q in rows if q['format'] == 'single']
        matrix = [q for q in rows if q['format'] == 'matrix']
        nmat = int(cat['key'] in MATRIX_DOMAINS)
        assert len(matrix) == nmat * 5, (cat['key'], 'matrix count', len(matrix))
        nsingle = cat['perTest'] - nmat
        for test in (1, 2, 0):
            scale = 3 if test == 0 else 1
            chosen = single[:nsingle * scale]
            # Spread matching items through the domain before the cross-domain weave.
            for offset, item in enumerate(matrix[:nmat * scale]):
                slot = round((offset + 1) * len(chosen) / (nmat * scale + 1))
                chosen.insert(slot, item)
            del single[:nsingle * scale]
            del matrix[:nmat * scale]
            assigned.extend((test, row) for row in chosen)
        assert not single and not matrix
    bank, facts, source_ids = [], {}, {}
    for test in (1, 2, 0):
        slots = []
        for rank, cat in enumerate(SPEC['categories']):
            rows = [q for t, q in assigned if t == test and q['domain'] == cat['key']]
            for i, row in enumerate(rows):
                slots.append((Fraction(2*i+1, 2*len(rows)), rank, row))
        for n, (_, _, row) in enumerate(sorted(slots, key=lambda x: (x[0], x[1])), 1):
            qid = f"FMGA-{'T'+str(test) if test else 'D'}-{n:03}"
            q = {k: row[k] for k in ('domain', 'skill', 'format', 'stem', 'explanation')}
            q.update(id=qid, section='fmg', test=test, module=1, difficulty=row.get('difficulty', 2))
            if row['format'] == 'single':
                key = row['options'][row['correct'][0]]
                options = [o for i, o in enumerate(row['options']) if i != row['correct'][0]]
                index = sum(x['format'] == 'single' for x in bank) % 4
                options.insert(index, key)
                q.update(options=options, correct=[index])
            else:
                rng = random.Random(int(hashlib.sha256(row['sourceId'].encode()).hexdigest(), 16))
                order = list(range(4)); rng.shuffle(order)
                q.update(rows=row['rows'], columns=[row['columns'][i] for i in order], correct=[order.index(i) for i in row['correct']])
            bank.append(q)
            facts[qid] = row['source']
            source_ids[qid] = row['sourceId']
    if not pilot:
        assert collections.Counter(q['format'] for q in bank) == {'single': 180, 'matrix': 20}
        for test in (1, 2):
            assert collections.Counter(q['format'] for q in bank if q['test'] == test) == {'single': 36, 'matrix': 4}
    return bank, facts, source_ids

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--pilot', action='store_true')
    args = parser.parse_args()
    paths = [HERE/'pilot-rows.json'] if args.pilot else sorted(p for p in HERE.glob('*-rows.json') if p.name != 'pilot-rows.json')
    bank, facts, ids = build(paths, args.pilot)
    out = HERE/'pilot.json' if args.pilot else ROOT/'data/v2/fmgadmin/questions.json'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(bank, indent=2)+'\n')
    prefix = 'pilot-' if args.pilot else ''
    (HERE/(prefix+'fact-map.json')).write_text(json.dumps(facts, indent=2)+'\n')
    (HERE/(prefix+'source-ids.json')).write_text(json.dumps(ids, indent=2)+'\n')
    print(f'Built {len(bank)} original FortiManager items: {out}')
