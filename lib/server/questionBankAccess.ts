import { getAdminAuth, getAdminDb } from "@/lib/firebase-admin";
import { CLASS_PROOF_HEADER, classProofs, isClassMember } from "@/lib/server/quizAccess";
import { isPremiumUid } from "@/lib/server/quizzes";

// No entitlement comes from browser progress, the caller's requested scope or
// a class code alone. The class doc (not the local membership) binds the exam.
export async function canReadFullBank(headers: Headers, id: string, family?: string): Promise<boolean> {
  const token = headers.get("authorization")?.match(/^Bearer (.+)$/i)?.[1];
  if (token) {
    const { uid } = await getAdminAuth().verifyIdToken(token, true);
    if (await isPremiumUid(uid)) return true;
  }
  for (const [code, member] of classProofs(headers.get(CLASS_PROOF_HEADER))) {
    const db = getAdminDb();
    if (!await isClassMember(code, member, db)) continue;
    const cls = await db.collection("classes").doc(code).get();
    const exam = cls.data()?.examId;
    if (exam === id || (family && exam === family)) return true;
  }
  return false;
}
