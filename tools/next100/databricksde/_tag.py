"""Source tags for the q files: the fact id, then that fact's own source line."""
import importlib.util
import os

_here = os.path.dirname(os.path.realpath(__file__))
_spec = importlib.util.spec_from_file_location("databricksde_facts", os.path.join(_here, "facts.py"))
_mod = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_mod)
_SRC = {f[0]: f[4] for f in _mod.FACTS}


def T(fid):
    return f"{fid} {_SRC[fid]}"
