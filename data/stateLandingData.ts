export interface StateLandingInfo {
  retakeWaitTime: string;
  retakeInfo: string;
  handbookUrl: string;
  handbookName: string;
  notableRules: string[];
  neighboringSlugs: string[];
  onlineTestInfo: string;
  // retakeInfo and onlineTestInfo are "" when no official page read so far
  // states the rule (docs/dmv-state-sources): the pages then leave the row
  // and the FAQ entry out instead of guessing.
  // Optional: who gives the knowledge test, where it is not the licensing
  // agency in data/states.ts `dmvName` (Kentucky: the State Police).
  testGivenBy?: string;
  // Optional: the pass rule in a sentence, where one percentage misstates it
  // (Virginia: every sign question, then 24 of 30).
  passRule?: string;
  // Optional: which chapters of the official manual the written test draws
  // from. When present, the state page renders a manual-citation block that
  // anchors Tigertest to the official source (GEO/authority signal).
  examManualChapters?: string;
  // Optional: a course or test the state requires alongside the permit test,
  // with a link to Tigertest's own practice for it (Florida: TLSAE).
  relatedCourse?: { title: string; text: string; href: string; linkText: string };
  // Optional: the words people in this state search for (CA "ca permit
  // test", GA "dds practice test", NY "ny permit practice test"), used in
  // the page title, description and H1 in place of the generic ones, plus
  // FAQ entries for those phrasings. Only for the states with the most
  // search demand; every fact must come from data/states.ts or this file.
  seo?: {
    title: string;
    description: string;
    h1: string;
    faq?: { question: string; answer: string }[];
  };
}

export const stateLandingData: Record<string, StateLandingInfo> = {
  AL: {
    retakeWaitTime: "",
    retakeInfo: "",
    handbookUrl: "https://www.alea.gov/dps/driver-license/driver-license-manuals",
    handbookName: "Alabama Driver Manual",
    notableRules: [
      "Alabama uses a Graduated Driver License (GDL) system for drivers under 18, with restrictions on nighttime driving and passengers.",
      "Drivers who are 16, or 17 and licensed for less than 6 months, cannot have more than 1 passenger other than parents, legal guardians or family members.",
      "Permit holders under 18 must complete a minimum of 50 hours of behind-the-wheel practice or an approved driver education course."
    ],
    neighboringSlugs: ["mississippi", "tennessee", "georgia", "florida"],
    onlineTestInfo: ""
  },
  AK: {
    retakeWaitTime: "1 day",
    retakeInfo: "You can retake the Alaska written test the following day.",
    handbookUrl: "https://dmv.alaska.gov/media/t5ef5vi2/dlman.pdf",
    handbookName: "Alaska Driver Manual",
    notableRules: [
      "Drivers aged 16 or 17 must hold a valid instruction permit for 6 months before the DMV can issue a provisional license.",
      "New drivers under 18 have a curfew restriction and cannot drive between 1:00 AM and 5:00 AM."
    ],
    neighboringSlugs: ["washington", "hawaii"],
    onlineTestInfo: "Yes. Alaska offers the written test online at ak.knowtodrive.com. You can also take it at a DMV office."
  },
  AZ: {
    retakeWaitTime: "",
    retakeInfo: "Teens get three attempts to pass the test within 12 months.",
    handbookUrl: "https://azdot.gov/mvd/services/driver-services/tests-manuals-and-driving-schools/manuals",
    handbookName: "Arizona Driver License Manual",
    notableRules: [
      "Arizona driver licenses do not expire until age 65.",
      "Arizona's Graduated Driver License restricts passengers under 18 and nighttime driving for the first 6 months.",
      "Arizona prohibits handheld cell phone use while driving for all drivers."
    ],
    neighboringSlugs: ["california", "nevada", "utah", "new-mexico", "colorado"],
    onlineTestInfo: "Yes. Arizona offers Permit Test @ Home through AZMVDNow.gov. You can also test at an MVD office or an authorized third party."
  },
  AR: {
    testGivenBy: "Arkansas State Police",
    retakeWaitTime: "5 days",
    retakeInfo: "If you fail the knowledge test, you must wait five calendar days before you retake it.",
    handbookUrl: "https://media.ark.org/dps/Arkansas-DL-Study-Guide-English_11122026.pdf",
    handbookName: "Arkansas Driver License Study Guide",
    notableRules: [
      "Arkansas allows learner's permits at age 14 with a parent or guardian's consent.",
      "Intermediate license holders cannot drive between 11:00 PM and 4:00 AM unless with a licensed driver 21 or older, or driving to or from a school activity, church activity, job or an emergency."
    ],
    neighboringSlugs: ["missouri", "tennessee", "mississippi", "louisiana", "texas", "oklahoma"],
    onlineTestInfo: ""
  },
  CA: {
    retakeWaitTime: "7 days",
    retakeInfo: "Minors must wait 7 days to retake a failed knowledge test, not counting the day of the failure. You get three attempts before you must reapply.",
    handbookUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/",
    handbookName: "California Driver Handbook",
    notableRules: [
      "California requires 50 hours of supervised driving practice (10 hours at night) before taking the road test.",
      "Provisional license holders under 18 cannot carry passengers under 20 for the first 12 months unless accompanied by a licensed driver 25 or older."
    ],
    neighboringSlugs: ["oregon", "nevada", "arizona", "hawaii"],
    onlineTestInfo: "",
    seo: {
      title: "California DMV Practice Test 2027 - Free CA Permit Test | Tigertest",
      description: "Free California DMV practice test for the CA permit test. The real test has 46 questions and you need 38 right. 200 practice questions from the California Driver Handbook.",
      h1: "Free California DMV Practice Test 2027: CA Permit Test Prep",
      faq: [
        {
          question: "What is on the California permit test?",
          answer: "The CA permit test asks about the rules of the road in the California Driver Handbook: road signs, right-of-way, speed limits, lane use, turns, parking, sharing the road and safe driving. The test for applicants under 18 has 46 questions and you need 38 right. Tigertest's California questions are written from the same handbook.",
        },
        {
          question: "Is this California DMV practice test free?",
          answer: "It is free to start, with no account needed. The first two training sets and the first two full practice tests are free; Tigertest Premium, a one-time payment with no subscription, unlocks the rest.",
        },
      ],
    },
  },
  CO: {
    retakeWaitTime: "Next business day",
    retakeInfo: "You must wait until the next business day to retake the Colorado written test.",
    handbookUrl: "https://dmv.colorado.gov/drivereducation",
    handbookName: "Colorado Driver Handbook",
    notableRules: [
      "Colorado requires permit holders under 18 to hold their permit for 12 full months before taking the driving test.",
      "Minor drivers have a nighttime curfew: no driving between midnight and 5:00 AM for the first year.",
      "Colorado requires all permit holders under 18 to complete 50 hours of supervised driving (10 hours at night)."
    ],
    neighboringSlugs: ["wyoming", "nebraska", "kansas", "new-mexico", "utah"],
    onlineTestInfo: "Yes. Colorado offers the @Home Driving Knowledge Test. Test-takers younger than 19 need an adult older than 19 as a proxy. You can also test at a DMV office or a third-party school."
  },
  CT: {
    retakeWaitTime: "7 days",
    retakeInfo: "If you fail the Connecticut knowledge test, you must wait seven days before you retake it.",
    handbookUrl: "https://portal.ct.gov/dmv/licenses-permits-ids/ct-drivers-manuals",
    handbookName: "Connecticut Driver's Manual",
    notableRules: [
      "Connecticut requires 16- and 17-year-old permit holders to complete at least 40 hours of behind-the-wheel training.",
      "For the first 6 months, 16- and 17-year-old drivers may carry only a parent or guardian, a driving instructor, or one person aged 20 or older who has held a license for four or more years.",
      "Permit holders aged 16 and 17 wait 120 days (with commercial or school driver training) or 180 days (all others) before the road test."
    ],
    neighboringSlugs: ["new-york", "massachusetts", "rhode-island"],
    onlineTestInfo: "No. All testing must be done in person at a DMV office, by appointment."
  },
  DE: {
    retakeWaitTime: "",
    retakeInfo: "",
    handbookUrl: "https://dmv.de.gov/forms/driver_serv_forms/pdfs/dr_frm_manual.pdf",
    handbookName: "Delaware Driver Manual",
    notableRules: [
      "Delaware requires learner's permit holders to be at least 16 years old.",
      "In the first six months of the Level One permit, the sponsor must certify that the holder has driven for 50 hours, 10 of them at night.",
      "For the first 12 months, Level One permit holders can carry only the adult supervisor and one other passenger; immediate family is exempt only when the adult supervisor is in the car."
    ],
    neighboringSlugs: ["maryland", "pennsylvania", "new-jersey"],
    onlineTestInfo: ""
  },
  DC: {
    retakeWaitTime: "3 days",
    retakeInfo: "You can take the test again after three full calendar days. After six failures in 12 months, you must wait 12 months for the next test.",
    handbookUrl: "https://dmv.dc.gov/publication/dc-dmv-automobile-driver-manual",
    handbookName: "DC Driver Knowledge Test Guide",
    notableRules: [
      "DC requires learner's permit holders to be at least 16 years old.",
      "Permit holders under 21 must bring a 40-hour Certification of Eligibility for Provisional License form to the road skills test.",
      "Provisional license holders may drive 6 AM to 10:59 PM Sunday to Thursday and 6 AM to 11:59 PM Friday and Saturday from September to June, and 6 AM to 11:59 PM every day in July and August."
    ],
    neighboringSlugs: ["maryland", "virginia"],
    onlineTestInfo: "Yes. DC DMV offers the knowledge test virtually and at a local Test Proctoring Center, as well as at its service centers."
  },
  FL: {
    retakeWaitTime: "",
    retakeInfo: "The retest fee for the Class E Knowledge Exam is $10. FLHSMV does not list a waiting period.",
    handbookUrl: "https://www.flhsmv.gov/driver-licenses-id-cards/handbooks-manuals/",
    handbookName: "Florida Driver's Handbook",
    notableRules: [
      "Florida requires first-time drivers under 18 to complete a 6-hour Driver Education Traffic Safety (DETS) course before getting a learner's license.",
      "A 16-year-old license holder may drive only between 6 a.m. and 11 p.m., and a 17-year-old only between 5 a.m. and 1 a.m., unless driving to or from work or with a licensed driver 21 or older."
    ],
    neighboringSlugs: ["georgia", "alabama"],
    relatedCourse: {
      title: "Drug and Alcohol Course (TLSAE)",
      text: "First-time Florida applicants 18 or older must complete the 4-hour Traffic Law and Substance Abuse Education (TLSAE) course before they apply, unless they hold a license from another state or country or took a Department of Education driver education course. Tigertest's practice covers the four topics the course must teach.",
      href: "/florida-tlsae-practice-test",
      linkText: "Practice for the Florida TLSAE course test",
    },
    seo: {
      title: "Florida Permit Practice Test 2027 - Free FLHSMV 50-Question Test | Tigertest",
      description: "Free Florida permit practice test: 50-question practice tests like the FLHSMV Class E knowledge exam, which has 50 questions and needs 40 right to pass. 200 questions from the Florida Driver's Handbook.",
      h1: "Free Florida Permit Practice Test 2027: FLHSMV 50-Question Test Prep",
    },
    onlineTestInfo: "Yes, if you are under 18. Approved third-party administrators give the Class E Knowledge Exam online, with a Parent Proctoring Form. Everyone else takes it at a service center."
  },
  GA: {
    passRule: "The exam has two tests, Road Signs and Road Rules, with 20 questions each. You must answer 15 of 20 correctly on each one.",
    retakeWaitTime: "1 day",
    retakeInfo: "You must wait at least one day to retest, and at least 7 days after a second or later failure. You pay the fee each time.",
    handbookUrl: "https://dds.georgia.gov/drivers-manual",
    handbookName: "Georgia DDS Driver's Manual",
    notableRules: [
      "Georgia's Joshua's Law requires drivers under 18 to complete 40 hours of supervised driving (6 hours at night).",
      "For the first 6 months, drivers under 18 may carry only immediate family members; for the second 6 months, only one passenger under 21 who is not family; after that, only three."
    ],
    neighboringSlugs: ["florida", "alabama", "tennessee", "north-carolina", "south-carolina"],
    onlineTestInfo: "Knowledge exams are given on a walk-in basis at every DDS Customer Service Center.",
    seo: {
      title: "Georgia Permit Practice Test 2027 - Free DDS Practice Test (GA) | Tigertest",
      description: "Free Georgia DDS practice test for the Georgia permit test: 40 questions on the DDS knowledge exam and 30 right to pass. 200 questions from the Georgia DDS Driver's Manual.",
      h1: "Free Georgia Permit Practice Test 2027: DDS Knowledge Test Prep",
      faq: [
        {
          question: "Is a Georgia DDS practice test the same as a Georgia permit practice test?",
          answer: "Yes. In Georgia the permit test is the knowledge exam given by the Department of Driver Services (DDS), not a DMV, so both names mean the same test. It covers the road rules and road signs in the Georgia DDS Driver's Manual, and Tigertest's Georgia questions are written from that manual.",
        },
        {
          question: "Is this Georgia DDS practice test free?",
          answer: "It is free to start, with no account needed. The first two training sets and the first two full practice tests are free; Tigertest Premium, a one-time payment with no subscription, unlocks the rest.",
        },
      ],
    },
  },
  HI: {
    testGivenBy: "County driver licensing offices",
    retakeWaitTime: "7 days",
    retakeInfo: "If you fail the Hawaii written test, you must wait seven days before you retake it.",
    handbookUrl: "https://hidot.hawaii.gov/highways/library/motor-vehicle-safety-office/",
    handbookName: "Hawaii Driver's Manual",
    notableRules: [
      "Hawaii requires permit holders to hold their permit for at least 180 days before taking the road test.",
      "New drivers under 18 cannot drive between 11:00 PM and 5:00 AM unless traveling to or from work.",
      "Hawaii allows learner's permits starting at age 15 years and 6 months."
    ],
    neighboringSlugs: ["california", "alaska"],
    onlineTestInfo: "Yes. Hawaii residents can take the Class 3 written test online at knowtodrive.com/hawaii on a desktop or laptop with a webcam. Applicants under 18 need an adult over 21 present."
  },
  ID: {
    testGivenBy: "County sheriff's driver's license offices",
    retakeWaitTime: "3 days",
    retakeInfo: "If you fail a knowledge test, you must wait three days to retest and pay the knowledge test fee again.",
    handbookUrl: "https://itd.idaho.gov/guide/driving-handbooks/",
    handbookName: "Idaho Driver's Manual",
    notableRules: [
      "Idaho issues a driver training permit at 14 years and 6 months to attend a driver training program; supervised practice driving begins once the program is completed.",
      "Supervised instruction permit holders must complete driver training, including 50 hours of practice driving (10 at night)."
    ],
    neighboringSlugs: ["montana", "wyoming", "utah", "nevada", "oregon", "washington"],
    onlineTestInfo: "The Idaho knowledge test is given at a county driver's license office."
  },
  IL: {
    retakeWaitTime: "",
    retakeInfo: "",
    handbookUrl: "https://www.ilsos.gov/publications/pdf_publications/dsd_a112.pdf",
    handbookName: "Illinois Rules of the Road",
    notableRules: [
      "Illinois requires permit holders under 18 to hold their permit for at least 9 months before testing.",
      "Drivers under 18 cannot drive between 10:00 PM (11:00 PM on weekends) and 6:00 AM.",
      "Illinois drivers must pass a vision screening when they renew a license in person at a DMV."
    ],
    neighboringSlugs: ["indiana", "wisconsin", "iowa", "missouri", "kentucky"],
    onlineTestInfo: ""
  },
  IN: {
    passRule: "You need 80% or higher on each of the two parts of the exam, traffic signs and traffic maneuvers.",
    retakeWaitTime: "Next business day",
    retakeInfo: "If you fail an Indiana knowledge exam, you must wait until the next business day to take another.",
    handbookUrl: "https://www.in.gov/bmv/licenses-permits-ids/files/drivers-manual.pdf",
    handbookName: "Indiana Driver's Manual",
    notableRules: [
      "Indiana requires permit holders to log 50 hours of supervised driving (10 hours at night) before the road test.",
      "For the first 180 days, probationary license holders cannot drive between 10 p.m. and 5 a.m.; after that, under-18 drivers cannot drive after 11 p.m. Sunday to Thursday or 1 a.m. to 5 a.m. on weekends, except for work, school or religious events.",
      "Indiana allows learner's permits at age 15 with enrollment in a certified driver education course."
    ],
    neighboringSlugs: ["illinois", "michigan", "ohio", "kentucky"],
    onlineTestInfo: "No. The Indiana knowledge exam is computer-based and is taken at a BMV branch. Arrive at least 30 minutes before the branch closes."
  },
  IA: {
    retakeWaitTime: "None",
    retakeInfo: "If you fail, you may repeat the test at the examiner's discretion. Iowa sets no fixed waiting period.",
    handbookUrl: "https://iowadot.gov/drivers-licenses-ids/driver-education/manuals-practice-tests/drivers-manual",
    handbookName: "Iowa Driver's Manual",
    notableRules: [
      "Iowa's permit test has 25 questions, and you must answer 80 percent correctly to pass.",
      "Intermediate license holders under 18 are restricted from driving between 12:30 AM and 5:00 AM."
    ],
    neighboringSlugs: ["minnesota", "wisconsin", "illinois", "missouri", "nebraska", "south-dakota"],
    onlineTestInfo: "Iowa DOT lists an online permit test called Skip the Trip. See its page for who can use it."
  },
  KS: {
    retakeWaitTime: "Next working day",
    retakeInfo: "You can retake the written test the next working day after paying a re-exam fee. You get four chances, and after a fourth failure you must wait at least six months.",
    handbookUrl: "https://www.ksrevenue.gov/pdf/dlhb.pdf",
    handbookName: "Kansas Driving Handbook",
    notableRules: [
      "Restricted license holders who are 16 may drive anywhere only from 5 a.m. to 9 p.m.; 15-year-olds may drive only to or from work, school or religious activities, or with a licensed adult.",
      "Kansas requires permit holders under 16 to hold their permit for 12 months before upgrading.",
      "Kansas bans handheld phone use in active school zones and in signed construction zones while workers are present. Officers give warnings until July 1, 2027."
    ],
    neighboringSlugs: ["nebraska", "missouri", "oklahoma", "colorado"],
    onlineTestInfo: "Yes. Kansas offers a web-based written test at ks.knowtodrive.com. The in-office test is still available."
  },
  KY: {
    testGivenBy: "Kentucky State Police",
    retakeWaitTime: "Next available day",
    retakeInfo: "If you fail the written test, you may return the next available day to retake it.",
    handbookUrl: "https://www.kentuckystatepolice.ky.gov/driver-testing",
    handbookName: "Kentucky Driver Manual",
    notableRules: [
      "Kentucky requires permit holders to hold their permit for at least 180 days before taking the road test.",
      "Drivers under 18 have a nighttime curfew and cannot drive between midnight and 6:00 AM.",
      "Kentucky requires 60 hours of supervised driving practice (10 hours at night) before the road test."
    ],
    neighboringSlugs: ["indiana", "ohio", "west-virginia", "virginia", "tennessee"],
    onlineTestInfo: "The Kentucky State Police give the written test by appointment at their regional driver testing offices."
  },
  LA: {
    testGivenBy: "Your driver education provider",
    retakeWaitTime: "None",
    retakeInfo: "If you fail the knowledge exam, you may retake it once on the same day if time allows.",
    handbookUrl: "https://expresslane.la.gov/omv/resources/driver-manuals/",
    handbookName: "Louisiana Driver's Guide",
    notableRules: [
      "Louisiana requires all first-time drivers under 18 to complete a state-approved driver education course.",
      "Permit holders aged 15 must hold the permit for at least 180 days and until age 16 before applying for an intermediate license.",
      "Intermediate license holders under 17 cannot drive between 11:00 PM and 5:00 AM."
    ],
    neighboringSlugs: ["texas", "arkansas", "mississippi"],
    onlineTestInfo: "Your driver education provider gives the knowledge test. The OMV tests students whose school does not offer it."
  },
  ME: {
    retakeWaitTime: "",
    retakeInfo: "",
    handbookUrl: "https://www.maine.gov/sos/bmv/driver-licenses-and-ids/car-license/driver-license-manual-and-Maine-motorist-handbook-and-study-guide",
    handbookName: "Maine Motorist Handbook and Study Guide",
    notableRules: [
      "Maine requires permit holders under 21 to hold their permit for at least 6 months before they can apply for a license.",
      "New drivers under 18 may not carry passengers other than immediate family for the first 270 days unless a licensed driver aged 20 or older is beside them.",
      "Maine requires 70 hours of supervised driving (10 hours at night)."
    ],
    neighboringSlugs: ["new-hampshire", "massachusetts", "vermont"],
    onlineTestInfo: "Written exams are offered on a scheduled basis at Motor Vehicle branch offices. The digital knowledge test is given in English, Spanish, French, Canadian French, Portuguese, Arabic, Somali, Swahili and Lingala at 13 branches, and since February 1, 2026 the BMV provides a free interpreter for other languages."
  },
  MD: {
    retakeWaitTime: "1 day",
    retakeInfo: "If you fail the Maryland knowledge test the first time, you may retest the next business day if an appointment is available. After two or more failures, you must wait at least seven calendar days.",
    handbookUrl: "https://mva.maryland.gov/licenses-ids/driver-education-safety/maryland-drivers-manuals",
    handbookName: "Maryland Driver's Manual",
    notableRules: [
      "Maryland requires 60 hours of supervised driving (10 at night) before taking the road test.",
      "The Maryland knowledge test now includes questions on motorcycle safety awareness."
    ],
    neighboringSlugs: ["delaware", "pennsylvania", "virginia", "west-virginia", "district-of-columbia"],
    onlineTestInfo: "No. The Maryland knowledge test is taken at an MVA office."
  },
  MA: {
    retakeWaitTime: "",
    retakeInfo: "",
    handbookUrl: "https://www.mass.gov/lists/drivers-manuals",
    handbookName: "Massachusetts Driver's Manual",
    notableRules: [
      "Drivers under 18 hold a Junior Operator License (JOL) with restrictions on passengers and nighttime driving.",
      "JOL holders cannot drive between 12:30 AM and 5:00 AM without a parent or guardian and cannot carry passengers under 18 (except immediate family) for the first 6 months."
    ],
    neighboringSlugs: ["connecticut", "rhode-island", "new-hampshire", "new-york", "vermont", "maine"],
    onlineTestInfo: "Yes. You can take the learner's permit exam online or at an RMV Service Center. The online exam needs a computer with a working camera, not a phone or tablet."
  },
  MI: {
    retakeWaitTime: "1 day",
    retakeInfo: "If you fail at an office, you must reschedule and take the test again on a different day.",
    handbookUrl: "https://www.michigan.gov/sos/resources/forms/what-every-driver-must-know",
    handbookName: "What Every Driver Must Know (Michigan)",
    notableRules: [
      "Michigan uses a three-level graduated licensing system (Level 1, Level 2 and Level 3) for drivers under 18.",
      "Level 1 (permit) holders must log 50 hours of supervised driving (10 at night) and hold the Level 1 license for at least six months."
    ],
    neighboringSlugs: ["ohio", "indiana", "wisconsin"],
    onlineTestInfo: "Yes, if you are 18 or older: take the written test at Michigan.gov/SOSOnlineTesting with a webcam. The online option does not cover applicants under 18."
  },
  MN: {
    retakeWaitTime: "1 day",
    retakeInfo: "You may take one written test per day. After two consecutive failures, a $10 fee is charged for the third and each later test.",
    handbookUrl: "https://dps.mn.gov/divisions/dvs/license-and-id/class-d-regular-dl/class-d-dl-forms-documents-and-manuals",
    handbookName: "Minnesota Driver's Manual",
    notableRules: [
      "Minnesota prohibits all cell phone use (handheld and hands-free) for drivers under 18.",
      "Provisional license holders under 18 cannot drive between midnight and 5:00 AM for the first 6 months.",
      "Minnesota requires permit holders under 18 to hold the permit for at least 6 months and complete 50 hours of supervised driving (40 if a parent takes the parent class), 15 of them at night.",
      "Since January 1, 2027, Minnesota law requires the knowledge test to cover work zone safety."
    ],
    neighboringSlugs: ["wisconsin", "iowa", "south-dakota", "north-dakota"],
    onlineTestInfo: "Partly. Approved third-party proctors give the Class D knowledge test at their own sites, and DVS exam stations give it too. It is not taken at home."
  },
  MS: {
    retakeWaitTime: "",
    retakeInfo: "",
    handbookUrl: "https://www.driverservicebureau.dps.ms.gov/sites/default/files/2025-02/1.15.2025%20Revised%20MDPS%20Driver's%20Manual.pdf",
    handbookName: "Mississippi Driver's Manual",
    notableRules: [
      "Mississippi allows learner's permits at age 15 with parental consent.",
      "For the first 6 months, license holders under 18 may drive unsupervised only from 6:00 AM to 10:00 PM Sunday to Thursday and 6:00 AM to 11:30 PM Friday and Saturday.",
      "Mississippi requires permit holders to hold the permit for at least 12 months before testing for a full license.",
      "From July 1, 2027, you must show proof of a completed certified driver education course to get a regular Class R license."
    ],
    neighboringSlugs: ["alabama", "tennessee", "arkansas", "louisiana"],
    onlineTestInfo: "No. All knowledge exams must be taken in person."
  },
  MO: {
    testGivenBy: "Missouri State Highway Patrol",
    retakeWaitTime: "None",
    retakeInfo: "You may take a Missouri written test up to two times per day until you pass.",
    handbookUrl: "https://dor.mo.gov/driver-license/guide/",
    handbookName: "Missouri Driver Guide",
    notableRules: [
      "Missouri requires permit holders to hold their permit for at least 182 days before getting an intermediate license.",
      "Intermediate license holders under 18 cannot drive between 1:00 AM and 5:00 AM.",
      "Missouri requires 40 hours of supervised driving (10 at night) before getting an intermediate license."
    ],
    neighboringSlugs: ["iowa", "illinois", "kentucky", "tennessee", "arkansas", "kansas"],
    onlineTestInfo: "The Missouri State Highway Patrol gives the written test at its examination stations in all 114 counties."
  },
  MT: {
    retakeWaitTime: "",
    retakeInfo: "Your licensing receipt is valid for one year and allows three attempts to pass the required examinations.",
    handbookUrl: "https://mvdmt.gov/wp-content/uploads/2026/05/25-0100M-Montana-Driver-Manual-English-05.26.pdf",
    handbookName: "Montana Driver Manual",
    notableRules: [
      "Montana allows learner's permits at 14 years and 6 months for teens who are taking or have completed a state-approved traffic education course.",
      "Montana does not have a statewide handheld cell phone ban or texting ban for drivers, though most Montana cities have passed their own laws."
    ],
    neighboringSlugs: ["north-dakota", "south-dakota", "wyoming", "idaho"],
    onlineTestInfo: ""
  },
  NE: {
    retakeWaitTime: "1 day",
    retakeInfo: "You cannot retest the same day, and you must wait one day between tests. After a sixth failure you must take an approved driver training course or wait 90 days.",
    handbookUrl: "https://dmv.nebraska.gov/dl/manuals",
    handbookName: "Nebraska Driver's Manual",
    notableRules: [
      "Nebraska issues a School Learner's Permit (LPE) at age 14, a Learner's Permit (LPD) at 15 and a Provisional Operator's Permit (POP) at 16.",
      "Learner's Permit (LPD) holders must be accompanied by a licensed driver who is at least 21 years old; POP holders may drive unsupervised from 6 a.m. to midnight.",
      "Before a Provisional Operator's Permit, Nebraska requires holding a permit for six months and either an approved driver safety course or 50 certified hours of supervised driving (10 at night)."
    ],
    neighboringSlugs: ["south-dakota", "iowa", "missouri", "kansas", "colorado", "wyoming"],
    onlineTestInfo: ""
  },
  NV: {
    retakeWaitTime: "1 day",
    retakeInfo: "If you fail, you can retake the Nevada written test the next day. The Nevada DMV charges $10 for each retest.",
    handbookUrl: "https://dmv.nv.gov/dlhandbook.htm",
    handbookName: "Nevada Driver's Handbook",
    notableRules: [
      "Permit holders must hold the permit for at least 6 months and log 50 hours of supervised driving (10 at night).",
      "Nevada prohibits all handheld cell phone use while driving, including at red lights."
    ],
    neighboringSlugs: ["california", "oregon", "idaho", "utah", "arizona"],
    onlineTestInfo: "Yes. The knowledge test is available online at KnowToDrive Nevada, on a computer with a camera. You can also test at a DMV office."
  },
  NH: {
    retakeWaitTime: "10 days",
    retakeInfo: "After a failed New Hampshire exam you must wait ten calendar days before you retest.",
    handbookUrl: "https://www.dmv.nh.gov/driver-licensing/drivers-manuals",
    handbookName: "New Hampshire Driver's Manual",
    notableRules: [
      "New Hampshire does not require adult drivers to wear seat belts, but drivers and passengers under 18 must.",
      "New Hampshire has no learner's permit: from age 15 1/2 a person may practice with a licensed parent, guardian or adult 25 or older, and applicants under 18 must certify 40 hours of supervised driving (10 at night).",
      "New drivers under 18 have passenger restrictions for the first 6 months of licensure."
    ],
    neighboringSlugs: ["maine", "vermont", "massachusetts"],
    onlineTestInfo: "No. New Hampshire gives its knowledge tests on a touch screen system at the DMV, by appointment only."
  },
  NJ: {
    retakeWaitTime: "7 days",
    retakeInfo: "If you fail, you can retest in 7 days.",
    handbookUrl: "https://www.nj.gov/mvc/pdf/license/drivermanual.pdf",
    handbookName: "New Jersey Driver Manual",
    notableRules: [
      "New Jersey's written test has 50 questions, requiring 80% to pass.",
      "GDL permit holders cannot drive between 11:01 PM and 5:00 AM and can only have 1 additional passenger."
    ],
    neighboringSlugs: ["new-york", "pennsylvania", "delaware"],
    onlineTestInfo: "The New Jersey knowledge test is taken by appointment at an MVC driver testing center."
  },
  NM: {
    passRule: "A score of 70% or better.",
    retakeWaitTime: "None",
    retakeInfo: "You may retake the test as soon as you want, even the same day, but not more than twice in one week. After three failures you must wait six months.",
    handbookUrl: "https://www.mvd.newmexico.gov/resources/mvd-procedures-manuals/download-manuals/",
    handbookName: "New Mexico Driver Manual",
    notableRules: [
      "New Mexico allows learner's permits at age 15 with parent consent.",
      "Permit holders must hold the permit for at least 6 months and log supervised driving hours.",
      "Provisional license holders cannot drive between midnight and 5:00 AM and are limited to 1 passenger under 21."
    ],
    neighboringSlugs: ["arizona", "utah", "colorado", "oklahoma", "texas"],
    onlineTestInfo: ""
  },
  NY: {
    passRule: "At least 14 of the 20 questions, including at least 2 of the 4 road sign questions.",
    retakeWaitTime: "",
    retakeInfo: "",
    handbookUrl: "https://dmv.ny.gov/new-york-state-drivers-manual-practice-tests",
    handbookName: "New York State Driver's Manual",
    notableRules: [
      "The New York DMV offers the Class D permit test in 20 languages.",
      "Junior license holders (under 18) have geographic and time-of-day restrictions that vary by region."
    ],
    neighboringSlugs: ["new-jersey", "pennsylvania", "connecticut", "massachusetts", "vermont"],
    onlineTestInfo: "Yes, if you are under 18: the DMV gives you the option to take the permit test online. Applicants 18 and older test at a DMV office.",
    examManualChapters: "According to the New York State DMV, the material on the written knowledge test is drawn from Chapters 4 through 11 of the New York State Driver's Manual, covering traffic signs, signals and lane markings, intersections and turns, safe driving and passing techniques, defensive driving, sharing the road, the effects of alcohol and other drugs, parking rules, and handling emergencies. Tigertest's 200 New York practice questions are built from this same material, so anything you miss can be cross-checked directly against the official manual.",
    seo: {
      title: "NY Permit Practice Test 2027 - Free New York DMV Test | Tigertest",
      description: "Free NY permit practice test for the New York DMV written test: 20 questions, 4 of them on road signs, and 14 right to pass. 200 questions from the New York State Driver's Manual.",
      h1: "Free NY Permit Practice Test 2027: New York DMV Written Test",
      faq: [
        {
          question: "What is on the NY permit test?",
          answer: "The New York permit test has 20 multiple-choice questions, 4 of them on road signs, and you need 14 right. The New York State DMV draws the questions from Chapters 4 through 11 of the New York State Driver's Manual: signs, signals and markings, intersections and turns, passing, defensive driving, sharing the road, alcohol and drugs, parking and emergencies.",
        },
        {
          question: "Is this NY permit practice test free?",
          answer: "It is free to start, with no account needed. The first two training sets and the first two full practice tests are free; Tigertest Premium, a one-time payment with no subscription, unlocks the rest.",
        },
      ],
    },
  },
  NC: {
    retakeWaitTime: "7 days",
    retakeInfo: "If you fail the North Carolina knowledge test, you may retake it in seven calendar days.",
    handbookUrl: "https://www.ncdot.gov/dmv/license-id/driver-licenses/new-drivers/Pages/handbooks.aspx",
    handbookName: "North Carolina Driver's Handbook",
    notableRules: [
      "North Carolina requires permit holders under 18 to hold the permit for at least 9 months.",
      "Limited provisional license holders may drive unsupervised only from 5:00 AM to 9:00 PM, except to or from work, and must hold the license at least 6 months.",
      "All permit applicants under 18 must have a parent or guardian sign the application."
    ],
    neighboringSlugs: ["virginia", "tennessee", "georgia", "south-carolina"],
    onlineTestInfo: "The knowledge test is taken in person at a driver license office."
  },
  ND: {
    retakeWaitTime: "1 day",
    retakeInfo: "At a Driver License Site you get one attempt per day, at $5 per attempt.",
    handbookUrl: "https://www.dot.nd.gov/driver/noncommercial-driver-license-manual",
    handbookName: "North Dakota Non-Commercial Drivers License Manual",
    notableRules: [
      "Permit holders under 16 must complete a state-approved driver education course."
    ],
    neighboringSlugs: ["montana", "south-dakota", "minnesota"],
    onlineTestInfo: "Yes. You can take the knowledge test online at nd.knowtodrive.com or in person at a North Dakota Driver License Site."
  },
  OH: {
    retakeWaitTime: "1 day",
    retakeInfo: "If you fail the Ohio knowledge test, you must wait at least 24 hours before you retest.",
    handbookUrl: "https://www.bmv.ohio.gov/forms-general.aspx",
    handbookName: "Ohio's Digest of Motor Vehicle Laws",
    notableRules: [
      "Temporary permit holders must hold the permit for at least 6 months and log 50 hours of supervised driving (10 at night).",
      "Probationary license holders may not drive between midnight and 6 a.m. or carry more than one non-family passenger, unless a parent or guardian is with them.",
      "Since March 20, 2026, license applicants under 21, not only those under 18, must complete an approved driver training course."
    ],
    neighboringSlugs: ["michigan", "indiana", "kentucky", "west-virginia", "pennsylvania"],
    onlineTestInfo: "Yes. You can take the knowledge test through Ohio BMV Online Services. Applicants aged 15 and a half to 18 need a supervising adult present, and some applicants must test in person."
  },
  OK: {
    testGivenBy: "Service Oklahoma",
    retakeWaitTime: "",
    retakeInfo: "You get two online attempts, and after that you test in person. Each failed attempt adds a $4 fee.",
    handbookUrl: "https://oklahoma.gov/content/dam/service-oklahoma/Documents/OklahomaDriverManual.pdf",
    handbookName: "Oklahoma Driver's Manual",
    notableRules: [
      "You can get a learner permit at 15 if you are enrolled in an approved driver education course.",
      "Intermediate license holders can drive only between 5:00 AM and 10:00 PM, unless driving for school, church or work or with a licensed driver 21 or older."
    ],
    neighboringSlugs: ["kansas", "missouri", "arkansas", "texas", "new-mexico", "colorado"],
    onlineTestInfo: "Yes. Service Oklahoma offers the written test online and in person. You get two online attempts, and after that you test in person."
  },
  OR: {
    retakeWaitTime: "",
    retakeInfo: "You can take an online knowledge test twice in any 24-hour period. After four online attempts you test at a DMV office.",
    handbookUrl: "https://www.oregon.gov/odot/DMV/pages/form/manuals.aspx",
    handbookName: "Oregon Driver Manual",
    notableRules: [
      "Permit holders under 18 must log 100 hours of supervised driving, or 50 hours with an approved driver education course, and hold the permit for at least 6 months.",
      "Provisional license holders under 18 cannot carry passengers under 20 who are not immediate family for the first 6 months."
    ],
    neighboringSlugs: ["washington", "idaho", "nevada", "california", "alaska"],
    onlineTestInfo: "Yes. Oregon DMV offers the knowledge test online on a desktop or laptop with a webcam. Testers under 18 need a proctor aged 21 or older."
  },
  PA: {
    retakeWaitTime: "Next business day",
    retakeInfo: "If you fail the Pennsylvania knowledge test, you can retake it the following business day.",
    handbookUrl: "https://www.pa.gov/agencies/dmv/driver-services/pennsylvania-drivers-manual",
    handbookName: "Pennsylvania Driver's Manual",
    notableRules: [
      "Permit holders must log 65 hours of supervised driving (10 at night, 5 in bad weather).",
      "Junior license holders cannot drive between 11:00 PM and 5:00 AM."
    ],
    neighboringSlugs: ["new-york", "new-jersey", "delaware", "maryland", "ohio"],
    onlineTestInfo: "No. The Pennsylvania knowledge test is given at PennDOT Driver License Centers."
  },
  RI: {
    retakeWaitTime: "8 days",
    retakeInfo: "If you fail the knowledge exam, you must wait at least 8 days before you retake it.",
    handbookUrl: "https://dmv.ri.gov/licenses-permits-ids/permits-tests/operator-manuals",
    handbookName: "Rhode Island Driver's Manual",
    notableRules: [
      "Rhode Island requires learner's permit holders to be at least 16 years old.",
      "Permit holders must hold the permit for at least 6 months before taking the road test.",
      "Limited provisional license holders under 18 cannot drive between 1:00 AM and 5:00 AM."
    ],
    neighboringSlugs: ["connecticut", "massachusetts"],
    onlineTestInfo: ""
  },
  SC: {
    retakeWaitTime: "",
    retakeInfo: "",
    handbookUrl: "https://dmv.sc.gov/sites/scdmv/files/2026-12/Class%20D%20Driver's%20Manual.pdf",
    handbookName: "South Carolina Driver's Manual",
    notableRules: [
      "South Carolina requires permit holders to hold the permit for at least 180 days before taking the road test.",
      "Conditional license holders can drive alone only from 6:00 AM to 6:00 PM (8:00 PM during daylight saving time).",
      "Conditional and special restricted license holders cannot carry more than 2 passengers under 21 without a licensed adult 21 or older, except family members or students going to and from school."
    ],
    neighboringSlugs: ["north-carolina", "georgia"],
    onlineTestInfo: "The South Carolina knowledge test is taken at an SCDMV branch. Arrive before 4 p.m."
  },
  SD: {
    retakeWaitTime: "Next working day",
    retakeInfo: "If you fail, you may not retest before the next working day. You are allowed three attempts on one fee.",
    handbookUrl: "https://www.sd.gov/sys_attachment.do?sys_id=d5f0bacd87934350e0410f28cebb35bf",
    handbookName: "South Dakota Driver License Manual",
    notableRules: [
      "Permit holders must pass both a written and vision test before receiving their instruction permit."
    ],
    neighboringSlugs: ["north-dakota", "minnesota", "iowa", "nebraska", "wyoming", "montana"],
    onlineTestInfo: ""
  },
  TN: {
    retakeWaitTime: "1 day",
    retakeInfo: "After a failed online test you must wait 24 hours. You may take the online test two times at most.",
    handbookUrl: "https://www.tn.gov/content/dam/tn/safety/documents/DL_Manual.pdf",
    handbookName: "Tennessee Comprehensive Driver License Manual",
    notableRules: [
      "Tennessee requires permit holders to hold the permit for at least 180 days before taking the road test.",
      "Intermediate restricted license holders under 18 cannot drive between 11:00 PM and 6:00 AM.",
      "Tennessee requires 50 hours of supervised driving (10 at night) for permit holders under 18.",
      "Since January 1, 2027, a Tennessee license earned with the written test in a language other than English lasts 36 months and cannot be renewed. To get another license you must pass the written test in English."
    ],
    neighboringSlugs: ["kentucky", "virginia", "north-carolina", "georgia", "alabama", "mississippi", "arkansas"],
    onlineTestInfo: "Yes, for ages 15 to 17. A parent or legal guardian proctors the online test at home. Everyone else tests at a Driver Services Center."
  },
  TX: {
    retakeWaitTime: "",
    retakeInfo: "If you do not pass on your first attempt, your application is held for 90 days. After 90 days or three failed exams, you need a new application and fee.",
    handbookUrl: "https://www.dps.texas.gov/internetforms/getForm.ashx?id=DL-7.pdf",
    handbookName: "Texas Driver Handbook",
    notableRules: [
      "Texas requires completion of the Impact Texas Drivers (iTD) course, a free online awareness course about distracted driving.",
      "Texas requires 24 hours of classroom instruction and 44 hours of in-car training for drivers under 18, and a six-hour adult course for first-time drivers 18 through 24.",
      "Provisional license holders under 18 cannot drive between midnight and 5:00 AM or carry more than 1 passenger under 21 who is not a family member."
    ],
    neighboringSlugs: ["new-mexico", "oklahoma", "arkansas", "louisiana"],
    onlineTestInfo: "The knowledge exam is taken during the classroom portion of driver education or at a driver license office."
  },
  UT: {
    retakeWaitTime: "None",
    retakeInfo: "You can take the Utah written test twice in one day. After three failures you pay a second fee.",
    handbookUrl: "https://dld.utah.gov/wp-content/uploads/Driver-Handbook-2026.pdf",
    handbookName: "Utah Driver Handbook",
    notableRules: [
      "Utah sets its DUI limit at a BAC of 0.05%, lower than the 0.08% limit most states use.",
      "Utah's written test has 50 questions and requires 80% to pass.",
      "Permit holders must log 40 hours of supervised driving (10 at night) before the road test."
    ],
    neighboringSlugs: ["idaho", "wyoming", "colorado", "new-mexico", "arizona", "nevada"],
    onlineTestInfo: "The written knowledge test is taken at a Driver License Division office."
  },
  VT: {
    retakeWaitTime: "1 day",
    retakeInfo: "If you fail a knowledge test, you must wait at least one day before retaking it.",
    handbookUrl: "https://dmv.vermont.gov/sites/dmv/files/documents/VN-007-Drivers_Manual.pdf",
    handbookName: "Vermont Driver's Manual",
    notableRules: [
      "Vermont requires permit holders under 18 to hold the permit for at least 12 months.",
      "Junior license holders must drive alone for the first 3 months and may carry only family members for the next 3 months, unless a qualifying licensed adult rides in the front seat."
    ],
    neighboringSlugs: ["new-hampshire", "massachusetts", "new-york", "maine"],
    onlineTestInfo: "Yes. The learner permit test is taken online only, at mydmv.vermont.gov. It is no longer given in DMV offices."
  },
  VA: {
    passRule: "The exam has two parts: you must answer all 10 road sign questions correctly, then 24 of the 30 general knowledge questions.",
    retakeWaitTime: "15 days (under 18)",
    retakeInfo: "If you are under 18, you must wait a full 15 days to retake the exam. If you are 18 or older, you can test once per day. After three failures you must complete the classroom part of a driver training course.",
    handbookUrl: "https://www.dmv.virginia.gov/licenses-ids/exams/manual",
    handbookName: "Virginia Driver's Manual",
    notableRules: [
      "Virginia requires permit holders under 18 to hold the permit for at least 9 months before they can receive a driver's license.",
      "Virginia requires 45 hours of supervised driving (15 at night).",
      "Virginia's learner's permit can be obtained at 15 years and 6 months, and the written test must be passed before the permit is issued."
    ],
    neighboringSlugs: ["maryland", "district-of-columbia", "west-virginia", "kentucky", "north-carolina"],
    onlineTestInfo: "The Virginia knowledge exam is taken on a computer at a DMV customer service center or in a classroom at a participating high school."
  },
  WA: {
    retakeWaitTime: "",
    retakeInfo: "If you fail the Washington knowledge test, wait at least 4 hours before your second attempt. From the third attempt on, you may test once per day.",
    handbookUrl: "https://dol.wa.gov/driver-licenses-and-permits/driver-training-and-testing/driver-guides",
    handbookName: "Washington Driver Guide",
    notableRules: [
      "Washington requires an intermediate license (IDL) for all new drivers under 18, with passenger and nighttime restrictions.",
      "Permit holders must hold the permit for at least 6 months and complete approved driver training.",
      "Washington requires a minimum of 50 hours of supervised driving practice (10 at night).",
      "Since November 1, 2026, first-time Washington license applicants under 25 must pass a free online work zone and first responder safety course to get their license.",
      "Since January 1, 2027, 18-year-olds applying for their first Washington license must complete driver education. The rule extends one age a year until it covers everyone under 22 in 2030."
    ],
    neighboringSlugs: ["oregon", "idaho", "alaska", "hawaii"],
    onlineTestInfo: "Schedule the Washington knowledge test at a driver training and testing location."
  },
  WV: {
    retakeWaitTime: "7 days",
    retakeInfo: "If you fail, you must wait seven days before you retake the test.",
    handbookUrl: "https://dmv.wv.gov/driver-services/drivers/drivers-licensing-handbooks",
    handbookName: "West Virginia Driver's Licensing Handbook",
    notableRules: [
      "West Virginia uses a Graduated Driver Licensing (GDL) program with Level 1 (instruction permit), Level 2 (intermediate), and Level 3 (full) licenses.",
      "Level 1 permit holders must be at least 16 and have held the permit for 6 months before upgrading to Level 2.",
      "Level 2 drivers under 18 cannot drive unsupervised between 10:00 PM and 5:00 AM, except for work, school or religious activities or an emergency."
    ],
    neighboringSlugs: ["ohio", "pennsylvania", "maryland", "virginia", "kentucky"],
    onlineTestInfo: "Yes. West Virginia offers an online knowledge test you can take at home on a computer with a webcam. You then bring your completion certificate to a DMV office."
  },
  WI: {
    passRule: "40 of the 50 knowledge questions (80%). A separate 15-question highway signs test is also required, with 12 correct.",
    retakeWaitTime: "1 day",
    retakeInfo: "You may retake the test no sooner than the next day, up to five times in one year. Online, you get two attempts.",
    handbookUrl: "https://wisconsindot.gov/Pages/dmv/license-drvs/how-to-apply/handbook.aspx",
    handbookName: "Wisconsin Motorists' Handbook",
    notableRules: [
      "Permit holders under 18 must hold the permit for at least 6 months and log 50 hours of supervised driving (10 at night).",
      "Probationary license holders under 18 have a midnight curfew for the first 9 months."
    ],
    neighboringSlugs: ["michigan", "minnesota", "iowa", "illinois"],
    onlineTestInfo: "Yes, for ages 15 to 17. A parent or guardian must monitor the online test. Everyone else tests at a DMV service center."
  },
  WY: {
    retakeWaitTime: "None",
    retakeInfo: "If you fail the written test, you may take the same written test only twice in one day.",
    handbookUrl: "https://www.dot.state.wy.us/home/driver_license_records/formsapplications/driver-manuals.html",
    handbookName: "Wyoming Rules of the Road",
    notableRules: [
      "Wyoming allows learner's permits at age 15 with parental consent.",
      "Permit holders need 50 hours of supervised driving, including 10 at night, for an intermediate permit at 16; full privileges before 17 also require an approved driver education course."
    ],
    neighboringSlugs: ["montana", "south-dakota", "nebraska", "colorado", "utah", "idaho"],
    onlineTestInfo: "The written exam is taken in person at a local driver exam office."
  }
};

// Helper to get landing data by state code
export function getStateLandingInfo(code: string): StateLandingInfo | undefined {
  return stateLandingData[code];
}
