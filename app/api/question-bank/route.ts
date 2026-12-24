import { NextResponse } from "next/server";
import type { Language } from "@/i18n";
import { getExamById } from "@/lib/exams";
import { loadExamBank } from "@/lib/examBankLoader";
import { loadStateBank } from "@/lib/stateBankLoader";
import { canReadFullBank } from "@/lib/server/questionBankAccess";
import { v1BankForAccess } from "@/lib/server/v1BankAccess";
import { getDmvBank } from "@/lib/server/dmvBank";
import { EXAMS_V2 } from "@/lib/v2/registry";
import { getV2BankForAccess } from "@/lib/v2/bankAccess";
import { installedSpanishV2, v2Languages } from "@/lib/v2/languages";

// An optimization only. A different server instance may send the full
// response again. Never honor a revision before verifying access.
const instance = crypto.randomUUID();

function respond(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const { kind, id, state, language } = body ?? {};
  const revision = JSON.stringify([instance, kind, id, state, language]);
  const invalid = () => respond({ error: "Invalid exam" }, 400);
  if (typeof id !== "string") return invalid();
  try {
    if (kind === "dmv" && id === "dmv") {
      if (typeof state !== "string" || typeof language !== "string") return invalid();
      const fullAccess = await canReadFullBank(request.headers, id);
      if (fullAccess && body.revision === revision) return respond({ unchanged: true });
      const bank = getDmvBank(state, language as Language, fullAccess);
      return bank.length ? respond({ revision, bank, fullAccess }) : invalid();
    }
    if (kind === "v1") {
      const exam = getExamById(id);
      if (!exam) return invalid();
      const fullAccess = await canReadFullBank(request.headers, id, exam.variantOf);
      if (fullAccess && body.revision === revision) return respond({ unchanged: true });
      if (exam.variantOf) await loadStateBank(exam.id);
      else await loadExamBank({ kind, exam });
      return respond({ revision, bank: v1BankForAccess(exam, fullAccess), fullAccess });
    }
    if (kind === "v2") {
      const exam = EXAMS_V2.find(e => e.id === id);
      // A tab opened before its Spanish was hidden still asks for it, and gets the original bank.
      const offered = exam && (v2Languages(exam).includes(language) || (language === "es" && installedSpanishV2(exam.id)));
      if (!exam || (language !== undefined && !offered)) return invalid();
      const fullAccess = !exam.premium || await canReadFullBank(request.headers, id);
      if (fullAccess && body.revision === revision) return respond({ unchanged: true });
      return respond({ revision, publicBank: !exam.premium, bank: await getV2BankForAccess(exam, fullAccess, language), fullAccess });
    }
    return invalid();
  } catch {
    // An unavailable entitlement service must never grant access.
    return respond({ error: "Unable to load questions" }, 503);
  }
}
