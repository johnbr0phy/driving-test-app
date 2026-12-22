"""Blind difficulty review for new single-answer questions. See docs/difficulty.md."""
import argparse
from pathlib import Path
import secrets
import subprocess
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
import banks
import build_review
from verify import ROOT, digest, read, require, write

LOG = 'audits/difficulty'


def view(q):
    if 'questionId' in q:
        options = [q['option' + c] for c in 'ABCD']
        key = q['correctIndex']
    elif '_lesson' in q:
        options, key = q['options'], q['answer']
    elif q.get('format') == 'single':
        keys = q.get('correct')
        require(isinstance(keys, list) and len(keys) == 1, 'Expected one single-answer key')
        options, key = q['options'], keys[0]
    elif 'correctIndex' in q:
        options, key = q['options'], q['correctIndex']
    else:
        return None
    require(isinstance(options, list) and len(options) > 1 and
            type(key) is int and 0 <= key < len(options), 'Invalid single-answer options or key')
    context = {k: q[k] for k in ('question', 'stem', '_stimulus', '_sign', 'figure',
                                  'passage', 'context', 'blank', 'table') if k in q}
    # Only the learner's table belongs in this packet. The lesson contains
    # worked answers, a rule, and walkthroughs which could give away the key.
    if '_lesson' in q and 'table' in q['_lesson'] and 'blank' not in q:
        context.setdefault('table', q['_lesson']['table'])
    return dict(context=context, options=options, key=key)


def questions(root, path, ref=None):
    # The revision includes the bank, even when two state copies share IDs
    # and content. Neither reader sees the path in their packet.
    return {i: dict(v, bank=path) for i, q in banks.items(root, path, ref)
            if (v := view(q)) is not None}


def log_path(path):
    return LOG + '/' + path.removeprefix('data/')


def meaningful(s):
    return isinstance(s, str) and len(s.strip()) >= 12


def check(rows, log):
    items = log['items']
    require(set(items) == set(rows), 'Review must cover the entire single-answer bank')
    readers = [log[k] for k in ('author', 'novice', 'choices', 'reviewer')]
    require(all(isinstance(r, str) and r.strip() for r in readers) and
            len({r.strip().casefold() for r in readers}) == 4, 'Use four distinct role IDs')
    hits, guesses = set(), set()
    for i, v in rows.items():
        entry = items[i]
        require(entry['revision'] == digest(v), f'{i}: stale difficulty review')
        require(entry['novice'] == 'knowledge' and meaningful(entry['rule']),
                f'{i}: rewrite giveaway or ambiguous item, then reread')
        options = set(range(len(v['options'])))
        errors = entry['mistakes']
        require(set(errors) == {str(j) for j in options - {v['key']}} and
                all(meaningful(s) for s in errors.values()) and
                len({s.strip().casefold() for s in errors.values()}) == len(errors),
                f'{i}: identify a distinct plausible mistake for each distractor')
        require(type(entry['pick']) is int and entry['pick'] in options and
                entry['why'] in ('K', 'S', 'G'), f'{i}: invalid choices-only result')
        if entry['pick'] == v['key']:
            hits.add(i)
        if entry['why'] == 'G':
            guesses.add(i)
    correct_guesses = hits & guesses
    # Escalate high scores to an independent reader, never optimise for a lower score.
    high = len(hits) >= .60 * len(rows)
    hot_guesses = len(guesses) >= 10 and len(correct_guesses) >= .40 * len(guesses)
    challenge = {i for i in hits if items[i]['why'] == 'S' or high or
                 (hot_guesses and i in guesses)}
    print(f'Choices alone {len(hits)}/{len(rows)}, guesses {len(correct_guesses)}/{len(guesses)}, '
          f'independent explanations required {len(challenge)}')
    missing = sorted(i for i in challenge if not meaningful(items[i].get('defence')))
    require(not missing, 'Resolve or rewrite these hits: ' + ', '.join(missing))
    notes = [items[i]['defence'].strip().casefold() for i in challenge]
    require(len(set(notes)) == len(notes), 'Use item-specific defences')


def reuse(rows, folder):
    """A finished options-only read (options_only.py, or Codex review_bank.py's options folder).
    Returns {question ID: (picked option text, why)}. The options must be the present ones."""
    public = folder / 'rev' if (folder / 'rev').is_dir() else folder
    private, answers = read(folder / 'private-key.json'), read(public / 'answers.json')
    shown = {x['id']: x['options'] for x in read(public / 'blind.json')}
    require(set(shown) == set(private) == set(answers) and
            sorted(k['questionId'] for k in private.values()) == sorted(rows), 'Options-only read does not cover the bank')
    out = {}
    for token, meta in private.items():
        i, a, options = meta['questionId'], answers[token], shown[token]
        require(sorted(options.values()) == sorted(rows[i]['options']), f'{i}: options changed since the options-only read')
        require(a.get('pick') in options and a.get('why') in ('K', 'S', 'G'), f'{i}: unfinished options-only read')
        out[i] = options[a['pick']], a['why']
    return out


def prepare(rows, folder, options=None):
    picks = reuse(rows, options) if options else {}
    rng = secrets.SystemRandom()
    folder.mkdir(parents=True, exist_ok=False)
    private = {}
    for role in ('novice', 'choices'):
        ids = list(rows)
        rng.shuffle(ids)
        packet = {}
        private[role] = {}
        for i in ids:
            v = rows[i]
            token = secrets.token_hex(4)
            order = list(range(len(v['options'])))
            rng.shuffle(order)
            opts = {chr(65+j): v['options'][k] for j, k in enumerate(order)}
            private[role][token] = [i, digest(v), order]
            packet[token] = dict(options=opts)
            if role == 'novice':
                packet[token].update(context=v['context'], novice='', rule='')
            else:
                pick, why = picks.get(i, ('', ''))
                packet[token].update(pick=next((c for c, o in opts.items() if o == pick), ''), why=why)
        write(folder / role / 'packet.json', packet)
    write(folder / 'private.json', private)
    write(folder / 'review.json', dict(author='', novice='', choices='', reviewer='', items={
        i: dict(mistakes={str(k): '' for k in range(len(v['options'])) if k != v['key']},
                defence='') for i, v in rows.items()}))


def collect(rows, folder):
    log = read(folder / 'review.json')
    private = read(folder / 'private.json')
    for role in ('novice', 'choices'):
        packet = read(folder / role / 'packet.json')
        mapping = private[role]
        require(set(packet) == set(mapping) and sorted(x[0] for x in mapping.values()) == sorted(rows),
                f'Incomplete {role} packet')
        for token, (i, revision, order) in mapping.items():
            v, result = rows[i], packet[token]
            require(revision == digest(v) and sorted(order) == list(range(len(v['options']))) and
                    result['options'] == {chr(65+j): v['options'][k] for j, k in enumerate(order)},
                    f'{i}: stale packet')
            entry = log['items'][i]
            entry['revision'] = revision
            if role == 'novice':
                require(result['context'] == v['context'], f'{i}: stale prompt')
                entry.update(novice=result['novice'], rule=result['rule'])
            else:
                require(result['pick'] in result['options'], f'{i}: invalid pick')
                entry.update(pick=order[ord(result['pick']) - 65], why=result['why'])
    check(rows, log)
    return log


def gate(root, base):
    def git(*args):
        return subprocess.check_output(['git', *args], cwd=root, text=True)

    base = git('rev-parse', '--verify', '--end-of-options', base + '^{commit}').strip()
    prior = set(git('ls-tree', '-rz', '--name-only', base, '--', 'data', LOG).split('\0'))
    changed = set(git('diff', '--no-renames', '--name-only', '-z', base, '--').split('\0'))
    paths = set(banks.discover(root))
    affected = paths & changed
    if any(name.startswith(('public/signs/', 'public/figures/')) or name == 'lib/signImages.ts'
           for name in changed):
        # Resolve image hashes and sign descriptions for reviewed banks only.
        # A shared asset edit does not require reviewing all legacy banks.
        affected.update(p for p in paths if log_path(p) in prior or (root / log_path(p)).is_file())
    for name in changed:
        if name.startswith(LOG + '/'):
            path = 'data/' + name.removeprefix(LOG + '/')
            require(path in paths or not (root / name).exists(), f'Orphan review: {name}')
            if path in paths:
                affected.add(path)
        if name.startswith('data/v2/'):
            affected.update(p for p in paths if p.startswith('/'.join(name.split('/')[:3]) + '/'))
    for path in sorted(affected):
        if path.startswith('data/v2-study/'):
            continue  # optional overlays, not new exam questions
        rows = questions(root, path)
        target = log_path(path)
        if not rows:
            continue
        if build_review.accepted(root, path, prior):
            continue
        if target not in prior and not (root / target).exists() and path in prior:
            old = questions(root, path, base)
            if rows.keys() <= old.keys():
                continue  # legacy corrections do not trigger a whole-bank backfill
        require((root / target).is_file(), f'{path}: missing {target}. See docs/difficulty.md')
        check(rows, read(root / target))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest='action', required=True)
    commands.add_parser('changed').add_argument('--base', required=True)
    for name in ('prepare', 'record'):
        sub = commands.add_parser(name)
        sub.add_argument('bank')
        sub.add_argument('folder', type=Path)
        if name == 'prepare':
            sub.add_argument('--options', type=Path, help='finished options-only folder: fills the choices packet from it')
    args = parser.parse_args()
    if args.action == 'changed':
        gate(ROOT, args.base)
        return
    require(args.bank in banks.discover(ROOT), 'Use a repository-relative bank path')
    rows = questions(ROOT, args.bank)
    require(rows, 'No single-answer questions')
    if args.action == 'prepare':
        prepare(rows, args.folder, args.options)
    else:
        write(ROOT / log_path(args.bank), collect(rows, args.folder))


if __name__ == '__main__':
    try:
        main()
    except (KeyError, ValueError, OSError, TypeError, subprocess.CalledProcessError) as exc:
        sys.exit(f'Difficulty review failed: {exc}')
