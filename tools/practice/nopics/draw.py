"""Draw the Norway road sign, sea mark and boat light pictures into public/signs/no/.

Usage, from the repo root: python3 -I tools/practice/nopics/draw.py

Original drawings. Road signs follow the shapes and colours of skiltforskriften and Statens
vegvesen's sign page. Sea marks follow Kystverket's overview "Sjømerker" (IALA region A).
Boat lights follow Sjøveisreglene. Each file is 200 x 200.
"""
import os

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "public", "signs", "no")
RED, BLUE, BLACK, WHITE, YELLOW = "#CC2E22", "#23479B", "#111111", "#FFFFFF", "#F5C518"


def svg(body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">{body}</svg>\n'


def poly(points, fill):
    return f'<polygon points="{" ".join(f"{x:g},{y:g}" for x, y in points)}" fill="{fill}"/>'


# ---------- road sign frames ----------

def triangle(inner):
    return (f'<polygon points="100,21 192,179 8,179" fill="{RED}" stroke="{RED}" stroke-width="16" stroke-linejoin="round"/>'
            + poly([(100, 47.5), (168.5, 166), (31.5, 166)], WHITE) + inner)


def disc(inner, ground=WHITE):
    return f'<circle cx="100" cy="100" r="98" fill="{RED}"/><circle cx="100" cy="100" r="74" fill="{ground}"/>' + inner


def car(x, colour):
    """Front view of a car, 56 wide, with its left edge at x."""
    return (f'<g transform="translate({x} 76)" fill="{colour}">'
            '<path fill-rule="evenodd" d="M13 0 H43 Q46 0 47 3 L51 19 Q56 21 56 26 V38 H0 V26 Q0 21 5 19 L9 3 Q10 0 13 0 Z '
            'M14 5 L10.500 19 H45.500 L42 5 Z"/>'
            '<rect x="0" y="40.500" width="56" height="3.500"/>'
            '<rect x="4" y="44" width="10" height="6" rx="1.500"/><rect x="42" y="44" width="10" height="6" rx="1.500"/>'
            f'<circle cx="8" cy="29" r="3.600" fill="{WHITE}"/><circle cx="48" cy="29" r="3.600" fill="{WHITE}"/></g>')


# ---------- sea marks ----------

def scene(mark):
    return ('<rect width="200" height="200" rx="10" fill="#DCEBF5"/>' + mark
            + '<path d="M0 164 Q12 158 25 164 T50 164 T75 164 T100 164 T125 164 T150 164 T175 164 T200 164 V190 Q200 200 190 200 H10 Q0 200 0 190 Z" fill="#4C86AE"/>')


def buoy(bands, base, light=YELLOW):
    """Tapered buoy with equal horizontal bands, listed from the top, and rays for its light."""
    top, bottom = 34, 146
    h = (bottom - top) / len(bands)
    half = lambda y: 13 + (y - top) * 15 / (bottom - top)
    body = "".join(poly([(100 - half(top + i * h), top + i * h), (100 + half(top + i * h), top + i * h),
                         (100 + half(top + (i + 1) * h), top + (i + 1) * h), (100 - half(top + (i + 1) * h), top + (i + 1) * h)], c)
                   for i, c in enumerate(bands))
    return (f'<rect x="52" y="146" width="96" height="30" rx="5" fill="{base}"/>' + body
            + f'<path d="M80 46 L52 36 M80 54 L52 64 M120 46 L148 36 M120 54 L148 64" stroke="{light}" stroke-width="4" stroke-linecap="round"/>')


# ---------- lights at night ----------

def night(lights):
    """Lights only, with no hull, so the picture shows what a lookout sees."""
    out = ('<rect width="200" height="200" rx="10" fill="#0B1526"/>'
           '<path d="M0 156 H200 V190 Q200 200 190 200 H10 Q0 200 0 190 Z" fill="#14263F"/>')
    for x, y, c in lights:
        out += f'<circle cx="{x}" cy="{y}" r="21" fill="{c}" opacity=".22"/><circle cx="{x}" cy="{y}" r="11" fill="{c}"/>'
    return out


LIGHT_RED, LIGHT_GREEN, SEA_RED = "#FF3B30", "#21D07A", "#D3202E"

PICTURES = {
    "dangerous-junction": triangle(
        f'<path d="M75 106 L125 156 M125 106 L75 156" stroke="{BLACK}" stroke-width="13"/>'),
    "priority-junction": triangle(
        poly([(100, 71), (112, 87), (112, 163), (100, 151), (88, 163), (88, 87)], BLACK)
        + f'<rect x="66" y="113" width="68" height="12" fill="{BLACK}"/>'),
    "give-way-oncoming": disc(
        f'<rect x="62" y="47" width="17.500" height="80" fill="{BLACK}"/>' + poly([(43.5, 118), (70.75, 124), (98, 118), (70.75, 157)], BLACK)
        + f'<rect x="119.500" y="74" width="17.500" height="79" fill="{RED}"/>' + poly([(101, 81), (128.25, 75), (155.5, 81), (128.25, 42)], RED)),
    "no-overtaking": disc(car(38, RED) + car(107, BLACK)),
    "no-stopping": disc(f'<path d="M43 43 L157 157 M157 43 L43 157" stroke="{RED}" stroke-width="14"/>', BLUE),
    "no-parking": disc(f'<path d="M43 43 L157 157" stroke="{RED}" stroke-width="14"/>', BLUE),
    "east-mark": scene(buoy([BLACK, YELLOW, BLACK], BLACK)),
    "isolated-danger-mark": scene(buoy([BLACK, SEA_RED, BLACK, SEA_RED], BLACK)),
    "port-mark": scene(buoy([SEA_RED], SEA_RED, SEA_RED)),
    "lights-red-over-green": night([(100, 52, LIGHT_RED), (100, 100, LIGHT_GREEN)]),
}

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for name, body in PICTURES.items():
        with open(os.path.join(OUT, name + ".svg"), "w", encoding="utf-8") as f:
            f.write(svg(body))
    print(len(PICTURES), "pictures")
