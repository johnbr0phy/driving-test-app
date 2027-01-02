"""Temporary: what GitHub's runners see from sites that failed the evidence check."""
import http.client, json, socket, sys, time
from pathlib import Path
from urllib.parse import urlsplit
AGENT = {"User-Agent": "Tigertest source verification/1.0"}

def get(url, timeout=40):
    p = urlsplit(url); t = time.monotonic(); stage = "connect"
    try:
        c = http.client.HTTPSConnection(p.hostname, timeout=timeout)
        c.connect(); t1 = time.monotonic() - t; stage = "response"
        c.request("GET", p.path + ("?" + p.query if p.query else ""), headers=AGENT)
        r = c.getresponse(); stage = "body"; n = len(r.read()); c.close()
        return r.status, dict(r.getheaders()), f"connect {t1:.2f}s total {time.monotonic()-t:.2f}s {n} bytes"
    except Exception as e:
        return None, {}, f"{type(e).__name__} {e} at {stage} after {time.monotonic()-t:.1f}s"

if sys.argv[1] == "hosts":
    for u in ["https://www.oklegislature.gov/OK_Statutes/CompleteTitles/os16.pdf",
              "https://secure.sos.state.or.us/oard/viewCompDocument.action?compDocRsn=1658",
              "https://sos.oregon.gov/archives/administrative-rules/Pages/default.aspx",
              "https://www.oregon.gov/rea/Pages/laws-rules.aspx",
              "https://oksenate.gov/", "https://www.okhouse.gov/",
              "https://ohioline.osu.edu/factsheet/fabe-520"]:
        s, h, note = get(u)
        try: ip = socket.gethostbyname(urlsplit(u).hostname)
        except OSError as e: ip = e
        print(u, ip, "->", s, note, {k: v for k, v in h.items() if k.lower() in ("server", "location", "retry-after", "content-type", "cf-mitigated")}, flush=True)
else:
    limited = 0; t0 = time.monotonic()
    for i, u in enumerate(json.loads(Path(__file__).with_name("urls.json").read_text())["ohio"], 1):
        s, h, note = get(u); waited = 0
        for wait in (2, 5, 10, 20, 40):
            if s != 429: break
            limited += 1
            print(f"{i} t={time.monotonic()-t0:.1f}s 429 {h if limited < 3 else h.get('Retry-After')}", flush=True)
            time.sleep(wait); waited += wait; s, h, note = get(u)
        if s != 200 or waited or i % 15 == 1:
            print(f"{i} t={time.monotonic()-t0:.1f}s {s} waited {waited}s {note}", flush=True)
        if limited > 25: break
