"""Every picture: how it is made, its alt text, its official number, and the questions that show it.

Alt texts say what is visible, not what it means. A question gets a picture only when the picture does not
give the answer away. "make" is missing when the file already existed before this folder.
"""
import build as b

HU = "KRESZ, decree 1/1975 (II. 5.) KPM-BM, figure "
BE = "Belgian Highway Code, Royal Decree of 1 December 1975, "
US = "MUTCD 11th Edition, "
PICS, QUESTIONS = {}, {}


def pic(name, questions, make, alt, official, files=()):
    PICS[name] = {"make": make, "alt": alt, "official": official, "files": list(files)}
    for q in questions.split():
        prefix = {"hu": "HUKRZ-", "be": "BEDRV-", "us": ""}[name.split("/")[0]] if "/" in name else ""
        assert prefix + q not in QUESTIONS, q
        QUESTIONS[prefix + q] = name


def sign(name, questions, files, alt, official, **kw):
    f = files if isinstance(files, tuple) else (files,)
    make = (lambda: b.one(f[0])) if len(f) == 1 else (lambda: b.beside(*f)) if kw.pop("beside", False) else (lambda: b.over(*f, **kw))
    pic(name, questions, make, alt, official, f)


def reuse(name, questions):
    """A picture another test already uses."""
    for q in questions.split():
        assert q not in QUESTIONS, q
        QUESTIONS[q] = name


TRI = "Red-bordered triangle with "

# ---------- Hungary ----------
h = lambda x: "Hungary_road_sign_" + x
sign("hu/bend-left", "WRN-002", h("A-001"), TRI + "a black line that curves to the left.", HU + "64")
sign("hu/double-bend", "WRN-003", h("A-004"), TRI + "a black line that bends right and then left.", HU + "67")
sign("hu/slope", "WRN-004", h("A-005"), TRI + "a black slope marked 10%.", HU + "68")
sign("hu/road-edges-closer", "WRN-005", h("A-007"), TRI + "two black lines that move closer together.", HU + "70")
sign("hu/arrows-up-and-down", "WRN-006", h("A-037"), TRI + "one black arrow down and one up.", HU + "72")
sign("hu/car-over-edge", "WRN-007", h("A-011"), TRI + "a car tipping over an edge into water.", HU + "74")
sign("hu/two-bumps", "WRN-008", h("A-013"), TRI + "two black bumps and a dip between them.", HU + "76")
sign("hu/one-bump", "WRN-009", h("A-014"), TRI + "one black bump.", HU + "75")
sign("hu/car-wavy-lines", "WRN-010", h("A-016"), TRI + "a car with wavy lines behind it.", HU + "77")
pic("hu/stones-from-wheel", "WRN-011", b.hu_loose_stones, TRI + "a car whose wheel throws up stones.", HU + "78", (h("A-017"),))
pic("hu/rocks-from-slope", "WRN-012", b.hu_falling_rocks, TRI + "rocks coming off a steep slope.", HU + "79", (h("A-017"),))
sign("hu/person-with-shovel", "WRN-013", h("A-025"), TRI + "a person digging with a shovel.", HU + "80")
sign("hu/windsock", "WRN-014", h("A-052"), TRI + "a striped windsock.", HU + "82")
sign("hu/person-on-stripes", "WRN-015", h("A-020"), TRI + "a person walking on stripes.", HU + "83")
sign("hu/children-plate", "WRN-016", (h("A-021"), h("H-018")), TRI + "two running children, and a plate below with a distance between two arrows.", HU + "84, with the plate of figure 97")
sign("hu/stag", "WRN-017", h("A-024"), TRI + "a leaping stag.", HU + "86")
sign("hu/three-lights", "WRN-018", h("A-026"), TRI + "a red, a yellow and a green dot in a column.", HU + "87")
sign("hu/black-x", "WRN-019", h("A-027"), TRI + "a black X.", HU + "88")
sign("hu/thick-bar-crossed", "WRN-020", h("A-028"), TRI + "a thick upright arrow crossed by a thinner bar.", HU + "89")
sign("hu/exclamation-plate", "WRN-022", (h("A-053"), h("H-031")), TRI + "a black exclamation mark, and a plate below with a tilted car on an uneven road.", HU + "94/a")
sign("hu/give-way", "REG-001 PRI-021", h("B-001"), "Triangle pointing down with a red border and a white centre.", HU + "9")
sign("hu/stop", "REG-002", h("B-002"), "Red octagon with the white word STOP.", HU + "11")
sign("hu/yellow-diamond", "REG-003", h("B-003"), "Yellow diamond with a white edge.", HU + "5")
sign("hu/yellow-diamond-plate", "REG-004", (h("B-003"), h("H-001")), "Yellow diamond with a white edge, and a plate below with a thick bent line and two thin lines.", HU + "7", split=136)
sign("hu/white-and-red-arrow-square", "REG-005", h("B-006"), "Blue square with a white arrow up and a red arrow down.", HU + "14")
pic("hu/black-and-red-arrow-round", "REG-006", b.hu_oncoming_first, "White disc with a red border, a black arrow down and a red arrow up.", HU + "13", (h("C-002"),))
sign("hu/speed-60", "REG-007", h("C-033-60"), "White disc with a red border and the number 60.", HU + "30")
sign("hu/speed-70", "REG-008", h("C-033-70"), "White disc with a red border and the number 70.", HU + "30")
sign("hu/speed-40-place-name", "REG-009", (h("E-020"), h("C-033-40")), "White board with a place name, and beside it a white disc with a red border and the number 40.", HU + "131/a and 30", beside=True)
sign("hu/white-disc-black-bar", "REG-011", h("C-043"), "White disc with one black diagonal bar.", HU + "59")
sign("hu/speed-rain-plate", "REG-012", (h("C-033-60"), h("H-027")), "White disc with a red border and the number 60, and a plate below with a cloud and rain.", HU + "30, with the plate of figure 97/b")
sign("hu/red-car-black-car", "REG-013", h("C-031"), "White disc with a red border, a red car and a black car side by side.", HU + "32")
sign("hu/red-disc-white-bar", "REG-014", h("C-001"), "Red disc with a white horizontal bar.", HU + "53")
sign("hu/empty-red-ring", "REG-015", h("C-002"), "White disc with a red border and nothing inside.", HU + "40")
sign("hu/left-arrow-crossed", "REG-016", h("C-028"), "White disc with a red border and a black left arrow crossed by a red bar.", HU + "28")
sign("hu/u-arrow-crossed", "REG-017", h("C-030"), "White disc with a red border and a black U-shaped arrow crossed by a red bar.", HU + "29")
sign("hu/two-vehicles-distance", "REG-018", h("C-026"), "White disc with a red border, two cars one behind the other and a distance above them.", HU + "31")
sign("hu/vam-zoll", "REG-019", h("C-034"), "White disc with a red border and a word above and below a black line.", HU + "34")
sign("hu/red-x-tow-plate", "REG-020", (h("C-048"), h("H-048")), "Blue disc with a red border and a red X, and a plate below with a tow truck lifting a car.", HU + "60, with the plate of figure 63/b")
sign("hu/one-red-stripe", "REG-021 REG-022", h("C-047"), "Blue disc with a red border and one red diagonal stripe.", HU + "61")
sign("hu/arrow-up-and-right", "REG-023 REG-024", h("D-005"), "Blue disc with a white arrow up that also branches to the right.", HU + "19")
sign("hu/three-arrows-circle", "REG-025", h("D-017"), "Blue disc with three white arrows in a circle.", HU + "23")
sign("hu/blue-50", "REG-026", h("D-021"), "Blue disc with the white number 50.", HU + "24")
sign("hu/tyre-chain", "REG-027", h("D-033"), "Blue disc with a white tyre wrapped in a chain.", HU + "26/l")
pic("hu/30-ovezet", "REG-028", b.hu_speed_zone, "White board with a red-ringed 30 and a word in Hungarian below it.", HU + "53/a", (h("E-028"),))
sign("hu/houses-people-car", "REG-029", h("E-043"), "Blue board with a car, a house, a walking person and a child with a ball.", HU + "122")
pic("hu/dead-end-bicycle", "REG-030", b.hu_dead_end_bicycle, "Blue square with a white road, a red bar across it and a bicycle beyond the bar.", HU + "106/a")
sign("hu/blue-square-arrow-up", "REG-031", h("E-012"), "Blue square with a white arrow up.", HU + "104")
sign("hu/white-car-blue", "REG-032", h("E-018"), "Blue square with a white car seen from the front.", HU + "3")
sign("hu/place-name", "SPD-001", h("E-020"), "White board with a red border and a place name in black.", HU + "131/a")
pic("hu/line-broken", "MRK-001", b.white_broken, "Road seen from above with a broken white line along the middle.", "KRESZ section 18, no picture")
pic("hu/line-solid", "MRK-002", b.white_solid, "Road seen from above with a solid white line along the middle.", "KRESZ section 18, no picture")
pic("hu/line-solid-and-broken", "MRK-003", b.solid_left_broken_right, "Road seen from above with two white lines in the middle, a solid one on the left and a broken one on the right.", "KRESZ section 18, no picture")
pic("hu/line-broken-then-solid", "MRK-004", b.broken_then_solid, "Road seen from above. The broken white middle line turns solid further up.", "KRESZ section 18, no picture")
pic("hu/lane-arrow-up", "MRK-005", b.arrow_up, "Lane between two solid white lines with a painted white arrow pointing straight ahead.", HU + "148")
pic("hu/lane-arrow-slanted", "MRK-006", b.arrow_out, "Lane with a short painted white arrow slanting up to the right.", HU + "151")
pic("hu/painted-triangle", "MRK-007", b.hu_give_way, "Broken white line across a lane at a junction, with a white triangle painted before it.", HU + "153")
pic("hu/signal-flashing-amber", "MRK-012", lambda: b.head("y", True), "Traffic light with only the middle yellow light on, flashing.", "KRESZ section 9, no picture")
reuse("no/signal-yellow", "HUKRZ-MRK-010")
reuse("no/signal-red-yellow", "HUKRZ-MRK-011")
reuse("no/lane-yellow-arrow", "HUKRZ-MRK-017")
pic("hu/striped-posts", "MWY-012", b.hu_striped_posts, "Three white posts with three, two and one red slanting stripes.", HU + "100, 101 and 102")

# ---------- Belgium ----------
e = lambda x: "Belgian_traffic_sign_" + x
sign("be/a1a", "DNG-003", e("A1a"), TRI + "a black line that curves to the left.", BE + "sign A1a")
sign("be/a1d", "DNG-004", e("A1d"), TRI + "a black line that bends right and then left.", BE + "sign A1d")
sign("be/a3", "DNG-005", e("A3"), TRI + "a black downhill slope and a percentage.", BE + "sign A3")
sign("be/a11", "DNG-006", e("A11"), TRI + "a car tipping off an edge towards water.", BE + "sign A11")
sign("be/a9", "DNG-007", e("A9"), TRI + "a bridge deck that is lifted at one end.", BE + "sign A9")
sign("be/a14", "DNG-008 DNG-009", e("A14"), TRI + "one black bump.", BE + "sign A14")
sign("be/a15", "DNG-010", e("A15"), TRI + "a car with wavy lines behind it.", BE + "sign A15")
sign("be/a17", "DNG-011", e("A17"), TRI + "a car whose wheel throws up stones.", BE + "sign A17")
sign("be/a21", "DNG-012", e("A21"), TRI + "a person walking on stripes.", BE + "sign A21")
sign("be/a23", "DNG-013", e("A23"), TRI + "two children.", BE + "sign A23")
sign("be/a25", "DNG-014", e("A25"), TRI + "a cyclist.", BE + "sign A25")
sign("be/a27", "DNG-015", e("A27"), TRI + "a leaping deer.", BE + "sign A27")
sign("be/a37", "DNG-016", e("A37"), TRI + "a striped windsock.", BE + "sign A37")
sign("be/a39", "DNG-017", e("A39"), TRI + "one black arrow down and one up.", BE + "sign A39")
sign("be/a41", "DNG-018", e("A41"), TRI + "a black fence.", BE + "sign A41")
pic("be/a45", "DNG-019", b.be_a45, "One X with red and white bands on a banded post.", BE + "sign A45")
pic("be/a50", "DNG-020", lambda: b.poly([(100, 24), (182, 166), (18, 166)], "#FFFFFF") + b.one("Belgian_road_sign_A50"), TRI + "a row of cars one behind another.", BE + "sign A50", ("Belgian_road_sign_A50",))  # its centre is see-through
sign("be/b1", "PRI-005", e("B1"), "Triangle pointing down with a red border and a white centre.", BE + "sign B1")
sign("be/b5", "PRI-006", e("B5"), "Red octagon with the white word STOP.", BE + "sign B5")
sign("be/b9", "PRI-007 PRI-024", e("B9"), "Yellow diamond with a white edge.", BE + "sign B9")
sign("be/b15", "PRI-009", e("B15a"), TRI + "a thick upright arrow crossed by a thinner bar.", BE + "sign B15")
sign("be/b17", "PRI-010", e("B17"), TRI + "a black X.", BE + "sign B17")
sign("be/b19", "PRI-011", e("B19"), "White disc with a red border, a black arrow and a red arrow in opposite directions.", BE + "sign B19")
sign("be/b21", "PRI-012", e("B21"), "Blue board with a white arrow up and a red arrow down.", BE + "sign B21")
sign("be/d5-b1", "PRI-013", (e("B1"), e("D5")), "Triangle pointing down with a red border, and beside it a blue disc with three white arrows in a circle.", BE + "signs B1 and D5", beside=True)
sign("be/c1", "SGN-001", e("C1"), "Red disc with a white horizontal bar.", BE + "sign C1")
sign("be/c3", "SGN-002", e("C3"), "White disc with a red border and nothing inside.", BE + "sign C3")
sign("be/c45", "SGN-003 SGN-004", e("C45_50"), "White disc with a grey number crossed by a black diagonal bar.", BE + "sign C45")
sign("be/c46", "SGN-005", e("C46"), "White disc with a black diagonal bar and no symbol.", BE + "sign C46")
sign("be/c35", "SGN-006 SGN-007", e("C35"), "White disc with a red border, a red car and a black car side by side.", BE + "sign C35")
sign("be/c33", "SGN-008", e("C33"), "White disc with a red border and a black U-shaped arrow crossed by a red bar.", BE + "sign C33")
sign("be/c31a", "SGN-009", e("C31a"), "White disc with a red border and a black left arrow crossed by a red bar.", BE + "sign C31a")
sign("be/c21", "SGN-010", e("C21_5.5"), "White disc with a red border, a number and the letter t.", BE + "sign C21")
sign("be/c29", "SGN-011", e("C29"), "White disc with a red border and a number in metres between two black triangles, one above and one below.", BE + "sign C29")
sign("be/d5", "SGN-013", e("D5"), "Blue disc with three white arrows in a circle.", BE + "sign D5")
sign("be/d7", "SGN-014", e("D7"), "Blue disc with a white bicycle.", BE + "sign D7")
sign("be/d10", "SGN-015 VUL-016", e("D10"), "Blue disc with white pedestrians above a white bicycle.", BE + "sign D10")
sign("be/f1a", "SGN-016", e("F1a_horizontaal"), "White board with a place name above the black outline of a town.", BE + "sign F1a")
sign("be/f3a", "SGN-017", e("F3a_horizontaal"), "White board with a place name and the outline of a town, crossed by a red diagonal bar.", BE + "sign F3a")
sign("be/f4a", "SGN-018", e("F4a"), "White board with the word ZONE above a red-ringed 30.", BE + "sign F4a")
sign("be/f12a", "SGN-019 SPD-011", e("F12a"), "Blue board with a walking person, a car, a house and a child with a ball.", BE + "sign F12a")
pic("be/f45b", "SGN-020", b.be_f45b, "Blue board with a white road, a red bar at its end, and a small bicycle and pedestrian beyond the bar.", BE + "sign F45b")
sign("be/f19", "SGN-021", e("F19"), "Blue board with a white arrow up.", BE + "sign F19")
sign("be/f5", "SGN-022", e("F5"), "Blue board with two white carriageways passing under a bridge.", BE + "sign F5")
pic("be/f9", "SGN-023", b.be_f9, "Blue board with a white car seen from the front.", BE + "sign F9")
sign("be/c19", "SGN-024", e("C19"), "White disc with a red border and a black walking figure.", BE + "sign C19")
sign("be/c43-50", "SPD-017", e("C43_50"), "White disc with a red border and the number 50.", BE + "sign C43")
sign("be/e1", "PRK-010", e("E1"), "Blue disc with a red border and one red diagonal bar.", BE + "sign E1")
sign("be/e3", "PRK-011", e("E3"), "Blue disc with a red border and a red X.", BE + "sign E3")
pic("be/line-solid", "MRK-001", b.white_solid, "Road seen from above with a solid white line along the middle.", BE + "article 72.2")
pic("be/line-broken", "MRK-002", b.white_broken, "Road seen from above with a broken white line along the middle.", BE + "article 72.3")
pic("be/line-solid-and-broken", "MRK-004", b.broken_left_solid_right, "Road seen from above with two white lines in the middle, a broken one on the left and a solid one on the right.", BE + "article 72.4")
pic("be/row-of-triangles", "MRK-005", b.be_give_way, "Crossroads seen from above with a row of white triangles across the right lane of two opposite roads.", BE + "article 76.2")
pic("be/kerb-yellow-dashes", "MRK-006", b.be_yellow_kerb, "Road seen from above with a broken yellow line along the right kerb and a solid white line on the left edge.", BE + "article 75.1")
pic("be/hatched-area", "MRK-007", b.be_hatched, "White outlined area filled with slanting white stripes between two lanes.", BE + "article 77.4")
pic("be/white-squares", "MRK-009", b.be_cycle_crossing, "Two rows of white squares across a road.", BE + "article 76.4")
pic("be/red-with-green-arrow", "MRK-012", b.red_with_green_arrow, "Traffic light with the red light on and a lit green arrow to the right at the bottom.", BE + "article 61.1.5")
reuse("no/signal-yellow", "BEDRV-MRK-010")
reuse("no/lane-red-cross", "BEDRV-MRK-013")
reuse("no/lane-yellow-arrow", "BEDRV-MRK-014")

# ---------- US permit test ----------
m = lambda x: "MUTCD_" + x
sign("us/double-down-arrow", "U-019", m("W12-1"), "Yellow diamond with two black arrows pointing down to the left and down to the right.", US + "sign W12-1")
sign("us/bike-route", "U-028", m("D11-1"), "Green sign with a white bicycle and the words BIKE ROUTE.", US + "sign D11-1")
sign("us/t-shape", "U-029", m("W2-4"), "Yellow diamond with a black T shape.", US + "sign W2-4")
pic("us/minimum-speed", "U-032", b.us_minimum, "White sign with the word MINIMUM and the number 40.", US + "sign R2-4P", (m("R2-4"),))
sign("us/advisory-speed", "U-033", m("W13-1P"), "Yellow square with a number and MPH.", US + "plaque W13-1P")
sign("us/weight-limit", "U-046", m("R12-1"), "White sign with the words WEIGHT LIMIT 10 TONS.", US + "sign R12-1")
sign("us/detour", "U-047", m("M4-9R"), "Orange sign with the word DETOUR and a black arrow to the right.", US + "sign M4-9")
sign("us/stop-all-way", "U-051 U-052", (m("R1-1"), m("R1-3P")), "Red STOP sign with a red ALL WAY plaque below it.", US + "sign R1-1 with plaque R1-3P", split=150)
sign("us/circle-arrows", "U-070", m("W2-6"), "Yellow diamond with three black arrows in a circle.", US + "sign W2-6")
pic("us/solid-yellow", "U-056", b.us_solid_your_side, "Road seen from above with a solid yellow line on your side of the middle and a broken yellow line on the other side.", US + "Figure 3B-1 B")
pic("us/double-yellow", "U-057 U-081", b.us_double_yellow, "Road seen from above with two solid yellow lines along the middle.", US + "Figure 3B-2 A")
pic("us/broken-white", "U-058", lambda: b.us_lanes(b.dashes(100, b.PAINT, 18, 54, 7, first=20)), "Two lanes in the same direction with a broken white line between them.", US + "Figure 3B-2 A")
pic("us/solid-white", "U-059", lambda: b.us_lanes(b.solid(100, b.PAINT, 7)), "Two lanes in the same direction with a solid white line between them.", US + "Figure 3B-9 A")
pic("us/flashing-yellow-arrow", "U-073", b.us_flashing_arrow, "Traffic light with three left arrows. The lowest one is lit yellow and flashing.", US + "Figure 4F-2")
pic("no-u-turn", "U-007", None, "White square with a black U-shaped arrow inside a red circle with a red slash.", US + "sign R3-4")
reuse("yield", "U-064")
pic("stop", "U-072", None, "Red octagon with the white word STOP.", US + "sign R1-1")
reuse("signal-flashing-red", "U-090")
