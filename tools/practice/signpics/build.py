"""Build the Hungary, Belgium, Malaysia, Philippines, Finland, Denmark and extra US pictures into public/signs/.

Usage, from the repo root: python3 -I tools/practice/signpics/build.py

Sign faces are the official designs, from public domain (or CC0) files on Wikimedia Commons kept in art/,
and for Finland the road agency's own files (CC BY 4.0, see art/README.md).
Signs with a plate are two of those files stacked. Road markings and lights are original drawings that
follow the pictures in the regulation. pics.py lists every picture with its official number.
"""
import os, re, sys
import xml.etree.ElementTree as ET

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..", "..")
OUT = os.path.join(ROOT, "public", "signs")
sys.path.insert(0, HERE)

ROAD, GRASS, PAINT, YELLOW = "#45484D", "#86A868", "#FFFFFF", "#FFCB1F"


def svg(body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">{body}</svg>\n'


# ---------- official art ----------

def size(text):
    """viewBox of an art file, from its viewBox or its width and height."""
    head = re.search(r"<svg\b[^>]*>", text, re.S)[0]
    vb = re.search(r'viewBox\s*=\s*["\']([^"\']+)', head)
    if vb:
        return [float(v) for v in re.split(r"[\s,]+", vb[1].strip())]
    w, h = (float(re.search(rf'\b{k}\s*=\s*["\']([\d.]+)', head)[1]) for k in ("width", "height"))
    return [0, 0, w, h]


# The Finnish files are all squares with a margin, so plates are cut to their own size.
VIEW = {"Finland_H24": [13, 171, 399, 83], "Finland_H19.2": [12, 128, 401, 169], "Finland_A33": [13, 37, 399, 351], "Finland_E2": [12, 12, 401, 401]}


def art(name, x, y, w, h, tag="a"):
    """One art file fitted into the box, centred, as a nested svg with its own ids."""
    text = open(os.path.join(HERE, "art", name + ".svg"), encoding="utf-8").read()
    vb = VIEW.get(name) or size(text)
    head = re.search(r"<svg\b[^>]*>", text, re.S)
    body = text[head.end():text.rindex("</svg>")]
    body = re.sub(r"<!--.*?-->", "", body, flags=re.S)
    body = re.sub(r"<metadata\b.*?</metadata>|<metadata\b[^>]*/>", "", body, flags=re.S)
    body = re.sub(r"<sodipodi:namedview\b.*?(/>|</sodipodi:namedview>)", "", body, flags=re.S)
    body = re.sub(r"<foreignObject\b.*?</foreignObject>", "", body, flags=re.S)  # Adobe Illustrator private data
    body = re.sub(r"<i:(\w+)\b[^>]*?(/>|>.*?</i:\1>)", "", body, flags=re.S)
    body = re.sub(r'\s(?:i|x|a|graph):[\w-]+\s*=\s*"[^"]*"', "", body)
    body = re.sub(r'\s(?:xmlns:\w+|requiredExtensions)\s*=\s*"http://ns\.adobe\.com[^"]*"', "", body)
    body = re.sub(r"<(/?)switch\b[^>]*>", r"<\1g>", body)
    body = re.sub(r"<(inkscape|sodipodi):([\w-]+)\b[^>]*?(/>|>.*?</\1:\2>)", "", body, flags=re.S)
    body = re.sub(r"<title\b.*?</title>|<desc\b.*?</desc>", "", body, flags=re.S)
    body = re.sub(r'\s(?:inkscape|sodipodi):[\w-]+\s*=\s*"[^"]*"', "", body)
    for i in set(re.findall(r'\bid\s*=\s*"([^"]+)"', body)):
        used = len(re.findall(rf"#{re.escape(i)}\b", body))
        body = re.sub(rf'\s*\bid\s*=\s*"{re.escape(i)}"', f' id="{tag}{i}"' if used else "", body)
        body = re.sub(rf"#{re.escape(i)}(?=[\"')])", f"#{tag}{i}", body) if used else body
    if name.startswith("Belgian"):  # the files use pure screen colours; these are read off the pictures of the code
        for a, b in (("rgb(255,0,0)", "#D40021"), ('"red"', '"#D40021"'), ("rgb(0,0,255)", "#0061A6"), ("rgb(255,129,0)", "#F7CB00"), ("rgb(0,255,0)", "#009036")):
            body = body.replace(a, b)
    if name.startswith("Malaysia"):
        body = re.sub(r"#c8141e|#c0111e", "#E30613", body, flags=re.I).replace("#fad20a", "#FFE600")
    if name.startswith("Philippines"):
        body = re.sub(r"#c3192[67]", "#E30613", body, flags=re.I).replace("#cdff00", "#FFEF1A" if name.endswith("R6-10") else "#E6F72B")
    if name.startswith("Hungary"):  # nearer to the pictures of the decree
        body = re.sub(r"#da271d|#d9261c|#da251d", "#E30613", re.sub(r"#291770|#00008b|#000080|#0000ff|#00007f|darkblue|navy", "#0F6EB4", body, flags=re.I), flags=re.I)
    keep = " ".join(m for m in re.findall(r'(?:xmlns:xlink|style|fill|fill-rule|stroke|stroke-width|stroke-miterlimit)\s*=\s*"[^"]*"', head[0]))
    body = re.sub(r">\s+<", "><", body).strip()
    return (f'<svg x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" viewBox="{" ".join(f"{v:g}" for v in vb)}" {keep}>{body}</svg>').replace(" >", ">", 1)


def one(name):
    return art(name, 2, 2, 196, 196)


def over(top, plate, split=140, gap=4, plate_w=196):
    """A sign with its plate below it."""
    return art(top, 2, 0, 196, split) + art(plate, (200 - plate_w) / 2, split + gap, plate_w, 200 - split - gap, "b")


def beside(left, right):
    return art(left, 0, 50, 98, 100) + art(right, 102, 50, 98, 100, "b")


# ---------- drawings ----------

def rect(x, y, w, h, fill, rx=0):
    return f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}"' + (f' rx="{rx:g}"' if rx else "") + f' fill="{fill}"/>'


def poly(points, fill):
    return f'<polygon points="{" ".join(f"{x:g},{y:g}" for x, y in points)}" fill="{fill}"/>'


def clip(body):
    return f'<clipPath id="r"><rect width="200" height="200" rx="10"/></clipPath><g clip-path="url(#r)">{body}</g>'


def dashes(x, colour, dash, gap, width=8, top=0, bottom=200, first=0):
    y, out = top + first, ""
    while y < bottom:
        a, b = max(y, top), min(y + dash, bottom)
        out += rect(x - width / 2, a, width, b - a, colour) if b > a else ""
        y += dash + gap
    return out


def solid(x, colour, width=8, top=0, bottom=200):
    return rect(x - width / 2, top, width, bottom - top, colour)


def road(marks, edge=PAINT):
    """Two lanes, travel up the picture on the right."""
    return clip(rect(0, 0, 200, 200, GRASS) + rect(18, 0, 164, 200, ROAD) + (solid(27, edge, 4) + solid(173, edge, 4) if edge else "") + marks)


def white_broken():
    return road(dashes(100, PAINT, 30, 30, first=15))


def white_solid():
    return road(solid(100, PAINT))


def solid_left_broken_right(colour=PAINT):
    return road(solid(93, colour, 7) + dashes(107, colour, 30, 30, 7, first=15))


def broken_then_solid():
    """Going up the picture, the broken line turns solid."""
    return road(solid(100, PAINT, 8, 0, 78) + dashes(100, PAINT, 26, 22, 8, 78, 200, 22))


def lane_arrow(arrow):
    """One lane between two solid lines."""
    return clip(rect(0, 0, 200, 200, ROAD) + solid(34, PAINT) + solid(166, PAINT) + arrow)


def arrow_up():
    """Figure 148: head 36% of the length, shaft a third of the head."""
    return lane_arrow(poly([(100, 22), (122, 84), (108.5, 84), (108.5, 182), (91.5, 182), (91.5, 84), (78, 84)], PAINT))


def arrow_out():
    """Figure 151, traced: a short arrow that slants up to the right. Here the next lane is on the right."""
    pts = [(33, 970), (65, 960), (63, 944), (127, 929), (67, 990), (64, 977), (36, 987)]
    moved = [((x - 33) * 1.2 + 44, (y - 929) * 1.2 + 64) for x, y in pts]
    return clip(rect(0, 0, 200, 200, ROAD) + solid(16, PAINT) + dashes(184, PAINT, 30, 30, first=15) + poly(moved, PAINT))


def hu_give_way():
    """Figure 153: broken line across the lane with an outlined triangle before it."""
    return clip(rect(0, 0, 200, 200, "#111111") + rect(12, 0, 176, 200, ROAD) + rect(0, 24, 200, 44, ROAD)
                + rect(98, 80, 4, 120, PAINT) + rect(98, 80, 26, 12, PAINT) + rect(129, 80, 27, 12, PAINT) + rect(161, 80, 27, 12, PAINT)
                + f'<path d="M124 103 H166 L145 139 Z" fill="none" stroke="{PAINT}" stroke-width="6"/>')


def junction(marks):
    """Side road from below meeting a road across the picture."""
    return clip(rect(0, 0, 200, 200, GRASS) + rect(0, 10, 200, 84, ROAD)
                + f'<path d="M0 94 Q22 96 22 118 V200 H178 V118 Q178 96 200 94 Z" fill="{ROAD}"/>' + marks)


def be_give_way():
    """Article 76.2: crossroads with triangles across the right lane on both side roads, points towards the driver.
    The give-way sign of the official picture is left out, because it is the answer."""
    corner = lambda x, y: (f'<g transform="translate({x} {y}) scale({1 if x < 100 else -1} {1 if y < 100 else -1})"><path d="M-20 -20 H58 V34 Q58 58 34 58 H-20 Z" fill="#B9BCC0"/>'
                           f'<path d="M-20 -20 H46 V30 Q46 46 30 46 H-20 Z" fill="{GRASS}"/></g>')
    near = "".join(poly([(x, 146), (x + 8, 146), (x + 4, 158)], PAINT) for x in (102, 112, 122, 132))
    return clip(rect(0, 0, 200, 200, ROAD) + corner(0, 0) + corner(200, 0) + corner(0, 200) + corner(200, 200)
                + near + f'<g transform="rotate(180 100 100)">{near}</g>')


def be_yellow_kerb():
    """Article 75.1.2: a broken yellow line along the kerb on your side."""
    return clip(rect(0, 0, 200, 200, GRASS) + rect(8, 0, 184, 200, "#9A9DA1") + rect(30, 0, 140, 200, ROAD) + solid(33, PAINT, 5)
                + dashes(100, PAINT, 30, 30, first=15) + dashes(172, YELLOW, 22, 16, 9, first=8))


def be_hatched():
    """Article 77.4: a hatched island between the main lane and the slip road."""
    island = "M100 20 L132 178 Q113 192 92 178 Z"
    lines = "".join(f'<path d="M70 {y} L150 {y - 46}" stroke="{PAINT}" stroke-width="7"/>' for y in range(60, 250, 17))
    return clip(rect(0, 0, 200, 200, ROAD) + poly([(0, 0), (14, 0), (14, 200), (0, 200)], GRASS) + poly([(200, 0), (186, 0), (186, 200), (200, 200)], GRASS)
                + f'<clipPath id="i"><path d="{island}"/></clipPath><g clip-path="url(#i)">{lines}</g><path d="{island}" fill="none" stroke="{PAINT}" stroke-width="6" stroke-linejoin="round"/>'
                + f'<path d="M100 20 V0" stroke="{PAINT}" stroke-width="6"/>')


def be_cycle_crossing():
    """Article 76.4: two broken lines of white squares across the road."""
    return road("".join(rect(x, y, 16, 16, PAINT) for y in (66, 118) for x in (21, 41.3, 61.6, 82, 102.3, 122.6, 143, 163)), None)


def us_road(marks):
    return road(marks)


def us_double_yellow():
    return road(solid(93, YELLOW, 7) + solid(107, YELLOW, 7))


def us_solid_your_side():
    """Figure 3B-1 B: solid yellow on your side, broken yellow on the other."""
    return road(solid(107, YELLOW, 7) + dashes(93, YELLOW, 18, 54, 7, first=20))


def us_lanes(marks):
    """Two lanes the same way: yellow line on the left edge, white on the right."""
    return clip(rect(0, 0, 200, 200, GRASS) + rect(18, 0, 164, 200, ROAD) + solid(27, YELLOW, 5) + solid(173, PAINT, 4) + marks)


LIGHT = {"r": ("#FF3427", "#3A1714"), "y": ("#FFC91A", "#3A3012"), "g": ("#1FC46B", "#10301F")}


def rays(x, y, inner, outer, colour):
    import math
    return "".join(f'<path d="M{x + s * inner * math.cos(a):.1f} {y + inner * math.sin(a):.1f} L{x + s * outer * math.cos(a):.1f} {y + outer * math.sin(a):.1f}" stroke="{colour}" stroke-width="6" stroke-linecap="round"/>'
                   for s in (1, -1) for a in (-.45, 0, .45))


def head(lit, flashing=False):
    """Three round lights, red on top."""
    out = rect(64, 1, 72, 198, "#111111", 12)
    for y, c in ((36, "r"), (100, "y"), (164, "g")):
        out += f'<circle cx="100" cy="{y}" r="28" fill="{LIGHT[c][0 if c in lit else 1]}" stroke="#D9DCE0" stroke-width="2.8"/>'
        out += rays(100, y, 46, 62, "#E5342B" if c == "r" else "#E0A800") if flashing and c in lit else ""
    return out


def left_arrow(y, colour):
    return f'<path d="M98 {y - 17} L82 {y} L98 {y + 17} M84 {y} H119" fill="none" stroke="{colour}" stroke-width="8"/>'


def us_minimum():
    """R2-4P of the 11th edition. The art file is the older MINIMUM SPEED 40, so its word MINIMUM and its 40 are set on a square plate."""
    text = open(os.path.join(HERE, "art", "MUTCD_R2-4.svg"), encoding="utf-8").read()
    glyphs = re.findall(r"<path\b[^>]*/>", text, re.S)[-1]
    cut = lambda top, height, y, scale: (f'<svg x="{100 - 90.47 * scale:g}" y="{y:g}" width="{180.94 * scale:g}" height="{height * scale:g}" viewBox="0 {top} 180.94 {height}">{glyphs}</svg>')
    return (rect(4, 4, 192, 192, "#FFFFFF", 14) + rect(7, 7, 186, 186, "#000000", 12) + rect(12.5, 12.5, 175, 175, "#FFFFFF", 8)
            + cut(14, 46, 26, 1.08) + cut(124, 86, 80, 1.16))


def us_flashing_arrow():
    """Figure 4F-2: red arrow, steady yellow arrow, flashing yellow arrow from top to bottom. The lowest is lit."""
    out = rect(64, 1, 72, 198, "#111111", 12)
    for y, c in ((36, LIGHT["r"][1]), (100, LIGHT["y"][1]), (164, LIGHT["y"][0])):
        out += f'<circle cx="100" cy="{y}" r="28" fill="#000000" stroke="#D9DCE0" stroke-width="2.8"/>' + left_arrow(y, c)
    return out + rays(100, 164, 46, 62, "#E0A800")


def red_with_green_arrow():
    """Red light with an extra green arrow. Belgian heads have the arrow as a fourth light at the bottom
    (Geillustreerd reglement voor de wegbeheerder, article 3.3.2, photo and diagram)."""
    out = rect(70, 1, 60, 198, "#111111", 12)
    for y, c in ((27, "r"), (75.5, "y"), (124, "g")):
        out += f'<circle cx="100" cy="{y}" r="21" fill="{LIGHT[c][0 if c == "r" else 1]}" stroke="#D9DCE0" stroke-width="2.4"/>'
    return out + (f'<circle cx="100" cy="172.500" r="21" fill="#000000" stroke="#D9DCE0" stroke-width="2.4"/>'
                  f'<path d="M102 160 L114 172.500 L102 185 M112 172.500 H86" fill="none" stroke="{LIGHT["g"][0]}" stroke-width="6.5"/>')


def broken_left_solid_right():
    """As in the picture of the Belgian code: broken on the left, solid on the right."""
    return road(dashes(93, PAINT, 30, 30, 7, first=15) + solid(107, PAINT, 7))


def be_f9():
    """Sign F9, measured on its picture: car with three grille lines, standing on a line."""
    blue, white = "#0061A6", "#FFFFFF"
    return ('<g transform="translate(2 2) scale(.284) translate(-725 0)">' + rect(725, 0, 690, 690, blue, 38)
            + '<rect x="744" y="20" width="652" height="650" rx="26" fill="none" stroke="#FFFFFF" stroke-width="13"/>'
            + '<path d="M926 176 H1218 L1284 318 H860 Z" fill="none" stroke="#FFFFFF" stroke-width="13"/>'
            + '<path d="M866 308 Q1072 292 1280 308 L1298 326 Q1304 340 1303 372 Q1302 420 1292 456 H852 Q843 420 842 372 Q841 340 848 326 Z" fill="#FFFFFF"/>'
            + "".join(f'<circle cx="{x}" cy="358" r="27" fill="{blue}"/>' for x in (887, 1251))
            + rect(947, 364, 243, 12, blue) + rect(900, 393, 342, 14, blue) + rect(947, 424, 243, 13, blue)
            + rect(870, 450, 45, 68, white) + rect(1225, 450, 45, 68, white) + rect(840, 514, 460, 10, white) + "</g>")


def be_a45():
    """Sign A45, measured on its picture: one cross with red and white bands on a banded post."""
    red = "#D40021"
    band = lambda x, y, w, h, c: f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}" stroke="#777777" stroke-width="1.500"/>'
    post = "".join(band(115, a, 34, z - a, c) for a, z, c in ((155, 205, red), (205, 247, "#FFFFFF"), (247, 291, red), (291, 338, "#FFFFFF"), (338, 380, red), (380, 428, "#FFFFFF"), (428, 693, red)))
    arm = "".join(band(-154 + 44 * k, -22, 44, 44, "#FFFFFF" if k % 2 else red) for k in range(7))
    return ('<g transform="translate(63 2) scale(.283)">' + post + f'<g transform="translate(131 130) rotate(45)">{arm}</g><g transform="translate(131 130) rotate(-45)">{arm}</g></g>')


def be_f45b():
    """Sign F45b, measured on its picture: white stem, red bar, and beyond it a thin line between a bicycle and a walker."""
    white = "#FFFFFF"
    board = rect(35, 2, 130, 196, "#0061A6", 11) + '<rect x="40.500" y="7.500" width="119" height="185" rx="8" fill="none" stroke="#FFFFFF" stroke-width="3.500"/>'
    bike = ('<g fill="none" stroke="#FFFFFF" stroke-width="1.700" stroke-linejoin="round"><circle cx="74.500" cy="47" r="4.800"/><circle cx="88" cy="47" r="4.800"/>'
            '<path d="M74.500 47 L78 40 H86 L81 47 H74.500 M78 40 L81 47 M88 47 L85 38 H87.500 M77.500 40 L77 38.500 M75 38.500 H79"/></g>')
    walker = ('<circle cx="112" cy="31" r="2.500" fill="#FFFFFF"/><g fill="none" stroke="#FFFFFF" stroke-linecap="round" stroke-linejoin="round"><path d="M112 36 V43" stroke-width="4.200"/>'
              '<path d="M112 43 L108.500 51.500 M112 43 L115 47 L117 51.500" stroke-width="2.500"/><path d="M111 36 L107.500 39.500 L106.500 43 M113 36 L115.500 40 L118 42" stroke-width="1.800"/></g>')
    bike = f'<g transform="translate(162.500 0) scale(-1 1)">{bike}</g>'  # both face left in the official picture
    walker = f'<g transform="translate(224.500 0) scale(-1 1)">{walker}</g>'
    return board + rect(98.5, 24, 3, 34, white) + rect(91, 68, 18, 100, white) + rect(80, 57, 40, 13, "#E2001A") + bike + walker


def be_d1_down_left():
    """Sign D1 with the arrow aimed down to the left: the sign with the arrow to the left, turned an eighth."""
    return f'<g transform="rotate(-45 100 100)">{one("Belgian_traffic_sign_D1b_links")}</g>'


def be_f17():
    """Sign F17, measured on its picture: two thin broken lines, a thick one, and BUS from top to bottom."""
    white = "#FFFFFF"
    return ('<g transform="translate(2 23) scale(.543) translate(-320 -8)">' + rect(320, 8, 361, 283, "#0061A6", 24)
            + '<rect x="329" y="17" width="343" height="265" rx="17" fill="none" stroke="#FFFFFF" stroke-width="6"/>'
            + "".join(rect(x, y, 7, 41, white) for x in (414, 497) for y in (35, 129, 224))
            + "".join(rect(576, y, 14, h, white) for y, h in ((35, 32), (83, 33), (133, 33), (182, 33), (232, 34)))
            + "".join(words(627, y, 82, 45, c, white) for y, c in ((94, "B"), (180, "U"), (265, "S"))) + "</g>")


def be_f111():
    """Sign F111. The art file says Fietsstraat; the picture of the code says Zone cyclable."""
    art_file = one("Belgian_traffic_sign_F111")
    parts = re.split(r'(?=<g class="com\.sun\.star\.drawing\.PolyPolygonShape">)', art_file)
    letters = [x for x in parts if (m := re.search(r'class="BoundingBox"[^>]* y="(\d+)"', x)) and 46500 < int(m[1]) < 47200]
    assert len(letters) == 13, len(letters)
    for x in letters:
        art_file = art_file.replace(x, "", 1)
    return art_file + words(100, 29, 21, 45, "Zone", "#FFFFFF") + words(100, 53, 21, 77, "cyclable", "#FFFFFF")


def hu_oncoming_first():
    """Figure 13, measured. The art file of this sign is damaged, so its arrows are drawn on the empty ring of figure 40."""
    down = [(68, 54), (82, 54), (82, 121), (93.5, 109), (93.5, 127), (75, 147), (56.5, 127), (56.5, 109), (68, 121)]
    return one("Hungary_road_sign_C-002") + poly(down, "#111111") + poly([(200 - x, 201 - y) for x, y in down], "#E30613")


def hu_speed_zone():
    """Figure 53/a has the word ÖVEZET. The art file has the older ZÓNA, which is covered."""
    return (one("Hungary_road_sign_E-028") + rect(36, 146, 128, 38, "#FFFFFF")
            + '<text x="100" y="178" text-anchor="middle" textLength="118" lengthAdjust="spacingAndGlyphs" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="27" fill="#111111">ÖVEZET</text>')


def hu_triangle(symbol, inner):
    """The frame of an art triangle with a symbol drawn in the coordinates of the decree's figure (100 x 100, times 6).
    The symbol lies under the red border, so it runs into it as in the figure."""
    text = open(os.path.join(HERE, "art", symbol + ".svg"), encoding="utf-8").read()
    white, outline, ring = [p.replace("#DA271D", "#E30613") for p in re.findall(r"<path\b[^>]*/>", text, re.S)[:3]]
    return (f'<svg x="2" y="2" width="196" height="196" viewBox="0 0 800 690">{white}{outline}<clipPath id="t"><polygon points="300,74 574,556 26,556"/></clipPath>'
            f'<g transform="translate(0 -66.600) scale(1.333 1.300)" clip-path="url(#t)">{inner}</g>{ring}</svg>')


def hu_loose_stones():
    """Figure 78: the car is cut off by the left border."""
    k = "#201B18"
    wedges = "".join(poly(q, k) for q in ([(252, 483), (329, 402), (339, 411), (254, 487)], [(255, 489), (356, 428), (366, 438), (257, 493)], [(258, 495), (365, 463), (367, 474), (260, 499)]))
    dots = "".join(f'<circle cx="{x}" cy="{y}" r="4"/>' for x, y in ((343, 397), (353, 388), (363, 379), (373, 370), (382, 362), (385, 393), (375, 428), (388, 422), (402, 434), (416, 407), (432, 396),
                                                                   (377, 460), (391, 457), (405, 453), (421, 449), (440, 443), (457, 441), (370, 489), (398, 483), (428, 476)))
    car = (f'<g fill="none" stroke="{k}" stroke-width="6"><path d="M120 360 H206 L226 420 H80"/><path d="M60 427 H216 Q246 427 246 446 Q246 460 236 464 H60"/><path d="M60 443 H208" stroke-width="3"/></g>'
           f'<path d="M222 426 Q249 427 249 446 Q249 460 238 467 L222 458 Z" fill="{k}"/><circle cx="222" cy="443" r="12" fill="#FFFFFF" stroke="{k}" stroke-width="5"/>'
           + rect(60, 460, 177, 11, k) + rect(195, 470, 33, 40, k, 3) + rect(50, 470, 56, 40, k, 3))
    return hu_triangle("Hungary_road_sign_A-017", car + wedges + f'<g fill="{k}">{dots}</g>')


def hu_falling_rocks():
    """Figure 79: the cliff and the road run into the border."""
    k = "#201B18"
    return hu_triangle("Hungary_road_sign_A-017", "".join(poly(q, k) for q in (
        [(205, 222), (236, 239), (278, 262), (283, 305), (274, 326), (284, 346), (283, 402), (297, 415), (304, 480), (580, 480), (580, 560), (20, 560)],
        [(314, 305), (322, 294), (342, 298), (338, 308), (318, 313)], [(322, 332), (340, 330), (352, 352), (353, 372), (346, 374), (326, 355)],
        [(362, 376), (372, 366), (394, 370), (402, 386), (394, 400), (378, 400)], [(353, 440), (382, 432), (392, 428), (412, 432), (428, 452), (422, 470), (404, 480), (376, 480), (353, 468)])))


def hu_striped_posts():
    """Figures 100, 101 and 102, measured: three stripes, the lower two, and the middle one."""
    out = ""
    for i, tops in enumerate(((203, 323, 440), (323, 440), (323,))):
        out += (f'<g transform="translate({4 + i * 66} 10) scale(.318)">' + rect(0, 0, 194, 566, "#FFFFFF") + "".join(poly([(0, y), (194, y - 105), (194, y - 55), (0, y + 50)], "#E30613") for y in tops)
                + '<rect width="194" height="566" fill="none" stroke="#E30613" stroke-width="6"/></g>')
    return out


def hu_dead_end_bicycle():
    """Figure 106/a, measured: white stem, red bar, and a thin white road with a bicycle beyond it."""
    bike = ('<g fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linejoin="round"><circle cx="84" cy="50.500" r="11.500"/><circle cx="117" cy="50.500" r="11.500"/>'
            '<path d="M84 50.500 L92 34 H111 L99 50.500 H84 M92 34 L99 50.500 M117 50.500 L109 29 H115 M91 34 L89.500 30 M85 30 H94"/></g>')
    blue = "#0F6EB4"
    return (rect(2, 2, 196, 196, "#FFFFFF", 4) + rect(6, 6, 188, 188, blue, 2) + rect(91, 110, 18, 84, "#FFFFFF") + rect(97, 6, 6, 16, "#FFFFFF") + rect(97, 64, 6, 24, "#FFFFFF")
            + rect(63, 83, 74, 28, "#FFFFFF") + rect(65, 85, 70, 24, "#E30613") + bike)


# ---------- Malaysia (traffic on the left) and the Philippines ----------

NARROW = {"Z": 611, "o": 611, "n": 611, "y": 556, "g": 611, "b": 611, ".": 278, "I": 278, " ": 278, "J": 556, "L": 611, "T": 611, "M": 833, "B": 722, "E": 667, "P": 667, "S": 667, "V": 667, "Y": 667, "G": 778, "O": 778, "m": 889, "k": 556, "/": 278, "j": 278}


def words(x, y, size, width, value, colour="#111111", weight=700):
    """Narrow sign lettering: Arial Bold squeezed to the width, so it fits whatever font the phone has."""
    natural = sum(NARROW.get(c, 722 if c.isupper() else 556) for c in value) * size / 1000
    return (f'<text transform="translate({x:g} {y:g}) scale({width / natural:.3f} 1)" font-family="Arial, Helvetica, sans-serif" font-weight="{weight}" text-anchor="middle" '
            f'font-size="{size:g}" fill="{colour}">{value}</text>')


def white_double():
    return road(solid(93, PAINT, 7) + solid(107, PAINT, 7))


def my_ring(inner, slash=False):
    """Round sign of 2A/85: the red ring and the red bar are each a tenth of the width. The public art has a ring of a sixth."""
    bar = '<path d="M38 38 L162 162" stroke="#E30613" stroke-width="19"/>' if slash else ""
    return f'<circle cx="100" cy="100" r="98" fill="#E30613"/><circle cx="100" cy="100" r="78.5" fill="#FFFFFF"/>{inner}{bar}'


def measured(cx, cy, half, shape, size=98):
    """A shape in the pixels of an enlarged official cell, moved so that the sign's centre is at 100, 100."""
    k = size / half
    return f'<g transform="translate(100 100) scale({k:.4f}) translate({-cx} {-cy})" fill="#111111">{shape}</g>'


def my_no_right_turn():
    return my_ring(measured(280, 376, 191, '<path d="M224 483 L248 461 L271 483 V368 H372 L395 345 L372 321 H262 Q224 321 224 358 Z"/>'), True)


def my_no_u_turn():
    return my_ring(measured(835, 362, 191, '<path d="M774 467 L797 446 L820 467 V340 A15.5 15.5 0 0 1 851 340 V445 L873 467 L896 445 V340 A61 61 0 0 0 774 340 Z"/>'), True)


def my_no_horn():
    return my_ring(measured(1398, 347, 191, '<path d="M1267 313 Q1258 347 1267 382 L1360 373 V321 Z M1436 330 L1484 337 V357 L1436 364 Z"/><circle cx="1398" cy="347" r="47"/><circle cx="1507" cy="347" r="27"/>'), True)


def my_no_overtaking():
    car = '<path fill-rule="evenodd" d="M0 36 V20 L8 14 L14 2 Q15 0 18 0 H47 Q50 0 51 2 L57 14 L65 20 V36 H60 V44 H50 V36 H15 V44 H5 V36 Z M17 4 H48 L52 13 H13 Z"/>'
    face = my_ring(measured(1966, 293, 153, f'<g transform="translate(1875 271)">{car}</g><g transform="translate(1992 271)">{car}</g>'), True)
    return my_plate(face, ("DILARANG", 92), ("MEMOTONG", 108))


def my_limit(number):
    return my_ring(words(100, 135, 100, 84, number, weight=400))


def my_weight():
    return my_ring(words(87, 137, 100, 42, "8", weight=400) + words(120, 100.5, 50, 23, "T", weight=400))


def my_height():
    tri = '<path d="M813 938 H878 L846 999 Z M813 1252 H878 L846 1190 Z"/>'
    return my_ring(measured(846, 1095, 191, tri) + words(89, 136, 100, 42, "3", weight=400) + words(126, 136, 50, 30, ".5", weight=400) + words(152, 136, 44, 21, "m", weight=400))


def my_bend_right():
    return my_diamond(measured(1958, 1090, 212, '<path d="M1915 1220 L1937 1200 L1960 1220 V1105 A52 52 0 0 1 2012 1053 H2049 L2072 1030 L2049 1008 H2012 A97 97 0 0 0 1915 1105 Z"/>'))


def my_limit_ends():
    """RP 9a (ii): the limit with the plate TAMAT."""
    return (f'<svg x="28" y="0" width="144" height="144" viewBox="0 0 200 200">{my_limit("60")}</svg>' + rect(34, 149, 132, 48, "#111111", 8) + rect(39, 154, 122, 38, "#FFFFFF", 4) + words(100, 184, 30, 84, "TAMAT"))


DIAMOND = "#FFE600"


def my_diamond(inner):
    """Warning diamond with rounded corners, as in 2A/85."""
    box = lambda side, rx, fill: f'<rect x="{100 - side / 2:g}" y="{100 - side / 2:g}" width="{side:g}" height="{side:g}" rx="{rx}" fill="{fill}" transform="rotate(45 100 100)"/>'
    return (box(143, 13, DIAMOND) + box(137, 11, "#111111") + box(124, 7, DIAMOND)
            + '<clipPath id="d"><rect x="39" y="39" width="122" height="122" rx="6" transform="rotate(45 100 100)"/></clipPath>' + f'<g clip-path="url(#d)">{inner}</g>')


def my_warning(name, extra="", drop=""):
    """The symbol of an art file in that frame. drop removes parts that differ from the standard."""
    inner = one(name)
    return my_diamond((re.sub(drop, "", inner, flags=re.S) if drop else inner) + extra)


def dash_line(y, half, gap):
    """The broken crossing lines beside the figures of WD 14 and WD 15."""
    return "".join(rect(100 + s * x - (w if s < 0 else 0), y, w, 4, "#111111") for s in (1, -1) for x, w in ((gap, 13), (gap + 18, 13)) if x + w <= half)


def my_walker():
    """WD 14: the same walking figure as the Philippine sign W6-1, between broken crossing lines."""
    text = open(os.path.join(HERE, "art", "Philippines_road_sign_W6-1.svg"), encoding="utf-8").read()
    figure = "".join(m for m in re.findall(r"<path\b[^>]*/>", text, re.S) if 'id="path3069"' in m or 'id="path3071"' in m)
    return my_diamond(f'<g transform="translate(195 -8) scale(-.325 .325)"><g transform="matrix(1.25,0,0,-1.25,680.85465,599.64899)">{figure}</g></g>' + dash_line(112, 66, 30) + dash_line(154, 20, 4))


def my_cow():
    """WD 30a faces right, the art file left."""
    return my_diamond(f'<g transform="translate(200 0) scale(-1 1)">{one("Malaysia_road_sign_WD30")}</g>')


def my_rocks():
    rocks = "".join(poly(q, "#111111") for q in ([(106, 80), (115, 77), (121, 84), (116, 92), (108, 90)], [(113, 104), (124, 102), (128, 110), (120, 117), (112, 113)], [(122, 126), (131, 123), (137, 131), (130, 139), (121, 136)]))
    return my_warning("Malaysia_road_sign_WD29a", rocks, r"<circle\b[^>]*/>")


def my_lights():
    """WD 22: an arrow up above the three lights."""
    lights = "".join(f'<circle cx="100" cy="{y}" r="9" fill="{c}"/>' for y, c in ((96, "#E30613"), (120, "#FFC91A"), (144, "#1FA35B")))
    return my_diamond(poly([(100, 30), (119, 55), (107, 55), (107, 78), (93, 78), (93, 55), (81, 55)], "#111111") + rect(86, 82, 28, 76, "#111111", 2) + lights)


def my_slope():
    return my_diamond(poly([(44, 92), (156, 110), (44, 110)], "#111111") + words(118, 90, 22, 34, "10%"))


def my_awas():
    red = "#E30613"
    return rect(4, 48, 192, 104, red, 10) + '<rect x="10" y="54" width="180" height="92" rx="6" fill="none" stroke="#FFFFFF" stroke-width="4"/>' + words(100, 124, 66, 138, "AWAS", "#FFFFFF")


def my_keep_left():
    return f'<circle cx="100" cy="100" r="98" fill="#0B4DA2"/><g transform="translate(100 100) rotate(225)">' + poly([(0, -72), (33, -30), (12, -30), (12, 68), (-12, 68), (-12, -30), (-33, -30)], "#FFFFFF") + "</g>"


def my_chevron():
    return rect(20, 8, 160, 184, "#111111", 12) + rect(29, 17, 142, 166, DIAMOND, 6) + poly([(32, 20), (92, 20), (166, 100), (92, 180), (32, 180), (102, 100)], "#111111")


def my_plate(name, *lines):
    """A sign face (drawn, or the give-way triangle when empty) with its white word plate, as in the colour sheets of 2A/85."""
    high = 20 + 25 * len(lines)
    top = 198 - high
    size = 21 if len(lines) > 1 else 26
    face = f'<svg x="{100 - (top - 4) / 2:g}" y="0" width="{top - 4}" height="{top - 4}" viewBox="0 0 200 200">{name}</svg>' if name else (f'<polygon points="32,12 168,12 100,{top - 16}" fill="#E30613" stroke="#E30613" stroke-width="16" stroke-linejoin="round"/>' + poly([(54, 22), (146, 22), (100, 92)], "#FFFFFF"))
    return (face + rect(26, top, 148, high, "#111111", 8) + rect(31, top + 5, 138, high - 10, "#FFFFFF", 4)
            + "".join(words(100, top + 30 + 24 * i, size, w, t) for i, (t, w) in enumerate(lines)))


def my_slow_down():
    """WD 45a."""
    yellow = "#FFE600"
    return (rect(14, 14, 172, 172, "#111111", 12) + rect(21, 21, 158, 158, yellow, 7) + rect(21, 122, 158, 6, "#111111")
            + words(100, 64, 36, 138, "KURANGKAN") + words(100, 106, 36, 62, "LAJU") + words(100, 165, 34, 104, "40 km/j"))


def my_side_road(marks):
    """The side road of figure 12 of 2D/85: two lanes towards the main road on the left half, the right half for traffic leaving it."""
    return clip(rect(0, 0, 200, 200, GRASS) + rect(0, 0, 200, 58, ROAD) + f'<path d="M0 58 Q36 58 36 92 V200 H164 V92 Q164 58 200 58 Z" fill="{ROAD}"/>'
                + marks)


def my_stop_line():
    return my_side_road(rect(36, 88, 67, 9, PAINT) + rect(98, 88, 5, 112, PAINT) + dashes(68, PAINT, 22, 18, 5, 112, 200, 0))


def my_give_way_line():
    tri = '<path d="M46 98 H60 L53 136 Z" fill="none" stroke="#FFFFFF" stroke-width="3.5"/>'
    return my_side_road("".join(rect(x, 76, 9, 8, PAINT) for x in (34, 52, 70, 88)) + rect(98, 76, 5, 124, PAINT) + dashes(74, PAINT, 22, 18, 5, 100, 200, 0) + tri)


def my_arrow_left():
    """Figure 19 of 2D/85, the arrow for a left turn."""
    pts = lambda *q: " ".join(f"{(x - 1053) * .92 + 36:.1f} {(y - 1132) * .92 + 34:.1f}" for x, y in q)
    d = (f"M{pts((1053, 1170))} L{pts((1112, 1132))} L{pts((1107, 1174))} Q{pts((1182, 1192), (1193, 1272))} L{pts((1170, 1272))} Q{pts((1160, 1216), (1102, 1202))} L{pts((1100, 1231))} Z")
    return clip(rect(0, 0, 200, 200, ROAD) + solid(16, PAINT) + solid(184, PAINT) + f'<path d="{d}" fill="{PAINT}"/>')


def crossroads(marks):
    corner = "".join(f'<g transform="translate({x} {y}) scale({sx} {sy})"><path d="M0 0 H46 V28 Q46 46 28 46 H0 Z" fill="{GRASS}"/></g>' for x, y, sx, sy in ((0, 0, 1, 1), (200, 0, -1, 1), (0, 200, 1, -1), (200, 200, -1, -1)))
    return clip(rect(0, 0, 200, 200, ROAD) + corner + marks)


def my_yellow_box():
    """Figure 24 of 2D/85: criss-cross yellow lines, and the stop lines of traffic that drives on the left."""
    grid = "".join(f'<path d="M{k} 46 l108 108 M{k} 154 l108 -108" stroke="{YELLOW}" stroke-width="3.2"/>' for k in range(-82, 170, 21))
    stops = rect(48, 176, 50, 6, PAINT) + rect(102, 18, 50, 6, PAINT) + rect(18, 48, 6, 50, PAINT) + rect(176, 102, 6, 50, PAINT)
    return crossroads(f'<clipPath id="b"><rect x="48" y="48" width="104" height="104"/></clipPath><g clip-path="url(#b)">{grid}</g><rect x="50" y="50" width="100" height="100" fill="none" stroke="{YELLOW}" stroke-width="5"/>' + stops)


def ph_yellow_box():
    """LTO: a yellow box with yellow diagonal lines that form an X."""
    return crossroads(f'<path d="M50 50 H150 V150 H50 Z M50 50 L150 150 M150 50 L50 150" fill="none" stroke="{YELLOW}" stroke-width="6"/>')


def ph_letter(letter):
    """Service sign: thick white letter on blue."""
    shape = {"H": "M38 34 H74 V82 H126 V34 H162 V166 H126 V116 H74 V166 H38 Z",
             "P": "M44 34 H112 Q160 34 160 78 Q160 122 112 122 H80 V166 H44 Z M80 62 V94 H108 Q124 94 124 78 Q124 62 108 62 Z"}[letter]
    return rect(8, 8, 184, 184, "#0B4DA2", 5) + f'<path fill="#FFFFFF" fill-rule="evenodd" d="{shape}"/>'


# ---------- Denmark (decree 425 of 13 April 2023) ----------

DK_BLUE, DK_RED = "#0072BC", "#E52E3A"


def dk_recommended():
    """E 39."""
    return rect(6, 6, 188, 188, "#B9C0C6", 8) + rect(9, 9, 182, 182, "#FFFFFF", 7) + rect(13, 13, 174, 174, DK_BLUE, 5) + words(100, 138, 108, 128, "60", "#FFFFFF")


def dk_calm_area():
    """E 53."""
    return rect(24, 4, 152, 192, "#111111", 8) + rect(29, 9, 142, 182, "#FFFFFF", 5) + rect(42, 20, 116, 122, DK_BLUE, 2) + words(100, 110, 84, 96, "30", "#FFFFFF") + words(100, 178, 32, 82, "Zone")


def dk_town(ends=False):
    """E 55 and E 56, measured: place name over houses and a church. The red bar lies behind both."""
    houses = ('<path d="M152 410 V355 L207 310 L262 360 V375 H285 V315 L317 215 L349 315 V410 Z M372 410 V325 L388 312 H492 L507 325 V395 H520 V380 L567 338 L610 378 V410 Z '
              'M632 410 V300 L688 260 L744 300 V410 Z" fill="#111111" transform="translate(2 51) scale(.2258) translate(-17 -17)"/>')
    bar = f'<path d="M-4 152 L204 50" stroke="{DK_RED}" stroke-width="15"/>' if ends else ""
    return (rect(2, 51, 196, 98, "#111111", 8) + rect(6.5, 55.5, 187, 89, "#FFFFFF", 5) + '<clipPath id="e"><rect x="6.500" y="55.500" width="187" height="89" rx="5"/></clipPath>'
            + f'<g clip-path="url(#e)">{bar}</g>' + words(100, 87.5, 36, 138, "Lyngby") + houses)


def dk_warning_line():
    """Q 42: the dashes are twice as long as the gaps."""
    return road(dashes(100, PAINT, 40, 20, 7, first=10), None)


def dk_edge_line():
    """Q 46, measured: the lane, the line, and the narrow strip beside it on the right."""
    return clip(rect(50, 0, 100, 200, ROAD) + solid(133, PAINT, 6))


def dk_lane_change():
    """R 15: an arrow that bends from this lane into the next one, here to the right."""
    arrow = '<path d="M74 186 Q72 112 104 74 L92 62 L138 30 L126 86 L115 78 Q88 116 88 186 Z" fill="#FFFFFF"/>'
    return clip(rect(0, 0, 200, 200, ROAD) + solid(20, PAINT, 6) + dashes(160, PAINT, 24, 40, 6, first=12) + arrow)


def dk_gap_symbols():
    """V 60, measured: narrow arrow heads that point the way you drive."""
    mark = lambda y: f'<path d="M0 0 L80 335 H50 L0 130 L-50 335 H-80 Z" fill="{PAINT}" transform="translate(100 {y}) scale(.25)"/>'
    return clip(rect(0, 0, 200, 200, ROAD) + solid(34, PAINT, 6) + dashes(166, PAINT, 24, 40, 6, first=12) + mark(10) + mark(108))


def dk_teeth():
    """S 11: triangles across the right half of the side road, points towards the driver."""
    return junction(rect(93, 104, 4, 96, PAINT) + rect(101, 104, 4, 96, PAINT) + "".join(poly([(x, 102), (x + 13, 102), (x + 6.5, 120)], PAINT) for x in (109, 126, 143, 160)))


def dk_triangle_symbol():
    """V 11."""
    return clip(rect(0, 0, 200, 200, ROAD) + solid(24, PAINT, 6) + solid(176, PAINT, 6) + '<path fill="#FFFFFF" fill-rule="evenodd" d="M62 26 H138 L100 178 Z M80 54 H120 L100 134 Z"/>')


def dk_red_green_arrow():
    """X 12: red light with a green arrow in a box beside the lowest light."""
    out = rect(44, 1, 64, 198, "#8D9196", 5) + rect(108, 132, 64, 67, "#8D9196", 5)
    for y, c in ((34, LIGHT["r"][0]), (100, "#111111"), (166, "#111111")):
        out += f'<circle cx="76" cy="{y}" r="27" fill="{c}"/>'
    return out + f'<circle cx="140" cy="166" r="27" fill="#111111"/><path d="M118 161 H140 V144 L163 166 L140 188 V171 H118 Z" fill="{LIGHT["g"][0]}"/>'


def dk_bus_lane():
    """V 42 in a lane behind a solid line."""
    return clip(rect(0, 0, 200, 200, ROAD) + solid(30, PAINT, 9) + solid(184, PAINT, 5)
                + f'<g transform="translate(107 152) scale(.86 2.5)"><text font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="62" text-anchor="middle" fill="{PAINT}">BUS</text></g>')


def dk_cycle_lane():
    """V 21 in a lane behind a solid line."""
    bike = ('<g fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round"><circle cx="82" cy="122" r="22"/><circle cx="140" cy="122" r="22"/>'
            '<path d="M82 122 L96 84 H128 L108 122 H82 M96 84 L108 122 M140 122 L124 70 H136 M90 72 H104 M97 72 L99 88"/></g>')
    return clip(rect(0, 0, 200, 200, ROAD) + solid(30, PAINT, 9) + rect(186, 0, 14, 200, "#9A9DA1") + f'<g transform="translate(222 0) scale(-1 1)">{bike}</g>')  # faces left in the official picture


def dk_kerb(broken):
    """T 61 and T 62: a yellow line on the edge of the road, beside the kerb on your side."""
    line = dashes(168, YELLOW, 16, 20, 8, first=8) if broken else solid(168, YELLOW, 8)
    return clip(rect(0, 0, 200, 200, ROAD) + rect(172, 0, 28, 200, "#D4D6D8") + line + dashes(64, PAINT, 24, 40, 6, first=14))


def dk_red_flashes():
    """Z 72,1: two red lights, both drawn lit as in the order."""
    rays = "".join(f'<path d="{d}" stroke="#E5342B" stroke-width="6" stroke-linecap="round"/>' for x in (0, 100) for d in (f"M{50 + x} 46 V30", f"M{26 + x} 48 L{16 + x} 34", f"M{74 + x} 48 L{84 + x} 34"))
    return "".join(rect(4 + x, 56, 92, 92, "#111111", 4) + f'<circle cx="{50 + x}" cy="102" r="36" fill="{LIGHT["r"][0]}"/>' for x in (0, 100)) + rays


def dk_bus_signal():
    """X 19: S, a level bar and an upright bar."""
    out = rect(64, 1, 72, 198, "#8D9196", 5) + "".join(f'<circle cx="100" cy="{y}" r="28" fill="#111111"/>' for y in (36, 100, 164))
    return out + '<text x="100" y="53" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="48" text-anchor="middle" fill="#FFFFFF">S</text>' + rect(80, 96, 40, 8, "#FFFFFF") + rect(96, 144, 8, 40, "#FFFFFF")


if __name__ == "__main__":
    from pics import PICS
    only = tuple(sys.argv[1:])  # for example "us/" builds one test
    for name, p in PICS.items():
        if not p.get("make") or (only and not name.startswith(only)):
            continue
        path = os.path.join(OUT, name + ".svg")
        os.makedirs(os.path.dirname(path), exist_ok=True)
        text = svg(p["make"]())
        ET.fromstring(text)  # a broken file would show as an empty box
        open(path, "w", encoding="utf-8").write(text)
    print(sum(1 for n, p in PICS.items() if p.get("make") and (not only or n.startswith(only))), "pictures")
