import spanishRelease from "./spanishRelease.json";
import releaseRecord from "../public/spanish-release.json";

// The production build freezes one snapshot for headers, static pages and
// request-time routes. Development and CI preview the reviewed batches.
export const spanishReleaseDates: readonly string[] = releaseRecord.releasedOn;
export const publishedBatches = spanishReleaseDates.length || (spanishRelease.paused ? 0 : spanishRelease.batches.length);

/**
 * New pages held back from search until they are ready (docs/claude/seo.md,
 * "Index hold").
 *
 * A path listed here is left out of the sitemap (so of IndexNow, which reads
 * the sitemap, and of the weekly Search Console indexing sample) and of
 * llms.txt and llms-full.txt, and gets an `X-Robots-Tag: noindex, follow`
 * header (next.config.ts). robots.txt does not block it, so crawlers can still
 * read the noindex. The page itself keeps working for anyone with the link.
 *
 * Opt-in only: the list is empty by default, so every existing and in-flight
 * page keeps its sitemap entry, its llms lines and its indexing. Add a new
 * exam's landing path while it is not ready (its bank or facts are thin, or it
 * may duplicate an existing page), and remove it on the day it is ready. Then
 * bump its date in lib/landingDates.json so the deploy sends it to IndexNow.
 *
 * Never list a page that is already live and indexed: that would take it out
 * of the sitemap and noindex it. tests/index-hold.test.cjs checks the shape of
 * each entry.
 */
export const HELD_FROM_INDEX: readonly string[] = [
  "/ar/icbc-practice-test",
  "/ar/nsw-dkt-practice-test",
  "/ar/alberta-class-7-practice-test",
  "/ar/vic-learner-permit-practice-test",
  "/ar/nyc-tlc-practice-test",
  "/ar/nz-learner-licence-practice-test",
  "/ar/az-900",
  "/ar/sc-900",
  "/ar/ai-901",
  "/ar/ontario-m1-practice-test",
  "/ar/dp-900",
  "/ar/pl-900",
  "/ar/capm",
  "/ar/pmp",
  "/ar/aws-cloud-practitioner",
  "/ar/aws-ai-practitioner",
  "/ar/pmi-acp",
  "/ar/saudi-cme-1b-practice-test",
  "/ar/nsw-heavy-rigid-licence-practice-test",
  "/ar/nsw-rider-knowledge-practice-test",
  "/ar/vca-basic-safety-practice-test",
  "/ar/manitoba-class-5-practice-test",
  "/ar/cams-practice-test",
  "/ar/ccst-networking",
  "/ar/ai-200-practice-test",
  "/ko/moui-gosa/ai-200",
  "/fr/examen-blanc/ai-200",
  "/de/ai-200-uebungstest",
  "/ko/moui-gosa/soa-c03",
  "/ko/moui-gosa/dea-c01",
  "/ko/moui-gosa/cisa",
  "/ko/moui-gosa/scs-c03",
  "/ko/moui-gosa/cosmetology-ca",
  "/ko/moui-gosa/barber-ca",
  "/ko/moui-gosa/nailtech-ca",
  "/ko/moui-gosa/esthetician-ca",
  "/ko/moui-gosa/cosmetology-tx",
  "/ko/moui-gosa/nailtech-tx",
  "/ko/moui-gosa/esthetician-tx",
  "/ko/moui-gosa/barber-tx",
  "/ko/moui-gosa/cosmetology-mi",
  "/ko/moui-gosa/barber-mi",
  "/ko/moui-gosa/nailtech-mi",
  "/ko/moui-gosa/esthetician-mi",
  "/ko/moui-gosa/cosmetology-va",
  "/ko/moui-gosa/barber-va",
  "/ko/moui-gosa/nailtech-va",
  "/ko/moui-gosa/esthetician-va",
  "/ko/moui-gosa/nailtech-pa",
  "/ko/moui-gosa/cosmetology-pa",
  "/ko/moui-gosa/esthetician-pa",
  "/ko/moui-gosa/cosmetology-nv",
  "/ko/moui-gosa/nailtech-nv",
  "/ko/moui-gosa/esthetician-nv",
  "/ko/moui-gosa/cosmetology-ar",
  "/ko/moui-gosa/nailtech-ar",
  "/ko/moui-gosa/esthetician-ar",
  "/ko/moui-gosa/nz-learner-licence",
  "/ko/moui-gosa/nsw-rider-knowledge",
  "/ko/moui-gosa/nz-heavy-vehicle-licence",
  "/ko/moui-gosa/nsw-dkt",
  "/ko/moui-gosa/manitoba-class-5",
  "/ko/moui-gosa/alberta-class-7",
  "/ko/moui-gosa/pl-300",
  "/fr/examen-blanc/pl-300",
  "/jp/pl-300",
  "/jp/nsca-cpt",
  "/jp/kcna",
  "/jp/associate-google-workspace-administrator",
  "/jp/google-generative-ai-leader",
  "/jp/google-cloud-associate-cloud-engineer",
  "/jp/aws-security-specialty",
  "/jp/cisa",
  "/jp/aws-data-engineer-associate",
  "/jp/ccsp",
  "/jp/az-305",
  "/jp/aws-cloudops-engineer",
  "/jp/ai-200",
  "/jp/md-102",
  "/jp/dp-700",
  "/jp/sc-300",
  "/de/cia-teil-1-uebungstest",
  "/de/alberta-klasse-7-uebungstest",
  "/de/manitoba-klasse-5-uebungstest",
  "/de/pl-300-uebungstest",
  "/de/b-vca-uebungstest",
  "/de/cams-uebungstest",
  "/de/cisa-uebungstest",
  "/de/daenemark-lkw-theoriepruefung",
  "/de/daenemark-motorrad-theoriepruefung",
  "/de/daenemark-auto-theoriepruefung",
  "/de/ccsp-uebungstest",
  "/fr/examen-blanc/az-305",
  "/de/az-305-uebungstest",
  "/ko/moui-gosa/az-305",
  "/ko/moui-gosa/sc-300",
  "/fr/examen-blanc/sc-300",
  "/de/sc-300-uebungstest",
  "/fr/examen-blanc/md-102",
  "/de/md-102-uebungstest",
  "/ko/moui-gosa/dp-700",
  "/fr/examen-blanc/dp-700",
  "/fr/examen-blanc/aws-ai-practitioner",
  "/fr/examen-blanc/snowpro-core",
  "/fr/examen-blanc/sc-900",
  "/fr/examen-blanc/ai-901",
  "/fr/examen-classe-5-manitoba",
  "/fr/examen-icbc-colombie-britannique",
  "/fr/examen-classe-7-alberta",
  "/fr/examen-blanc/az-104",
  "/fr/examen-blanc/pmi-acp",
  "/de/dp-700-uebungstest",
  "/fr/examen-sceau-rouge-ferblantier",
  "/fr/examen-sceau-rouge-mecanicien-industriel",
  "/fr/examen-sceau-rouge-mecanicien-equipement-lourd",
  "/fr/examen-moto-m1-ontario",
  "/fr/examen-freins-air-ontario",
  "/fr/examen-blanc/itil-4-foundation",
  "/fr/examen-blanc/capm",
  "/fr/examen-blanc-eacmc",
  "/fr/examen-radioamateur-canada",
  "/fr/examen-blanc-erci",
  "/fr/examen-blanc/safe-agilist",
  "/fr/examen-blanc/eqao-grade-9-math",
  "/fr/examen-blanc-cia-partie-1",
  "/fr/examen-blanc-cisa",
  "/fr/examen-blanc/wonderlic",
  "/fr/examen-blanc/az-900",
  "/ko/moui-gosa/az-900",
  "/ko/moui-gosa/sap-c03",
  "/ko/moui-gosa/cof-c03",
  "/ko/moui-gosa/pmi-acp",
  "/ko/moui-gosa/capm",
  "/ko/moui-gosa/pmp",
  "/ko/moui-gosa/ai-901",
  "/ko/moui-gosa/dva-c03",
  "/ko/moui-gosa/aif-c01",
  "/ko/moui-gosa/clf-c02",
  "/ko/moui-gosa/az-104",
  "/ko/moui-gosa/pl-900",
  "/ko/moui-gosa/sc-900",
  "/zh/moni-kaoshi/pl-300",
  "/zh/moni-kaoshi/dp-700",
  "/zh/moni-kaoshi/sc-300",
  "/zh/moni-kaoshi/ai-200",
  "/zh/moni-kaoshi/md-102",
  "/zh/moni-kaoshi/az-305",
  "/zh/moni-kaoshi/cisa",
  "/zh/moni-kaoshi/ccsp",
  "/zh/moni-kaoshi/aws-data-engineer-associate",
  "/zh/moni-kaoshi/cia-part-1",
  "/zh/moni-kaoshi/icbc",
  "/zh/moni-kaoshi/nsw-dkt",
  "/zh/moni-kaoshi/vic-learner-permit",
  "/zh/moni-kaoshi/nsw-rider-knowledge",
  "/zh/moni-kaoshi/singapore-btt",
  "/zh/moni-kaoshi/nsw-heavy-rigid-licence",
  "/zh/moni-kaoshi/nsca-cpt",
  "/zh/moni-kaoshi/ima-cma-part-1",
  "/zh/moni-kaoshi/cams",
  "/zh/moni-kaoshi/nailtech-ca",
  "/zh/moni-kaoshi/nailtech-tx",
  "/zh/moni-kaoshi/nailtech-mi",
  "/zh/moni-kaoshi/nailtech-pa",
  "/zh/moni-kaoshi/nailtech-nv",
  "/zh/moni-kaoshi/esthetician-ca",
  "/zh/moni-kaoshi/esthetician-tx",
  "/zh/moni-kaoshi/esthetician-mi",
  "/zh/moni-kaoshi/esthetician-pa",
  "/zh/moni-kaoshi/cosmetology-tx",
  "/zh/moni-kaoshi/california-rbs",
  "/zh/moni-kaoshi/nyc-tlc",
  "/zh/moni-kaoshi/az-900",
  "/zh/moni-kaoshi/aws-ai-practitioner",
  "/zh/moni-kaoshi/aws-solutions-architect-professional",
  "/zh/moni-kaoshi/ai-901",
  "/zh/moni-kaoshi/capm",
  "/zh/moni-kaoshi/pmi-acp",
  "/zh/moni-kaoshi/pmp",
  "/zh/moni-kaoshi/cism",
  "/zh/moni-kaoshi/itil-4-foundation",
  "/zh/moni-kaoshi/prince2-7-foundation",
  "/zh/moni-kaoshi/aws-cloud-practitioner",
  "/zh/moni-kaoshi/sc-900",
  "/jp/az-900",
  "/jp/comptia-data-plus",
  "/jp/comptia-project-plus",
  "/jp/comptia-cloud-plus",
  "/jp/comptia-tech-plus",
  "/jp/ccst-networking",
  "/jp/cobit-2019-foundation",
  "/jp/ccna",
  "/jp/itil-4-foundation",
  "/jp/aws-cloud-practitioner",
  "/jp/prince2-foundation",
  "/jp/fortimanager-administrator",
  "/jp/pspo-1",
  "/jp/psm-1",
  "/jp/snowpro-core",
  "/jp/capm",
  "/jp/pmp",
  "/jp/pmi-acp",
  "/jp/ccnp-encor-350-401",
  "/jp/isc2-sscp",
  "/jp/crisc",
  "/jp/cism",
  "/jp/google-cloud-professional-data-engineer",
  "/jp/google-cloud-digital-leader",
  "/jp/aws-solutions-architect-professional",
  "/jp/aws-developer-associate",
  "/jp/aws-ai-practitioner",
  "/jp/az-104",
  "/jp/sc-900",
  "/jp/ai-901",
  "/de/az-900-uebungstest",
  "/de/cissp-uebungstest",
  "/de/sc-200-uebungstest",
  "/de/capm-uebungstest",
  "/de/itil-4-foundation-uebungstest",
  "/de/safe-agilist-uebungstest",
  "/de/pmp-uebungstest",
  "/de/cism-uebungstest",
  "/de/pmi-acp-uebungstest",
  "/de/prince2-foundation-uebungstest",
  "/de/istqb-ctfl-uebungstest",
  "/de/dp-900-uebungstest",
  "/de/az-104-uebungstest",
  "/de/sc-900-uebungstest",
  "/de/ai-901-uebungstest",
  "/fr/examen-citoyennete-canadienne",
  ...spanishRelease.held,
  ...spanishRelease.batches.slice(publishedBatches).flat(),
  // Dec 13 2026, held at launch: each has under 21 questions of its own (the
  // rest come from the national bank). Release when the state bank grows.
  "/life-health-insurance-practice-test/new-hampshire",
  "/life-health-insurance-practice-test/new-mexico",
  "/property-casualty-insurance-practice-test/new-hampshire",
  "/property-casualty-insurance-practice-test/new-mexico",
];

/** The path of a site URL or path, without query, hash or trailing slash. */
function pathOf(urlOrPath: string): string {
  const path = urlOrPath.replace(/^https?:\/\/[^/]+/, "").replace(/[?#].*$/, "");
  return path.length > 1 ? path.replace(/\/$/, "") : path || "/";
}

/** True when the URL or path is held from the index. */
export function isHeld(urlOrPath: string, held: readonly string[] = HELD_FROM_INDEX): boolean {
  if (!held.length) return false;
  return held.includes(pathOf(urlOrPath));
}

/** The entries whose URL is not held. Returns the same array when nothing is held. */
export function withoutHeld<T extends { url: string }>(entries: T[], held: readonly string[] = HELD_FROM_INDEX): T[] {
  if (!held.length) return entries;
  return entries.filter((e) => !isHeld(e.url, held));
}

/**
 * llms.txt text without the lines that link to a held page. A line links to a
 * page when it holds "](<SITE_URL><path>)".
 */
export function withoutHeldLines(text: string, siteUrl: string, held: readonly string[] = HELD_FROM_INDEX): string {
  if (!held.length) return text;
  const links = held.map((p) => `](${siteUrl}${p})`);
  return text
    .split("\n")
    .filter((line) => !links.some((l) => line.includes(l)))
    .join("\n");
}
