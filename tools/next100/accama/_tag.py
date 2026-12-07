"""Source tag for a question: the fact id, then that fact's source from facts.py."""
import importlib.util as _u
import os as _os
_p = _os.path.join(_os.path.dirname(_os.path.realpath(__file__)), "facts.py")
_s = _u.spec_from_file_location("_facts", _p)
_m = _u.module_from_spec(_s)
_s.loader.exec_module(_m)
_T = {f[0]: f[4] for f in _m.FACTS}


def T(fid):
    return f"{fid} {_T[fid]}"
