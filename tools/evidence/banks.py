"""Inventory stored practice items and their review context, including translations.

The identity is (bank path, question ID). State copies and translations must
each pass review. Read the JSON, never run the app or a bank's build scripts.
"""
from __future__ import annotations

import hashlib
import json
import re
import subprocess
from functools import lru_cache
from pathlib import Path


def discover(root: Path) -> list[str]:
    """Return one path per file. Include incomplete new banks so they fail closed."""
    files = []
    for pattern in ("*.json", "v2/*/*.json", "v2-study/*.json", "quizzes/*.json"):
        for file in (root / "data").glob(pattern):
            path = file.relative_to(root).as_posix()
            if path in {"data/questions_proof.json", "data/dmvStateSources.json"}:
                continue
            if path == "data/v2/basics/gcse.json" and _read(root, path, None).strip() == b"[]":
                continue  # reserved library, currently no lessons
            files.append(path)
    return sorted(files)


def _read(root: Path, path: str, ref: str | None) -> bytes:
    if ".." in Path(path).parts or Path(path).is_absolute():
        raise ValueError(f"Invalid input path {path}")
    if ref is not None:
        return subprocess.check_output(["git", "cat-file", "blob", f"{ref}:{path}"], cwd=root)
    file = root / path
    if not file.resolve().is_relative_to(root.resolve()):
        raise ValueError(f"Input outside checkout: {path}")
    return file.read_bytes()


def _unique_fields(pairs):
    # Study overlays use IDs as object keys. Duplicate fields would silently
    # discard an item before the per-bank duplicate-ID check.
    fields = dict(pairs)
    if len(fields) != len(pairs):
        raise ValueError("Repeated question ID or JSON field")
    return fields


@lru_cache(maxsize=2)
def _signs(source: bytes) -> tuple[dict, dict]:
    # Both maps in signImages.ts are JSON string pairs, comments and trailing commas.
    # Reject a changed representation, rather than ignoring a new set of assets.
    def mapping(name):
        match = re.search(rf"export const {name}:[^=]*=\s*\{{(.*?)^\}};", source.decode(), re.S | re.M)
        if not match:
            raise ValueError(f"Cannot read {name} in lib/signImages.ts")
        pairs = re.sub(r"^\s*//.*$", "", match[1], flags=re.M)
        return json.loads("{" + pairs.rstrip().removesuffix(",") + "}")
    return mapping("SIGN_BY_QUESTION_ID"), mapping("SIGN_DESCRIPTIONS")


def _v2(root, folder, ref):
    # Stimuli can live in a different file from the question. Always resolve
    # siblings from the same revision, even after a file split or rename.
    if ref is None:
        paths = sorted(p.relative_to(root).as_posix() for p in (root / folder).glob("*.json"))
    else:
        output = subprocess.check_output(["git", "ls-tree", "--name-only", ref, "--", folder + "/"],
                                         cwd=root, text=True)
        paths = [p for p in output.splitlines() if p.endswith(".json")]
    stimuli = {}
    rows = {}
    for path in paths:
        doc = json.loads(_read(root, path, ref), object_pairs_hook=_unique_fields)
        if isinstance(doc, dict):
            for stimulus in doc.get("stimuli", []):
                if stimulus["id"] in stimuli:
                    raise ValueError(f"Duplicate stimulus {stimulus['id']} in {folder}")
                stimuli[stimulus["id"]] = stimulus
            doc = doc["questions"]
        for q in doc:
            if q["id"] in rows:
                raise ValueError(f"Duplicate question {q['id']} in {folder}")
            rows[q["id"]] = path, q
    for _, q in rows.values():
        if q.get("stimulusId"):
            q["_stimulus"] = stimuli[q["stimulusId"]]
    return rows


def _rows(root, path, ref):
    folder = Path(path).parent.as_posix()
    if folder.startswith("data/v2/") and folder != "data/v2/basics":
        for qid, (file, q) in _v2(root, folder, ref).items():
            if file == path:
                yield qid, q
        return

    doc = json.loads(_read(root, path, ref), object_pairs_hook=_unique_fields)
    if folder == "data/v2-study":
        # Study translations displayed below the original omit the format and key.
        exam = Path(path).name.split(".")[0]
        base = _v2(root, f"data/v2/{exam}", ref)
        for qid, overlay in doc.items():
            if not isinstance(overlay, dict) or not overlay:
                raise ValueError(f"Invalid study translation {qid}")
            _, q = base[qid]
            yield qid, {**q, "_studyTranslation": overlay}
    elif folder == "data/v2/basics":
        for lesson in doc:
            questions = lesson.pop("questions")
            for i, q in enumerate(questions, 1):
                yield f"{lesson['id']}-{i}", {**q, "_lesson": lesson}
    elif folder == "data/quizzes":
        for i, q in enumerate(doc["questions"], 1):
            yield str(i), q
    elif folder == "data":
        sign_map = "lib/signImages.ts"
        present = (root / sign_map).is_file() if ref is None else subprocess.check_output(
            ["git", "ls-tree", "--name-only", ref, "--", sign_map], cwd=root)
        signs, descriptions = _signs(_read(root, sign_map, ref)) if present else ({}, {})
        for q in doc:
            qid = q["questionId"]
            sign = signs.get(qid)
            if sign:
                file = sign if re.search(r"\.(png|jpe?g|webp)$", sign) else f"{sign}.svg"
                q["_sign"] = {"src": f"/signs/{file}", "alt": descriptions.get(sign, "")}
            yield qid, q
    else:
        raise ValueError(f"Unknown bank {path}")


def items(root: Path, path: str, ref: str | None = None) -> list[tuple[str, dict]]:
    """Read a complete bank or fail before returning any partial results."""
    if ref is not None and (not ref or ref.startswith("-")):
        raise ValueError("Invalid git ref")
    rows = {}
    try:
        for qid, q in _rows(root, path, ref):
            if not isinstance(qid, str) or not qid.strip() or qid in rows:
                raise ValueError(f"{path}: invalid or repeated ID {qid!r}")
            for figure in (q.get("_sign"), q.get("figure"), q.get("_stimulus", {}).get("figure")):
                if figure:
                    src = figure["src"]
                    if not src.startswith(("/signs/", "/figures/")):
                        raise ValueError(f"Unexpected figure source {src!r}")
                    figure["sha256"] = hashlib.sha256(_read(root, "public" + src, ref)).hexdigest()
            rows[qid] = q
    except (AttributeError, KeyError, TypeError, OSError, subprocess.CalledProcessError, json.JSONDecodeError) as e:
        raise ValueError(f"Cannot read {path}: {e}") from e
    if not rows:
        raise ValueError(f"Empty or unknown bank {path}")
    return list(rows.items())
