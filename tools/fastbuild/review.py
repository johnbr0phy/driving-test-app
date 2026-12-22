"""Review packets and records for a fast-build exam. One script does every step that needs no judgement.

    python3 -I tools/fastbuild/review.py quotes  <dir>
    python3 -I tools/fastbuild/review.py sample  <dir> [--score]
    python3 -I tools/fastbuild/review.py packets <dir> --round N [--all]
    python3 -I tools/fastbuild/review.py score   <dir> --round N --reads opts,novice,blind
    python3 -I tools/fastbuild/review.py seed    <dir> --round N
    python3 -I tools/fastbuild/review.py subject <dir> --round N
    python3 -I tools/fastbuild/review.py lint    <dir> --round N --part K
    python3 -I tools/fastbuild/review.py record  <dir>
    python3 -I tools/fastbuild/review.py answered <questions file> <answers file>

<dir> is tools/next100/<id>. Private work goes in /tmp/fastbuild/<id>/round-N/, never in the repo.

quotes   Fetch every source in EVIDENCE (facts.py) and check each quote is in it, word for word.
         Run it during research, while the page is at hand.
sample   Options-only packet of the first 36 to 60 questions, written before the rest of the bank.
         --score counts the giveaways three readers found and a checker confirmed.
packets  Write the three readers' files for the bank as it stands. Without --all only questions with
         no finished options-only and novice read of their present wording go in, so a fixer never
         has to report what it changed. Prints the number of questions.
           opts/blind.json            options only     -> opts/answers.json
           novice/questions.json      no key           -> novice/answers.json
           blind/rev/questions.json   no key           -> blind/rev/answers.json
         Two scouts also read opts/blind.json    -> opts/scout-1.json, opts/scout-2.json
score    Read the answers and print one JSON object. "complete" is false when a named read is
         missing or unfinished. "confirm" lists surface hits that need opts/confirm.json.
         Surface hits of the scouts are confirmed and listed in "cues" too, so they get fixed, but
         "pass", "overall" and "verdict" come from answers.json alone.
         "cues" and "giveaways" cover the whole bank: an item left unchanged stays listed.
seed     Fill audits/evidence/<bank> from EVIDENCE through each question's fact id. Prints what the
         collector still has to add by hand.
subject  Check every quote and calculation, then write read-1.json, read-2.json ... for the subject
         readers: only questions with no accepted verdict on exactly this evidence and wording.
lint     Tell subject reader K what its verdicts-K.json still lacks. Prints COMPLETE when done.
record   Join the reads into audits/evidence/<bank> and audits/difficulty/<bank>, then verify the
         whole bank. Anything unread, changed since its read or objected to fails.

answered Tell an options-only, novice or blind reader which items its answers file still lacks. It
         reads only the packet that reader was given and prints ids, never a key. Prints COMPLETE
         when done.

The options-only read is used twice, for its own gate and as the choices read of the difficulty
record (docs/difficulty.md). Reads are matched to a question by a hash of its wording, options and
key, so an answer never carries over to a changed question.
"""
import argparse
import contextlib
import io
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys

HERE = Path(__file__).resolve().parent
sys.path[:0] = [str(HERE), str(HERE.parent / "evidence"), str(HERE.parent)]
import banks
import blind_answers
import check_facts
import difficulty
import options_only
import verify
from passages import Sources, normalize
from verify import CRITERIA, digest, read, require, write

WORK = Path("/tmp/fastbuild")
LETTERS = "ABCDEFGH"
PART = 100      # questions per subject reader
CONTEXT = 350   # characters shown on each side of a quote
READS = {"opts": "opts/answers.json", "novice": "novice/answers.json", "blind": "blind/rev/answers.json"}


class Exam:
    def __init__(self, folder, root=verify.ROOT, work=WORK, live=None):
        self.root = Path(root)
        self.dir = Path(folder).resolve()
        self.id = self.dir.name
        self.work = Path(work) / self.id
        self.bank = read(self.dir / "spec.json")["bankFile"]
        self.live = live

    def rows(self):
        return dict(banks.items(self.root, self.bank))

    def views(self):
        return difficulty.questions(self.root, self.bank)

    def round(self, n):
        return self.work / f"round-{n}"

    def rounds(self):
        found = [(int(m[1]), p) for p in self.work.glob("round-*") if (m := re.fullmatch(r"round-(\d+)", p.name))]
        return [p for _, p in sorted(found)]

    def tags(self):
        path = self.dir / "keysources.json"
        return read(path) if path.exists() else {}

    def evidence(self):
        return check_facts.evidence(self.sheet())

    def sheet(self):
        return check_facts.load(self.dir / "facts.py", "facts")


def _answers(folder, name, path=None):
    path = path or folder / READS[name]
    if not path.exists():
        return {}
    try:
        data = read(path)
    except ValueError:
        return {}  # half-written: counts as unread
    return data if isinstance(data, dict) else {}


def _valid(name, a, options):
    if not isinstance(a, dict):
        return False
    if name == "novice":
        return a.get("novice") in ("giveaway", "ambiguous", "knowledge") and difficulty.meaningful(a.get("rule"))
    return a.get("pick") in options and (name == "blind" or a.get("why") in ("K", "S", "G"))


def reads(folder, name, path=None):
    """Finished answers of one read, by question id. Each carries the revision it was given for."""
    private = folder / "private.json"
    if not private.exists():
        return {}, 0
    private = read(private)[name]
    answers = _answers(folder, name, path)
    out = {}
    for token, meta in private.items():
        a = answers.get(token)
        if _valid(name, a, meta["options"]):
            got = {k: v for k, v in a.items() if k != "pick"}
            if "pick" in a:
                got["pick"] = meta["options"][a["pick"]]
            out[meta["id"]] = dict(got, revision=meta["revision"])
    return out, len(private) - len(out)


def answered(questions, answers):
    """Ids a reader has not answered properly, from its own packet alone."""
    questions, answers = Path(questions).resolve(), Path(answers).resolve()
    name = {"opts": "opts", "novice": "novice", "rev": "blind"}.get(questions.parent.name)
    require(name and questions.parent == answers.parent, "answers go beside the questions they answer")
    got = _answers(None, name, answers)
    return [q["id"] for q in read(questions) if not _valid(name, got.get(q["id"]), q["options"])]


def latest(exam, name, views):
    """The newest finished read of each question's present wording."""
    out = {}
    for folder in exam.rounds():
        confirm = folder / "opts/confirm.json"
        confirm = read(confirm) if name == "opts" and confirm.exists() else {}
        for qid, a in reads(folder, name)[0].items():
            if qid in views and a["revision"] == digest(views[qid]):
                if name == "opts":
                    a["cue"] = bool(confirm.get(qid, {}).get("cue"))
                out[qid] = a
    return out


def surface_hits(answers, views):
    return {q for q, a in answers.items() if a["pick"] == views[q]["key"] and a["why"] == "S"}


SAMPLE = (36, 60)      # questions written before the rest of the bank
SAMPLE_LIMIT = 0.15    # confirmed giveaways, all three readers together, as a share of the sample
SAMPLE_READS = ("answers", "scout-1", "scout-2")


def sample(exam):
    """Options packet for the first questions of each q file, before the rest are written."""
    folder = exam.work / "sample"
    if folder.exists():
        shutil.rmtree(folder)
    folder.mkdir(parents=True)
    spec = read(exam.dir / "spec.json")
    known = {f[0] for f in exam.sheet().FACTS}
    total = 0
    for c in spec["categories"]:
        name = f"q_{c['segment'].lower()}.py"
        require((exam.dir / name).exists(), f"the sample needs questions in every category: {name} is missing")
        shutil.copy(exam.dir / name, folder / name)
        mod = check_facts.load(exam.dir / name, name[:-3])
        c["pool"] = len(mod.Q) - len(getattr(mod, "DROPPED", ()))
        total += c["pool"]
        bad = [q[4] for q in mod.Q if q[4].split()[0] not in known]
        require(not bad, f"{name}: source tags must start with an approved fact id: {bad[:3]}")
    require(SAMPLE[0] <= total <= SAMPLE[1], f"the sample has {total} questions, needs {SAMPLE[0]} to {SAMPLE[1]}")
    spec["bankFile"] = str(folder / "bank.json")
    write(folder / "spec.json", spec)
    build = Path(__file__).with_name("build_bank.py")
    made = subprocess.run([sys.executable, "-I", str(build), str(folder)], capture_output=True, text=True)
    require(made.returncode == 0, made.stdout + made.stderr)
    with contextlib.redirect_stdout(io.StringIO()):
        options_only.make(spec["bankFile"], str(folder / "opts"))
    print(f"{total} sample questions to read in {folder}")
    return total


def sample_score(exam):
    """Every confirmed giveaway counts here, whoever found it: the sample predicts the whole bank."""
    folder = exam.work / "sample/opts"
    key = read(folder / "private-key.json")
    hits, missing = set(), {}
    for name in SAMPLE_READS:
        path = folder / f"{name}.json"
        answers = _answers(folder, "opts", path)
        left = [t for t in key if not isinstance(answers.get(t), dict)
                or answers[t].get("pick") not in tuple("ABCD") or answers[t].get("why") not in ("K", "S", "G")]
        if left:
            missing[name] = len(left)
            continue
        hits |= {k["questionId"] for t, k in key.items() if answers[t]["why"] == "S" and answers[t]["pick"] == k["key"]}
    out = dict(complete=not missing, missing=missing)
    if missing:
        return out
    path = folder / "confirm.json"
    confirm = read(path) if path.exists() else {}
    out["confirm"] = sorted(q for q in hits if type(confirm.get(q, {}).get("cue")) is not bool)
    if not out["confirm"]:
        cues = sorted(q for q in hits if confirm[q]["cue"])
        out.update(cues=cues, overall=f"{len(cues)}/{len(key)}", **{"pass": len(cues) <= SAMPLE_LIMIT * len(key)},
                   verdict=f"{len(cues)} of {len(key)} sample questions give the answer away (limit {SAMPLE_LIMIT:.0%})")
    return out


def packets(exam, n, everything=False):
    for folder in exam.rounds():
        if int(folder.name.split("-")[1]) >= n:
            shutil.rmtree(folder)  # left over from a stopped run
    views, rows = exam.views(), exam.rows()
    require(set(views) == set(rows), "fast build banks are single-answer only")
    if everything:
        ids = list(rows)
    else:
        done = [latest(exam, name, views) for name in ("opts", "novice")]
        ids = [q for q in rows if any(q not in d for d in done)]
    folder = exam.round(n)
    folder.mkdir(parents=True)
    private = {"opts": {}, "novice": {}, "blind": {}}
    if ids:
        subset = folder / "subset.json"
        clean = {r["questionId"]: r for r in read(exam.root / exam.bank)}
        write(subset, [clean[q] for q in ids])
        with contextlib.redirect_stdout(io.StringIO()):
            options_only.make(str(subset), str(folder / "opts"))
            blind_answers.make(str(subset), str(folder / "blind"))
        subset.unlink()

        def note(name, token, qid, options):
            v = views[qid]
            require(sorted(options.values()) == sorted(v["options"]) and len(set(v["options"])) == len(v["options"]),
                    f"{qid}: options must be distinct")
            private[name][token] = dict(id=qid, revision=digest(v),
                                        options={c: v["options"].index(o) for c, o in options.items()})

        key = read(folder / "opts/private-key.json")
        for x in read(folder / "opts/blind.json"):
            note("opts", x["id"], key[x["id"]]["questionId"], x["options"])
        key = read(folder / "blind/private-key.json")
        for x in read(folder / "blind/rev/questions.json"):
            note("blind", x["id"], key[x["id"]]["qid"], x["options"])
        order = list(ids)
        options_only.random.SystemRandom().shuffle(order)
        novice = []
        for i, qid in enumerate(order, 1):
            opts = list(views[qid]["options"])
            options_only.random.SystemRandom().shuffle(opts)
            opts = dict(zip(LETTERS, opts))
            novice.append(dict(id=f"N{i:03d}", **views[qid]["context"], options=opts))
            note("novice", f"N{i:03d}", qid, opts)
        write(folder / "novice/questions.json", novice)
    write(folder / "private.json", private)
    print(f"{exam.bank}: {len(ids)} questions to read in {folder}")
    return len(ids)


def score(exam, n, names):
    folder, views = exam.round(n), exam.views()
    require((folder / "private.json").exists(), f"no packets for round {n}")
    stale = {m["id"] for m in read(folder / "private.json")["opts"].values()
             if m["id"] not in views or m["revision"] != digest(views[m["id"]])}
    require(not stale, f"bank changed after round {n} packets were made: {sorted(stale)[:5]}")
    got = {name: reads(folder, name) for name in names}
    missing = {name: left for name, (_, left) in got.items() if left}
    out = dict(complete=not missing, missing=missing)
    if missing:
        return out
    if "opts" in names:
        answers = got["opts"][0]
        right = {q for q, a in answers.items() if a["pick"] == views[q]["key"]}
        # One reader notices only part of the giveaways. Dec 21 2026: all 47 new cues of rounds 2
        # and 3 (fortianalyzer, cfer) sat on questions that had not changed since the round before.
        hits = surface_hits(answers, views)
        for scout in folder.glob("opts/scout-*.json"):
            hits |= surface_hits(reads(folder, "opts", scout)[0], views)
        hits = sorted(hits)
        path = folder / "opts/confirm.json"
        confirm = read(path) if path.exists() else {}
        out["confirm"] = [q for q in hits if type(confirm.get(q, {}).get("cue")) is not bool]
        if answers and not out["confirm"]:
            if not path.exists():
                write(path, {})
            text = io.StringIO()
            with contextlib.redirect_stdout(text):
                code = options_only.score(str(folder / "opts"))
            lines = text.getvalue().strip().splitlines()
            out.update(overall=f"{len(right)}/{len(answers)} ({len(right) / len(answers):.0%})",
                       **{"pass": code == 0}, verdict=lines[-1],
                       overCeiling=len(right) / len(answers) > options_only.OVERALL_CEILING,
                       knownRight=sorted(q for q in right if answers[q]["why"] == "K"))
        out["cues"] = sorted(q for q, a in latest(exam, "opts", views).items() if a["cue"])
    if "novice" in names:
        out["giveaways"] = [dict(id=q, verdict=a["novice"], rule=a["rule"])
                            for q, a in latest(exam, "novice", views).items() if a["novice"] != "knowledge"]
    if "blind" in names:
        answers = got["blind"][0]
        wrong = sorted(q for q, a in answers.items() if a["pick"] != views[q]["key"])
        out.update(agreement=round(1 - len(wrong) / len(answers), 4) if answers else 1, disagreements=wrong,
                   reread=sorted(q for q, a in answers.items() if a.get("read") == "reread"),
                   notes={q: a["note"] for q, a in answers.items() if a.get("note")})
    return out


def quotes(exam):
    live = exam.live or Sources()
    bad = 0
    # One line per failure, so a fact with no usable passage is replaced before any question exists.
    for fid, cites in exam.evidence().items():
        for c in cites:
            try:
                live.verify(c["url"], c["quote"])
            except ValueError as error:
                bad += 1
                print(f"  {fid} {c['url']}: {error}")
    print(f"FAIL {bad} quotes" if bad else "PASS quotes")
    return not bad


def _packets_before(exam, n=None):
    """Newest evidence shown to a subject reader, with that reader's verdict if there is one."""
    out = {}
    for folder in exam.rounds():
        if n is not None and int(folder.name.split("-")[1]) >= n:
            break
        path = folder / "evidence/packet.json"
        if not path.exists():
            continue
        verdicts = {}
        for f in sorted((folder / "evidence").glob("verdicts-*.json")):
            part = read(f)
            require(isinstance(part, dict) and not part.keys() & verdicts.keys(), f"{f}: repeated or malformed verdicts")
            reviewer = f"reader-{exam.id}-{f.stem.split('-')[1]}"
            verdicts.update({q: (reviewer, v) for q, v in part.items()})
        for qid, payload in read(path).items():
            out[qid] = (payload, *verdicts.get(qid, (None, None)))
    return out


def seed(exam, n):
    rows, path = exam.rows(), exam.bank
    sources = (exam.dir / "sources.md").relative_to(exam.root.resolve()).as_posix()
    with contextlib.redirect_stdout(io.StringIO()):
        verify.prepare(exam.root, path, rows, f"builder-{exam.id}", sources)
    book, tags, known = verify.load(exam.root, path), exam.tags(), exam.evidence()
    facts = {f[0]: f[3] for f in exam.sheet().FACTS}
    done_path = exam.round(n) / "evidence/seeded.json"
    done = set(read(done_path)) if done_path.exists() else set()  # never undo the collector's work
    before = _packets_before(exam, n)
    first, views = exam.round(1) / "private.json", exam.views()
    started = {m["id"]: m["revision"] for m in read(first)["opts"].values()} if first.exists() else {}
    for qid, item in rows.items():
        entry = book["items"][qid]
        if qid in before:
            stale = before[qid][0]["item"] != item
        else:
            # A ledger left by an earlier run: unfinished, or from before this run changed the question.
            stale = "review" not in entry or started.get(qid) != digest(views[qid])
        if qid in done or (entry["citations"] and not stale):
            continue
        fid = tags.get(qid, "").split(" ")[0]
        if entry["citations"] and not known.get(fid) and "review" not in entry and started.get(qid) == digest(views[qid]):
            continue  # an older sheet without passages: keep what a collector found
        entry.clear()
        entry.update(author=f"builder-{exam.id}", calculations=[],
                     citations=[dict(claim=facts[fid], **c) for c in known.get(fid, [])])
        done.add(qid)
    write(verify.ledger(exam.root, path), book)
    write(done_path, sorted(done))
    number = re.compile(r"\d")
    return dict(ledger=str(verify.ledger(exam.root, path)),
                needCitations=[q for q in rows if not book["items"][q]["citations"]],
                # A key with a number after a stem with two or more is probably computed. A hint, not a rule.
                likelyComputed=[q for q, r in rows.items() if not book["items"][q]["calculations"]
                                and number.search(r["option" + r["correctAnswer"]])
                                and len(re.findall(r"\d+(?:[.,]\d+)*", r["question"])) > 1])


def _accepted(payload, reviewer, verdict, view):
    """Why this verdict cannot be used, or None. The verifier applies the same tests again."""
    if not isinstance(verdict, dict):
        return "no verdict"
    if not all(verdict.get(k) is True for k in CRITERIA):
        return "objection: " + str(verdict.get("reason") or "no reason given")
    try:
        verify.approve(payload, _review(payload, reviewer, verdict))
    except (ValueError, KeyError) as error:
        return str(error)
    wrong = {LETTERS[i] for i in range(len(view["options"])) if i != view["key"]}
    mistakes = verdict.get("mistakes")
    if not (isinstance(mistakes, dict) and set(mistakes) == wrong and all(map(difficulty.meaningful, mistakes.values()))):
        return "needs one specific mistake per wrong option"
    return None


def _review(payload, reviewer, verdict):
    return dict(revision=digest(payload), reviewer=reviewer, reason=verdict["reason"], math=verdict["math"],
                **{k: verdict[k] for k in CRITERIA})


def subject(exam, n):
    rows, views = exam.rows(), exam.views()
    live = exam.live or Sources()
    evidence = verify.Evidence(exam.root, exam.bank, verify.load(exam.root, exam.bank), live)

    def one(qid):
        try:
            return evidence.packet(qid, rows[qid])
        except verify.ERRORS as error:
            return f"{qid}: {error}"
    payloads = verify._by_id(rows, one)
    bad = [p for p in payloads.values() if isinstance(p, str)]
    require(not bad, f"{len(bad)} questions have unusable evidence:\n  " + "\n  ".join(bad[:40]))
    before = _packets_before(exam, n)
    todo = [q for q in rows if q not in before or before[q][0] != payloads[q]
            or _accepted(*before[q], views[q])]
    folder = exam.round(n) / "evidence"
    for old in [*folder.glob("read-*.json"), *folder.glob("verdicts-*.json")]:
        old.unlink()
    write(folder / "packet.json", {q: payloads[q] for q in todo})
    choices = latest(exam, "opts", views)
    # Questions on one fact go to one reader, who then sees contradictions between them.
    todo.sort(key=lambda q: (payloads[q]["fact"] or "", q))
    files, parts = {}, []
    size = -(-len(todo) // max(1, -(-len(todo) // PART))) if todo else PART
    for q in todo:
        same = parts and payloads[parts[-1][-1]]["fact"] == payloads[q]["fact"] is not None
        if not parts or (len(parts[-1]) >= size and not same):
            parts.append([])
        parts[-1].append(q)
    for k, part in enumerate(parts, 1):
        cites, items = {}, {}
        for q in part:
            refs = []
            for c in payloads[q]["citations"]:
                c = {f: c[f] for f in ("claim", "url", "edition", "locator", "quote")}
                ref = next((r for r, old in cites.items() if all(old[f] == c[f] for f in c)), None)
                if ref is None:
                    ref = f"C{len(cites) + 1:03d}"
                    text = live.document(c["url"])[0]
                    if c["url"] not in files:
                        files[c["url"]] = f"{folder}/source-{len(files) + 1:02d}.txt"
                        Path(files[c["url"]]).write_text(text, encoding="utf-8")
                    at, quote = text.index(normalize(c["quote"])), normalize(c["quote"])
                    cites[ref] = dict(c, file=Path(files[c["url"]]).name,
                                      context=text[max(0, at - CONTEXT):at + len(quote) + CONTEXT])
                refs.append(ref)
            v = views[q]
            items[q] = dict(v["context"], options=dict(zip(LETTERS, v["options"])), key=LETTERS[v["key"]],
                            explanation=rows[q].get("explanation", ""), citations=refs,
                            calculations=payloads[q]["calculations"],
                            defence_needed=q in choices and choices[q]["pick"] == v["key"])
        write(folder / f"read-{k}.json", dict(citations=cites, items=items))
    return dict(items=len(todo), parts=len(parts), folder=str(folder))


def lint(exam, n, k):
    """What a subject reader still has to fill in. An objection with a reason is a finished answer."""
    folder, views = exam.round(n) / "evidence", exam.views()
    asked = read(folder / f"read-{k}.json")["items"]
    path = folder / f"verdicts-{k}.json"
    if not path.exists():
        return [f"no verdicts file at {path}"]
    given, payloads = read(path), read(folder / "packet.json")
    out = [f"{q}: not in read-{k}.json" for q in given if q not in asked]
    defences = {}
    for q in asked:
        v = given.get(q)
        why = _accepted(payloads[q], f"reader-{exam.id}-{k}", v, views[q])
        if why and not why.startswith("objection: ") or why == "objection: no reason given":
            out.append(f"{q}: {why}")
        elif not why and asked[q]["defence_needed"]:
            if not difficulty.meaningful(v.get("defence")):
                out.append(f"{q}: needs a defence")
            else:
                defences.setdefault(v["defence"].strip().casefold(), []).append(q)
    out += [f"{', '.join(qs)}: same defence, write one for each question" for qs in defences.values() if len(qs) > 1]
    return out


def record(exam):
    rows, views = exam.rows(), exam.views()
    live = exam.live or Sources()
    seen, problems = _packets_before(exam), []
    evidence = verify.Evidence(exam.root, exam.bank, verify.load(exam.root, exam.bank), live)
    choices, novice = latest(exam, "opts", views), latest(exam, "novice", views)
    packet, items = {}, {}
    for q in rows:
        payload, reviewer, verdict = seen.get(q, (None, None, None))
        why = _accepted(payload, reviewer, verdict, views[q])
        # Compare the question here. verify.record compares the whole payload with live documents.
        if why is None and payload["item"] != rows[q]:
            why = "changed after the subject read"
        if why is None and (q not in choices or q not in novice):
            why = "present wording has no options-only or novice read"
        if why is None and choices[q]["cue"]:
            why = "confirmed giveaway was not rewritten"
        if why:
            problems.append(f"{q}: {why}")
            continue
        packet[q] = dict(evidence=payload, review=_review(payload, reviewer, verdict))
        items[q] = dict(revision=digest(views[q]), novice=novice[q]["novice"], rule=novice[q]["rule"],
                        pick=choices[q]["pick"], why=choices[q]["why"],
                        mistakes={str(LETTERS.index(c)): m for c, m in verdict["mistakes"].items()},
                        defence=verdict.get("defence") or "")
    require(not problems, f"{len(problems)} of {len(rows)} questions are not ready:\n  " + "\n  ".join(problems[:40]))
    log = dict(author=f"builder-{exam.id}", novice=f"novice-{exam.id}", choices=f"choices-{exam.id}",
               reviewer=f"reader-{exam.id}", items=items)
    difficulty.check(views, log)
    joined = exam.work / "joined-packet.json"
    write(joined, packet)
    verify.record(exam.root, exam.bank, rows, joined)
    write(exam.root / difficulty.log_path(exam.bank), log)
    print(f"difficulty: {len(items)}/{len(rows)} recorded")
    return verify.summary(exam.bank, verify.check(exam.root, exam.bank, rows, live=live))


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    commands = parser.add_subparsers(dest="action", required=True)
    for name in ("quotes", "sample", "packets", "score", "seed", "subject", "lint", "record"):
        p = commands.add_parser(name)
        p.add_argument("dir", type=Path)
        if name == "sample":
            p.add_argument("--score", action="store_true")
        if name not in ("quotes", "sample", "record"):
            p.add_argument("--round", type=int, required=True)
        if name == "packets":
            p.add_argument("--all", action="store_true")
        if name == "lint":
            p.add_argument("--part", type=int, required=True)
        if name == "score":
            p.add_argument("--reads", required=True)
    p = commands.add_parser("answered")
    p.add_argument("questions", type=Path)
    p.add_argument("answers", type=Path)
    args = parser.parse_args()
    if args.action == "answered":
        left = answered(args.questions, args.answers)
        print(f"{len(left)} not answered: {' '.join(left[:60])}" if left else "COMPLETE")
        return not left
    exam = Exam(args.dir)
    if args.action == "quotes":
        return quotes(exam)
    if args.action == "sample":
        if args.score:
            print(json.dumps(sample_score(exam), ensure_ascii=False, indent=1))
        else:
            sample(exam)
        return True
    if args.action == "record":
        return record(exam)
    if args.action == "packets":
        packets(exam, args.round, args.all)
        return True
    if args.action == "lint":
        left = lint(exam, args.round, args.part)
        print("\n".join(left[:60]) or "COMPLETE")
        return not left
    if args.action == "score":
        names = args.reads.split(",")
        require(set(names) <= set(READS), "--reads takes opts, novice, blind")
        out = score(exam, args.round, names)
    else:
        out = dict(seed=seed, subject=subject)[args.action](exam, args.round)
    print(json.dumps(out, ensure_ascii=False, indent=1))
    return True


if __name__ == "__main__":
    try:
        sys.exit(0 if main() else 1)
    except verify.ERRORS as problem:
        sys.exit(f"Review blocked: {problem}")
