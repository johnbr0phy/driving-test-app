"""Temporary: NCLE packet with view counter dropped. Not for main."""
import os, subprocess, sys
sys.path.insert(0, "tools/evidence")
import passages
out = ".refresh/o20"; os.makedirs(out, exist_ok=True)
url = "https://eyewiki.org/Slit_Lamp_Examination"
for n in range(2):
    print("HASH", passages.Sources().document(url)[1], flush=True)
open(f"{out}/eyewiki.txt", "w").write(url + "\n\n" + passages.Sources().document(url)[0])
r = subprocess.run(["python3", "-I", "tools/evidence/verify.py", "packet", "data/ncle-questions.json",
                    "--ids", "NCLE-INS-007", "--out", f"{out}/ncle.packet.json"], capture_output=True, text=True)
print("PACKET", r.returncode, (r.stdout + r.stderr)[-300:], flush=True)
