CAT = "coaOptics"; SEG = "OPT"
CHECKS = [(4.00 * 0.5, 2.0), (round(100 / 4.00), 25)]
Q = [
("A patient looks through a point 5 mm below the optical centre of a -4.00 D lens. How much prism is induced?",
 "2 prism dioptres", ["0.8 prism dioptres", "20 prism dioptres", "1.25 prism dioptres"],
 "Prentice's rule: prism equals lens power times distance from the centre in centimetres, so 4.00 x 0.5 = 2 prism dioptres.",
 "F125 Iowa Optics Review (Wilkinson, Shahid)"),
("At what distance does a +4.00 D lens bring parallel light to a focus?",
 "25 cm", ["40 cm", "50 cm", "4 cm"],
 "Power in dioptres is 1 divided by the focal length in metres, so 1 / 4.00 = 0.25 m, or 25 cm.",
 "F127 Iowa Optics Review (Wilkinson, Shahid)"),
("Why does a flat-top bifocal segment cause less image jump than a round-top segment?",
 "Its optical centre is near the top", ["Its optical centre sits lower", "Its add power is weaker", "Its segment is larger"],
 "Image jump is least with a flat-top segment because its optical centre lies near its top edge, and worst with a round-top segment.",
 "F128 Iowa Optics Review (Wilkinson, Shahid)"),
("Per the Moran technician curriculum, where is the add power engraved on a progressive lens?",
 "Lower temporal part", ["Lower nasal part", "Upper temporal part", "Upper nasal part"],
 "The add power of a progressive lens is read from the faint engraving in the lower temporal part of each lens.",
 "F237 Moran technician curriculum 2025: Lensometry"),
]
