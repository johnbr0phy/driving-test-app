Q = [
    ("Under standard hours, which solo truck run crosses the Queensland handbook's distance threshold for a work diary?",
     "260 km total, reaching 120 km from base", ["320 km total, reaching 95 km from base", "210 km total, reaching 90 km from base", "240 km total, reaching 80 km from base"],
     "The threshold is more than 100 km from base for a fatigue-regulated truck without an exemption. The 260 km trip reaches 120 km from base, while the longer 320 km trip stays within 95 km.",
     "F053 Keys pp111 and 113 The national driver work diary, note A"),
    ("For a solo truck driver on standard hours, which breaks cover the rest needed in an eight-hour period?",
     "Two 15-minute breaks", ["Three 10-minute breaks", "One 20-minute break", "Six 5-minute breaks"],
     "The Queensland handbook requires at least 30 minutes of rest in blocks of 15 continuous minutes. Adding shorter breaks to reach 30 minutes does not meet that rule.",
     "F057 Keys p112 Standard hours, 8 hours"),

    ("A corrected work diary page is unreadable. How should you mark it before rewriting the entry?",
     'Two parallel lines and "CANCELLED"', ['Two crossing lines and "SUPERSEDED"', 'Two crossing lines and "CANCELLED"', 'Two parallel lines and "SUPERSEDED"'],
     "The Queensland handbook says to draw two parallel lines across the page and write CANCELLED. Enter the correct information on the next page.",
     "F054 Keys p114 Fatigue offence demerit points and penalties"),
    ("Under basic fatigue management, what's the maximum work time in 24 hours for a solo truck driver?",
     "14 hours", ["11 hours", "12 hours", "16 hours"],
     "The Queensland handbook's basic fatigue management table allows up to 14 hours of work in 24 hours. Its standard hours table uses a 12-hour limit.",
     "F062 Keys p112 Basic fatigue management, 24 hours"),

    ("What minimum adult seating capacity brings a 6 t GVM bus under the Queensland handbook's fatigue rules?",
     "13 including the driver", ["10 including the driver", "12 including the driver", "15 including the driver"],
     "The bus exceeds 4.5 tonnes GVM and must seat more than 12 adults, including the driver. That makes 13 the minimum.",
     "F052 Keys p111 Driver fatigue"),
    ("A solo truck driver works nine hours in an 11-hour period. Under standard hours, how much more work is allowed?",
     "60 minutes", ["30 minutes", "90 minutes", "120 minutes"],
     "The Queensland handbook caps work at 10 hours in any 11 hours under standard hours. After nine hours of work, at most one hour or 60 minutes remains in that period.",
     "F058 Keys p112 Standard hours, 11 hours"),

    ("Which night rest breaks meet the 14-day minimum for a solo truck driver on standard hours?",
     "Four breaks, two consecutive", ["Three breaks, none consecutive", "Three breaks, two consecutive", "Four breaks, none consecutive"],
     "The Queensland handbook calls for two night rest breaks plus another two taken on consecutive days. Four separate nights without a consecutive pair fall short.",
     "F061 Keys p112 Standard hours, 14 days"),
    ("A solo truck driver works 2 am to 9 am by base time. Under basic fatigue management, which hours count as long/night work?",
     "2 am to 6 am", ["2 am to 5 am", "2 am to 7 am", "2 am to 9 am"],
     "The Queensland handbook counts work between midnight and 6 am by the driver's base clock even on a short shift. This shift overlaps that window from 2 am to 6 am.",
     "F064 Keys p113 Long/night work time, note D"),
]

CHECKS = [((10 - 9) * 60, 60)]
