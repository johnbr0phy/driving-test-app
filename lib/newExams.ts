// Which exams a branch adds over main (Dec 15 2026), for the exam page check
// (tests/exam-pages/verify-exam.spec.ts). Reads main's files as text, so it needs no second
// checkout: a v1 exam is new when main's ExamId union lacks its id, and a state version is new
// when main's lib/stateVariantSpecs.json has no row for its family and state code.

/** The ids in the `export type ExamId = ...` line of a lib/exams.ts text. */
export function examIdsInUnion(examsTs: string): Set<string> {
  const line = /^export type ExamId = (.*)$/m.exec(examsTs)?.[1] ?? "";
  return new Set([...line.matchAll(/"([^"]+)"/g)].map((m) => m[1]));
}

/** "family:CODE" for every state row in a lib/stateVariantSpecs.json text. */
export function stateRowKeys(specsJson: string): Set<string> {
  const out = new Set<string>();
  if (!specsJson.trim()) return out;
  const data = JSON.parse(specsJson) as Record<string, unknown>;
  for (const [family, rows] of Object.entries(data)) {
    if (family.startsWith("_") || !Array.isArray(rows)) continue;
    for (const r of rows) if (r && typeof r.code === "string") out.add(`${family}:${r.code}`);
  }
  return out;
}

interface HeadExam {
  id: string;
  variantOf?: string;
  jurisdiction?: { code: string };
}

/** Ids of the exams in `head` that main does not have, in head order. */
export function newExamIds(head: readonly HeadExam[], mainExamsTs: string, mainSpecsJson: string): string[] {
  const union = examIdsInUnion(mainExamsTs);
  const rows = stateRowKeys(mainSpecsJson);
  return head
    .filter((e) => (e.variantOf && e.jurisdiction ? !rows.has(`${e.variantOf}:${e.jurisdiction.code}`) : !union.has(e.id)))
    .map((e) => e.id);
}
