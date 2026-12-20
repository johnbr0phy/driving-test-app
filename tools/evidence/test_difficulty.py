import subprocess
import tempfile
import unittest
from pathlib import Path

import difficulty as d


class DifficultyTests(unittest.TestCase):
    def setUp(self):
        self.root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.bank = 'data/demo.json'
        self.path = self.root / self.bank
        self.review = self.root / d.log_path(self.bank)
        self.folder = self.root / 'work'
        self.git('init', '-q')
        self.git('commit', '--allow-empty', '-qm', 'base')
        self.bankrows = [dict(questionId=str(i), question=f'Which step {i}?', correctIndex=1,
                              optionA='Alpha', optionB='Bravo', optionC='Charlie', optionD='Delta',
                              explanation='Do not reveal this') for i in range(10)]
        d.write(self.path, self.bankrows)
        self.git('add', 'data')
        self.rows = d.questions(self.root, self.bank)
        self.log = dict(author='maker', novice='reader1', choices='reader2', reviewer='reader3',
                        items={i: dict(revision=d.digest(q), novice='knowledge', rule='Apply the rule for ' + i,
                                       pick=0, why='G', mistakes={str(j): f'Confuses rule {i} with {j}'
                                                                   for j in (0, 2, 3)})
                               for i, q in self.rows.items()})

    def git(self, *args):
        subprocess.run(['git', '-c', 'user.name=Tests', '-c', 'user.email=test@example.org', *args],
                       check=True, cwd=self.root)

    def test_new_stale_and_removed_review(self):
        with self.assertRaisesRegex(ValueError, 'missing'):
            d.gate(self.root, 'HEAD')
        d.write(self.review, self.log)
        self.git('add', '.')
        d.gate(self.root, 'HEAD')
        self.git('commit', '-qm', 'review')
        self.review.unlink()
        with self.assertRaisesRegex(ValueError, 'missing'):
            d.gate(self.root, 'HEAD')
        d.write(self.review, self.log)
        self.bankrows[0]['optionA'] = 'Changed'
        d.write(self.path, self.bankrows)
        with self.assertRaisesRegex(ValueError, 'stale'):
            d.gate(self.root, 'HEAD')

    def test_legacy_correction_and_addition(self):
        self.git('commit', '-qm', 'old')
        self.bankrows[0]['question'] = 'Corrected?'
        d.write(self.path, self.bankrows)
        d.gate(self.root, 'HEAD')
        d.write(self.path, self.bankrows + [dict(self.bankrows[0], questionId='extra')])
        with self.assertRaisesRegex(ValueError, 'missing'):
            d.gate(self.root, 'HEAD')

    def test_blinding_and_round_trip(self):
        d.prepare(self.rows, self.folder)
        for role in ('choices', 'novice'):
            f = self.folder / role / 'packet.json'
            packet = d.read(f)
            for entry in packet.values():
                self.assertNotIn('Do not reveal', str(entry))
                if role == 'choices':
                    self.assertNotIn('context', entry)
                    entry.update(pick=next(k for k, v in entry['options'].items() if v == 'Alpha'), why='G')
                else:
                    entry.update(novice='knowledge', rule='Requires the specific rule')
            d.write(f, packet)
        review = d.read(self.folder / 'review.json')
        for k in ('author', 'novice', 'choices', 'reviewer'):
            review[k] = k
        for i, item in review['items'].items():
            item['mistakes'] = self.log['items'][i]['mistakes']
        d.write(self.folder / 'review.json', review)
        self.assertEqual(d.collect(self.rows, self.folder)['items']['0']['pick'], 0)

    def test_escalation(self):
        for why, hits in [('G', 4), ('K', 6), ('S', 1)]:
            for i, entry in self.log['items'].items():
                entry.update(why=why, pick=int(int(i) < hits), defence='')
            with self.assertRaisesRegex(ValueError, 'Resolve'):
                d.check(self.rows, self.log)
            for i, entry in self.log['items'].items():
                entry['defence'] = 'Actual distinction for ' + i
            d.check(self.rows, self.log)

    def test_incomplete_and_giveaways(self):
        for field, value in [('mistakes', {}), ('novice', 'giveaway'), ('rule', ''), ('pick', -1)]:
            entry = self.log['items']['0']
            old = entry[field]
            entry[field] = value
            with self.assertRaises(ValueError):
                d.check(self.rows, self.log)
            entry[field] = old
        self.log['novice'] = 'Maker'
        with self.assertRaises(ValueError):
            d.check(self.rows, self.log)

    def test_v2(self):
        self.assertEqual(d.view(dict(format='single', stem='Test', options=['A', 'B'], correct=[0]))['key'], 0)
        self.assertIsNone(d.view(dict(format='numeric')))
