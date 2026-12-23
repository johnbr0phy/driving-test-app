/**
 * The year shown in page titles, headings and keywords ("Free CNA Practice
 * Test 2026"). Set by hand each December, never from the clock, so no page
 * claims a new year before its exam has been checked for that year.
 * The yearly steps are in docs/claude/seo.md, "Year in titles".
 *
 * Only for the marketing year. A real edition, law or date ("the 2026
 * outline", "checked November 2026") stays written out where it is used.
 */
export const SITE_YEAR = 2026;

/**
 * Exams whose pages show another year than SITE_YEAR:
 * - ahead: exams sold by season (AP, JAMB, JEE). Move one on after its sitting.
 * - behind: an exam that changes in the new year and whose bank does not follow
 *   the change yet. Remove the entry once the bank does.
 * Keys are exam ids; a DMV state is "dmv-ca", a state version "realestate-ca".
 */
export const EXAM_YEARS: Readonly<Record<string, number>> = {
  // Ahead: the 2027 season.
  apbio: 2027,
  apcalcab: 2027,
  apgov: 2027,
  aphug: 2027,
  apitalian: 2027,
  aplang: 2027,
  appsych: 2027,
  apush: 2027,
  apworld: 2027,
  aissee: 2027,
  betoelating: 2027,
  jambbio: 2027,
  jambchem: 2027,
  jambeng: 2027,
  jambmath: 2027,
  jambphys: 2027,
  jeemain: 2027,
  kcet: 2027,
  mhtcet: 2027,
  naplan: 2027,
  naplan7: 2027,
  staaralg1: 2027,
  staarbio: 2027,
  upscse: 2027,
  wassceeng: 2027,
  wasscemath: 2027,
};

export function examYear(examId?: string): number {
  return (examId && EXAM_YEARS[examId]) || SITE_YEAR;
}

/** Fills the {year} of a landing JSON (lib/landings/<examId>.<lang>.json). */
export function withExamYear<T>(content: T, examId: string): T {
  const year = String(examYear(examId));
  const fill = (value: unknown): unknown => {
    if (typeof value === "string") return value.replaceAll("{year}", year);
    if (Array.isArray(value)) return value.map(fill);
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v)]));
    }
    return value;
  };
  return fill(content) as T;
}
