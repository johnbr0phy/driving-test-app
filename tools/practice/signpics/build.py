"""Build the Hungary, Belgium and extra US pictures into public/signs/.

Usage, from the repo root: python3 -I tools/practice/signpics/build.py

Sign faces are the official designs, from public domain (or CC0) files on Wikimedia Commons kept in art/.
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


def art(name, x, y, w, h, tag="a"):
    """One art file fitted into the box, centred, as a nested svg with its own ids."""
    text = open(os.path.join(HERE, "art", name + ".svg"), encoding="utf-8").read()
    vb = size(text)
    head = re.search(r"<svg\b[^>]*>", text, re.S)
    body = text[head.end():text.rindex("</svg>")]
    body = re.sub(r"<!--.*?-->", "", body, flags=re.S)
    body = re.sub(r"<metadata\b.*?</metadata>|<metadata\b[^>]*/>", "", body, flags=re.S)
    body = re.sub(r"<sodipodi:namedview\b.*?(/>|</sodipodi:namedview>)", "", body, flags=re.S)
    body = re.sub(r"<foreignObject\b.*?</foreignObject>", "", body, flags=re.S)  # Adobe Illustrator private data
    body = re.sub(r"<i:(\w+)\b[^>]*?(/>|>.*?</i:\1>)", "", body, flags=re.S)
    body = re.sub(r'\s(?:i|x|a|graph):[\w-]+\s*=\s*"[^"]*"', "", body)
    body = re.sub(r"<(/?)switch\b[^>]*>", r"<\1g>", body)
    body = re.sub(r"<(inkscape|sodipodi):([\w-]+)\b[^>]*?(/>|>.*?</\1:\2>)", "", body, flags=re.S)
    body = re.sub(r"<title\b.*?</title>|<desc\b.*?</desc>", "", body, flags=re.S)
    body = re.sub(r'\s(?:inkscape|sodipodi):[\w-]+\s*=\s*"[^"]*"', "", body)
    for i in set(re.findall(r'\bid\s*=\s*"([^"]+)"', body)):
        used = len(re.findall(rf"#{re.escape(i)}\b", body))
        body = re.sub(rf'\s*\bid\s*=\s*"{re.escape(i)}"', f' id="{tag}{i}"' if used else "", body)
        body = re.sub(rf"#{re.escape(i)}(?=[\"')])", f"#{tag}{i}", body) if used else body
    if name.startswith("Belgian"):  # the files use pure screen colours; these are read off the pictures of the code
        for a, b in (("rgb(255,0,0)", "#D40021"), ('"red"', '"#D40021"'), ("rgb(0,0,255)", "#0061A6"), ("rgb(255,129,0)", "#F7CB00")):
            body = body.replace(a, b)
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
        out += rays(100, y, 46, 62, "#E0A800") if flashing and c in lit else ""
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
