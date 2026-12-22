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

    def test_reuses_a_finished_options_only_read(self):
        for sub in ('', 'rev'):  # options_only.py, then Codex review_bank.py
            old = self.root / ('old' + sub)
            shown = dict(A='Delta', B='Charlie', C='Bravo', D='Alpha')
            d.write(old / 'private-key.json', {'X' + i: dict(key='C', questionId=i) for i in self.rows})
            d.write(old / sub / 'blind.json', [dict(id='X' + i, options=shown) for i in self.rows])
            answers = {'X' + i: dict(pick='A', why='K') for i in self.rows}
            d.write(old / sub / 'answers.json', answers)
            d.prepare(self.rows, self.root / ('new' + sub), old)
            for entry in d.read(self.root / ('new' + sub) / 'choices/packet.json').values():
                self.assertEqual((entry['options'][entry['pick']], entry['why']), ('Delta', 'K'))
            answers['X3'] = dict(pick='', why='')
            d.write(old / sub / 'answers.json', answers)
            with self.assertRaisesRegex(ValueError, 'unfinished'):
                d.reuse(self.rows, old)
            self.rows['3']['options'] = ['Other', 'Bravo', 'Charlie', 'Delta']
            with self.assertRaisesRegex(ValueError, 'changed'):
                d.reuse(self.rows, old)
            self.rows = d.questions(self.root, self.bank)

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

    def test_bad_single_keys(self):
        for keys in ([], [0, 1], [True], ['0'], [-1], [2], None):
            with self.subTest(keys=keys), self.assertRaises(ValueError):
                d.view(dict(format='single', options=['A', 'B'], correct=keys))
        with self.assertRaises(ValueError):
            d.view(dict(options=['A', 'B'], correctIndex=False))

    def test_copied_record_does_not_cover_a_second_bank(self):
        d.write(self.review, self.log)
        d.write(self.root / 'data/state.json', self.bankrows)
        d.write(self.root / d.log_path('data/state.json'), self.log)
        self.git('add', '.')
        with self.assertRaisesRegex(ValueError, 'stale'):
            d.gate(self.root, 'HEAD')

    def test_image_change_invalidates_only_covered_questions(self):
        image = self.root / 'public/figures/a.png'
        image.parent.mkdir(parents=True)
        image.write_bytes(b'old')
        self.bankrows[0]['figure'] = {'src': '/figures/a.png'}
        d.write(self.path, self.bankrows)
        self.log['items']['0']['revision'] = d.digest(d.questions(self.root, self.bank)['0'])
        d.write(self.review, self.log)
        d.write(self.root / 'data/legacy.json', self.bankrows)
        self.git('add', '.')
        self.git('commit', '-qm', 'existing')
        (image.parent / 'unrelated.png').write_bytes(b'other')
        self.git('add', '.')
        d.gate(self.root, 'HEAD')
        image.write_bytes(b'new')
        with self.assertRaisesRegex(ValueError, '0: stale'):
            d.gate(self.root, 'HEAD')

    def test_new_basics_bank_requires_blind_review(self):
        self.git('commit', '-qm', 'legacy')
        bank = 'data/v2/basics/demo.json'
        lesson = dict(id='skill', rule='Secret rule', examples=['Secret example'],
                      table={'rows': [['a', 'b']]}, questions=[
                          dict(blank='Word __', options=['A', 'B'], answer=0, why='Secret key'),
                          dict(stem='Which?', options=['X', 'Y'], answer=1)])
        d.write(self.root / bank, [lesson])
        self.git('add', '.')
        with self.assertRaisesRegex(ValueError, 'missing'):
            d.gate(self.root, 'HEAD')
        rows = d.questions(self.root, bank)
        self.assertEqual(rows['skill-1']['context'], {'blank': 'Word __'})
        self.assertEqual(rows['skill-2']['context']['table'], lesson['table'])
        d.prepare(rows, self.folder)
        for role in ('novice', 'choices'):
            packet = d.read(self.folder / role / 'packet.json')
            self.assertNotIn('Secret', str(packet))
            self.assertNotIn(bank, str(packet))

    def test_mixed_v2_bank_requires_review_of_single_items(self):
        self.git('commit', '-qm', 'legacy')
        bank = 'data/v2/demo/a.json'
        d.write(self.root / bank, [dict(id='n', format='numeric'),
                                   dict(id='s', format='single', stem='Select one.',
                                        options=['A', 'B'], correct=[1])])
        self.git('add', '.')
        self.assertEqual(set(d.questions(self.root, bank)), {'s'})
        with self.assertRaisesRegex(ValueError, 'missing'):
            d.gate(self.root, 'HEAD')
