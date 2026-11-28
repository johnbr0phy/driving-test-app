"""Compatibility entry point for the current real-estate source builder.

The 2026 handoff and re_state_patches.json are historical provenance. Current
editable national and state sources live in tools/realestate; an optional legacy
handoff argument is ignored so an old command cannot overwrite reviewed wording.
"""
import runpy
import sys
from pathlib import Path

if __name__ == "__main__":
    sys.argv = [sys.argv[0]] + (["--check"] if "--check" in sys.argv[1:] else [])
    runpy.run_path(str(Path(__file__).resolve().parent / "realestate" / "build.py"), run_name="__main__")
