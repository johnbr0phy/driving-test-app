import type { DocumentSnapshot } from "firebase-admin/firestore";
import { sendEmail } from "@/lib/resend";
import { CAMPAIGN_REPLY_TO } from "@/lib/cron-email";
import { reportReplyEmail, reportReplySubject } from "@/lib/email-templates";
import { voiceFor } from "@/lib/email-voice";
import { reportReplyCopy } from "@/lib/reportReplyCopy";
import { classQuestionLookup } from "@/lib/server/classQuestions";
import type { ReplyOutcome } from "@/lib/reportOutcome";
import "@/lib/server/classBanksAll"; // cron path: needs every bank

// Emails the student who reported a question once it is settled, whatever the
// outcome (lib/reportOutcome.ts: fixed, right, kept or removed). Sent by /api/cron/report-replies after the
// question audit closes the report (lib/server/reportClose.ts). Once per
// report: emailedAt on the report doc stops a second send.

export async function emailReporter(doc: DocumentSnapshot, outcome: ReplyOutcome): Promise<"sent" | "no_email" | "already" | "failed"> {
  const r = doc.data();
  if (!r?.email) return "no_email";
  if (r.emailedAt) return "already";
  const lang = reportReplyCopy(r.lang).lang;
  // The question in the language they read it in, where the test has that bank.
  const q = outcome === "removed" ? undefined : (classQuestionLookup(r.examId, lang)(r.questionId) ?? classQuestionLookup(r.examId)(r.questionId));
  // Gone from every bank since it was judged: nothing to quote, so say it was removed.
  const sent: ReplyOutcome = q ? outcome : "removed";
  const content = { outcome: sent, lang, question: q?.question ?? "", answer: q?.answer ?? "", explanation: q?.explanation ?? "" };
  const result = await sendEmail({
    kind: "transactional",
    to: r.email,
    subject: reportReplySubject(content),
    html: reportReplyEmail(voiceFor(r.examId), content),
    replyTo: CAMPAIGN_REPLY_TO,
    idempotencyKey: `report-reply-${doc.id}`,
  });
  if (!result.ok) return "failed";
  await doc.ref.update({ emailedAt: new Date().toISOString(), emailOutcome: sent });
  return "sent";
}
