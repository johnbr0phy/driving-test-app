#!/usr/bin/env python3
"""Build original TOEIC Reading forms. --pilot writes a review-sized bank."""
import argparse
import json
import re
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]


def build(pilot=False):
    files = [HERE / name for name in (
        ['pilot-language.json', 'pilot-reading.json'] if pilot else
        ['language.json', 'reading-t1.json', 'reading-t2.json'])]
    stimuli, questions, evidence = [], [], {}
    for path in files:
        source = json.loads(path.read_text())
        stimuli.extend(source['stimuli'])
        for row in source['questions']:
            q = dict(row)
            evidence[q['id']] = q.pop('evidence')
            assert len(q['options']) == len(set(q['options'])) == 4, q['id']
            assert q['format'] == 'single' and len(q['correct']) == 1, q['id']
            questions.append(q)
    questions.sort(key=lambda q: q['id'])
    assert len({q['id'] for q in questions}) == len(questions)
    assert len({s['id'] for s in stimuli}) == len(stimuli)
    sids = {s['id'] for s in stimuli}
    for q in questions:
        assert not q.get('stimulusId') or q['stimulusId'] in sids, q['id']
        assert q['section'] == 'read' and q['module'] == 1, q['id']
        for text in [q['stem'], q['explanation'], *q['options']]:
            assert not any(c in text for c in '—–’‘“”'), q['id']
    if not pilot:
        assert len(questions) == 200
        for t in (1, 2):
            qs = [q for q in questions if q['test'] == t]
            assert len(qs) == 100
            assert [q['id'] for q in qs] == [f'TOEICR-T{t}-{n:03d}' for n in range(1, 101)]
            assert Counter(q['domain'] for q in qs) == {
                'toeicGrammar': 15, 'toeicVocabulary': 15, 'toeicCompletion': 16,
                'toeicShortTexts': 14, 'toeicLongTexts': 15, 'toeicMultipleTexts': 25}
    # A dollar amount must remain text in the shared KaTeX renderer.
    money = re.compile(r'(?<!\\)\$(?=\d)')
    for s in stimuli:
        s['text'] = money.sub(r'\\$', s['text'])
    for q in questions:
        for key in ('stem', 'explanation'):
            q[key] = money.sub(r'\\$', q[key])
        q['options'] = [money.sub(r'\\$', s) for s in q['options']]
    dst = ROOT / 'data/v2/toeicread/questions.json'
    dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_text(json.dumps({'stimuli': stimuli, 'questions': questions}, ensure_ascii=False, indent=2) + '\n')
    (HERE / 'evidence.json').write_text(json.dumps(evidence, ensure_ascii=False, indent=2) + '\n')
    print(f'{len(questions)} questions, {len(stimuli)} original text sets -> {dst}')
    print(dict(Counter(q['domain'] for q in questions)))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--pilot', action='store_true')
    build(parser.parse_args().pilot)
