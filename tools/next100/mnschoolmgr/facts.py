"""Minnesota School Manager. PSI outline, page 33. Citations are to Minnesota law."""

FACTS = [
    # Definitions and licensing
    ("F001", "LIC", "condition", "A place offering only additional training to current licensees on services within their scope falls outside the statutory definition of a school.", "Minn. Stat. 155A.23 subd. 10"),
    ("F002", "LIC", "role", "A Minnesota school manager must keep an active Minnesota cosmetology salon manager license in addition to the school manager license.", "Minn. Stat. 155A.23 subd. 16 and Minn. R. 2105.0145 subp. 3(B) and 2105.0200 subp. 2b(B)"),
    ("F003", "LIC", "rule", "A designated school manager (DSM) may be responsible for only one school.", "Minn. R. 2110.0625(C) and Minn. Stat. 155A.23 subd. 17"),
    ("F005", "LIC", "number", "The school has 30 days from the DSM's departure to register a new DSM using the board's change form.", "Minn. R. 2110.0320 subp. 8(B)"),

    ("F007", "LIC", "role", "The scope of cosmetology includes basic esthetic services, nail services and eyelash technology but excludes advanced practice esthetics.", "Minn. R. 2105.0105 subp. 1"),
    ("F008", "LIC", "rule", "An esthetician may perform hair removal by sugaring, while permanent hair removal is outside the cosmetology board's regulated services.", "Minn. R. 2105.0105 subp. 2(D) and 2110.0010 subp. 20"),
    ("F009", "LIC", "condition", "Nail technology includes paraffin care of hands and feet but excludes waxing for hair removal.", "Minn. R. 2105.0105 subp. 3(C) and opening paragraph"),
    ("F010", "LIC", "rule", "Eyelash technology covers cleansing the eye area and applying, trimming or removing lash fibers but excludes eyebrow applications.", "Minn. R. 2105.0105 subp. 4 and Minn. Stat. 155A.23 subd. 4a"),
    ("F011", "LIC", "definition", "Minnesota classifies extractions with a comedone extractor as basic and those with a lancet as advanced.", "Minn. R. 2110.0010 subps. 3b and 5b and 2105.0010 subps. 1c and 2c"),

    ("F012", "LIC", "number", "Instructor renewal requires 45 continuing education hours in the preceding three years, including at least 30 in teaching methods and 15 in clinical practice in the licensed field.", "Minn. R. 2105.0200 subp. 2a(A)"),
    ("F013", "LIC", "condition", "Completed and documented University of Minnesota courses on teaching methods or clinical practice need no prior board approval for instructor renewal.", "Minn. R. 2105.0200 subp. 2a(B)"),
    ("F014", "LIC", "rule", "To use qualifying postsecondary coursework for instructor renewal, the instructor keeps an official transcript plus a syllabus or catalog description establishing hours and subject.", "Minn. R. 2105.0200 subp. 2a(B)"),
    ("F015", "LIC", "number", "For instructor renewal, a qualifying nonlab postsecondary credit equals 16 continuing education hours and a lab credit equals 32.", "Minn. R. 2105.0200 subp. 2a(B)"),
    ("F016", "LIC", "number", "An instructor may claim up to 15 hours per renewal period for teaching approved instructor continuing education, counting each course only once.", "Minn. R. 2105.0200 subp. 2a(C) and (E)"),
    ("F017", "LIC", "rule", "An instructor renewing a license must have an active operator or salon manager license in the same field.", "Minn. R. 2105.0200 subp. 2a(G) and Minn. Stat. 155A.23 subd. 11"),
    ("F018", "LIC", "condition", "A course approved for both professional practice and instructor clinical practice can count toward both practitioner and instructor renewals.", "Minn. R. 2105.0200 subp. 2a(H)"),

    # School operational requirements, curricula
    ("F019", "CUR", "rule", "The board-approved curriculum must be organized into daily lesson plans and include theory and practical application.", "Minn. R. 2110.0500 subp. 1"),
    ("F021", "CUR", "condition", "A school can offer board-approved theory classes online but must keep practical training in person.", "Minn. Stat. 155A.30 subd. 11(c) and Minn. R. 2110.0320 subp. 13(B)"),
    ("F022", "CUR", "number", "For cosmetologist, esthetician and nail courses, instructor-accompanied industry field trips and related extracurricular activities are capped at one percent of required training hours.", "Minn. R. 2110.0500 subp. 2 and Minn. Stat. 155A.30 subd. 11(d)"),
    ("F023", "CUR", "condition", "In a cosmetology course with the regular instructor present, guest presenters may take up at most one percent of curriculum time.", "Minn. R. 2110.0500 subp. 3"),
    ("F024", "CUR", "number", "A school may devote no more than one percent of curriculum time to teaching services outside the board's regulation.", "Minn. R. 2110.0500 subp. 4"),

    ("F025", "CUR", "rule", "Cosmetologist training requires at least 1,550 hours, including all esthetician and nail technician course content with the balance in hair services.", "Minn. R. 2110.0510(A)"),
    ("F026", "CUR", "number", "The cosmetology curriculum assigns 1,130 hours to applied science and skills and 420 hours to related theory and sciences.", "Minn. R. 2110.0510(B) and (D)"),
    ("F027", "CUR", "number", "The first 240 hours of cosmetology training must be preclinical.", "Minn. R. 2110.0510(C)"),
    ("F028", "CUR", "condition", "A cosmetology student's 60 required chemical hair control exercises must include six chemical relaxing exercises.", "Minn. R. 2110.0510(D)(4)"),
    ("F029", "CUR", "rule", "Cosmetologist courses must teach textured hair in both theory and clinical work, covering differences in pattern, strand thickness and volume.", "Minn. Stat. 155A.30 subd. 2(a)"),

    ("F030", "CUR", "number", "The esthetician course requires at least 600 hours, starting with 120 hours of preclinical instruction.", "Minn. R. 2110.0520(A)-(B)"),
    ("F031", "CUR", "number", "An esthetician course must include 200 hours of planned clinical instruction and experience in applied sciences.", "Minn. R. 2110.0520(D)"),
    ("F032", "CUR", "rule", "Esthetician students must complete at least 60 facials and 40 makeup applications.", "Minn. R. 2110.0520(D)(1)"),
    ("F033", "CUR", "condition", "Esthetician students need at least 20 face waxes and 20 body waxes, with all waxes divided equally between hard and soft wax.", "Minn. R. 2110.0520(D)(1)"),

    ("F034", "CUR", "number", "Nail technician training requires at least 350 hours with the first 50 hours devoted to preclinical work.", "Minn. R. 2110.0530(A)-(B)"),
    ("F035", "CUR", "rule", "Elementary nail services during preclinical training are limited to observing instructor demonstrations or practicing basic services on fellow students.", "Minn. R. 2110.0530(B)"),
    ("F036", "CUR", "number", "Nail technician training requires 150 hours of planned clinical instruction and experience in applied sciences and skills.", "Minn. R. 2110.0530(D)"),
    ("F037", "CUR", "condition", "The 50 required manicures include at least ten artificial nail applications, three of them sculptured on the nail.", "Minn. R. 2110.0530(D)(1)"),

    ("F038", "CUR", "sequence", "The 14-hour eyelash technician course must finish all eight theory hours before the six clinical hours begin.", "Minn. R. 2110.0580(A)-(C)"),
    ("F039", "CUR", "rule", "Eye shapes and eyelash evaluations belong in preclinical theory, while client consultation and lash design belong in clinical instruction.", "Minn. R. 2110.0580(B)(5) and (C)"),
    ("F040", "CUR", "condition", "Eyelash technician courses must exclude both field trips and guest presenters.", "Minn. R. 2110.0580(D) and 2110.0500 subps. 2-3"),

    ("F041", "CUR", "number", "A licensed esthetician or advanced practice esthetician may receive up to 550 hours of credit toward cosmetology or 100 toward nail technology.", "Minn. R. 2110.0550(A)(1) and (4)"),
    ("F042", "CUR", "number", "A licensed nail technician may receive up to 300 hours toward cosmetology or 200 toward esthetics.", "Minn. R. 2110.0550(A)(2)-(3)"),
    ("F043", "CUR", "number", "A licensed eyelash technician may receive up to 14 hours of credit toward either cosmetology or esthetics.", "Minn. R. 2110.0550(A)(5)"),
    ("F044", "CUR", "condition", "For credit toward another license the original license must be current and active both when the school awards credit and when the applicant seeks the next license.", "Minn. R. 2110.0550(B)"),
    ("F045", "CUR", "rule", "An esthetician, advanced practice esthetician, nail technician or eyelash technician seeking another license must skip clinical exercises and skills test sections in the subject already licensed.", "Minn. R. 2110.0550(C)"),

    ("F048", "CUR", "sequence", "A skills course begins with a board-approved skills test, and anyone who passes completes the course and receives a signed, dated certificate naming the license field.", "Minn. R. 2110.0545(C)(1) and (E)"),
    ("F049", "CUR", "condition", "If the initial skills test is unsuccessful, the attendee must complete the curriculum for each failed area and pass the skills test for the field.", "Minn. R. 2110.0545(C)(2)"),
    ("F050", "CUR", "number", "Schools must keep skills course attendance records for five years.", "Minn. R. 2110.0545(E)"),

    # School operational requirements, student administration
    ("F052", "ADM", "number", "Schools must keep copies of clinic service advertisements for three years for board review.", "Minn. R. 2110.0110(D)"),
    ("F053", "ADM", "number", "A school must retain materials used to recruit students for five years after their last use.", "Minn. R. 2110.0730"),
    ("F054", "ADM", "sequence", "Recruitment materials must be accompanied by minimum licensing requirements, tuition and fees, the enrollment contract, refund policy and student rules.", "Minn. R. 2110.0730"),
    ("F055", "ADM", "sequence", "Before enrollment the school must discuss the written refund policy and obtain the enrollee's acknowledgment of understanding.", "Minn. R. 2110.0730"),

    ("F057", "ADM", "condition", "Contracts for transfers and students taking additional training after failing required state licensing tests must specify the precise theory and clinical experience to be covered.", "Minn. R. 2110.0640(B)"),
    ("F058", "ADM", "rule", "The enrollment contract must identify every condition the student must meet to receive a transcript.", "Minn. R. 2110.0640(C)"),
    ("F059", "ADM", "rule", "The enrollment contract must give starting and anticipated completion dates and the class schedule by day and hour.", "Minn. R. 2110.0640(A)-(B)"),

    ("F060", "ADM", "number", "The school or its custodian after closure must keep student records for at least five years from termination or completion of training.", "Minn. R. 2110.0670(D)"),
    ("F061", "ADM", "role", "A student's transcript needs a notarized signature from the school owner or DSM verifying its contents.", "Minn. R. 2110.0670(D)"),
    ("F062", "ADM", "sequence", "The school must issue a written progress evaluation once the student has completed at least one-third but less than half of the required hours.", "Minn. R. 2110.0670(E)(3)"),
    ("F063", "ADM", "number", "For written test readiness records, the required training totals are 1,350 hours for cosmetology, 500 for esthetics and 315 for nail technology.", "Minn. R. 2110.0670(E)(4)"),
    ("F064", "ADM", "condition", "The student must receive a copy of the termination or completion certification within ten days unless contractual tuition and transcript requirements remain unmet.", "Minn. R. 2110.0670(E)(6)"),

    ("F065", "ADM", "role", "Both the student and the instructor who taught or supervised the training must confirm the daily hours record.", "Minn. R. 2110.0680(C)"),
    ("F066", "ADM", "number", "The student must receive the monthly hours report signed by the school owner or DSM within five days of month-end.", "Minn. R. 2110.0680(D)"),
    ("F067", "ADM", "role", "The DSM and student must sign corrections to the monthly hours report.", "Minn. R. 2110.0680(D)"),
    ("F068", "ADM", "number", "The school may credit each student with no more than ten hours of training per calendar day.", "Minn. R. 2110.0680(F) and Minn. Stat. 155A.30 subd. 11(a)"),
    ("F069", "ADM", "condition", "A schedule must provide morning and afternoon breaks plus at least half an hour for lunch, or an hour for lunch without breaks.", "Minn. R. 2110.0680(G)"),
    ("F070", "ADM", "condition", "Accrued hours are valid for a maximum of five years, and an earlier school deadline must appear in the enrollment agreement.", "Minn. R. 2110.0680(B)"),
    ("F071", "ADM", "condition", "A graduate who misses the five-year deadline for licensure after successfully completing training must take a skills course and meet all other licensing requirements.", "Minn. R. 2110.0690"),

    ("F073", "ADM", "condition", "Even foreign records written in English require evaluation by a board-approved credentialing agency at the student's or school's expense.", "Minn. R. 2110.0705 subps. 1 and 3(A)"),
    ("F074", "ADM", "rule", "A transfer evaluation must include a skills test as well as a review of records, training and work experience.", "Minn. R. 2110.0705 subp. 3(A)"),
    ("F075", "ADM", "rule", "For a transfer student with foreign practice experience, the evaluation file must explain the typical training or apprenticeship required in the country of practice.", "Minn. R. 2110.0705 subp. 3(C)"),

    # Operational requirements
    ("F077", "OPS", "role", "The school licensee and DSM must act on violations immediately and achieve compliance in ten business days unless a warranted written extension request shows no immediate risk to students or the public.", "Minn. R. 2110.0125 subp. 2(A)-(B)"),
    ("F079", "OPS", "rule", "The school and DSM must post inspection results at the clinic entry or reception desk, with both results and the detailed report visibly available in reception for public review.", "Minn. R. 2110.0125 subp. 3"),
    ("F080", "OPS", "condition", "An expired school license cited at inspection can trigger penalties for the school and DSM under the inspection rule.", "Minn. R. 2110.0125 subp. 4(B)(1)(c) and (2)(c)"),

    ("F081", "OPS", "number", "A furnished student break room must provide at least 120 contiguous square feet.", "Minn. R. 2110.0390 subp. 1(C)"),
    ("F082", "OPS", "number", "Each classroom needs at least two electrical outlets, and extension cords do not count toward that minimum.", "Minn. R. 2110.0390 subp. 3(D)"),
    ("F083", "OPS", "rule", "A shampoo bowl cannot serve as the required sink in a school dispensary.", "Minn. R. 2110.0390 subp. 3a(A)"),
    ("F085", "OPS", "rule", "A school must use an electronic clock or electronic timekeeping system for student attendance hours.", "Minn. R. 2110.0400(B)"),
    ("F086", "OPS", "condition", "A school must provide locker space when a student requests it.", "Minn. R. 2110.0400(C)"),
    ("F087", "OPS", "condition", "A salon on school premises must operate as a separate business in separate space with its own entrance, and school staff and students cannot use the salon's space for training.", "Minn. Stat. 155A.30 subd. 9 and Minn. R. 2110.0320 subp. 16"),

    ("F088", "OPS", "condition", "The school must disclose the cost of each student's beginning professional kit before enrollment even if tuition covers it.", "Minn. R. 2110.0410 subp. 1(A)"),
    ("F089", "OPS", "rule", "The school must supply materials for all clinic services and classroom exercises at no extra charge to students.", "Minn. R. 2110.0410 subp. 1(B)"),
    ("F091", "OPS", "number", "A school must keep at least twelve clean towels available per student on the clinic floor.", "Minn. R. 2110.0410 subp. 2"),
    ("F092", "OPS", "role", "The copies of the laws, rules, workbooks and textbooks supplied to students become the students' property.", "Minn. R. 2110.0410 subp. 3"),
    ("F093", "OPS", "condition", "New single-use items may be stored in the open if they remain in their original sealed packaging.", "Minn. R. 2110.0740(A) and 2105.0375 subp. 13(A)"),
    ("F094", "OPS", "rule", "Electric and battery-operated files or drills are prohibited in school clinics unless specifically manufactured for use on humans.", "Minn. R. 2110.0740(A) and 2105.0377(F)"),

    ("F095", "OPS", "number", "The minimum staffing ratio is one instructor for every 20 students, counting those on site and those joining live online instruction.", "Minn. R. 2110.0630(A)"),
    ("F096", "OPS", "condition", "An active practitioner without an instructor license can count as a substitute instructor for up to 15 full or partial calendar days in a consecutive 12-month period.", "Minn. R. 2110.0630(A)(1)"),
    ("F097", "OPS", "number", "The DSM must notify the board on its form within five business days of using an unlicensed substitute to meet the ratio or failing to meet the ratio, and the school must also supply a copy of the student notice for substitute use.", "Minn. R. 2110.0630(A)(2)-(3) and (B)"),
    ("F098", "OPS", "condition", "Hours during an instructor ratio shortfall cannot count, and the school must notify students in writing and send the board copies of the notices.", "Minn. R. 2110.0630(B)"),
    ("F100", "OPS", "number", "The DSM must email the board within ten days of an instructor starting or leaving, giving the instructor's name, license number and effective date.", "Minn. R. 2110.0320 subp. 9"),

    ("F101", "OPS", "sequence", "Before a student performs any part of a clinic service on a client, the owner or DSM must sign certification of completed preclinical hours.", "Minn. R. 2110.0670(E)(2) and 2110.0740(F)"),
    ("F102", "OPS", "rule", "A school may operate its student clinic only at the school.", "Minn. R. 2110.0740(C)"),
    ("F103", "OPS", "number", "The notice that students perform all services must use letters at least two and a half inches high in each school reception area and each clinic.", "Minn. R. 2110.0740(D)"),
    ("F104", "OPS", "condition", "An instructor may work on a clinic client only as needed for teaching, with the student physically present to observe and perform the complete service.", "Minn. R. 2110.0740(E)"),
    ("F106", "OPS", "rule", "The school must provide student badges as part of tuition, at least two inches by one inch, showing the name and the word 'Student'.", "Minn. R. 2110.0740(H)"),
]


def topic(ids, name):
    return {f"F{i:03}": name for i in ids}


TOPICS = {
    **topic([1, 2, 3, 5], "School roles and licensing"),
    **topic([7, 8, 9, 10, 11], "Scope of licensed services"),
    **topic([12, 13, 14, 15, 16, 17, 18], "Instructor renewal"),
    **topic([19, 21, 22, 23, 24], "Curriculum approval and delivery"),
    **topic([25, 26, 27, 28, 29], "Cosmetologist training"),
    **topic([30, 31, 32, 33], "Esthetician training"),
    **topic([34, 35, 36, 37], "Nail technician training"),
    **topic([38, 39, 40], "Eyelash technician training"),
    **topic([41, 42, 43, 44, 45], "Credit toward another license"),
    **topic([48, 49, 50], "Skills courses"),
    **topic([52, 53, 54, 55], "Advertising and disclosures"),
    **topic([57, 58, 59], "Enrollment contracts"),
    **topic([60, 61, 62, 63, 64], "Student records"),
    **topic([65, 66, 67, 68, 69, 70, 71], "Hours and licensing deadlines"),
    **topic([73, 74, 75], "Transfers"),
    **topic([77, 79, 80], "School inspections"),
    **topic([81, 82, 83, 85, 86, 87], "Premises and equipment"),
    **topic([88, 89, 91, 92, 93, 94], "Student supplies and prohibited uses"),
    **topic([95, 96, 97, 98, 100], "Instructor staffing"),
    **topic([101, 102, 103, 104, 106], "Student clinics"),
}
