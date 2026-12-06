"""FNP bank in four parts of 50 (one test's worth each), by topic group in topics.json.

    python3 -I tools/next100/fnp/parts.py check <group> [--facts]   check parts/g<group>.py
    python3 -I tools/next100/fnp/parts.py merge                     write facts.py and q_*.py

parts/g<n>.py defines FACTS (ids F<n>01 to F<n>99), TOPICS {fact id: topic} and
Q = {"HIS": [(stem, key, [3 wrong], explanation, "F101 source tag"), ...], ...}.
merge interleaves the groups, so every test mixes all body systems.
"""
import importlib.util, json, os, re, statistics, sys

D = os.path.dirname(os.path.abspath(__file__))
spec = json.load(open(os.path.join(D, "spec.json")))
plan = json.load(open(os.path.join(D, "topics.json")))
SEG = {c["segment"]: c["perTest"] for c in spec["categories"]}


def load(g):
    s = importlib.util.spec_from_file_location(f"g{g}", os.path.join(D, "parts", f"g{g}.py"))
    m = importlib.util.module_from_spec(s)
    s.loader.exec_module(m)
    return m


def check(g, facts_only):
    m, e = load(g), []
    topics = {t["name"]: t for t in plan["topics"] if t["group"] == g}
    ids, per = {}, {s: 0 for s in SEG}
    for f in m.FACTS:
        if len(f) != 5 or not re.fullmatch(rf"F{g}\d\d", f[0]) or f[0] in ids or f[1] not in SEG:
            e.append(f"bad fact row {f[:2]}")
            continue
        ids[f[0]] = f
        per[f[1]] += 1
        if m.TOPICS.get(f[0]) not in topics:
            e.append(f"{f[0]}: topic {m.TOPICS.get(f[0])!r} not in this group's plan")
    e += [f"segment {s}: {per[s]} facts, want at least {n}" for s, n in SEG.items() if per[s] < n]
    for n, t in topics.items():
        k = sum(1 for f in ids if m.TOPICS.get(f) == n)
        if k < t["target"]:
            e.append(f"topic '{n}': {k} facts, want at least {t['target']}")
    if not facts_only:
        rows = [(s, q) for s in SEG for q in m.Q.get(s, [])]
        e += [f"segment {s}: {len(m.Q.get(s, []))} questions, want {n}" for s, n in SEG.items() if len(m.Q.get(s, [])) != n]
        used = {}
        for s, q in rows:
            fid = q[4].split()[0]
            if fid not in ids:
                e.append(f"no fact {fid}: {q[0][:50]}")
                continue
            if ids[fid][1] != s:
                e.append(f"{fid} is a {ids[fid][1]} fact used in {s}")
            if fid in used:
                e.append(f"{fid} used twice (one question per fact)")
            used[fid] = m.TOPICS[fid]
            if len({q[1], *q[2]}) != 4:
                e.append(f"options not distinct: {q[0][:50]}")
        for n, t in topics.items():
            k = list(used.values()).count(n)
            if k != t["target"]:
                e.append(f"topic '{n}': {k} questions, want {t['target']}")
        words = [len(q[0].split()) for _, q in rows]
        case = sum(1 for _, q in rows if re.search(r"\d+-(year|month|week|day)-old|\bpatient\b|\bparent\b|\bwoman\b|\bman\b|\bchild\b", q[0]) and re.search(r"[.!;:]\s+\S|-old", q[0]))
        ages = [int(a) for _, q in rows for a in re.findall(r"(\d+)-year-old", q[0])]
        rank = [0, 0, 0, 0]
        for _, q in rows:
            rank[sum(len(w) > len(q[1]) for w in q[2])] += 1
        print(f"median stem {statistics.median(words)} words; cases {case}/50; aged 65+ {sum(a >= 65 for a in ages)}; key length rank (longest first) {rank}")
        if not 15 <= statistics.median(words) <= 20:
            e.append("median stem must be 15 to 20 words")
        if case < 32:
            e.append("want at least 32 case stems")
        if max(rank) > 17 or min(rank) < 8:
            e.append("key length rank: each place 8 to 17 of 50")
    print("\n".join(["FAIL"] + e) if e else f"PASS g{g}: {len(ids)} facts")
    return not e


def merge():
    ms = [load(g) for g in (1, 2, 3, 4)]
    with open(os.path.join(D, "facts.py"), "w") as f:
        f.write("# FNP fact sheet, merged by parts.py. Sources: sources.md. Topic plan: topics.json.\nFACTS = [\n")
        f.writelines(f"    {x!r},\n" for m in ms for x in m.FACTS)
        f.write("]\nTOPICS = {\n")
        f.writelines(f"    {k!r}: {v!r},\n" for m in ms for k, v in m.TOPICS.items())
        f.write("}\n")
    for s in SEG:
        rows = [q for tup in zip(*(m.Q[s] for m in ms)) for q in tup]
        with open(os.path.join(D, f"q_{s.lower()}.py"), "w") as f:
            f.write("Q = [\n")
            f.writelines(f"    {tuple(q)!r},\n" for q in rows)
            f.write("]\n")


if sys.argv[1] == "merge":
    merge()
else:
    sys.exit(0 if check(int(sys.argv[2]), "--facts" in sys.argv) else 1)
