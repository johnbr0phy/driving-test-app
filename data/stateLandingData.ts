export interface StateLandingInfo {
  retakeWaitTime: string;
  retakeInfo: string;
  handbookUrl: string;
  handbookName: string;
  notableRules: string[];
  neighboringSlugs: string[];
  onlineTestInfo: string;
  // Optional: which chapters of the official manual the written test draws
  // from. When present, the state page renders a manual-citation block that
  // anchors Tigertest to the official source (GEO/authority signal).
  examManualChapters?: string;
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
    retakeWaitTime: "Next business day",
    retakeInfo: "Ask the Alabama ALEA about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.alea.gov/dps/driver-license/driver-manual",
    handbookName: "Alabama Driver Manual",
    notableRules: [
      "Alabama uses a Graduated Driver License (GDL) system for drivers under 18, with restrictions on nighttime driving and passengers.",
      "New drivers under 18 cannot have more than 1 non-family passenger under 21 for the first 6 months.",
      "All permit holders under 18 must complete a minimum of 30 hours of supervised driving practice, including 4 hours at night."
    ],
    neighboringSlugs: ["mississippi", "tennessee", "georgia", "florida"],
    onlineTestInfo: "Ask the Alabama ALEA. Online testing rules change often, and Tigertest has not yet confirmed Alabama's current rule with an official source."
  },
  AK: {
    retakeWaitTime: "1 day",
    retakeInfo: "You can retake the Alaska written test the following day.",
    handbookUrl: "https://dmv.alaska.gov/media/t5ef5vi2/dlman.pdf",
    handbookName: "Alaska Driver Manual",
    notableRules: [
      "Permit holders under 18 must hold the permit for at least 6 months before taking the road test.",
      "New drivers under 18 have a curfew restriction and cannot drive between 1:00 AM and 5:00 AM."
    ],
    neighboringSlugs: ["washington", "hawaii"],
    onlineTestInfo: "Yes. Alaska offers the written test online at ak.knowtodrive.com. You can also take it at a DMV office."
  },
  AZ: {
    retakeWaitTime: "Next business day",
    retakeInfo: "Ask the Arizona MVD about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://azdot.gov/mvd/driver-services/driver-license-information/arizona-driver-license-manual",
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
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Arkansas DFA about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.dfa.arkansas.gov/driver-services/driver-license/study-materials/",
    handbookName: "Arkansas Driver License Study Guide",
    notableRules: [
      "Arkansas allows learner's permits at age 14 with a parent or guardian's consent.",
      "Permit holders under 18 must complete a driver education course and log supervised driving hours.",
      "Intermediate license holders under 18 cannot drive between 11:00 PM and 4:00 AM except for work or emergencies."
    ],
    neighboringSlugs: ["missouri", "tennessee", "mississippi", "louisiana", "texas", "oklahoma"],
    onlineTestInfo: "Ask the Arkansas DFA. Online testing rules change often, and Tigertest has not yet confirmed Arkansas's current rule with an official source."
  },
  CA: {
    retakeWaitTime: "7 days",
    retakeInfo: "Minors must wait 7 days to retake a failed knowledge test, not counting the day of the failure. You get three attempts before you must reapply.",
    handbookUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/",
    handbookName: "California Driver Handbook",
    notableRules: [
      "California requires 50 hours of supervised driving practice (10 hours at night) before taking the road test.",
      "Provisional license holders under 18 cannot carry passengers under 20 for the first 12 months unless accompanied by a licensed driver 25 or older.",
      "California's written test for applicants under 18 has 46 questions, and you need to answer 38 correctly (83%) to pass."
    ],
    neighboringSlugs: ["oregon", "nevada", "arizona", "hawaii"],
    onlineTestInfo: "Ask the California DMV. Online testing rules change often, and Tigertest has not yet confirmed California's current rule with an official source.",
    seo: {
      title: "California DMV Practice Test 2026 - Free CA Permit Test | Tigertest",
      description: "Free California DMV practice test for the CA permit test. The real test has 46 questions and you need 38 right. 200 practice questions from the California Driver Handbook.",
      h1: "Free California DMV Practice Test 2026: CA Permit Test Prep",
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
    retakeWaitTime: "1 day",
    retakeInfo: "You must wait until the next business day to retake the Colorado written test.",
    handbookUrl: "https://dmv.colorado.gov/driver-guide",
    handbookName: "Colorado Driver Handbook",
    notableRules: [
      "Colorado requires permit holders under 16 to hold their permit for 12 months before taking the road test.",
      "Minor drivers have a nighttime curfew: no driving between midnight and 5:00 AM for the first year.",
      "Colorado requires all permit holders under 18 to complete 50 hours of supervised driving (10 hours at night)."
    ],
    neighboringSlugs: ["wyoming", "nebraska", "kansas", "new-mexico", "utah"],
    onlineTestInfo: "Ask the Colorado DMV. Online testing rules change often, and Tigertest has not yet confirmed Colorado's current rule with an official source."
  },
  CT: {
    retakeWaitTime: "1 day",
    retakeInfo: "If you fail the Connecticut knowledge test, you must wait seven days before you retake it.",
    handbookUrl: "https://portal.ct.gov/dmv/licenses/license-manuals",
    handbookName: "Connecticut Driver's Manual",
    notableRules: [
      "Connecticut requires 16- and 17-year-old permit holders to complete at least 40 hours of behind-the-wheel training.",
      "For the first 6 months, 16- and 17-year-old drivers may carry only a parent or guardian, a driving instructor, or one person aged 20 or older who has held a license for four or more years.",
      "Permit holders aged 16 and 17 wait 120 days (with commercial or school driver training) or 180 days (all others) before the road test."
    ],
    neighboringSlugs: ["new-york", "massachusetts", "rhode-island"],
    onlineTestInfo: "Ask the Connecticut DMV. Online testing rules change often, and Tigertest has not yet confirmed Connecticut's current rule with an official source."
  },
  DE: {
    retakeWaitTime: "7 days",
    retakeInfo: "Ask the Delaware DMV about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.dmv.de.gov/driver-services/licenses/delaware-driver-manual",
    handbookName: "Delaware Driver Manual",
    notableRules: [
      "Delaware requires learner's permit holders to be at least 16 years old.",
      "Permit holders must complete a minimum of 50 hours of supervised driving practice (10 at night) before testing.",
      "New drivers under 18 cannot carry more than 1 passenger under 18 who is not a family member for the first 6 months."
    ],
    neighboringSlugs: ["maryland", "pennsylvania", "new-jersey"],
    onlineTestInfo: "Ask the Delaware DMV. Online testing rules change often, and Tigertest has not yet confirmed Delaware's current rule with an official source."
  },
  DC: {
    retakeWaitTime: "3 days",
    retakeInfo: "You can take the test again after three full calendar days. After six failures in 12 months, you must wait 12 months for the next test.",
    handbookUrl: "https://dmv.dc.gov/page/driver-knowledge-test",
    handbookName: "DC Driver Knowledge Test Guide",
    notableRules: [
      "DC requires learner's permit holders to be at least 16 years old.",
      "Permit holders must complete an approved driver education course before scheduling the road test.",
      "Provisional license holders under 21 cannot drive between midnight and 6:00 AM."
    ],
    neighboringSlugs: ["maryland", "virginia"],
    onlineTestInfo: "Yes. DC DMV offers the knowledge test virtually and at a local Test Proctoring Center, as well as at its service centers."
  },
  FL: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Florida FLHSMV about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.flhsmv.gov/driver-licenses-id-cards/handbooks-manuals/",
    handbookName: "Florida Driver's Handbook",
    notableRules: [
      "Florida requires completion of a Traffic Law and Substance Abuse Education (TLSAE) course before getting a learner's permit.",
      "A 16-year-old license holder may drive only between 6 a.m. and 11 p.m., and a 17-year-old only between 5 a.m. and 1 a.m., unless driving to or from work or with a licensed driver 21 or older."
    ],
    neighboringSlugs: ["georgia", "alabama"],
    seo: {
      title: "Florida Permit Practice Test 2026 - Free FLHSMV 50-Question Test | Tigertest",
      description: "Free Florida permit practice test: 50-question practice tests like the FLHSMV Class E knowledge exam, which has 50 questions and needs 40 right to pass. 200 questions from the Florida Driver's Handbook.",
      h1: "Free Florida Permit Practice Test 2026: FLHSMV 50-Question Test Prep",
    },
    onlineTestInfo: "Yes, if you are under 18. Approved third-party administrators give the Class E Knowledge Exam online, with a Parent Proctoring Form. Everyone else takes it at a service center."
  },
  GA: {
    retakeWaitTime: "1 day",
    retakeInfo: "You must wait at least one day to retest, and at least 7 days after a second or later failure. You pay the fee each time.",
    handbookUrl: "https://dds.georgia.gov/drivers-manual",
    handbookName: "Georgia DDS Driver's Manual",
    notableRules: [
      "Georgia's Joshua's Law requires drivers under 18 to complete 40 hours of supervised driving (6 hours at night).",
      "Drivers under 18 cannot carry more than 3 passengers under 21 who are not family members for the first 6 months."
    ],
    neighboringSlugs: ["florida", "alabama", "tennessee", "north-carolina", "south-carolina"],
    onlineTestInfo: "Ask the Georgia DDS. Online testing rules change often, and Tigertest has not yet confirmed Georgia's current rule with an official source.",
    seo: {
      title: "Georgia Permit Practice Test 2026 - Free DDS Practice Test (GA) | Tigertest",
      description: "Free Georgia DDS practice test for the Georgia permit test: 40 questions on the DDS knowledge exam and 30 right to pass. 200 questions from the Georgia DDS Driver's Manual.",
      h1: "Free Georgia Permit Practice Test 2026: DDS Knowledge Test Prep",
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
    retakeWaitTime: "7 days",
    retakeInfo: "If you fail the Hawaii written test, you must wait seven days before you retake it.",
    handbookUrl: "https://hidot.hawaii.gov/highways/home/driver-licensing/hawaii-drivers-manual/",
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
    retakeWaitTime: "3 days",
    retakeInfo: "Ask the Idaho ITD about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://itd.idaho.gov/drive/manuals/",
    handbookName: "Idaho Driver's Manual",
    notableRules: [
      "Idaho allows learner's permits at 14 years and 6 months with a completed driver education course.",
      "Supervised instruction permit holders must complete driver training, including 50 hours of practice driving (10 at night)."
    ],
    neighboringSlugs: ["montana", "wyoming", "utah", "nevada", "oregon", "washington"],
    onlineTestInfo: "The Idaho knowledge test is given at a county driver's license office."
  },
  IL: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Illinois SOS about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.ilsos.gov/publications/pdf_publications/dsd_a112.pdf",
    handbookName: "Illinois Rules of the Road",
    notableRules: [
      "Illinois requires permit holders under 18 to hold their permit for at least 9 months before testing.",
      "Drivers under 18 cannot drive between 10:00 PM (11:00 PM on weekends) and 6:00 AM.",
      "All Illinois drivers must pass a vision screening at each license renewal."
    ],
    neighboringSlugs: ["indiana", "wisconsin", "iowa", "missouri", "kentucky"],
    onlineTestInfo: "Ask the Illinois SOS. Online testing rules change often, and Tigertest has not yet confirmed Illinois's current rule with an official source."
  },
  IN: {
    retakeWaitTime: "1 day",
    retakeInfo: "If you fail an Indiana knowledge exam, you must wait until the next business day to take another.",
    handbookUrl: "https://www.in.gov/bmv/licenses-permits-ids/files/drivers-manual.pdf",
    handbookName: "Indiana Driver's Manual",
    notableRules: [
      "Indiana requires permit holders to log 50 hours of supervised driving (10 hours at night) before the road test.",
      "Drivers under 18 with a probationary license cannot drive between 10:00 PM and 5:00 AM except for work or school.",
      "Indiana allows learner's permits at age 15 with enrollment in a certified driver education course."
    ],
    neighboringSlugs: ["illinois", "michigan", "ohio", "kentucky"],
    onlineTestInfo: "No. The Indiana knowledge exam is computer-based and is taken at a BMV branch. Arrive at least 30 minutes before the branch closes."
  },
  IA: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Iowa DOT about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://iowadot.gov/mvd/driverslicense/manual",
    handbookName: "Iowa Driver's Manual",
    notableRules: [
      "Iowa's knowledge test has 35 questions, and you must answer 28 correctly (80%) to pass.",
      "Intermediate license holders under 18 are restricted from driving between 12:30 AM and 5:00 AM."
    ],
    neighboringSlugs: ["minnesota", "wisconsin", "illinois", "missouri", "nebraska", "south-dakota"],
    onlineTestInfo: "Iowa DOT lists an online permit test called Skip the Trip. See its page for who can use it."
  },
  KS: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Kansas DMV about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.ksrevenue.gov/dovmanuals.html",
    handbookName: "Kansas Driving Handbook",
    notableRules: [
      "Restricted license holders under 16 cannot drive between 9:00 PM and 5:00 AM.",
      "Kansas requires permit holders under 16 to hold their permit for 12 months before upgrading."
    ],
    neighboringSlugs: ["nebraska", "missouri", "oklahoma", "colorado"],
    onlineTestInfo: "Yes. Kansas offers a web-based written test at ks.knowtodrive.com. The in-office test is still available."
  },
  KY: {
    retakeWaitTime: "7 days",
    retakeInfo: "Ask the Kentucky DMV about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://drive.ky.gov/driver-licensing/Pages/Driver-Manual.aspx",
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
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Louisiana OMV about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.expresslane.org/Pages/Driver-Guide.aspx",
    handbookName: "Louisiana Driver's Guide",
    notableRules: [
      "Louisiana requires all first-time drivers under 18 to complete a state-approved driver education course.",
      "Permit holders must hold the permit for at least 180 days before taking the road test.",
      "Intermediate license holders under 17 cannot drive between 11:00 PM and 5:00 AM."
    ],
    neighboringSlugs: ["texas", "arkansas", "mississippi"],
    onlineTestInfo: "Your driver education provider gives the knowledge test. The OMV tests students whose school does not offer it."
  },
  ME: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Maine BMV about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.maine.gov/sos/bmv/licenses/motorist-handbook.html",
    handbookName: "Maine Motorist Handbook and Study Guide",
    notableRules: [
      "Maine requires permit holders under 18 to hold their permit for at least 6 months before taking the road test.",
      "New drivers under 21 may not carry passengers under 20 (other than family) for the first 270 days.",
      "Maine requires 70 hours of supervised driving (10 hours at night)."
    ],
    neighboringSlugs: ["new-hampshire", "massachusetts", "vermont"],
    onlineTestInfo: "Ask the Maine BMV. Online testing rules change often, and Tigertest has not yet confirmed Maine's current rule with an official source."
  },
  MD: {
    retakeWaitTime: "7 days",
    retakeInfo: "If you fail the Maryland knowledge test, you may retake it the next day.",
    handbookUrl: "https://mva.maryland.gov/pages/driver-manuals.aspx",
    handbookName: "Maryland Driver's Manual",
    notableRules: [
      "Maryland requires 60 hours of supervised driving (10 at night) before taking the road test."
    ],
    neighboringSlugs: ["delaware", "pennsylvania", "virginia", "west-virginia", "district-of-columbia"],
    onlineTestInfo: "No. The Maryland knowledge test is taken at an MVA office."
  },
  MA: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Massachusetts RMV about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.mass.gov/lists/drivers-manuals",
    handbookName: "Massachusetts Driver's Manual",
    notableRules: [
      "Drivers under 18 hold a Junior Operator License (JOL) with restrictions on passengers and nighttime driving.",
      "JOL holders cannot drive between 12:30 AM and 5:00 AM and cannot carry passengers under 18 (except siblings) for the first 6 months."
    ],
    neighboringSlugs: ["connecticut", "rhode-island", "new-hampshire", "new-york", "vermont", "maine"],
    onlineTestInfo: "Yes. You can take the learner's permit exam online or at an RMV Service Center. The online exam needs a computer with a working camera, not a phone or tablet."
  },
  MI: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Michigan SOS about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.michigan.gov/sos/resources/read-the-drivers-manual",
    handbookName: "What Every Driver Must Know (Michigan)",
    notableRules: [
      "Michigan uses a two-level graduated licensing system (Level 1 and Level 2) for drivers under 18.",
      "Level 1 (permit) holders must log 50 hours of supervised driving (10 at night) and hold the permit for at least 180 days."
    ],
    neighboringSlugs: ["ohio", "indiana", "wisconsin"],
    onlineTestInfo: "Yes, if you are 18 or older: take the written test at Michigan.gov/SOSOnlineTesting with a webcam. The online option does not cover applicants under 18."
  },
  MN: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Minnesota DVS about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://dps.mn.gov/divisions/dvs/forms-documents/Pages/drivers-manual.aspx",
    handbookName: "Minnesota Driver's Manual",
    notableRules: [
      "Minnesota prohibits all cell phone use (handheld and hands-free) for drivers under 18.",
      "Provisional license holders under 18 cannot drive between midnight and 5:00 AM for the first 6 months.",
      "Minnesota requires permit holders to hold the permit for at least 6 months and complete 40 hours of supervised driving."
    ],
    neighboringSlugs: ["wisconsin", "iowa", "south-dakota", "north-dakota"],
    onlineTestInfo: "Yes. Minnesota lets approved third-party proctors give the Class D knowledge test online. You can also test at a DVS exam station."
  },
  MS: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Mississippi DPS about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.dps.ms.gov/driver-services/new-licenses",
    handbookName: "Mississippi Driver's Manual",
    notableRules: [
      "Mississippi allows learner's permits at age 15 with parental consent.",
      "Intermediate license holders under 16 cannot drive between 10:00 PM and 6:00 AM.",
      "Mississippi requires permit holders to hold the permit for at least 12 months before testing for a full license."
    ],
    neighboringSlugs: ["alabama", "tennessee", "arkansas", "louisiana"],
    onlineTestInfo: "Ask the Mississippi DPS. Online testing rules change often, and Tigertest has not yet confirmed Mississippi's current rule with an official source."
  },
  MO: {
    retakeWaitTime: "1 day",
    retakeInfo: "You may take a Missouri written test up to two times per day until you pass.",
    handbookUrl: "https://dor.mo.gov/driver-license/manuals/",
    handbookName: "Missouri Driver Guide",
    notableRules: [
      "Missouri requires permit holders to hold their permit for at least 182 days before taking the road test.",
      "Intermediate license holders under 18 cannot drive between 1:00 AM and 5:00 AM.",
      "Missouri requires 40 hours of supervised driving (10 at night) before the road test."
    ],
    neighboringSlugs: ["iowa", "illinois", "kentucky", "tennessee", "arkansas", "kansas"],
    onlineTestInfo: "The Missouri State Highway Patrol gives the written test at its examination stations in all 114 counties."
  },
  MT: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Montana MVD about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://dojmt.gov/driving/driver-licensing/",
    handbookName: "Montana Driver Manual",
    notableRules: [
      "Montana allows learner's permits at 14 years and 6 months with a completed driver education course.",
      "Montana does not have a statewide handheld cell phone ban for adult drivers, though texting while driving is prohibited."
    ],
    neighboringSlugs: ["north-dakota", "south-dakota", "wyoming", "idaho"],
    onlineTestInfo: "Ask the Montana MVD. Online testing rules change often, and Tigertest has not yet confirmed Montana's current rule with an official source."
  },
  NE: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Nebraska DMV about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://dmv.nebraska.gov/dl/drivers-manuals",
    handbookName: "Nebraska Driver's Manual",
    notableRules: [
      "Nebraska allows learner's permits (Provisional Operator's Permit) at age 14.",
      "POP holders must be accompanied by a licensed driver who is at least 21 years old.",
      "Nebraska requires drivers under 18 to complete driver education and log supervised driving hours."
    ],
    neighboringSlugs: ["south-dakota", "iowa", "missouri", "kansas", "colorado", "wyoming"],
    onlineTestInfo: "Ask the Nebraska DMV. Online testing rules change often, and Tigertest has not yet confirmed Nebraska's current rule with an official source."
  },
  NV: {
    retakeWaitTime: "7 days",
    retakeInfo: "The Nevada DMV charges $10 for each retest. Its testing page does not list a waiting period.",
    handbookUrl: "https://dmvnv.com/dlstudyguide.htm",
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
      "Permit holders must hold the permit for at least 40 days before the road test.",
      "New drivers under 18 have passenger restrictions for the first 6 months of licensure."
    ],
    neighboringSlugs: ["maine", "vermont", "massachusetts"],
    onlineTestInfo: "No. New Hampshire gives its knowledge tests on a touch screen system at the DMV, by appointment only."
  },
  NJ: {
    retakeWaitTime: "14 days",
    retakeInfo: "Ask the New Jersey MVC about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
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
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the New Mexico MVD about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.mvd.newmexico.gov/drivers/driver-manuals/",
    handbookName: "New Mexico Driver Manual",
    notableRules: [
      "New Mexico allows learner's permits at age 15 with parent consent.",
      "Permit holders must hold the permit for at least 6 months and log supervised driving hours.",
      "Provisional license holders cannot drive between midnight and 5:00 AM and are limited to 1 passenger under 21."
    ],
    neighboringSlugs: ["arizona", "utah", "colorado", "oklahoma", "texas"],
    onlineTestInfo: "Ask the New Mexico MVD. Online testing rules change often, and Tigertest has not yet confirmed New Mexico's current rule with an official source."
  },
  NY: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the New York DMV about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://dmv.ny.gov/driver-license/drivers-manual",
    handbookName: "New York State Driver's Manual",
    notableRules: [
      "The New York DMV offers the Class D permit test in 20 languages.",
      "Junior license holders (under 18) have geographic and time-of-day restrictions that vary by region."
    ],
    neighboringSlugs: ["new-jersey", "pennsylvania", "connecticut", "massachusetts", "vermont"],
    onlineTestInfo: "Yes, if you are under 18: the DMV gives you the option to take the permit test online. Applicants 18 and older test at a DMV office.",
    examManualChapters: "According to the New York State DMV, the material on the written knowledge test is drawn from Chapters 4 through 11 of the New York State Driver's Manual, covering traffic signs, signals and lane markings, intersections and turns, safe driving and passing techniques, defensive driving, sharing the road, the effects of alcohol and other drugs, parking rules, and handling emergencies. Tigertest's 200 New York practice questions are built from this same material, so anything you miss can be cross-checked directly against the official manual.",
    seo: {
      title: "NY Permit Practice Test 2026 - Free New York DMV Test | Tigertest",
      description: "Free NY permit practice test for the New York DMV written test: 20 questions, 4 of them on road signs, and 14 right to pass. 200 questions from the New York State Driver's Manual.",
      h1: "Free NY Permit Practice Test 2026: New York DMV Written Test",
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
    retakeWaitTime: "1 day",
    retakeInfo: "If you fail the North Carolina knowledge test, you may retake it in seven calendar days.",
    handbookUrl: "https://www.ncdot.gov/dmv/license-id/driver-licenses/new-drivers/Pages/handbook.aspx",
    handbookName: "North Carolina Driver's Handbook",
    notableRules: [
      "North Carolina requires permit holders under 18 to hold the permit for at least 12 months.",
      "Limited provisional license holders cannot drive between 9:00 PM and 5:00 AM for the first 6 months.",
      "All permit applicants under 18 must have a parent or guardian sign the application."
    ],
    neighboringSlugs: ["virginia", "tennessee", "georgia", "south-carolina"],
    onlineTestInfo: "Ask the North Carolina DMV. Online testing rules change often, and Tigertest has not yet confirmed North Carolina's current rule with an official source."
  },
  ND: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the North Dakota DOT about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.dot.nd.gov/divisions/driverslicense/manuals.htm",
    handbookName: "North Dakota Non-Commercial Drivers License Manual",
    notableRules: [
      "Permit holders under 16 must complete a state-approved driver education course."
    ],
    neighboringSlugs: ["montana", "south-dakota", "minnesota"],
    onlineTestInfo: "Ask the North Dakota DOT. Online testing rules change often, and Tigertest has not yet confirmed North Dakota's current rule with an official source."
  },
  OH: {
    retakeWaitTime: "1 day",
    retakeInfo: "If you fail the Ohio knowledge test, you must wait at least 24 hours before you retest.",
    handbookUrl: "https://www.bmv.ohio.gov/dl-manuals.aspx",
    handbookName: "Ohio's Digest of Motor Vehicle Laws",
    notableRules: [
      "Temporary permit holders must hold the permit for at least 6 months and log 50 hours of supervised driving (10 at night).",
      "Probationary license holders may not drive between midnight and 6 a.m. or carry more than one non-family passenger, unless a parent or guardian is with them."
    ],
    neighboringSlugs: ["michigan", "indiana", "kentucky", "west-virginia", "pennsylvania"],
    onlineTestInfo: "Yes. You can take the knowledge test through Ohio BMV Online Services. Applicants aged 15 and a half to 18 need a supervising adult present, and some applicants must test in person."
  },
  OK: {
    retakeWaitTime: "1 day",
    retakeInfo: "You get two online attempts, and after that you test in person. Each failed attempt adds a $4 fee.",
    handbookUrl: "https://oklahoma.gov/dps/obtain-a-driver-license-id-card/handbooks.html",
    handbookName: "Oklahoma Driver's Manual",
    notableRules: [
      "Learner's permit holders must be at least 15 years and 6 months old.",
      "Intermediate license holders under 16 and a half cannot drive between 10:00 PM and 5:00 AM."
    ],
    neighboringSlugs: ["kansas", "missouri", "arkansas", "texas", "new-mexico", "colorado"],
    onlineTestInfo: "Yes. Service Oklahoma offers the written test online and in person. You get two online attempts, and after that you test in person."
  },
  OR: {
    retakeWaitTime: "1 day",
    retakeInfo: "You can take an online knowledge test twice in any 24-hour period. After four online attempts you test at a DMV office.",
    handbookUrl: "https://www.oregon.gov/odot/dmv/pages/driverid/manual.aspx",
    handbookName: "Oregon Driver Manual",
    notableRules: [
      "Permit holders must log 50 hours of supervised driving (10 at night) and hold the permit for at least 6 months.",
      "Provisional license holders under 18 cannot carry passengers under 20 for the first 6 months."
    ],
    neighboringSlugs: ["washington", "idaho", "nevada", "california", "alaska"],
    onlineTestInfo: "Yes. Oregon DMV offers the knowledge test online on a desktop or laptop with a webcam. Testers under 18 need a proctor aged 21 or older."
  },
  PA: {
    retakeWaitTime: "1 day",
    retakeInfo: "If you fail the Pennsylvania knowledge test, you can retake it the following business day.",
    handbookUrl: "https://www.dot.state.pa.us/Public/DVSPubsForms/BDL/BDL%20Manuals/Manuals/PA%20Drivers%20Manual%20By%20Chapter/English/PUB%2095.pdf",
    handbookName: "Pennsylvania Driver's Manual",
    notableRules: [
      "Permit holders must log 65 hours of supervised driving (10 at night, 5 in bad weather).",
      "Junior license holders cannot drive between 11:00 PM and 5:00 AM."
    ],
    neighboringSlugs: ["new-york", "new-jersey", "delaware", "maryland", "ohio"],
    onlineTestInfo: "No. The Pennsylvania knowledge test is given at PennDOT Driver License Centers."
  },
  RI: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Rhode Island DMV about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://dmv.ri.gov/licenses-permits-ids/licenses-permits/drivers-manual",
    handbookName: "Rhode Island Driver's Manual",
    notableRules: [
      "Rhode Island requires learner's permit holders to be at least 16 years old.",
      "Permit holders must hold the permit for at least 6 months before taking the road test.",
      "Limited provisional license holders under 18 cannot drive between 1:00 AM and 5:00 AM."
    ],
    neighboringSlugs: ["connecticut", "massachusetts"],
    onlineTestInfo: "Ask the Rhode Island DMV. Online testing rules change often, and Tigertest has not yet confirmed Rhode Island's current rule with an official source."
  },
  SC: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the South Carolina DMV about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.scdmvonline.com/Driver-Services/Drivers-License/Drivers-License-Manual",
    handbookName: "South Carolina Driver's Manual",
    notableRules: [
      "South Carolina requires permit holders to hold the permit for at least 180 days before taking the road test.",
      "Conditional license holders under 17 cannot drive between midnight and 6:00 AM.",
      "Drivers under 18 cannot carry more than 2 passengers under 21 who are not family members."
    ],
    neighboringSlugs: ["north-carolina", "georgia"],
    onlineTestInfo: "The South Carolina knowledge test is taken at an SCDMV branch. Arrive before 4 p.m."
  },
  SD: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the South Dakota DPS about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://dps.sd.gov/driver-licensing/south-dakota-driver-license-manual",
    handbookName: "South Dakota Driver License Manual",
    notableRules: [
      "Permit holders must pass both a written and vision test before receiving their instruction permit."
    ],
    neighboringSlugs: ["north-dakota", "minnesota", "iowa", "nebraska", "wyoming", "montana"],
    onlineTestInfo: "Ask the South Dakota DPS. Online testing rules change often, and Tigertest has not yet confirmed South Dakota's current rule with an official source."
  },
  TN: {
    retakeWaitTime: "7 days",
    retakeInfo: "After a failed online test you must wait 24 hours. You may take the online test two times at most.",
    handbookUrl: "https://www.tn.gov/safety/driver-services/classd/dlmanual.html",
    handbookName: "Tennessee Comprehensive Driver License Manual",
    notableRules: [
      "Tennessee requires permit holders to hold the permit for at least 180 days before taking the road test.",
      "Intermediate restricted license holders under 18 cannot drive between 11:00 PM and 6:00 AM.",
      "Tennessee requires 50 hours of supervised driving (10 at night) for permit holders under 18."
    ],
    neighboringSlugs: ["kentucky", "virginia", "north-carolina", "georgia", "alabama", "mississippi", "arkansas"],
    onlineTestInfo: "Yes, for ages 15 to 17. A parent or legal guardian proctors the online test at home. Everyone else tests at a Driver Services Center."
  },
  TX: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Texas DPS about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.dps.texas.gov/section/driver-license/texas-driver-handbook",
    handbookName: "Texas Driver Handbook",
    notableRules: [
      "Texas requires completion of the Impact Texas Drivers (iTD) course, a free online awareness course about distracted driving.",
      "Texas requires 30 hours of classroom instruction and 44 hours of behind-the-wheel training for drivers under 25.",
      "Provisional license holders under 18 cannot drive between midnight and 5:00 AM or carry more than 1 passenger under 21."
    ],
    neighboringSlugs: ["new-mexico", "oklahoma", "arkansas", "louisiana"],
    onlineTestInfo: "Yes, Texas allows the knowledge test to be taken online through approved driver education course providers for first-time applicants under 25."
  },
  UT: {
    retakeWaitTime: "1 day",
    retakeInfo: "You can take the Utah written test twice in one day. After three failures you pay a second fee.",
    handbookUrl: "https://dld.utah.gov/driver-resources/driver-handbooks/",
    handbookName: "Utah Driver Handbook",
    notableRules: [
      "Utah sets its DUI limit at a BAC of 0.05%, lower than the 0.08% limit most states use.",
      "Utah's written test has 50 questions and requires 80% to pass.",
      "Permit holders must log 40 hours of supervised driving (10 at night) before the road test."
    ],
    neighboringSlugs: ["idaho", "wyoming", "colorado", "new-mexico", "arizona", "nevada"],
    onlineTestInfo: "Ask the Utah DLD. Online testing rules change often, and Tigertest has not yet confirmed Utah's current rule with an official source."
  },
  VT: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Vermont DMV about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://dmv.vermont.gov/licenses/drivers-license/manual",
    handbookName: "Vermont Driver's Manual",
    notableRules: [
      "Vermont requires permit holders under 18 to hold the permit for at least 12 months.",
      "New drivers under 18 cannot carry passengers under 20 (other than family) during the first 6 months.",
      "Vermont's road test includes a winter driving component when conditions warrant."
    ],
    neighboringSlugs: ["new-hampshire", "massachusetts", "new-york", "maine"],
    onlineTestInfo: "Ask the Vermont DMV. Online testing rules change often, and Tigertest has not yet confirmed Vermont's current rule with an official source."
  },
  VA: {
    retakeWaitTime: "15 days",
    retakeInfo: "If you are under 18, you must wait a full 15 days to retake the exam. If you are 18 or older, you can test once per day. After three failures you must complete the classroom part of a driver training course.",
    handbookUrl: "https://www.dmv.virginia.gov/drivers/manuals.asp",
    handbookName: "Virginia Driver's Manual",
    notableRules: [
      "Virginia requires permit holders to hold the permit for at least 9 months before taking the road test.",
      "Virginia requires 45 hours of supervised driving (15 at night).",
      "Virginia's learner's permit can be obtained at 15 years and 6 months, and the written test must be passed before the permit is issued."
    ],
    neighboringSlugs: ["maryland", "district-of-columbia", "west-virginia", "kentucky", "north-carolina"],
    onlineTestInfo: "The Virginia knowledge exam is taken on a computer at a DMV customer service center or in a classroom at a participating high school."
  },
  WA: {
    retakeWaitTime: "1 day",
    retakeInfo: "If you do not pass, there may be a waiting period before you can retest. Ask your testing location.",
    handbookUrl: "https://www.dol.wa.gov/driver-licenses-permits-ids/drivers-guide",
    handbookName: "Washington Driver Guide",
    notableRules: [
      "Washington requires an intermediate license (IDL) for all new drivers under 18, with passenger and nighttime restrictions.",
      "Permit holders must hold the permit for at least 6 months and complete approved driver training.",
      "Washington requires a minimum of 50 hours of supervised driving practice (10 at night)."
    ],
    neighboringSlugs: ["oregon", "idaho", "alaska", "hawaii"],
    onlineTestInfo: "Schedule the Washington knowledge test at a driver training and testing location."
  },
  WV: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the West Virginia DMV about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://transportation.wv.gov/DMV/Drivers-Licensing/Pages/Drivers-Licensing.aspx",
    handbookName: "West Virginia Driver's Licensing Handbook",
    notableRules: [
      "West Virginia uses a Graduated Driver Licensing (GDL) program with Level 1 (instruction permit), Level 2 (intermediate), and Level 3 (full) licenses.",
      "Level 1 permit holders must hold the permit until age 16 before upgrading.",
      "Level 2 drivers under 18 cannot drive between 10:00 PM and 5:00 AM."
    ],
    neighboringSlugs: ["ohio", "pennsylvania", "maryland", "virginia", "kentucky"],
    onlineTestInfo: "Ask the West Virginia DMV. Online testing rules change often, and Tigertest has not yet confirmed West Virginia's current rule with an official source."
  },
  WI: {
    retakeWaitTime: "1 day",
    retakeInfo: "You may retake the test no sooner than the next day, up to five times in one year. Online, you get two attempts.",
    handbookUrl: "https://wisconsindot.gov/Pages/dmv/teen-driver/yr-fsrt-lcns/study-guide.aspx",
    handbookName: "Wisconsin Motorists' Handbook",
    notableRules: [
      "Permit holders must hold the permit for at least 6 months and log 30 hours of supervised driving (10 at night).",
      "Probationary license holders under 18 have a midnight curfew for the first 9 months."
    ],
    neighboringSlugs: ["michigan", "minnesota", "iowa", "illinois"],
    onlineTestInfo: "Yes, for ages 15 to 17. A parent or guardian must monitor the online test. Everyone else tests at a DMV service center."
  },
  WY: {
    retakeWaitTime: "1 day",
    retakeInfo: "Ask the Wyoming WYDOT about the waiting time and fee for a retake. Tigertest has not yet confirmed them with an official source.",
    handbookUrl: "https://www.dot.state.wy.us/home/driver_license_records/manuals.html",
    handbookName: "Wyoming Rules of the Road",
    notableRules: [
      "Wyoming allows learner's permits at age 15 with parental consent.",
      "Permit holders must complete a state-approved driver education course or supervised driving practice."
    ],
    neighboringSlugs: ["montana", "south-dakota", "nebraska", "colorado", "utah", "idaho"],
    onlineTestInfo: "Ask the Wyoming WYDOT. Online testing rules change often, and Tigertest has not yet confirmed Wyoming's current rule with an official source."
  }
};

// Helper to get landing data by state code
export function getStateLandingInfo(code: string): StateLandingInfo | undefined {
  return stateLandingData[code];
}
