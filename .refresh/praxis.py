"""Temporary: record SYS-032. Not for main."""
import os, shutil, subprocess
out = ".refresh/out8"; os.makedirs(out, exist_ok=True)
bank = "data/school-psychologist-5403-questions.json"
for args in (["record", bank, "--ids", "PRAXIS5403-SYS-032", "--packet", ".refresh/reviewed/sys032.packet.json"], ["verify", bank]):
    r = subprocess.run(["python3", "-I", "tools/evidence/verify.py", *args], capture_output=True, text=True)
    print("RUN", args[0], r.returncode, (r.stdout + r.stderr)[-1500:], flush=True)
shutil.copy("audits/evidence/school-psychologist-5403-questions.json", out)
