/**
 * The one list of state families: national exams sold in state versions, one
 * state version per row in lib/stateVariantSpecs.json. Everything that has to
 * know the families reads this list:
 *
 *   lib/stateLandings.ts                 state landings, llms.txt (ids, terms, state-only)
 *   lib/testSearch.ts                    search ("louisiana real estate")
 *   scripts/build-state-bank-modules.ts  lib/banks/states/* and lib/banks/<bankModule>.ts
 *
 * tests/state-families.test.cjs checks that every family here has a row template
 * in lib/exams.ts, its seven app/<slug>/[state]/ route files, its landing route
 * app/<landingPath>/[state]/page.tsx, and (if it is built by
 * tools/statefamily/build.py) the same bank stem there.
 *
 * Order matters: search tries the patterns in this order.
 */
export interface StateFamilyEntry {
  /** The family's ExamId: the national exam the state versions belong to. */
  id: string;
  /** True when a state's exam tests only state law (notary): no national items, no full-length form. */
  stateOnly: boolean;
  /** Built state banks are data/<bankStem>-<st>-questions.json. */
  bankStem: string;
  /** lib/banks/<bankModule>.ts imports every state of the family. */
  bankModule: string;
  /** The family's name in that module's header comment. */
  bankLabel: string;
  /** What people call the exam, for landings: "California real estate exam". */
  terms: { exam: string; title: string; licence: string };
  /** Search words that mean this family. */
  searchPattern: RegExp;
  /**
   * States whose own exam is a standalone test, not a row here: state code -> its ExamId.
   * Search and the duplicate check send that state there instead of to this family.
   */
  standaloneStates?: Record<string, string>;
}

export const STATE_FAMILY_REGISTRY = [
  {
    // "public adjuster" is its own exam (publicadjuster). An adjuster search that says
    // "insurance" or "property and casualty" means this exam, not the agent ones (lib/testSearch.ts).
    id: "adjuster",
    stateOnly: false,
    bankStem: "adjuster",
    bankModule: "adjusterStates",
    bankLabel: "claims adjuster",
    terms: { exam: "claims adjuster exam", title: "Claims Adjuster Practice Exam", licence: "adjuster license" },
    searchPattern: /(?<!\bpublic )(?<!\bpublic insurance )(?:\b(?:claims?|insurance|independent|company|staff|all[ -]lines?|property|casualty|and) )*\badjust[eo]rs?\b/,
    standaloneStates: { TX: "txadjuster", FL: "fladjuster" },
  },
  {
    // "florida title insurance" is this exam, never the life and health or property and casualty
    // ones, although it says "insurance" (lib/testSearch.ts).
    id: "titleagent",
    stateOnly: false,
    bankStem: "title-agent",
    bankModule: "titleAgentStates",
    bankLabel: "title insurance agent",
    terms: { exam: "title insurance agent exam", title: "Title Insurance Agent Practice Exam", licence: "title insurance agent license" },
    searchPattern: /\btitle (?:insurance\b(?: (?:agents?|producers?))?|(?:agents?|producers?|examiners?)\b)/,
  },
  {
    // "florida real estate broker" is this exam, so the real estate pattern leaves it out.
    id: "realestatebroker",
    stateOnly: false,
    bankStem: "realestatebroker",
    bankModule: "realEstateBrokerStates",
    bankLabel: "real estate broker",
    terms: { exam: "real estate broker exam", title: "Real Estate Broker Practice Exam", licence: "real estate broker license" },
    searchPattern: /\b(?:real ?est\w*|managing) brokers?\b|\bbrokers? (?:licen[cs]e|exam)\b/,
  },
  {
    id: "realestate",
    stateOnly: false,
    bankStem: "real-estate",
    bankModule: "realEstateStates",
    bankLabel: "real estate",
    terms: { exam: "real estate exam", title: "Real Estate Practice Exam", licence: "real estate license" },
    searchPattern: /\breal ?est\w*\b(?! brokers?\b)|\brealtor\b|\bdre\b/,
  },
  {
    id: "insurance",
    stateOnly: false,
    bankStem: "life-health",
    bankModule: "lifeHealthStates",
    bankLabel: "insurance",
    terms: { exam: "life and health insurance exam", title: "Life & Health Insurance Practice Exam", licence: "life and health insurance license" },
    searchPattern: /\binsurance\b|\blife (and |& )?health\b/,
  },
  {
    id: "pnc",
    stateOnly: false,
    bankStem: "property-casualty",
    bankModule: "propertyCasualtyStates",
    bankLabel: "property and casualty",
    terms: { exam: "property and casualty insurance exam", title: "Property & Casualty Practice Exam", licence: "property and casualty insurance license" },
    searchPattern: /\bproperty\b.*\bcasualty\b|\bp ?& ?c\b|\bcasualty\b|\binsurance\b/,
  },
  {
    id: "notary",
    stateOnly: true,
    bankStem: "notary",
    bankModule: "notaryStates",
    bankLabel: "notary",
    terms: { exam: "notary exam", title: "Notary Practice Test", licence: "notary commission" },
    searchPattern: /\bnotar\w*/,
  },
  {
    id: "cna",
    stateOnly: false,
    bankStem: "cna",
    bankModule: "cnaStates",
    bankLabel: "nurse aide",
    terms: { exam: "CNA exam", title: "CNA Practice Test", licence: "nurse aide certification" },
    searchPattern: /\bcna\b|\bnurs(e|ing) (aide|assistant)s?\b/,
  },
  {
    // The unarmed guard card exam. Armed guard searches keep their own exam (armedguard).
    id: "security",
    stateOnly: false,
    bankStem: "security-guard",
    bankModule: "securityStates",
    bankLabel: "security guard",
    terms: { exam: "security guard exam", title: "Security Guard Practice Test", licence: "security guard license" },
    searchPattern: /(?<!\barmed )\bsecurity (guard|officer)s?\b|\bguard cards?\b/,
  },
  {
    id: "cosmetology",
    stateOnly: false,
    bankStem: "cosmetology",
    bankModule: "cosmetologyStates",
    bankLabel: "cosmetology",
    terms: { exam: "cosmetology exam", title: "Cosmetology Practice Test", licence: "cosmetology license" },
    searchPattern: /\bcosmetolog(?:y|ist)s?\b|\bcosmo\b|\bbeauticians?\b/,
  },
  {
    id: "esthetician",
    stateOnly: false,
    bankStem: "esthetician",
    bankModule: "estheticianStates",
    bankLabel: "esthetician",
    terms: { exam: "esthetician exam", title: "Esthetician Practice Test", licence: "esthetician license" },
    searchPattern: /\ba?esthetic(?:s|ian)s?\b/,
  },
  {
    id: "barber",
    stateOnly: false,
    bankStem: "barber",
    bankModule: "barberStates",
    bankLabel: "barber",
    terms: { exam: "barber exam", title: "Barber Practice Test", licence: "barber license" },
    searchPattern: /\bbarber(?:ing|s)?\b/,
  },
  {
    id: "nailtech",
    stateOnly: false,
    bankStem: "nail-technician",
    bankModule: "nailtechStates",
    bankLabel: "manicurist",
    terms: { exam: "manicurist exam", title: "Manicurist Practice Test", licence: "manicurist license" },
    searchPattern: /\bnail ?tech(?:nician|nology)?s?\b|\bmanicurists?\b|\bnails\b/,
  },
  {
    // Trade contractor searches ("roofing contractor", "electrical contractor license") keep their own exams.
    id: "contractorlaw",
    stateOnly: false,
    bankStem: "contractor-business-law",
    bankModule: "contractorLawStates",
    bankLabel: "contractor business and law",
    terms: { exam: "contractor business and law exam", title: "Contractor Business and Law Practice Test", licence: "contractor license" },
    searchPattern: /(?<!\b(?:roof\w*|electric\w*|plumb\w*|hvac|mechanical|landscap\w*|pool|solar|paint\w*|drywall|concrete|masonry) )\bcontractor'?s?'? (?:business|licen[cs]es?|licensing|law|exam)\b(?: (?:and|&) (?:law|finance|management))?|\bbusiness (?:and|&) law\b/,
    standaloneStates: { CA: "cslblaw" },
  },
  {
    // California calls its commercial licence the Qualified Applicator License.
    id: "pesticide",
    stateOnly: false,
    bankStem: "pesticide-applicator",
    bankModule: "pesticideStates",
    bankLabel: "pesticide applicator",
    terms: { exam: "pesticide applicator exam", title: "Pesticide Applicator Practice Test", licence: "pesticide applicator license" },
    searchPattern: /\bpesticides?(?: (?:applicators?|core))?\b|\b(?:commercial|qualified) applicators?\b/,
  },
] as const satisfies readonly StateFamilyEntry[];

export type StateFamily = (typeof STATE_FAMILY_REGISTRY)[number]["id"];

export const STATE_FAMILIES: readonly StateFamily[] = STATE_FAMILY_REGISTRY.map((f) => f.id);

export function stateFamilyEntry(id: string): StateFamilyEntry | undefined {
  return STATE_FAMILY_REGISTRY.find((f) => f.id === id);
}
