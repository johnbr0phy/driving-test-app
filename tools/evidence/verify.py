"""Evidence for a rendered bank. See README.md for the independent reader protocol."""
from __future__ import annotations

import argparse
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import date
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path[:0] = [str(HERE), str(HERE.parent)]  # also under python -I
import banks
import calculations
import check_sources
from passages import Sources, Unreachable

LEDGERS = Path("audits/evidence")
CRITERIA = ("official", "question", "answer", "alternatives", "explanation")
ERRORS = (ValueError, OSError, KeyError, TypeError, AttributeError, subprocess.CalledProcessError)


def require(ok, message):
    if not ok:
        raise ValueError(message)


def unique(pairs):
    obj = dict(pairs)
    require(len(obj) == len(pairs), "duplicate JSON field or ID")
    return obj


def read(path):
    return json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=unique)


def write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(data, indent=2, ensure_ascii=False, allow_nan=False) + "\n", encoding="utf-8")
    tmp.replace(path)


def digest(obj):
    return hashlib.sha256(json.dumps(obj, sort_keys=True, ensure_ascii=False,
                                     allow_nan=False).encode()).hexdigest()


def nonblank(text):
    return isinstance(text, str) and bool(text.strip())


def ledger(root, path):
    return root / LEDGERS / Path(path).relative_to("data")


def select(rows, ids):
    if not ids:
        return rows
    chosen = {i: rows[i] for i in ids if i in rows}
    require(len(chosen) == len(ids), "missing or duplicate ID in selection")
    return chosen


def load(root, path):
    book = read(ledger(root, path))
    require(book["bank"] == path and isinstance(book["items"], dict), "wrong bank or malformed ledger")
    return book


def current_sources(source, text, rows):
    """Apply the first-release check to the same manifest the review hashes."""
    try:
        check_sources.require_current(text, rows=rows)
    except ValueError as error:
        raise ValueError(f"{source}: {error}") from error


def source_lists(book):
    """Every source list a ledger's reviews are bound to."""
    return {book["sources"], *(e["sources"] for e in book["items"].values() if "sources" in e)}


def prepare(root, path, rows, author, sources):
    dest = ledger(root, path)
    book = load(root, path) if dest.exists() else dict(bank=path, sources=sources, items={})
    require(book["sources"] == sources, "source list changed, check the bank and edit the ledger explicitly")
    require(nonblank(author), "missing author")
    for qid in rows:
        book["items"].setdefault(qid, dict(author=author, citations=[], calculations=[]))
    write(dest, book)
    print(f"{dest}: fill missing citations and calculations. Existing evidence retained.")


class Evidence:
    def __init__(self, root, path, book, live=None, *, new_rows=None):
        self.root = root
        self.path = path
        self.book = book
        self.new_rows = new_rows
        self.own = {}
        self.live = live if live is not None else Sources()
        src = Path(book["sources"])
        require(src.name == "sources.md" and src.parts[0] == "tools" and ".." not in src.parts and
                (root / src).resolve().is_relative_to((root / "tools").resolve()), "expected tools/.../sources.md")
        source_text = (root / src).read_text(encoding="utf-8")
        if new_rows is not None:
            current_sources(src, source_text, new_rows)
        self.urls = {s.rstrip(".,;:") for s in check_sources.URL_RE.findall(source_text)}
        self.inputs = {"sources": str(src), "list_hash": digest(source_text)}
        folder = (root / src).parent
        self.tags = None
        if (folder / "keysources.json").exists():
            self.tags = read(folder / "keysources.json")
        if (folder / "facts.py").exists():
            self.inputs["facts_hash"] = digest((folder / "facts.py").read_text(encoding="utf-8"))
        # Never execute a bank's Python modules when checking a checkout.
        for spec in (root / "tools/next100").glob("*/spec.json"):
            if read(spec).get("bankFile") == path and (spec.parent / "facts.py").exists():
                require(spec.parent == folder and self.tags is not None,
                        "fast-build evidence must use its own sources.md and keysources.json")
                break

    def allow(self, url):
        require(url in self.urls, f"{url} missing from {self.book['sources']}")
        host = urlsplit(url).hostname or ""
        require(not any(x in host for x in check_sources.BANNED + check_sources.SECONDARY),
                f"unacceptable primary host {host}")

    def packet(self, qid, item):
        entry = self.book["items"][qid]
        require(set(entry) <= {"author", "citations", "calculations", "review", "verified_on", "documents", "sources"}, "unknown evidence fields")
        own = entry.get("sources", self.book["sources"])
        if own != self.book["sources"]:
            # This question is bound to its own source list in place of the bank's.
            if own not in self.own:
                self.own[own] = Evidence(self.root, self.path, {**self.book, "sources": own}, self.live,
                                         new_rows=self.new_rows)
            return self.own[own].packet(qid, item)
        require(nonblank(entry["author"]), "missing author")
        citations = entry["citations"]
        require(isinstance(citations, list) and citations, "missing citations")
        checks = entry["calculations"]
        require(isinstance(checks, list), "expected calculations list")
        if checks:
            calculations.verify(checks, item)
        if item.get("format") == "numeric" or "numeric" in item:
            require(any(c["target"] == "answer" for c in checks), "numeric item needs an answer calculation")
        explanation = item.get("explanation", item.get("why", "")) or ""
        if re.search(r"\d\s*[-+×÷*/]\s*\d[0-9. ]*=", explanation):
            require(any(c["target"] == "explanation" for c in checks), "equation needs an explanation calculation")
        tag = self.tags.get(qid) if self.tags is not None else None
        if "facts_hash" in self.inputs and self.tags is not None:
            require(nonblank(tag) and re.match(r"F\d{3,}\b", tag), "missing question to fact mapping")
        proofs = []
        for c in citations:
            fields = {"claim", "url", "edition", "locator", "quote"}
            require(isinstance(c, dict) and set(c) == fields
                    and all(nonblank(c[k]) for k in fields), "need claim, url, edition, locator and quote")
            url = c["url"]
            self.allow(url)
            try:
                fingerprint = self.live.verify(url, c["quote"])
            except ValueError as error:
                kind = Unreachable if isinstance(error, Unreachable) else ValueError
                raise kind(f"{error} ({urlsplit(url).hostname}, citation {len(proofs) + 1})") from error
            proofs.append({**c, "sha256": fingerprint})
        return dict(bank=self.path, id=qid, item=item, inputs=self.inputs, fact=tag,
                    author=entry["author"], citations=proofs, calculations=checks)


def approve(packet, review):
    require(review.get("revision") == digest(packet), "stale or missing review, prepare a new packet")
    require(set(review) == {"revision", "reviewer", "reason", "math", *CRITERIA}, "missing or extra verdict fields")
    require(nonblank(review["reviewer"]) and
            review["reviewer"].strip().casefold() != packet["author"].strip().casefold(),
            "need an independent reader")
    require(all(review[k] is True for k in CRITERIA), "unresolved source, wording, key, alternatives or explanation")
    require(review["math"] == ("checked" if packet["calculations"] else "none"), "missing or inconsistent math verdict")
    require(nonblank(review["reason"]), "missing support for the verdict")


def _by_id(rows, visit):
    """Preserve input order. The shared Sources object serializes each host."""
    if len(rows) < 4:
        return {qid: visit(qid) for qid in rows}
    with ThreadPoolExecutor(max_workers=4) as pool:
        return dict(zip(rows, pool.map(visit, rows), strict=True))


def make_packet(root, path, rows, dest):
    require(not dest.exists(), "use a new private packet path")
    evidence = Evidence(root, path, load(root, path))

    def prepare_one(qid):
        try:
            payload = evidence.packet(qid, rows[qid])
        except ERRORS as error:
            raise ValueError(f"{qid}: {error}") from error
        review = dict(revision=digest(payload), reviewer="", reason="", math="", **dict.fromkeys(CRITERIA))
        return dict(evidence=payload, review=review)

    out = _by_id(rows, prepare_one)
    write(dest, out)
    print(f"Checked passages for {len(out)} questions. Send {dest} to a fresh reader.")


def record(root, path, rows, packet):
    book = load(root, path)
    evidence = Evidence(root, path, book)
    responses = read(packet)
    require(set(responses) == set(rows), "missing or extra IDs in reader packet")

    def validate_one(qid):
        try:
            payload = evidence.packet(qid, rows[qid])
            response = responses[qid]
            require(response["evidence"] == payload, "changed question, document or evidence")
            approve(payload, response["review"])
            return {c["url"]: c["sha256"] for c in payload["citations"]}
        except ERRORS as error:
            raise ValueError(f"{qid}: {error}") from error

    for qid, documents in _by_id(rows, validate_one).items():
        book["items"][qid].update(review=responses[qid]["review"], verified_on=str(date.today()),
                                  documents=documents)
    write(ledger(root, path), book)
    print(f"Recorded {len(rows)} independent verdicts.")


def check(root, path, rows, *, full=True, live=None, unreachable=False, new_bank=False):
    """Return one status per row, even on missing records or inaccessible documents.
    With unreachable=True, a source that could not be fetched reads "unreachable"
    instead of "blocked"."""
    if not ledger(root, path).exists():
        return {qid: "missing" for qid in rows}
    book = load(root, path)
    if full:
        require(not book["items"].keys() - rows.keys(), "ledger contains obsolete IDs")
    evidence = Evidence(root, path, book, live, new_rows=rows if new_bank else None)

    def verify_one(qid):
        if qid not in book["items"]:
            return "missing"
        row = rows[qid]
        try:
            payload = evidence.packet(qid, row)
            entry = book["items"][qid]
            approve(payload, entry.get("review", {}))
            require(entry.get("documents") == {c["url"]: c["sha256"] for c in payload["citations"]},
                    "document hashes missing or changed")
            require(date.fromisoformat(entry["verified_on"]) <= date.today(), "future review date")
            return "verified"
        except Unreachable as error:
            return f"{'unreachable' if unreachable else 'blocked'}: {error}"
        except ERRORS as error:
            return f"blocked: {error}"

    if len(book["items"]) < 4:
        return {qid: verify_one(qid) for qid in rows}
    return _by_id(rows, verify_one)


class Saved:
    """Stands in for the live sites with the document hashes a finished review recorded."""

    def __init__(self, documents):
        self.documents = documents

    def verify(self, url, quote):
        require(url in self.documents, f"no recorded document for {url}")
        return self.documents[url]


def settled(root, path, rows):
    """IDs whose saved review still matches the current question, citations and source
    list, judged without the network. It does not show that a passage is still online."""
    items = load(root, path)["items"]
    done = set()
    for qid, row in rows.items():
        documents = items.get(qid, {}).get("documents")
        if isinstance(documents, dict) and check(
                root, path, {qid: row}, full=False, live=Saved(documents))[qid] == "verified":
            done.add(qid)
    return done


def summary(path, results, allow_unreachable=False, excused=frozenset()):
    """Pass only if every row is verified. allow_unreachable also passes rows whose
    source could not be fetched (timeout, block, rate limit, server error), and
    excused passes just those IDs. Neither covers a blocked or missing row. Those
    rows were not checked, so they print as warnings."""
    excused = {qid for qid, reason in results.items()
               if reason.startswith("unreachable") and (allow_unreachable or qid in excused)}
    counts = Counter(r.split(":")[0] for r in results.values())
    print(f"{path}: {counts['verified']}/{len(results)} verified, {counts['missing']} missing, "
          f"{counts['blocked']} blocked, {counts['unreachable']} unreachable")
    # Group by cause so all affected IDs can be located even on a remote runner.
    examples = {}
    for qid, reason in results.items():
        if reason.startswith(("blocked", "unreachable")):
            examples.setdefault((qid in excused, reason), []).append(qid)
    for (warn, reason), ids in sorted(examples.items(), key=lambda e: e[0][0])[:30]:
        line = f"{', '.join(ids[:30])}{' ...' if len(ids) > 30 else ''}: {reason}"
        if warn:
            print(f"::warning title=Source not checked::{path}: {line}")
        else:
            print(f"  {line}")
    return counts["verified"] + len(excused) == len(results)


def audit(root, paths, folder):
    """Atomic per-bank checkpoints. Recompute on later audits, never trust old reports."""
    folder = folder.resolve()
    require(not folder.is_relative_to(root.resolve()), "use a dedicated report folder outside the checkout")
    marker = folder / ".evidence-audit"
    folder.mkdir(parents=True, exist_ok=True)
    require(marker.is_file() or not any(folder.iterdir()), "use an empty or existing audit folder")
    marker.touch()
    total = Counter()
    failures = []
    live = Sources()
    for path in paths:
        try:
            rows = dict(banks.items(root, path))
            try:
                results = check(root, path, rows, live=live)
            except ERRORS as error:
                results = dict.fromkeys(rows, f"blocked: {error}")
            total.update(r.split(":")[0] for r in results.values())
            report = dict(bank=path, results=results)
        except ERRORS as error:
            failures.append(path)
            report = dict(bank=path, error=str(error))
        dest = folder / Path(path).relative_to("data")
        require(dest.resolve().is_relative_to(folder), "invalid report path")
        write(dest, report)
        write(folder / "progress.json", dict(through=path))
    stats = dict(banks=len(paths), questions=sum(total.values()), counts=dict(total),
                 scope="all" if paths == banks.discover(root) else "batch",
                 unreadable=failures, through=paths[-1], date=str(date.today()))
    write(folder / "summary.json", stats)
    print(json.dumps(stats, ensure_ascii=False))
    return not failures and total["verified"] == sum(total.values())


def next_batch(root, paths, limit, after=None):
    """A cursor is a scheduling hint, never a verification result."""
    require(limit > 0, "positive limit required")
    if after:
        bank, sep, last = after.partition("#")
        require(sep and bank in paths, "cursor must be bank#id")
        paths = paths[paths.index(bank):]
    for path in paths:
        rows = dict(banks.items(root, path))
        if after:
            keys = list(rows)
            rows = {i: rows[i] for i in keys[keys.index(last) + 1:]}
            after = None
        if not rows:
            continue
        statuses = check(root, path, rows, full=False)
        ids = [i for i, status in statuses.items() if status != "verified"][:limit]
        if ids:
            return dict(bank=path, items={i: dict(item=rows[i], status=statuses[i]) for i in ids},
                        through=f"{path}#{ids[-1]}")
    return dict(items={}, through=None)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="action", required=True)
    commands.add_parser("scaffold", help="check the applicable review before wiring").add_argument("bank")
    for name in ("prepare", "packet", "record", "verify"):
        p = commands.add_parser(name)
        p.add_argument("bank")
        if name != "verify":
            p.add_argument("--ids", nargs="+", help="work on exactly these question IDs")
        if name == "prepare":
            p.add_argument("--sources", required=True)
            p.add_argument("--author", required=True)
        if name == "packet":
            p.add_argument("--out", required=True, type=Path)
        if name == "record":
            p.add_argument("--packet", required=True, type=Path)
    p = commands.add_parser("source")
    p.add_argument("bank")
    p.add_argument("--url", required=True)
    p.add_argument("--out", required=True, type=Path)
    p = commands.add_parser("next")
    p.add_argument("--bank", help="limit this run to one data/ path")
    p.add_argument("--limit", type=int, default=20)
    p.add_argument("--after", help="resume after bank#id from the previous batch")
    p.add_argument("--out", required=True, type=Path)
    p = commands.add_parser("audit")
    p.add_argument("--out", required=True, type=Path)
    p.add_argument("--after", help="resume after this bank path")
    p.add_argument("--limit", type=int, help="maximum bank files in this batch")
    p = commands.add_parser("changed")
    p.add_argument("--base", required=True)
    p.add_argument("--allow-unreachable", action="store_true",
                   help="warn instead of fail when a source site times out, blocks or rate limits")
    args = parser.parse_args()
    if args.action == "changed":
        from changes import gate
        from minimum import check_new_banks
        check_new_banks(ROOT, args.base)
        return gate(ROOT, args.base, allow_unreachable=args.allow_unreachable)
    paths = banks.discover(ROOT)
    if args.action == "next":
        require(not args.out.exists(), "choose a fresh private work file")
        if args.bank:
            require(args.bank in paths, "unknown bank")
            paths = [args.bank]
        batch = next_batch(ROOT, paths, args.limit, args.after)
        write(args.out, batch)
        print(f"{len(batch['items'])} pending, through {batch['through']}")
        return True
    if args.action == "audit":
        if args.after:
            paths = paths[paths.index(args.after) + 1:]
        if args.limit:
            paths = paths[:args.limit]
        require(paths and (args.limit is None or args.limit > 0), "no banks selected")
        return audit(ROOT, paths, args.out)
    path = Path(args.bank).resolve().relative_to(ROOT).as_posix()
    require(path in paths, f"unrecognized bank: {path}")
    if args.action == "scaffold":
        import build_review
        if build_review.target(ROOT, path).is_file() and build_review.accepted(
                ROOT, path, build_review.base_banks(ROOT, path)):
            return True
    rows = select(dict(banks.items(ROOT, path)), getattr(args, "ids", None))
    if args.action == "source":
        evidence = Evidence(ROOT, path, load(ROOT, path))
        evidence.allow(args.url)
        text, _ = evidence.live.document(args.url)
        with args.out.open("x", encoding="utf-8") as output:
            output.write(text)
    elif args.action == "prepare":
        prepare(ROOT, path, rows, args.author, args.sources)
    elif args.action == "packet":
        make_packet(ROOT, path, rows, args.out)
    elif args.action == "record":
        record(ROOT, path, rows, args.packet)
    else:
        return summary(path, check(ROOT, path, rows))
    return True


if __name__ == "__main__":
    try:
        sys.exit(0 if main() else 1)
    except ERRORS as problem:
        sys.exit(f"Evidence blocked: {problem}")
