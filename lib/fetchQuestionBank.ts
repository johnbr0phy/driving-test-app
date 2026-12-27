import { createBankWindow, type BankReply } from "./bankWindow";
import { auth } from "@/lib/firebase";
import { getMemberships } from "@/lib/classProgress";
import { CLASS_PROOF_HEADER } from "@/lib/quizzes";
import type { TestLanguage } from "@/i18n";
import { v2Translations } from "./v2/languages";

export type BankRequest =
  | { kind: "v1"; id: string; family?: string }
  | { kind: "v2"; id: string; language?: TestLanguage }
  | { kind: "dmv"; id: "dmv"; state: string; language: string };

/** Keep the original cache key for English and for single-language exams. */
export function v2BankRequest(id: string, language?: string | null): BankRequest {
  const pick = v2Translations(id).find(lang => lang === language);
  return pick ? { kind: "v2", id, language: pick } : { kind: "v2", id };
}

const recent = createBankWindow();
if (typeof window !== "undefined") window.addEventListener("pagehide", recent.clear);

function scope(request: BankRequest, premium: boolean) {
  const viewer = auth.currentUser;
  const proofs = getMemberships()
    .filter(m => m.kind !== "quiz" && (m.examId === request.id || ("family" in request && m.examId === request.family)))
    .map(m => m.code + ":" + m.memberId).sort();
  const key = JSON.stringify([request, viewer?.uid, premium, proofs]);
  return { key, viewer, proofs };
}

export function pendingQuestionBank(request: BankRequest, premium: boolean) {
  return recent.pendingFor(scope(request, premium).key);
}

export function peekQuestionBank<T>(request: BankRequest, premium = false) {
  return recent.peek<T>(scope(request, premium).key);
}

export async function fetchQuestionBank<T>(request: BankRequest, premium = false): Promise<BankReply<T>> {
  const { key, viewer, proofs } = scope(request, premium);
  const result = await recent.read<T>(key, async revision => {
    const headers = new Headers({ "Content-Type": "application/json" });
    const token = await viewer?.getIdToken();
    if (token) headers.set("Authorization", "Bearer " + token);
    if (proofs.length) headers.set(CLASS_PROOF_HEADER, proofs.join(","));
    const response = await fetch("/api/question-bank", {
      signal: AbortSignal.timeout?.(15_000),
      method: "POST", headers, body: JSON.stringify({ ...request, revision }), cache: "no-store",
    });
    if (!response.ok) throw new Error("Unable to load questions");
    return response.json();
  });
  if (viewer !== auth.currentUser || scope(request, premium).key !== key) throw new Error("Account changed");
  return result;
}
