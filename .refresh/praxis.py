"""Temporary: SYS-032 packet after rewording. Not for main."""
import os, subprocess
out = ".refresh/out7"; os.makedirs(out, exist_ok=True)
r = subprocess.run(["python3", "-I", "tools/evidence/verify.py", "packet", "data/school-psychologist-5403-questions.json",
                    "--ids", "PRAXIS5403-SYS-032", "--out", f"{out}/sys032.packet.json"], capture_output=True, text=True)
print("PACKET", r.returncode, (r.stdout + r.stderr)[-800:], flush=True)
