"""Draw the CRAT rhythm strips: public/signs/ecg/<question id>.svg and strips.json.

    python3 strips.py --data <folder>     needs numpy, scipy and wfdb

Every strip is 6 seconds of standard ECG paper: 25 mm/s and 10 mm/mV, one small box = 8 units.
REAL strips are cut from open PhysioNet recordings and only cropped, resampled and centered. DRAWN
strips are our own, built from timings in seconds, so every interval on the paper is exact.
<folder>/<database>/<record> holds the .hea and .dat files; they are not kept in the repo.
Licences and database pages are in sources.md. File names never name the rhythm.
"""
import argparse, json, math, os, re
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
SEC, BOX, W, H = 6.0, 8, 1200, 360
FS = 250

# question id: (database, record, start second, label given by the database's own annotators)
REAL = {
    "NRM-021": ("mitdb", "103", 30, "N, normal sinus rhythm"),
    "NRM-022": ("mitdb", "117", 60, "N, sinus rhythm at 50"),
    "NRM-023": ("ptb-xl", "18295_hr", 2, "STACH"),
    "NRM-024": ("ptb-xl", "19081_hr", 2.2, "SARRH"),
    "ATR-001": ("ptb-xl", "10154_hr", 2.7, "AFIB"),
    "ATR-002": ("ptb-xl", "06735_hr", 2, "AFIB"),
    "ATR-006": ("ptb-xl", "16401_hr", 1, "AFLT"),
    "ATR-008": ("ptb-xl", "10752_hr", 1, "AFLT"),
    "ATR-014": ("mitdb", "222", 674.1, "A beats alternating, atrial bigeminy"),
    "ATR-019": ("ptb-xl", "13186_hr", 0.3, "PSVT"),
    "ATR-022": ("mitdb", "230", 1475, "PREX, pre-excitation"),
    "ATR-028": ("ptb-xl", "01773_hr", 1, "AFLT"),
    "ATR-030": ("mitdb", "220", 413, "SVTA, A beats"),
    "ATR-031": ("mitdb", "210", 706, "AFIB"),
    "JAV-012": ("mitdb", "231", 360, "BII, with the blocked P waves marked"),
    "JAV-015": ("ptb-xl", "21533_hr", 2, "3AVB"),
    "VEN-001": ("mitdb", "205", 1327.6, "V, premature ventricular contraction"),
    "VEN-002": ("mitdb", "100", 1516.3, "V"),
    "VEN-003": ("mitdb", "223", 1300, "B, ventricular bigeminy"),
    "VEN-004": ("mitdb", "116", 1549.3, "V V"),
    "VEN-005": ("mitdb", "228", 1770.4, "V, two forms"),
    "VEN-006": ("mitdb", "123", 420.5, "V, interpolated"),
    "VEN-010": ("mitdb", "207", 1680, "IVR"),
    "VEN-017": ("vfdb", "422", 1600, "VFIB"),
    "VEN-018": ("vfdb", "430", 970.4, "VF"),
    "VEN-019": ("vfdb", "430", 1248, "ASYS"),
    "VEN-025": ("mitdb", "208", 1130, "V, one form"),
    "PAC-001": ("ptb-xl", "03990_hr", 1.4, "PACE"),
}

T = np.arange(0, SEC, 1 / FS)
g = lambda c, w, a: a * np.exp(-((T - c) / w) ** 2 / 2)

def p(t, a=0.16, w=0.022):
    """P wave; t is its start, 0.10 s before its end."""
    return g(t + 0.05, w, a)

def narrow(t, a=1.0, tw=0.28, st=0.0):
    """Narrow QRS, 0.08 s from its start t, with a T wave."""
    y = g(t + 0.013, 0.006, -0.1 * a) + g(t + 0.036, 0.010, a) + g(t + 0.064, 0.008, -0.2 * a)
    return y + g(t + 0.30, 0.045, tw)

def wide(t, a=1.3, qt=0.44, shape=0):
    """Ventricular beat, about 0.16 s from its start t, T wave opposite the QRS."""
    if shape == 0:
        y = g(t + 0.065, 0.026, a) + g(t + 0.115, 0.022, a * 0.45)
    else:
        y = g(t + 0.03, 0.012, 0.25 * a) + g(t + 0.09, 0.028, -a)
        a = -a
    return y + g(t + qt * 0.72, 0.062, -0.38 * a)

def spike(t, a=0.9):
    y = np.zeros_like(T); i = int(round(t * FS))
    if 0 <= i < len(T): y[i] = a
    return y

def fib(a=0.07, seed=1):
    """Fibrillating baseline: waves that keep changing size and timing."""
    r = np.random.default_rng(seed); ph = np.cumsum(2 * np.pi * (6.6 + 1.6 * np.interp(T, np.arange(0, 7, .4), r.normal(0, 1, 18))) / FS)
    amp = a * (0.75 + 0.35 * np.interp(T, np.arange(0, 7, .5), r.normal(0, 1, 14)))
    return amp * (np.sin(ph) + 0.35 * np.sin(1.7 * ph + 1))

def saw(rate, a=0.24, t0=0.0):
    ph = ((T - t0) * rate / 60) % 1
    return a * (np.where(ph < 0.3, 1 - ph / 0.15, -1 + (ph - 0.3) / 0.35)) * 0.6

def every(start, step, stop=SEC + .3):
    return [start + i * step for i in range(int((stop - start) / step) + 1)]
S = lambda parts: sum(parts, np.zeros_like(T))
R36 = 0.036  # time from the start of a narrow QRS to its R peak

def drawn():
    D, F = {}, {}
    def put(q, y, **facts): D[q] = np.asarray(y, float); F[q] = facts
    # Normal rhythms
    beats = every(.5, 1.12)
    put("NRM-013", S([p(t - .16) + narrow(t) + g(t + .47, .032, .11) for t in beats]), rr=1.12, arrows=[(beats[2] + .47, "down")])
    beats = every(.36, 1.2); put("NRM-016", S([p(t - .16) + narrow(t) for t in beats]), rr=1.2)
    beats = every(.2, .546); put("NRM-018", S([p(t - .15) + narrow(t, tw=.2) for t in beats]), rr=.546)
    # Atrial rhythms
    r = np.random.default_rng(4); rr = r.uniform(.29, .47, 15); rr *= 5.72 / rr.sum(); beats = .1 + np.concatenate([[0], np.cumsum(rr)])
    put("ATR-003", fib(.06, 3) + S([narrow(t, tw=.12) for t in beats]), qrs=16)
    beats = every(.5, 60 / 42); put("ATR-004", fib(.08, 5) + S([narrow(t) for t in beats]), rr=60 / 42)
    beats = every(.35, .75); put("ATR-010", np.convolve(np.pad(saw(240, .30, .35 + .09), 8, "edge"), np.ones(17) / 17, "valid") + S([narrow(t, .95, .05) for t in beats]), flutter=240, rr=.75)
    t, y = .55, 0
    for (gap, a, w, pr) in [(0, .18, .022, .17), (.80, -.12, .02, .13), (.86, .09, .030, .15), (.76, .18, .022, .17), (.84, .09, .030, .15), (.80, -.12, .02, .13), (.82, .18, .022, .17), (.8, .09, .03, .15)]:
        t += gap; y = y + p(t - pr, a, w) + narrow(t)
    put("ATR-016", y, rate="about 74")
    t, y = .25, 0
    for (gap, a, w, pr) in [(0, .2, .018, .16), (.44, -.14, .018, .12), (.60, .10, .028, .20), (.42, .24, .014, .14), (.56, -.14, .018, .12), (.47, .2, .018, .17), (.62, .10, .028, .20), (.43, .24, .014, .14), (.52, -.14, .018, .12), (.58, .2, .018, .16), (.45, .1, .028, .19), (.55, .24, .014, .14)]:
        t += gap; y = y + p(t - pr, a, w) + narrow(t, .9, .13)
    put("ATR-017", y, rate="about 118")
    aber = lambda t: g(t + .02, .010, .55) + g(t + .055, .013, -.45) + g(t + .10, .018, .75) + g(t + .33, .05, -.22)
    y = S([p(t - .16) + narrow(t) for t in (.4, 1.22, 2.04, 4.0, 4.82, 5.64)]) + p(2.59 - .17, .24, .018) + aber(2.59)
    put("ATR-015", y, early=2.59)
    beats = every(.55, 60 / 58); put("ATR-032", S([p(t - .16, -.17) + narrow(t) for t in beats]), pr=.16, rr=60 / 58)
    y = S([p(t - .16) + narrow(t) for t in (.35, 1.21, 2.07, 3.50, 4.36, 5.22)]) + p(2.38, .22, .018)
    put("ATR-013", y, early_p=2.38)
    # Atrial early beats: a taller, narrower P that starts after the T wave has ended.
    pac = lambda t: p(t - .15, .24, .015) + narrow(t)
    put("ATR-011", S([p(t - .16) + narrow(t) for t in (.35, 1.29, 2.23, 4.13, 5.07)]) + pac(2.89), early=2.89)
    put("ATR-036", S([p(t - .16) + narrow(t) for t in (.25, 1.13, 2.75, 3.63, 5.25)]) + pac(1.77) + pac(4.27), early=[1.77, 4.27])
    # Junctional rhythms and AV block
    beats = every(.4, 60 / 46); put("JAV-001", S([narrow(t) + p(t + .09, -.15, .018) for t in beats]), rr=60 / 46)
    beats = every(.3, 60 / 78); put("JAV-002", S([narrow(t) + p(t + .09, -.15, .018) for t in beats]), rr=60 / 78)
    beats = every(.2, 60 / 122); put("JAV-003", S([narrow(t, 1, .16) + p(t + .085, -.15, .016) for t in beats]), rr=60 / 122)
    y = S([p(t - .16) + narrow(t) for t in (.4, 1.24, 2.08, 4.06, 4.90, 5.74)]) + narrow(2.60) + p(2.69, -.16, .018)
    put("JAV-005", y, early=2.60)
    y = S([p(t - .16) + narrow(t) for t in (.35, 1.2, 2.05)]) + narrow(4.45) + p(5.24) + narrow(5.4)
    put("JAV-006", y, pause=2.4)
    def block(first, pp, prs, tw=.26, q=narrow):
        """A P every pp seconds; prs gives each P's PR, or None when no QRS follows."""
        return S([p(first + i * pp) + (q(first + i * pp + pr, tw=tw) if pr else 0) for i, pr in enumerate(prs)])
    put("JAV-008", block(.06, .74, [.18, .28, .34, None, .18, .28, .34, None, .18]), pp=.74, prs=[.18, .28, .34])
    put("JAV-007", block(.08, .84, [.32] * 8), pp=.84, pr=.32)
    put("JAV-010", block(.14, .72, [.18, .18, .18, None, .18, .18, .18, .18, None]), pp=.72, pr=.18)
    put("JAV-019", block(.1, .92, [.28] * 7), pp=.92, pr=.28)
    put("JAV-021", block(.1, .70, [.20, .30, .35, None, .20, .30, .35, None, .20]), pp=.70, ratio="4:3")
    put("JAV-023", block(.12, .78, [.16, .16, .16, .16, None, .16, .16, .16]), pp=.78, pr=.16)
    put("JAV-016", S([p(t) for t in every(.12, .75)] + [wide(t, 1.2) for t in every(.62, 60 / 32)]), pp=.75, rr=60 / 32)
    put("JAV-026", S([p(t) for t in every(.30, .70)] + [wide(t, 1.1, shape=1) for t in every(.85, 60 / 28)]), pp=.70, rr=60 / 28)
    # Ventricular rhythms
    y = S([p(t - .16) + narrow(t) for t in (.3, 1.12, 1.94, 3.58, 4.40, 5.22)]) + wide(2.24, 1.4)
    put("VEN-007", y, early=2.24)
    y = S([p(t - .16) + narrow(t) for t in (.3, 1.12, 2.76, 3.58, 5.22)]) + wide(1.72, 1.5)
    y = y + p(4.40 - .11) + g(4.42, .012, .12) + g(4.455, .018, 1.15) + g(4.50, .016, -.12) + g(4.70, .055, -.12)
    put("VEN-008", y, pvc=1.72, arrows=[(4.455, "down")])
    put("VEN-009", S([wide(t, 1.2) for t in every(.5, 60 / 36)]), rr=60 / 36)
    vt = lambda t, a=1.25: g(t + .07, .032, a) + g(t + .20, .045, -.55 * a)
    put("VEN-013", S([vt(t) for t in every(-.2, 60 / 176)]), rr=60 / 176)
    # The R-R is 17.5 boxes to a second: 17 beats fall wholly inside the 6 seconds.
    put("VEN-027", S([g(t + .07, .03, -1.2) + g(t + .20, .045, .6) for t in every(.06, .35, 5.7)]), qrs=17)
    beats = every(.25, .75, 1.8); y = S([p(t - .15) + narrow(t) for t in beats])
    put("VEN-011", y + S([vt(t) for t in every(2.30, .36, 3.8)]) + S([p(t - .15) + narrow(t) for t in (4.75, 5.5)]), run=5, rr=.36)
    env = np.sin(np.pi * (T + .55) / 1.9); ph = 2 * np.pi * 3.7 * T
    y = (.22 + .95 * np.abs(env)) * (np.sin(ph) + .22 * np.sin(2 * ph + .6)) + .3 * np.tanh(3 * env)
    put("VEN-015", y, rate=222)
    put("VEN-020", S([p(t, .18) for t in every(.2, .80)]), pp=.8)
    ag = lambda t, a, w: g(t + .11, w, a) + g(t + .24, w * 1.2, a * .4) + g(t + .55, .11, -.25 * a)
    put("VEN-022", ag(.7, .75, .055) + ag(4.6, .55, .07), gap=3.9)
    put("VEN-024", S([g(t + .06, .028, -1.1) + g(t + .18, .04, .6) for t in every(-.2, 60 / 190)]), rr=60 / 190)
    put("VEN-026", .85 * np.sin(2 * np.pi * 280 / 60 * T) + .05 * np.sin(2 * np.pi * T / 5), rate=280)
    # Pacing and artifact
    paced = lambda t: spike(t) + wide(t + .02, 1.2, shape=1)
    put("PAC-002", S([spike(t - .19, .7) + p(t - .17) + narrow(t) for t in every(.5, 60 / 70)]), rr=60 / 70)
    put("PAC-003", S([spike(t - .19, .7) + p(t - .17) + paced(t) for t in every(.5, 60 / 70)]), rr=60 / 70)
    put("PAC-006", S([(spike(t) if i % 3 == 2 else paced(t)) for i, t in enumerate(every(.3, 60 / 70))]), rr=60 / 70)
    put("PAC-007", S([paced(t) for t in (.3, 1.3, 2.3, 4.3, 5.3)]), pause=2.0)
    beats = every(.3, 60 / 74); y = S([p(t - .16) + narrow(t) for t in beats])
    put("PAC-008", y + S([spike(beats[i] + .12) for i in (1, 3, 4, 6)]), spike_after=.12)
    beats = every(.352, .82); put("PAC-010", S([p(t - .16) + narrow(t) for t in beats]) + S([spike(beats[i] + .012, 1.5) for i in (2, 4, 5)]), rr=.82)
    put("PAC-012", S([paced(t) for t in every(.25, .75, 5.6)]), qrs=8)
    sinus = lambda rr, t0=.4: S([p(t - .16) + narrow(t) for t in every(t0, rr)])
    put("PAC-019", sinus(.84) + .055 * np.sin(2 * np.pi * 60 * T), hz=60)
    put("PAC-020", sinus(.80) + .55 * np.sin(2 * np.pi * T / 4.2 + .6), rr=.8)
    r = np.random.default_rng(8); n = np.convolve(r.normal(0, 1, len(T)), [.25, .5, .25], "same")
    put("PAC-021", sinus(.86) + n * .085 * (1 + .6 * np.sin(2 * np.pi * T / 1.7)) + .05 * np.sin(2 * np.pi * 5 * T), rr=.86)
    env = np.clip(np.minimum((T - 1.75) / .15, (4.35 - T) / .15), 0, 1)
    ph = np.cumsum(2 * np.pi * (4.6 + .9 * np.sin(2 * np.pi * T / 1.3)) / FS); art = env * (.40 * np.sin(ph) + .13 * np.sin(2.3 * ph))
    put("PAC-022", sinus(.78, .32) + art, rr=.78)
    y = sinus(.80); bad = np.zeros_like(T)
    for a, b, s in ((1.55, 1.85, 1), (1.85, 2.3, 2), (3.35, 3.6, 3), (3.6, 4.0, 4)):
        m = (T >= a) & (T < b)
        if s % 2: bad[m] = np.random.default_rng(s).choice([-1.2, 1.3, .6, -.7, 0], m.sum()) * (np.random.default_rng(s + 9).random(m.sum()) < .35); y[m] = bad[m]
        else: y[m] = 0
    put("PAC-023", y, gaps=2)
    return D, F

def real(data):
    import wfdb
    from scipy.signal import resample_poly
    out = {}
    for q, (db, rec, t0, _) in REAL.items():
        path = os.path.join(data, db, rec); h = wfdb.rdheader(path); fs = int(round(h.fs)); s = int(round(t0 * fs))
        r = wfdb.rdrecord(path, sampfrom=s, sampto=min(h.sig_len, s + int(SEC * fs) + fs))
        ch = next((i for i, n in enumerate(r.sig_name) if n.upper() in ("II", "MLII")), 0)
        y = np.nan_to_num(r.p_signal[:, ch])
        if q == "PAC-001":  # keep the spikes: a resampling filter would smear them
            z = y[: 2 * (len(y) // 2)].reshape(-1, 2); y = z[np.arange(len(z)), np.abs(z - np.median(y)).argmax(1)]; fs = FS
        y = resample_poly(y, FS, fs, padtype="line")[:len(T)]
        assert len(y) == len(T), (q, "recording too short", len(y))
        out[q] = (y - np.median(y), r.sig_name[ch])
    return out

def svg(q, y, arrows=()):
    step = BOX * 10  # units per mV
    top, bottom = float(y.max()), float(y.min())
    if (top - bottom) * step > H - 8: print("TOO TALL", q, round(top - bottom, 2))
    base = H * 0.60
    base = min(max(base, top * step + 6), H + bottom * step - 6)
    # Snap the baseline to a small box, so amplitudes can be read off the grid.
    small = "".join(f"M{x} 0V{H}" for x in range(0, W + 1, BOX) if x % 40) + "".join(f"M0 {v}H{W}" for v in range(0, H + 1, BOX) if v % 40)
    big = "".join(f"M{x} 0V{H}" for x in range(0, W + 1, 40)) + "".join(f"M0 {v}H{W}" for v in range(0, H + 1, 40))
    pts = [(round(t * 25 * BOX, 1), round(base - v * step, 1)) for t, v in zip(T, y)]
    keep = [pts[0]]
    for i in range(1, len(pts) - 1):
        (x0, y0), (x1, y1), (x2, y2) = keep[-1], pts[i], pts[i + 1]
        if abs(y0 + (y2 - y0) * (x1 - x0) / (x2 - x0) - y1) > 0.25 or x1 - x0 > 12: keep.append((x1, y1))
    keep.append(pts[-1])
    trace = "M" + " ".join(f"{x:g} {v:g}" for x, v in keep)
    marks = ""
    for t, way in arrows:
        x = round(t * 200); v = base - float(np.interp(t, T, y)) * step; s = 1 if way == "up" else -1
        marks += f'<path d="M{x} {v + s * 14:.0f}l-11 {s * 20}h22zM{x} {v + s * 30:.0f}v{s * 36}" fill="#1d4ed8" stroke="#1d4ed8" stroke-width="6"/>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}"><rect width="{W}" height="{H}" fill="#fffafa"/>'
            f'<path d="{small}" stroke="#f9dcdc" stroke-width="1"/><path d="{big}" stroke="#eea9a9" stroke-width="1.6"/>'
            f'<path d="{trace}" fill="none" stroke="#111827" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>{marks}</svg>\n')

if __name__ == "__main__":
    a = argparse.ArgumentParser(); a.add_argument("--data", required=True); a.add_argument("--out", default=os.path.join(ROOT, "public", "signs", "ecg"))
    o = a.parse_args(); os.makedirs(o.out, exist_ok=True)
    D, F = drawn(); R = real(o.data); assert not set(D) & set(R)
    man = {}
    for q in sorted({**D, **R}):
        name = "crat-" + q.lower(); y = D[q] if q in D else R[q][0]; facts = dict(F.get(q, {})); arrows = facts.pop("arrows", ())
        open(os.path.join(o.out, name + ".svg"), "w").write(svg(q, y, arrows))
        man["CRAT-" + q] = {"file": f"ecg/{name}", "kind": "drawn", "timing": {k: round(v, 4) if isinstance(v, float) else v for k, v in facts.items()}} if q in D else \
            {"file": f"ecg/{name}", "kind": "recording", "database": REAL[q][0], "record": REAL[q][1], "start": REAL[q][2], "lead": R[q][1], "label": REAL[q][3]}
    json.dump(man, open(os.path.join(HERE, "strips.json"), "w"), indent=1); print(len(D), "drawn,", len(R), "recorded")
