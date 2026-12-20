import { auth } from "@/lib/firebase";
import { getMemberships } from "@/lib/classProgress";
import { CLASS_PROOF_HEADER } from "@/lib/quizzes";

type BankRequest =
  | { kind: "v1" | "v2"; id: string; family?: string }
  | { kind: "dmv"; id: "dmv"; state: string; language: string };

export async function fetchQuestionBank<T>(request: BankRequest): Promise<{ bank: T; fullAccess: boolean }> {
  const headers = new Headers({ "Content-Type": "application/json" });
  const token = await auth.currentUser?.getIdToken();
  if (token) headers.set("Authorization", "Bearer " + token);
  const proofs = getMemberships()
    .filter(m => m.kind !== "quiz" && (m.examId === request.id || ("family" in request && m.examId === request.family)))
    .map(m => m.code + ":" + m.memberId);
  if (proofs.length) headers.set(CLASS_PROOF_HEADER, proofs.join(","));
  const response = await fetch("/api/question-bank", {
    method: "POST", headers, body: JSON.stringify(request), cache: "no-store",
  });
  if (!response.ok) throw new Error("Unable to load questions");
  return response.json();
}
