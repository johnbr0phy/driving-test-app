"""Temporary: record NCLE-INS-007. Not for main."""
import os, shutil, subprocess
out = ".refresh/o21"; os.makedirs(out, exist_ok=True)
bank = "data/ncle-questions.json"
r = subprocess.run(["python3", "-I", "tools/evidence/verify.py", "record", bank, "--ids", "NCLE-INS-007", "--packet", ".refresh/reviewed/ncle.packet.json"], capture_output=True, text=True)
print("RUN", r.returncode, (r.stdout + r.stderr)[-400:], flush=True)
shutil.copy("audits/evidence/ncle-questions.json", out)
