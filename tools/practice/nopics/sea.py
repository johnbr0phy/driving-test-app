"""Draw the sea mark, boat light, day shape, flag and chart pictures of the Norwegian boating
licence exam (nobat) into public/signs/no/.

Usage, from the repo root: python3 -I tools/practice/nopics/sea.py

Original drawings, 200 x 200. Sources, opened for every picture (listed one by one in sea.json):
Kystverket's overview "Sjømerker" and its guideline for navigation marks, Kartverket's chart
symbols (INT 1), Sjøveisreglene on Lovdata and Sjøfartsdirektoratet's picture of the diver flag.
Band heights are measured on the official pictures, never equal thirds.
"""
import math
import os

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "public", "signs", "no")
BLACK, WHITE, YELLOW, RED, BLUE = "#1C1C1C", "#FFFFFF", "#F5D033", "#D3202E", "#2F66B5"
LINE, WATER = "#1C1C1C", "#9AA3AB"
TILE, NIGHT = "#F5F8FA", "#0B1526"
L_RED, L_GREEN, L_YELLOW = "#FF3B30", "#21D07A", "#FFC400"
SEA, LAND, CONTOUR, MAGENTA = "#E4F1F8", "#FDEBBE", "#009FD6", "#C7287E"
FONT = 'font-family="Arial, Helvetica, sans-serif"'


def svg(body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">{body}</svg>\n'


def n(v):
    return f"{round(v, 2):g}"


def poly(points, fill, extra=""):
    return f'<polygon points="{" ".join(f"{n(x)},{n(y)}" for x, y in points)}" fill="{fill}"{extra}/>'


def tile(inner, ground=TILE):
    return f'<rect width="200" height="200" rx="10" fill="{ground}"/>{inner}'


def text(x, y, size, s, fill=BLACK, weight="bold", style="normal", anchor="middle"):
    return (f'<text x="{x}" y="{y}" {FONT} font-size="{size}" font-weight="{weight}" font-style="{style}" '
            f'text-anchor="{anchor}" fill="{fill}">{s}</text>')


# ---------- sea marks by day ----------

OUTLINE = f' stroke="{LINE}" stroke-width="2" stroke-linejoin="round"'


def waterline(y, left, right):
    return (f'<path d="M{n(left - 26)} {n(y)} H{n(left - 2)} M{n(right + 2)} {n(y)} H{n(right + 26)}" '
            f'stroke="{WATER}" stroke-width="2" stroke-linecap="round"/>')


def buoy(bands, base, light=None, top=24, hidden=0, topmark=""):
    """Pillar buoy with the overview's outline. bands = (colour, per cent of tower height) from the top.

    The tower is 116 high, 22 wide at the top and 41 at the foot, on a base 111 wide with a domed top.
    hidden cuts that many units off the top of the tower (the special mark's is shorter).
    """
    assert sum(p for _, p in bands) == 100
    foot = top + 116
    half = lambda y: 11 + (y - top) * 9.5 / 116
    start = top + hidden
    y, body = start, ""
    for colour, pct in bands:
        y2 = y + (foot - start) * pct / 100
        body += poly([(100 - half(y), y), (100 + half(y), y), (100 + half(y2), y2), (100 - half(y2), y2)], colour)
        y = y2
    # One outline round the tower, open at the foot (and under a topmark), so no line eats into a band.
    body += (f'<path d="M{n(100 - half(foot))} {n(foot)} L{n(100 - half(start))} {n(start)} {"M" if hidden else "L"}{n(100 + half(start))} {n(start)} '
             f'L{n(100 + half(foot))} {n(foot)}" fill="none"{OUTLINE}/>')
    b = foot + 34
    float_ = (f'<path d="M44.500 {n(b)} V{n(foot + 9)} Q62 {n(foot + 1)} 79.500 {n(foot)} H120.500 Q138 {n(foot + 1)} 155.500 {n(foot + 9)} V{n(b)} Z" '
              f'fill="{base}"{OUTLINE}/>')
    rays = ""
    if light:
        r = top + 9
        rays = (f'<path d="M83 {r - 3} L50 {r - 14} M83 {r + 3} L50 {r + 14} M117 {r - 3} L150 {r - 14} M117 {r + 3} L150 {r + 14}" '
                f'stroke="{light}" stroke-width="4" stroke-linecap="round"/>')
    return tile(waterline(b - 8, 44.5, 155.5) + rays + float_ + body + topmark)


def striped(centre, side, edge, topmark):
    """Pillar with vertical stripes, after figures 4 and 6 in Kystverket's guideline.

    Half widths of centre stripe, side stripes and whole pillar are measured at the tower's top,
    at its shoulder, at the foot of the tower and on the base.
    """
    k = 0.19
    # (y, centre, side, whole) in the figure's own pixels, from the tower's top
    rows = [(0, 8, 33, 41), (452, 32, 78, 88), (535, 37, 82, 92), (588, 76, 216, 240), (680, 76, 216, 240)]
    y0 = 48
    out = ""
    for i, colour in ((3, edge), (2, side), (1, centre)):
        pts = [(100 - r[i] * k, y0 + r[0] * k) for r in rows] + [(100 + r[i] * k, y0 + r[0] * k) for r in reversed(rows)]
        out += poly(pts, colour)
    outline = [(100 - r[3] * k, y0 + r[0] * k) for r in rows] + [(100 + r[3] * k, y0 + r[0] * k) for r in reversed(rows)]
    b = y0 + 680 * k
    return f'<g transform="translate(-6 -8) scale(1.060)">{waterline(b - 6, 54.4, 145.6)}{out}{poly(outline, "none", OUTLINE)}{topmark}</g>'


def x_cross(cy):
    """Diagonal cross as on the overview: 80 wide and 71 high, arms 9 wide."""
    arms = "".join(f'<rect x="-49.500" y="-4.500" width="99" height="9" transform="translate(100 {cy}) rotate({a})"{{}}/>' for a in (41, -41))
    outline = f' fill="{YELLOW}" stroke="{LINE}" stroke-width="4" stroke-linejoin="round"'
    inner = f' fill="{YELLOW}"'
    return arms.replace("{}", outline) + arms.replace("{}", inner)


PLUS = f'<path d="M96.200 16 H103.800 V26.200 H114 V33.800 H103.800 V44 H96.200 V33.800 H86 V26.200 H96.200 Z" fill="{YELLOW}"{OUTLINE}/>'

ISOLATED = [(BLACK, 23), (RED, 24), (BLACK, 26), (RED, 27)]


# ---------- lights at night ----------

def night(lights):
    """Lights only, with no hull, so the picture shows what a lookout sees."""
    return tile("".join(f'<circle cx="{x}" cy="{y}" r="19" fill="{c}" opacity=".22"/><circle cx="{x}" cy="{y}" r="11" fill="{c}"/>'
                        for x, y, c in lights), NIGHT)


def strip(flashes):
    """Time strip: white is light, black is darkness. flashes = (start, width) in units from the left end."""
    return tile('<rect x="8" y="70" width="184" height="60" fill="#000000" stroke="#8794A6" stroke-width="3"/>'
                + "".join(f'<rect x="{n(9.5 + x)}" y="76" width="{n(w)}" height="48" fill="{WHITE}"/>' for x, w in flashes), NIGHT)


# ---------- chart ----------

def light_symbol(x, y, r=17):
    """Light star with its centre dot and magenta flare, in the proportions of INT 1 P 1.3, Norwegian column."""
    star = [(x + k * math.sin(i * math.pi / 5), y - k * math.cos(i * math.pi / 5)) for i in range(10) for k in (r if i % 2 == 0 else r * 0.44,)]
    tx, ty = x + 0.1 * r, y - 0.1 * r                       # point of the flare, touching the dot
    cx, cy, rr = x + 2.35 * r, y - 2.9 * r, 0.95 * r        # its round end
    vx, vy = 0.775, 0.63                                    # across the flare
    mx, my, w = (tx + cx) / 2, (ty + cy) / 2, 0.98 * rr
    flare = (f'<path d="M{n(tx)} {n(ty)} Q{n(mx - w * vx)} {n(my - w * vy)} {n(cx - rr * vx)} {n(cy - rr * vy)} A{n(rr)} {n(rr)} 0 0 1 {n(cx + rr * vx)} {n(cy + rr * vy)} '
             f'Q{n(mx + w * vx)} {n(my + w * vy)} {n(tx)} {n(ty)} Z" fill="{MAGENTA}"/>')
    return (poly(star, WHITE, f' stroke="{BLACK}" stroke-width="3" stroke-linejoin="miter"') + flare
            + f'<circle cx="{n(x)}" cy="{n(y)}" r="3" fill="{BLACK}"/>')


def chart_light(*lines):
    """Star with its flare and the printed light description under it."""
    out = light_symbol(82, 70 if len(lines) > 1 else 84)
    for i, s in enumerate(lines):
        out += text(100, (128 if len(lines) > 1 else 144) + i * 47, 42, s)
    return tile(out, SEA)


def beacon(x, y):
    """Chart symbol for a fixed beacon: a ring with four points."""
    pts = [(x, y - 16), (x + 6, y - 6), (x + 16, y), (x + 6, y + 6), (x, y + 16), (x - 6, y + 6), (x - 16, y), (x - 6, y - 6)]
    return poly(pts, BLACK) + f'<circle cx="{x}" cy="{y}" r="6" fill="{WHITE}" stroke="{BLACK}" stroke-width="2.500"/>'


CHART_WATER = (f'<rect width="200" height="200" rx="10" fill="{WHITE}"/>'
               f'<path d="M10 0 H158 Q176 50 164 100 T150 200 H10 Q0 200 0 190 V10 Q0 0 10 0 Z" fill="{SEA}"/>'
               f'<path d="M158 0 Q176 50 164 100 T150 200" fill="none" stroke="{CONTOUR}" stroke-width="3"/>')
ROCK = '<path d="M82 58 V142 M40 100 H124" stroke="#1C1C1C" stroke-width="11"/>'



def contour_value(x, y, s):
    """Depth of a contour, printed along the line in a gap."""
    return f'<g transform="translate({x} {y}) rotate(-90)">{text(0, 8, 23, s, CONTOUR, "normal")}</g>'


PICTURES = {
    # Sea marks by day
    "port-mark": buoy([(RED, 100)], RED, RED),
    "north-mark": buoy([(BLACK, 97), (YELLOW, 3)], YELLOW),
    "east-mark": buoy([(BLACK, 49), (YELLOW, 45), (BLACK, 6)], BLACK, YELLOW),
    "west-mark": buoy([(YELLOW, 48), (BLACK, 49), (YELLOW, 3)], YELLOW, YELLOW),
    "isolated-danger-mark": buoy(ISOLATED, BLACK, YELLOW),
    "isolated-danger-mark-no-light": buoy(ISOLATED, BLACK),
    "special-mark": buoy([(YELLOW, 100)], YELLOW, top=34, hidden=30, topmark=poly([(100, 50), (86.5, 64.5), (113.5, 64.5)], YELLOW) + x_cross(46)),
    "safe-water-mark": tile(striped(WHITE, RED, WHITE, f'<circle cx="100" cy="33" r="9.500" fill="{RED}"{OUTLINE}/>')),
    "new-wreck-mark": tile(striped(YELLOW, BLUE, YELLOW, PLUS)),
    # Proportions of the stake, its cone and the pointer are measured on Kystverket's pictures.
    "cone-topmark-silhouette": tile(
        waterline(172, 92, 108) + poly([(100, 18), (111.5, 37), (88.5, 37)], BLACK) + f'<rect x="91.500" y="42" width="17" height="134" rx="2" fill="{BLACK}"/>'),
    "perch-with-pointer": tile(
        waterline(172, 103, 111) + f'<path d="M107 176 V30 H77" stroke="{BLACK}" stroke-width="8" fill="none"/>'),
    # Day signals
    "sailboat-with-cone": tile(
        waterline(168, 48, 158)
        + f'<path d="M103 14 L184 141" stroke="{LINE}" stroke-width="1.800"/>'
        + f'<path d="M100 20 Q62 62 36 128 L100 126 Z" fill="#FBE3B5"{OUTLINE}/><path d="M76.500 49 L90 54 M60.500 75 L79 81 M47 102 L70 107" stroke="{LINE}" stroke-width="1.800" stroke-linecap="round"/>'
        + f'<path d="M72 148 L80 138 H124 L138 147 Z" fill="{WHITE}"{OUTLINE}/><path d="M85 143 H96 M102 143 H113" stroke="{LINE}" stroke-width="3.500" stroke-linecap="round"/>'
        + f'<path d="M103 12 V146" stroke="{LINE}" stroke-width="4.500" stroke-linecap="round"/><path d="M103 130 L33 133" stroke="{LINE}" stroke-width="4" stroke-linecap="round"/>'
        + f'<path d="M24 146 Q104 156 188 140 Q172 166 146 174 H58 Q34 168 24 146 Z" fill="#23477A"{OUTLINE}/><path d="M29 153 Q104 162 180 148" stroke="{WHITE}" stroke-width="2.500" fill="none"/>'
        + poly([(121, 56), (151, 56), (136, 86)], BLACK)),
    "flag-above-ball": tile(
        f'<path d="M50 12 V190" stroke="#6B7480" stroke-width="5" stroke-linecap="round"/><rect x="52" y="20" width="96" height="92" fill="#F08A24"{OUTLINE}/>'
        f'<circle cx="84" cy="150" r="31" fill="{BLACK}"/>'),
    "flag-white-blue-swallowtail": tile(
        f'<path d="M22 18 V188" stroke="#6B7480" stroke-width="6" stroke-linecap="round"/><path d="M25 30 H182 L130 97 L182 164 H25 Z" fill="#23479B"/>'
        f'<rect x="25" y="30" width="52" height="134" fill="{WHITE}"/><path d="M25 30 H182 L130 97 L182 164 H25 Z" fill="none"{OUTLINE}/>'),
    # Lights at night
    "lights-red-over-green": night([(100, 40, L_RED), (100, 82, L_GREEN), (60, 154, L_GREEN), (140, 154, L_RED)]),
    "lights-three-white-green-red": night([(100, 30, WHITE), (100, 68, WHITE), (100, 106, WHITE), (62, 160, L_GREEN), (138, 160, L_RED)]),
    "lights-yellow-over-white": night([(100, 74, L_YELLOW), (100, 126, WHITE)]),
    "lights-white-over-green": night([(100, 62, WHITE), (100, 138, L_GREEN)]),
    "lights-white-green-red": night([(100, 58, WHITE), (60, 138, L_GREEN), (140, 138, L_RED)]),
    "light-white": night([(100, 100, WHITE)]),
    "strip-six-short-one-long": strip([(3 + i * 14.5, 7) for i in range(6)] + [(90, 30)]),
    "strip-nine-short": strip([(3 + i * 14.5, 7) for i in range(9)]),
    "strip-equal-light-dark": strip([(0, 30), (60, 30), (120, 30)]),
    # Chart symbols
    # K 13: outside the 5 m contour the plus stands in a closed contour of its own.
    "chart-rock-plus": CHART_WATER + f'<ellipse cx="82" cy="100" rx="62" ry="49" fill="none" stroke="{CONTOUR}" stroke-width="4"/>'
    + f'<path d="M82 78 V122 M60 100 H104" stroke="{BLACK}" stroke-width="8"/>',
    "chart-rock-plus-dots": CHART_WATER + ROCK + "".join(f'<circle cx="{x}" cy="{y}" r="8" fill="{BLACK}"/>' for x in (47, 117) for y in (65, 135)),
    # After K 14.1: tint inside the 10 m contour, the shoal's upright 12 between the 10 m and 20 m contours.
    "chart-depth-figures": (
        f'<rect width="200" height="200" rx="10" fill="{WHITE}"/><path d="M10 0 H48 Q62 46 58 92 T52 200 H10 Q0 200 0 190 V10 Q0 0 10 0 Z" fill="{SEA}"/>'
        f'<path d="M48 0 Q62 46 58 92 T52 200" fill="none" stroke="{CONTOUR}" stroke-width="3" stroke-dasharray="112 34 80"/>'
        f'<path d="M146 0 Q150 40 138 84 T136 200" fill="none" stroke="{CONTOUR}" stroke-width="3" stroke-dasharray="76 34 120"/>'
        + contour_value(56, 129, "10") + contour_value(136.5, 93, "20")
        + "".join(text(x, y, 38, s, weight="normal", style=style) for x, y, s, style in (
            (97, 76, "12", "normal"), (95, 162, "16", "italic")))),
    "chart-overhead-cable": (
        f'<rect width="200" height="200" rx="10" fill="{LAND}"/><path d="M52 0 Q64 60 56 110 T58 200 H142 Q150 140 144 90 T146 0 Z" fill="{SEA}"/>'
        f'<path d="M52 0 Q64 60 56 110 T58 200 M142 200 Q150 140 144 90 T146 0" fill="none" stroke="{BLACK}" stroke-width="3"/>'
        f'<path d="M14 78 H186" stroke="{MAGENTA}" stroke-width="6" stroke-dasharray="16 8"/>' + text(101, 134, 50, "24", MAGENTA, "normal")),
    "chart-leading-line": (
        f'<rect width="200" height="200" rx="10" fill="{SEA}"/><path d="M10 0 H70 Q96 50 78 100 T72 200 H10 Q0 200 0 190 V10 Q0 0 10 0 Z" fill="{LAND}"/>'
        f'<path d="M70 0 Q96 50 78 100 T72 200" fill="none" stroke="{BLACK}" stroke-width="2.500"/>'
        f'<path d="M22 110 H112" stroke="{BLACK}" stroke-width="4" stroke-dasharray="10 6"/><path d="M116 110 H200" stroke="{BLACK}" stroke-width="4"/>'
        + beacon(20, 110) + beacon(60, 110) + text(20, 86, 22, "B") + text(60, 86, 22, "B") + text(195, 95, 22, "Ldg 270,5°", weight="normal", anchor="end")),
    "chart-light-fl2-15s": chart_light("Fl(2) 15s"),
    "chart-light-fl-10s-21m-15M": chart_light("Fl 10s", "21m 15M"),
    "chart-light-iso-6s-30m-12M": chart_light("Iso 6s", "30m 12M"),
    "chart-light-oc-wrg-6s": chart_light("Oc WRG", "6s"),
}

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for name, body in PICTURES.items():
        with open(os.path.join(OUT, name + ".svg"), "w", encoding="utf-8") as f:
            f.write(svg(body))
    print(len(PICTURES), "pictures")
