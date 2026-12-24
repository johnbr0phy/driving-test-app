import { getExamById } from "@/lib/exams";
import type { TestCatalogEntry } from "@/lib/testCatalog";
import type { SearchHit } from "@/lib/testSearch";
import { hasSpanishV2 } from "@/lib/v2/languages";
import spanishNames from "@/lib/v2/spanishNames.json";

// Only names belong in the shared catalog. The rest of a v2 translation
// travels with the question bank when someone chooses that exam.
const v2Es: Record<string, { name: string; shortName: string }> = spanishNames;

function spanishLabel(id: string) {
  return getExamById(id)?.translations?.es ?? (hasSpanishV2(id) ? v2Es[id] : undefined);
}

// The base catalog is English, even for native exams. Keep the two English-only
// Hungarian exams labelled as such, including when only the link text is shown.
const huNames: Record<string, string> = {
  hukreszmoto: "Motoros KRESZ-teszt (angolul)",
  hugki: "GKI elméleti vizsga (angolul)",
};

const huOrganizations: Record<string, string> = {
  hukresz: "KAV · Közlekedési alapismeretek, B kategória",
  hukreszmoto: "KAV · Közlekedési alapismeretek, AM, A1, A2 és A kategória",
  hugki: "KAV · GKI-vizsgák tehergépkocsi- és autóbuszvezetőknek",
  huhajo: "KAV · Belvízi hajózási szabályzat",
  huhorgasz: "MOHOSZ · Állami horgászvizsga",
  huelsoseg: "Magyar Vöröskereszt",
  hubizt: "Magyar Nemzeti Bank (MNB)",
};

export function catalogName(test: TestCatalogEntry, lang: string) {
  if (test.language === lang && test.nativeName) return test.nativeName;
  if (lang === "es") return spanishLabel(test.id)?.name ?? test.name;
  if (lang === "hu") return getExamById(test.id)?.translations?.hu?.name ?? huNames[test.id] ?? test.name;
  return test.name;
}

export function catalogShortName(test: TestCatalogEntry, lang: string) {
  if (test.language === lang && test.nativeShortName) return test.nativeShortName;
  if (lang === "es") return spanishLabel(test.id)?.shortName ?? test.shortName;
  if (lang === "hu") return getExamById(test.id)?.translations?.hu?.shortName ?? huNames[test.id] ?? test.shortName;
  return test.shortName;
}

/** A state result has the family's catalog entry but its own exam ID. */
export function catalogHitName(hit: SearchHit, lang: string) {
  if (hit.key === hit.test.id) return catalogName(hit.test, lang);
  return lang === "es" ? spanishLabel(hit.key)?.name ?? hit.title : hit.title;
}

export function catalogOrg(test: TestCatalogEntry, lang: string) {
  return lang === "hu" ? huOrganizations[test.id] ?? test.org : test.org;
}
