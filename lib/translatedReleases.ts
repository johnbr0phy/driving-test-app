// Translated landings released to search in small batches (docs/claude/seo.md,
// "Translated releases"). Each path left HELD_FROM_INDEX on the date given. The
// date is a floor for its sitemap lastmod, so the deploy sends it to IndexNow
// without claiming the exam's English page changed. Never edit a released batch.
export const TRANSLATED_RELEASES: readonly { date: string; paths: readonly string[] }[] = [
  {
    // Five a language. Every exam here is officially offered in that language,
    // and no trade licence appears for more than one state.
    date: "2026-12-29",
    paths: [
      "/ko/moui-gosa/cosmetology-ca",
      "/ko/moui-gosa/nz-learner-licence",
      "/ko/moui-gosa/nsw-dkt",
      "/ko/moui-gosa/alberta-class-7",
      "/ko/moui-gosa/pl-300",
      "/zh/moni-kaoshi/nyc-tlc",
      "/zh/moni-kaoshi/nsw-dkt",
      "/zh/moni-kaoshi/icbc",
      "/zh/moni-kaoshi/singapore-btt",
      "/zh/moni-kaoshi/california-rbs",
      "/fr/examen-classe-7-alberta",
      "/fr/examen-icbc-colombie-britannique",
      "/fr/examen-moto-m1-ontario",
      "/fr/examen-citoyennete-canadienne",
      "/fr/examen-blanc-eacmc",
      "/de/cisa-uebungstest",
      "/de/cams-uebungstest",
      "/de/ccsp-uebungstest",
      "/de/b-vca-uebungstest",
      "/de/daenemark-auto-theoriepruefung",
      "/ar/icbc-practice-test",
      "/ar/nyc-tlc-practice-test",
      "/ar/nsw-dkt-practice-test",
      "/ar/vca-basic-safety-practice-test",
      "/ar/saudi-cme-1b-practice-test",
      "/jp/cisa",
      "/jp/nsca-cpt",
      "/jp/google-generative-ai-leader",
      "/jp/aws-security-specialty",
      "/jp/pl-300",
    ],
  },
  {
    date: "2027-01-02",
    paths: [
      "/fr/examen-classe-5-manitoba",
      "/ar/alberta-class-7-practice-test",
      "/de/alberta-klasse-7-uebungstest",
    ],
  },
];
