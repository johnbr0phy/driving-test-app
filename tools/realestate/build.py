"""Build national and state real-estate banks from checked-in editable sources.

Run: python3 -I tools/realestate/build.py [--check]
This is the real estate entry point of the shared state family builder,
tools/statefamily/build.py (same as: python3 -I tools/statefamily/build.py realestate).
State entries inherit national wording unless they explicitly override a field.
An override keeps jurisdiction-specific rules and the existing answer order.
"""
import runpy
from pathlib import Path

_builder = runpy.run_path(str(Path(__file__).resolve().parent.parent / "statefamily" / "build.py"))
resolve_entry = _builder["resolve_entry"]


if __name__ == "__main__":
    _builder["main"](families=["realestate"])
