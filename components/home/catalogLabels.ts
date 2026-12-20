import { getExamById } from "@/lib/exams";
import type { TestCatalogEntry } from "@/lib/testCatalog";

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
  if (lang === "hu") return getExamById(test.id)?.translations?.hu?.name ?? huNames[test.id] ?? test.name;
  return test.name;
}

export function catalogShortName(test: TestCatalogEntry, lang: string) {
  if (test.language === lang && test.nativeShortName) return test.nativeShortName;
  if (lang === "hu") return getExamById(test.id)?.translations?.hu?.shortName ?? huNames[test.id] ?? test.shortName;
  return test.shortName;
}

export function catalogOrg(test: TestCatalogEntry, lang: string) {
  return lang === "hu" ? huOrganizations[test.id] ?? test.org : test.org;
}
