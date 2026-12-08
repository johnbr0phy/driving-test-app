"""Draw the Norway road sign, road marking and traffic light pictures into public/signs/no/.

Usage, from the repo root: python3 -I tools/practice/nopics/road.py

Original drawings. Shapes, colours, symbols and dash lengths follow the pictures in
skiltforskriften on Lovdata (signs §§ 4 to 20, markings § 22, signals § 24) and Statens
vegvesen's sign page. road.json beside this file lists the official number of each picture
and the questions that use it. Each file is 200 x 200.
"""
import os

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "public", "signs", "no")
RED, BLUE, BLACK, WHITE, YELLOW = "#CC2E22", "#23479B", "#111111", "#FFFFFF", "#F5C518"
FONT = 'font-family="Arial, Helvetica, sans-serif" font-weight="700"'


def svg(body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">{body}</svg>\n'


def poly(points, fill, extra=""):
    return f'<polygon points="{" ".join(f"{x:g},{y:g}" for x, y in points)}" fill="{fill}"{extra}/>'


def rect(x, y, w, h, fill, rx=0, extra=""):
    r = f' rx="{rx:g}"' if rx else ""
    return f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}"{r} fill="{fill}"{extra}/>'


def line(d, colour, width, extra=""):
    return f'<path d="{d}" fill="none" stroke="{colour}" stroke-width="{width:g}"{extra}/>'


def put(x, y, scale, body):
    return f'<g transform="translate({x:g} {y:g}) scale({scale:g})">{body}</g>'


def text(x, y, size, value, colour=BLACK, extra=""):
    return f'<text x="{x:g}" y="{y:g}" {FONT} font-size="{size:g}" text-anchor="middle" fill="{colour}"{extra}>{value}</text>'


# ---------- sign frames ----------

def triangle(inner):
    return (f'<polygon points="100,21 192,179 8,179" fill="{RED}" stroke="{RED}" stroke-width="16" stroke-linejoin="round"/>'
            + poly([(100, 47.5), (168.5, 166), (31.5, 166)], WHITE) + inner)


def disc(inner, ground=WHITE):
    return f'<circle cx="100" cy="100" r="98" fill="{RED}"/><circle cx="100" cy="100" r="74" fill="{ground}"/>' + inner


def panel(w, h, inner, ground=BLUE, rim=WHITE):
    """Rectangular sign, w x h, centred, with a thin outer edge of the ground colour and a rim line."""
    x, y = (200 - w) / 2, (200 - h) / 2
    return (rect(x, y, w, h, ground, 9)
            + f'<rect x="{x + 4:g}" y="{y + 4:g}" width="{w - 8:g}" height="{h - 8:g}" rx="6" fill="none" stroke="{rim}" stroke-width="4"/>' + inner)


def plate(x, y, w, h, border=5):
    """White supplementary plate with a black border."""
    return rect(x, y, w, h, BLACK, 4) + rect(x + border, y + border, w - 2 * border, h - 2 * border, WHITE, 1)


# ---------- symbols ----------

def car(x, colour):
    """Front view of a car, 56 wide, with its left edge at x."""
    return (f'<g transform="translate({x} 76)" fill="{colour}">'
            '<path fill-rule="evenodd" d="M13 0 H43 Q46 0 47 3 L51 19 Q56 21 56 26 V38 H0 V26 Q0 21 5 19 L9 3 Q10 0 13 0 Z '
            'M14 5 L10.500 19 H45.500 L42 5 Z"/>'
            '<rect x="0" y="40.500" width="56" height="3.500"/>'
            '<rect x="4" y="44" width="10" height="6" rx="1.500"/><rect x="42" y="44" width="10" height="6" rx="1.500"/>'
            f'<circle cx="8" cy="29" r="3.600" fill="{WHITE}"/><circle cx="48" cy="29" r="3.600" fill="{WHITE}"/></g>')


def front_car(colour, ground):
    """Front view of a car, 100 x 88, with the window and lamps in the ground colour."""
    return (f'<path fill="{colour}" fill-rule="evenodd" d="M24 0 H76 Q83 0 85 7 L92 32 Q100 35 100 44 V65 H0 V44 Q0 35 8 32 L15 7 Q17 0 24 0 Z '
            'M25 8 L18 32 H82 L75 8 Z"/>' + rect(0, 68, 100, 7, colour)
            + rect(8, 75, 16, 13, colour, 2) + rect(76, 75, 16, 13, colour, 2)
            + "".join(f'<circle cx="{x}" cy="48" r="8.500" fill="{colour}" stroke="{ground}" stroke-width="4"/>' for x in (12, 88)))


def motorcycle():
    """Rider on a motorcycle heading left, 120 x 90."""
    return (f'<g fill="none" stroke="{BLACK}" stroke-width="5"><circle cx="20" cy="70" r="17.500"/><circle cx="100" cy="70" r="17.500"/></g>'
            f'<g fill="none" stroke="{BLACK}" stroke-linecap="round"><path d="M20 70 L35 38" stroke-width="6"/>'
            '<path d="M62 75 H100" stroke-width="6"/><path d="M60 24 L44 36 L34 35" stroke-width="8" stroke-linejoin="round"/></g>'
            f'<path fill="{BLACK}" d="M18 45 Q19 34 34 27 L40 38 Q50 32 60 40 L84 41 L118 35 L120 43 L96 51 L88 68 Q84 79 74 79 H50 Q43 79 41 70 L36 54 L22 52 Z"/>'
            f'<path fill="{BLACK}" d="M56 17 Q66 12 74 20 Q86 32 87 46 H64 Q66 34 56 27 Z"/>'
            f'<circle cx="57" cy="7" r="9.500" fill="{BLACK}"/><path d="M47 6 H55" stroke="{WHITE}" stroke-width="3.500"/>')


def bus(colour, ground):
    """Side view of a bus heading left, 150 x 56."""
    windows = poly([(12, 6), (34.5, 6), (34.5, 22), (7, 22)], ground) + "".join(rect(x, 6, w, 16, ground) for x, w in ((38, 34.5), (76, 33.5), (113, 32)))
    return (f'<path fill="{colour}" d="M11 0 H146 Q150 0 150 4 V44 H2 Q0 44 0 41 L1 29 L7 4 Q8 0 11 0 Z"/>' + windows
            + "".join(f'<circle cx="{x}" cy="43" r="11.500" fill="{colour}" stroke="{ground}" stroke-width="3.500"/>' for x in (31, 111)))


def arrow_up(x, top, bottom, colour, width=17, head=47, depth=34):
    """Straight arrow with swept back barbs, as on the lane signs."""
    h, w = head / 2, width / 2
    return poly([(x, top), (x + h, top + depth * .72), (x + h, top + depth * 1.15), (x + w, top + depth * .68), (x + w, bottom),
                 (x - w, bottom), (x - w, top + depth * .68), (x - h, top + depth * 1.15), (x - h, top + depth * .72)], colour)


def stop_letters():
    """The word STOP in narrow strokes, 66 high."""
    return (f'<g fill="none" stroke="{WHITE}" stroke-width="13">'
            '<path d="M54 85 V82 Q54 73.500 43 73.500 Q32 73.500 32 84 Q32 92 42 97 Q55 103 55 115 Q55 126.500 43 126.500 Q31 126.500 31 117 V114"/>'
            '<path d="M66 73.500 H98 M82 73.500 V133"/><rect x="108.500" y="73.500" width="23" height="53" rx="11.500"/>'
            '<path d="M149.500 133 V73.500 H158 Q171 73.500 171 88 Q171 102.500 158 102.500 H149.500"/></g>')


def walker(colour):
    """Walking person, 24 x 52."""
    return (f'<circle cx="12" cy="5.500" r="5.500" fill="{colour}"/>'
            f'<path d="M8 13 H16 V31 H8 Z" fill="{colour}" stroke="{colour}" stroke-width="3" stroke-linejoin="round"/>'
            + line("M14 31 L20 50 M10 31 L4 50 M16 15 L22 29 M8 15 L2 29", colour, 5, ' stroke-linecap="round"'))


def home_zone():
    """Positions measured on the picture of sign 540."""
    child = (f'<circle cx="103.500" cy="131" r="5" fill="{WHITE}"/><circle cx="93" cy="159.500" r="6" fill="{WHITE}"/>'
             + line("M109 141 L113 150", WHITE, 10, ' stroke-linecap="round"')
             + line("M106 139 L100.500 144 L99.500 150 M112 139 L119 140.500 L122.500 146 M114 152 L118.500 159 L128.500 158.500 M112 152 L109.500 160 L105 166.500",
                    WHITE, 4.5, ' stroke-linecap="round" stroke-linejoin="round"'))
    house = f'<path fill="{WHITE}" fill-rule="evenodd" d="M15 0 L31 18 H27 V42 H18 V31 H12 V42 H3 V18 H-1 Z M11 17 V23 H19 V17 Z"/>'
    return (panel(150, 200, "", WHITE, BLACK) + text(100, 47, 38, "Sone") + rect(44.5, 68.5, 111.5, 114, BLUE, 5)
            + put(76.5, 77, .24, front_car(WHITE, BLUE)) + put(121.5, 75.5, .92, house)
            + put(53, 105.5, 1.04, walker(WHITE)) + put(5.3, 0, 1, child))


def stripes(x, w):
    """Barrier board with diagonal bands that run down to the right."""
    out = f'<clipPath id="c"><rect x="{x}" y="0" width="{w}" height="200"/></clipPath><g clip-path="url(#c)">' + rect(x, 0, w, 200, BLACK)
    for y in (2, 106):
        out += poly([(x, y), (x + w, y + w), (x + w, y + w + 52), (x, y + 52)], YELLOW)
    return out + "</g>"


# ---------- road markings, seen from above, travel up the picture ----------

ROAD, GRASS, PAINT, LINE_YELLOW = "#45484D", "#86A868", "#FFFFFF", "#FFCB1F"
LANE, WARNING, DIVIDER = (15, 45), (45, 15), (16, 14)


def dashed(x, colour, pattern, width=10, top=0, bottom=200, first=None):
    """Broken line at x. pattern is (dash, gap). Lane line 1 to 3, warning line 3 to 1 (§ 22)."""
    dash, gap = pattern
    y, out = (first if first is not None else top + gap / 2), ""
    while y < bottom:
        a, b = max(y, top), min(y + dash, bottom)
        out += rect(x - width / 2, a, width, b - a, colour) if b > a else ""
        y += dash + gap
    return out


def solid(x, colour, width=10):
    return rect(x - width / 2, 0, width, 200, colour)


def clip_round(body):
    return f'<clipPath id="r"><rect width="200" height="200" rx="10"/></clipPath><g clip-path="url(#r)">{body}</g>'


def two_way(marks):
    """Road with one lane each way."""
    return clip_round(rect(0, 0, 200, 200, GRASS) + rect(18, 0, 164, 200, ROAD) + solid(28, PAINT, 4) + solid(172, PAINT, 4) + marks)


def same_way(marks):
    """One-way carriageway with two lanes. The left edge line is yellow there (N302:2025, 5.2 and table 3.1-1)."""
    return clip_round(rect(0, 0, 200, 200, GRASS) + rect(18, 0, 164, 200, ROAD) + solid(28, LINE_YELLOW, 5) + solid(172, PAINT, 4) + marks)


def give_way_line():
    """T-junction. From marking 1022: four triangles on the right lane, pitch 24%, base 11 to 12% and length 16% of the lane,
    just before the kerb starts to curve."""
    road = rect(0, 6, 200, 95, ROAD) + f'<path d="M-14 101 A23 23 0 0 1 9 124 V200 H191 V124 A23 23 0 0 1 214 101 Z" fill="{ROAD}"/>'
    edges = line("M0 13 H200 M-14 96 A28 28 0 0 1 14 124 V200 M214 96 A28 28 0 0 0 186 124 V200", PAINT, 4)
    middle = line("M-8 54.500 H200", LINE_YELLOW, 5, ' stroke-dasharray="39 13"') + rect(97, 126, 6, 74, LINE_YELLOW)
    teeth = "".join(poly([(x - 4.9, 126), (x + 4.9, 126), (x, 139)], PAINT) for x in (114.2, 133.7, 153.2, 172.7))
    return clip_round(rect(0, 0, 200, 200, GRASS) + road + edges + middle + teeth)


def acceleration_lane():
    """Slip road from the lower right that runs beside a two-lane carriageway and ends in a taper (N302:2025, figure 7.6.5-1)."""
    ramp = f'<path d="M100 0 V4 L155 60 V102 Q157 146 210 174 V216 H168 Q112 184 110 142 H100 Z" fill="{ROAD}"/>'
    return clip_round(rect(0, 0, 200, 200, GRASS) + rect(12, 0, 100, 200, ROAD) + ramp
                      + solid(20, LINE_YELLOW, 5) + dashed(62, PAINT, LANE, 6)
                      + line("M105 -2 V10 L148 56 V104 Q150 152 208 182", PAINT, 4)
                      + line("M105 147 V200", PAINT, 4) + line("M110 147 Q114 184 164 212", LINE_YELLOW, 4)
                      + dashed(105, PAINT, DIVIDER, 7, 36, 142, 36))


def slanted_arrow():
    return put(62, 104, .8, '<g transform="rotate(27)">' + poly([(0, -64), (23, -14), (8, -18), (8, 56), (-8, 56), (-8, -18), (-23, -14)], PAINT) + "</g>")


def right_arrow():
    return (f'<path d="M117 178 V92 Q117 78 129 78 H132 V58 L158 86 L132 114 V94 H129 V178 Z" fill="{PAINT}"/>')


def zebra():
    return two_way(dashed(100, LINE_YELLOW, WARNING, 8, 0, 52, 7) + dashed(100, LINE_YELLOW, WARNING, 8, 148, 200, 148)
                   + "".join(rect(x, 66, 11, 68, PAINT) for x in (34.5, 54.5, 74.5, 94.5, 114.5, 134.5, 154.5)))


# ---------- signals ----------

ON = {"r": "#FF3427", "y": "#FFC91A", "g": "#1FC46B", "w": "#FFFFFF"}
OFF = {"r": "#3A1714", "y": "#3A3012", "g": "#10301F", "w": "#33363A"}


def lamp(x, y, r, colour, lit):
    return f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}" fill="{(ON if lit else OFF)[colour]}" stroke="#D9DCE0" stroke-width="{r * .1:.1f}"/>'


def head(x, lit, width=72, arrow=False):
    """Three-light signal head, 200 high, centred on x. lit holds the letters of the lights that are on."""
    out = rect(x - width / 2, 1, width, 198, BLACK, 12)
    for y, c in ((36, "r"), (100, "y"), (164, "g")):
        if arrow:
            colour = (ON if c in lit else OFF)[c]
            out += (f'<circle cx="{x}" cy="{y}" r="28" fill="#000000" stroke="#D9DCE0" stroke-width="2.800"/>'
                    + line(f"M{x + 1} {y - 18} L{x - 14} {y} L{x + 1} {y + 18} M{x - 4} {y} H{x + 20}", colour, 9))
        else:
            out += lamp(x, y, 28, c, c in lit)
    return out


def rays(x, y, inner, outer, colour):
    """Short rays round a light, the sign for flashing in these pictures."""
    k = .7071
    d = "".join(f"M{x + a * inner:.1f} {y + b * inner:.1f} L{x + a * outer:.1f} {y + b * outer:.1f} "
                for a, b in ((1, 0), (k, k), (0, 1), (-k, k), (-1, 0), (-k, -k), (0, -1), (k, -k)))
    return line(d.strip(), colour, 5, ' stroke-linecap="round"')


def lane_signal(inner):
    return rect(2, 2, 196, 196, BLACK, 12) + inner


def signal_over_sign():
    small = "".join(lamp(100, y, 15.5, c, c == "g") for y, c in ((21, "r"), (57, "y"), (93, "g")))
    return (rect(95, 100, 10, 100, "#7C828A") + rect(78, 0, 44, 114, BLACK, 8) + small
            + put(52, 112, .48, f'<g transform="rotate(180 100 90)">{triangle("")}</g>'))


bar = f'<path d="M43 43 L157 157" stroke="{RED}" stroke-width="14"/>'

PICTURES = {
    # give way and priority signs
    "give-way": f'<g transform="rotate(180 100 100)">{triangle("")}</g>',
    "stop": poly([(59, 1), (141, 1), (199, 59), (199, 141), (141, 199), (59, 199), (1, 141), (1, 59)], WHITE)
    + poly([(61.5, 7), (138.5, 7), (193, 61.5), (193, 138.5), (138.5, 193), (61.5, 193), (7, 138.5), (7, 61.5)], RED) + stop_letters(),
    "priority-road": poly([(100, 1), (199, 100), (100, 199), (1, 100)], BLACK) + poly([(100, 12), (188, 100), (100, 188), (12, 100)], WHITE)
    + poly([(100, 41), (159, 100), (100, 159), (41, 100)], BLACK) + poly([(100, 46), (154, 100), (100, 154), (46, 100)], YELLOW),
    "dangerous-junction": triangle(
        f'<path d="M75 106 L125 156 M125 106 L75 156" stroke="{BLACK}" stroke-width="13"/>'),
    "priority-junction": triangle(
        poly([(100, 71), (112, 87), (112, 163), (100, 151), (88, 163), (88, 87)], BLACK)
        + f'<rect x="66" y="113" width="68" height="12" fill="{BLACK}"/>'),
    "give-way-oncoming": disc(
        f'<rect x="62" y="47" width="17.500" height="80" fill="{BLACK}"/>' + poly([(43.5, 118), (70.75, 124), (98, 118), (70.75, 157)], BLACK)
        + f'<rect x="119.500" y="74" width="17.500" height="79" fill="{RED}"/>' + poly([(101, 81), (128.25, 75), (155.5, 81), (128.25, 42)], RED)),
    "oncoming-gives-way": panel(
        198, 198, rect(51, 35, 21, 95, RED) + poly([(29, 119), (61.5, 125), (94, 119), (61.5, 167)], RED)
        + rect(128, 70, 21, 94, WHITE) + poly([(106, 81), (138.5, 75), (171, 81), (138.5, 33)], WHITE)),
    # prohibition signs
    "no-motorcycles": disc(put(42, 55, .97, motorcycle()) + bar),
    "no-u-turns": disc(line("M128 155 V81 A28 28 0 0 0 72 81 V140", BLACK, 18) + poly([(53, 128), (72, 133), (91, 128), (72, 158)], BLACK) + bar),
    "no-overtaking": disc(car(38, RED) + car(107, BLACK)),
    "speed-60": disc(text(100, 139, 110, "60")),
    "no-stopping": disc(f'<path d="M43 43 L157 157 M157 43 L43 157" stroke="{RED}" stroke-width="14"/>', BLUE),
    "no-parking": disc(f'<path d="M43 43 L157 157" stroke="{RED}" stroke-width="14"/>', BLUE),
    # information signs
    "motorway": panel(146, 200, poly([(91, 14), (98, 14), (97, 75), (82, 75)], WHITE) + poly([(102, 14), (109, 14), (118, 75), (103, 75)], WHITE)
                      + rect(39, 77, 122, 5, WHITE) + poly([(62, 82), (71, 82), (69, 93), (64, 93)], WHITE) + poly([(129, 82), (138, 82), (136, 93), (131, 93)], WHITE)
                      + poly([(78, 96), (96, 96), (93, 182), (63, 182)], WHITE) + poly([(104, 96), (122, 96), (137, 182), (107, 182)], WHITE)),
    "motor-traffic-road": panel(146, 200, put(49, 55, 1.02, front_car(WHITE, BLUE))),
    "bus-lane": panel(198, 198, put(18, 72, 1.09, bus(WHITE, BLUE))),
    "bus-stop": panel(198, 127, put(18, 68, 1.09, bus(WHITE, BLUE))),
    "two-plus-lane": panel(198, 198, f'<path fill="{WHITE}" d="M62 41 H138 Q147 41 150 50 L161 86 Q173 90 173 103 V146 H160 V160 Q160 165 155 165 H141 Q136 165 136 160 V146 H64 V160 Q64 165 59 165 H45 Q40 165 40 160 V146 H27 V103 Q27 90 39 86 L50 50 Q53 41 62 41 Z"/>'
                           + text(100, 122, 72, "2+")),
    "passing-place": panel(198, 198, poly([(40, 170), (40, 30), (68, 30), (100, 116), (132, 30), (160, 30), (160, 170), (135, 170), (135, 82), (106, 163), (94, 163), (65, 82), (65, 170)], WHITE)),
    "merging": panel(128, 200, line("M66 180 V150 Q66 136 76 124 L92 104 Q100 94 100 80 V44 M134 180 V150 Q134 136 124 124 L108 104 Q100 94 100 80", RED, 17)
                     + poly([(100, 20), (126, 44), (126, 63), (108.5, 48), (91.5, 48), (74, 63), (74, 44)], RED), WHITE, BLACK),
    "lane-ends": panel(146, 200, line("M60 184 V142 Q60 128 69 118 L101 86", RED, 16) + poly([(72, 81), (84, 70), (113, 70), (113, 98), (101, 110), (101, 88), (95, 82)], RED)
                       + arrow_up(138, 20, 184, BLACK, 16, 44, 32), WHITE, BLACK),
    "home-zone": home_zone(),
    # plates
    "parking-motorcycle": rect(40, 0, 120, 120, BLUE, 7) + f'<rect x="43" y="3" width="114" height="114" rx="5" fill="none" stroke="{WHITE}" stroke-width="3"/>'
    + line("M82 103 V25 H97 Q122 25 122 46.500 Q122 68 97 68 H82", WHITE, 17) + plate(30, 124, 140, 76, 4) + put(62, 131, .68, motorcycle()),
    "times-plate": plate(1, 34, 198, 132) + text(100, 76, 34, "08-17") + text(100, 113, 34, "(08-15)") + text(100, 150, 34, "10-16", RED),
    "route-plate": plate(1, 1, 198, 198, 7) + line("M100 182 V124 Q100 100 124 100 H182", BLACK, 30) + line("M110 22 V100 M22 110 H104", BLACK, 10),
    "striped-board": stripes(74, 52) + f'<rect x="75" y="1" width="50" height="198" fill="none" stroke="{BLACK}" stroke-width="2"/>',
    # road markings
    "yellow-lane-line": two_way(dashed(100, LINE_YELLOW, LANE)),
    "yellow-warning-line": two_way(dashed(100, LINE_YELLOW, WARNING)),
    "yellow-solid-line": two_way(solid(100, LINE_YELLOW)),
    "yellow-solid-and-broken": two_way(solid(93, LINE_YELLOW) + dashed(107, LINE_YELLOW, LANE)),
    "yellow-double-broken": two_way(dashed(93, LINE_YELLOW, WARNING) + dashed(107, LINE_YELLOW, WARNING)),
    "white-lane-line": same_way(dashed(100, PAINT, LANE)),
    "white-warning-line": same_way(dashed(100, PAINT, WARNING)),
    "acceleration-lane": acceleration_lane(),
    "triangle-line": give_way_line(),
    "slanted-arrow": same_way(dashed(100, PAINT, LANE) + slanted_arrow()),
    "right-arrow-lane": same_way(solid(100, PAINT) + right_arrow()),
    "zebra": zebra(),
    # signals
    "signal-red-yellow": head(100, "ry"),
    "signal-yellow": head(100, "y"),
    "signal-green-left-red": head(54, "r", 76, True) + head(146, "g", 76),
    "signal-green-give-way": signal_over_sign(),
    "lane-red-cross": lane_signal(line("M44 44 L88 88 M112 112 L156 156 M156 44 L112 88 M88 112 L44 156", ON["r"], 25)),
    "lane-yellow-arrow": lane_signal(poly([(44, 38), (68, 62), (68, 132), (138, 132), (162, 156), (44, 156)], ON["y"]) + line("M154 46 L92 108", ON["y"], 25)),
    "red-flashing": rect(1, 56, 198, 88, BLACK, 9) + lamp(44.5, 100, 24, "r", True) + rays(44.5, 100, 31, 37, ON["r"]) + lamp(155.5, 100, 24, "r", False),
    "crossing-white-flashing": f'<path d="M22 34 H178 L100 160 Z" fill="{BLACK}" stroke="{BLACK}" stroke-width="40" stroke-linejoin="round"/>'
    + lamp(56, 50, 25, "r", False) + lamp(144, 50, 25, "r", False) + lamp(100, 116, 25, "w", True) + rays(100, 116, 32, 38, ON["w"]),
}

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for name, body in PICTURES.items():
        with open(os.path.join(OUT, name + ".svg"), "w", encoding="utf-8") as f:
            f.write(svg(body))
    print(len(PICTURES), "pictures")
