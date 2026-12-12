"use client";

import { useState, type ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { CARD, ShowAllButton, TabError, TabHeader, TabLoading, fmtUpdated, useAdminFetch, useTopN } from "@/components/admin/AdminTabParts";
import type { ClosedReport, QuestionHealthPayload } from "@/lib/server/questionHealth";
import { REPORT_REASONS } from "@/lib/questionQuality";
import type { OwnerReplyDecision } from "@/lib/reportOutcome";

// Question quality. The daily audit settles flags and student reports and
// fixes findings in PRs that merge themselves, the source triage settles
// changed pages, the weekly exam upkeep applies dated exam changes and yearly
// reviews, and every student who reported a question with an email is told how
// it ended. One thing waits for John (Dec 12 2026): a report the audit could
// not settle ("Not confirmed") is held with no student email until he picks a
// reply here ("Reports waiting for you", POST /api/admin/questions). Data from
// /api/admin/questions (lib/server/questionHealth.ts).

const REASON_LABEL: Record<string, string> = Object.fromEntries(REPORT_REASONS.map((r) => [r.value, r.label]));

const FINDING_OUTCOME: Record<string, { label: string; style: string }> = {
  fixed: { label: "Fixed", style: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300" },
  kept: { label: "Checked, kept", style: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300" },
  gave_up: { label: "Kept, unconfirmed", style: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300" },
};
// Per report: was the student right, and what we did about it.
const REPORT_OUTCOME: Record<ClosedReport["outcome"], { verdict: string; did: string; style: string }> = {
  fixed: { verdict: "Student was right", did: "Fixed the question for everyone.", style: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300" },
  right: { verdict: "Student was wrong", did: "Kept the answer: it matches the official source.", style: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300" },
  kept: { verdict: "Not confirmed", did: "Kept as is: no official source showed a problem.", style: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300" },
  removed: { verdict: "Question gone", did: "Nothing: the question was already rewritten or retired.", style: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300" },
};

function replyText(r: ClosedReport): { text: string; style: string } {
  if (r.reply === "sent") return { text: `Emailed ${r.replyAt ? fmtUpdated(r.replyAt) : ""}${r.lang !== "en" ? ` (${r.lang})` : ""}${r.ownerDecided ? ", your reply" : ""}`, style: "text-green-700 dark:text-green-400" };
  if (r.reply === "held") return { text: "Held for you: no email until you pick a reply", style: "text-amber-700 dark:text-amber-300" };
  if (r.reply === "closed") return { text: "Closed by you, no email", style: "text-gray-500 dark:text-gray-400" };
  if (r.reply === "queued") return { text: `Email goes out at the next daily reply run (14:20 UTC)${r.ownerDecided ? ", your reply" : ""}`, style: "text-gray-700 dark:text-gray-200" };
  return { text: "Can't email: guest left no address", style: "text-gray-500 dark:text-gray-400" };
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-x-2">
      <dt className="text-gray-500 dark:text-gray-400">{label}</dt>
      <dd className="text-gray-800 dark:text-gray-100 min-w-0 break-words">{children}</dd>
    </div>
  );
}

// John's choices for a held report. Each reply is the email the student gets
// (lib/reportReplyCopy.ts), in the language they reported in.
const DECISIONS: { decision: OwnerReplyDecision; label: string; confirm: string }[] = [
  { decision: "kept", label: "Reply: kept as is", confirm: "Email the student that the question was checked and kept as it is?" },
  { decision: "right", label: "Reply: the answer stands", confirm: "Email the student that the answer matches the official source?" },
  { decision: "fixed", label: "Reply: fixed", confirm: "Email the student that the question was fixed? Do this only after the fix is merged." },
  { decision: "none", label: "Close, no email", confirm: "Close this report without emailing the student?" },
];

function HeldReports({ held, onDone }: { held: ClosedReport[]; onDone: () => void }) {
  const { user } = useAuth();
  const [busy, setBusy] = useState<string | null>(null);
  const [done, setDone] = useState<Record<string, string>>({});
  const list = useTopN(held);

  const decide = async (r: ClosedReport, d: (typeof DECISIONS)[number]) => {
    if (!window.confirm(r.hasEmail || d.decision === "none" ? d.confirm : "Mark this report done? The student left no address, so no email goes out.")) return;
    setBusy(r.id);
    try {
      const token = await user?.getIdToken();
      const res = await fetch("/api/admin/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ id: r.id, decision: d.decision }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `Error ${res.status}`);
      const text = d.decision === "none" || !r.hasEmail ? "Closed, no email sent." : body.reply === "sent" || body.reply === "already" ? "Reply emailed." : "Saved. The email failed and goes out at the next daily reply run.";
      setDone((m) => ({ ...m, [r.id]: text }));
      onDone();
    } catch (e) {
      window.alert(`Could not save: ${e instanceof Error ? e.message : "try again"}`);
    } finally {
      setBusy(null);
    }
  };

  return (
    <section className={`${CARD} border-amber-300 dark:border-amber-700`}>
      <h2 className="font-semibold">Reports waiting for you ({held.length})</h2>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
        The audit could not settle these after 3 fix runs, so the question was kept as it is. No student has been emailed. Pick the reply they get, or close it with no email.
        Pick &ldquo;fixed&rdquo; only once the fix is merged.
      </p>
      <ul className="mt-3 divide-y divide-gray-100 dark:divide-gray-800">
        {list.shown.map((r) => (
          <li key={r.id} className="py-3 text-sm">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${REPORT_OUTCOME.kept.style}`}>{REPORT_OUTCOME.kept.verdict}</span>
              <span className="text-gray-500 dark:text-gray-400">
                {r.examId} · {r.questionId} · {fmtUpdated(r.at)}
              </span>
            </div>
            <dl className="mt-2 space-y-1">
              <Row label="Student said">
                {REASON_LABEL[r.reason] ?? r.reason}
                {r.note && <span className="block italic text-gray-600 dark:text-gray-300">&ldquo;{r.note}&rdquo;</span>}
              </Row>
              <Row label="We checked">{r.checked || "No note recorded."}</Row>
              <Row label="Reply">{r.hasEmail ? `Held${r.lang !== "en" ? ` (${r.lang})` : ""}` : "Guest left no address: nothing to send"}</Row>
            </dl>
            {done[r.id] ? (
              <p className="mt-2 text-green-700 dark:text-green-400">{done[r.id]}</p>
            ) : (
              <div className="mt-2 flex flex-wrap gap-2">
                {(r.hasEmail ? DECISIONS : DECISIONS.filter((d) => d.decision === "none")).map((d) => (
                  <button
                    key={d.decision}
                    type="button"
                    disabled={busy !== null}
                    onClick={() => decide(r, d)}
                    className="rounded-md border border-gray-300 dark:border-gray-700 px-2.5 py-1 text-xs font-medium text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50"
                  >
                    {r.hasEmail ? d.label : "Mark done"}
                  </button>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
      <ShowAllButton hidden={list.hidden} all={list.all} onToggle={list.toggle} />
    </section>
  );
}

function Tile({ label, value }: { label: string; value: number | string }) {
  return (
    <div className={CARD}>
      <p className="text-2xl font-bold text-gray-900 dark:text-gray-50">{value}</p>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{label}</p>
    </div>
  );
}

export function QuestionsTab() {
  const { data, error, loading, refreshing, updating, reload } = useAdminFetch<QuestionHealthPayload>("/api/admin/questions");
  if (loading) return <TabLoading />;
  if (error || !data) return <TabError message={error || "Failed to load"} />;
  return <QuestionsView data={data} reload={reload} refreshing={refreshing} updating={updating} />;
}

function QuestionsView({ data, reload, refreshing, updating }: { data: QuestionHealthPayload; reload: (refresh?: boolean) => void; refreshing: boolean; updating: boolean }) {
  const findings = useTopN(data.findings);
  const reports = useTopN(data.reports);
  const upcoming = useTopN(data.upcoming);
  const busy = data.inProgress;
  const held = data.held ?? [];
  const inProgress = busy.findings + busy.reports + busy.flags + busy.sources;

  return (
    <div className="space-y-4 sm:space-y-6">
      <TabHeader
        subtitle={data.lastAudit ? `Last audit ${fmtUpdated(data.lastAudit.at)}: ${data.lastAudit.checked} questions checked` : "No audit has run yet"}
        onRefresh={() => reload(true)}
        refreshing={refreshing}
        updating={updating}
      />

      <p className="text-sm text-gray-600 dark:text-gray-300">
        {held.length > 0
          ? `${held.length === 1 ? "1 student report needs" : `${held.length} student reports need`} you: the audit could not settle ${held.length === 1 ? "it" : "them"}, so no email goes out until you pick a reply. `
          : "Nothing here needs you. "}
        Answer keys, student reports, changed official pages, dated exam changes and yearly reviews are
        settled by automated runs that fix, double-check and merge their own changes. Students who left an email are told how their
        report ended.
        {inProgress > 0 && ` ${inProgress} items are being worked on now (${busy.findings} findings, ${busy.reports} reports, ${busy.flags} flags, ${busy.sources} pages).`}
      </p>

      {held.length > 0 && <HeldReports held={held} onDone={() => reload(true)} />}

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <Tile label="Questions fixed (7 days)" value={data.week.fixed} />
        <Tile label="Doubts checked, kept" value={data.week.kept} />
        <Tile label="Students replied to" value={data.week.replies} />
        <Tile label="Official pages handled" value={data.week.sources} />
        <Tile label="Exam updates merged" value={data.week.upkeep} />
      </div>

      <section className={CARD}>
        <h2 className="font-semibold">Findings settled in the last 14 days</h2>
        {findings.shown.length === 0 ? (
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">None.</p>
        ) : (
          <ul className="mt-3 divide-y divide-gray-100 dark:divide-gray-800">
            {findings.shown.map((f) => {
              const o = FINDING_OUTCOME[f.outcome];
              return (
                <li key={`${f.examId}|${f.questionId}|${f.at}`} className="py-2 text-sm">
                  <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold mr-2 ${o.style}`}>{o.label}</span>
                  <span className="text-gray-500 dark:text-gray-400">
                    {f.examId} · {f.questionId} · {fmtUpdated(f.at)}
                  </span>
                  {f.note && <p className="mt-1 text-gray-700 dark:text-gray-200">{f.note}</p>}
                </li>
              );
            })}
          </ul>
        )}
        <ShowAllButton hidden={findings.hidden} all={findings.all} onToggle={findings.toggle} />
      </section>

      <section className={CARD}>
        <h2 className="font-semibold">Student reports answered in the last 14 days</h2>
        {reports.shown.length === 0 ? (
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">None.</p>
        ) : (
          <ul className="mt-3 divide-y divide-gray-100 dark:divide-gray-800">
            {reports.shown.map((r) => {
              const o = REPORT_OUTCOME[r.outcome] ?? REPORT_OUTCOME.kept;
              const reply = replyText(r);
              return (
                <li key={`${r.examId}|${r.questionId}|${r.at}`} className="py-3 text-sm">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${o.style}`}>{o.verdict}</span>
                    <span className="text-gray-500 dark:text-gray-400">
                      {r.examId} · {r.questionId} · {fmtUpdated(r.at)}
                    </span>
                  </div>
                  <dl className="mt-2 space-y-1">
                    <Row label="Student said">
                      {REASON_LABEL[r.reason] ?? r.reason}
                      {r.note && <span className="block italic text-gray-600 dark:text-gray-300">&ldquo;{r.note}&rdquo;</span>}
                    </Row>
                    <Row label="We checked">{r.checked || "No note recorded."}</Row>
                    <Row label="We did">{o.did}</Row>
                    <Row label="Reply">
                      <span className={reply.style}>{reply.text}</span>
                    </Row>
                  </dl>
                </li>
              );
            })}
          </ul>
        )}
        <ShowAllButton hidden={reports.hidden} all={reports.all} onToggle={reports.toggle} />
      </section>

      <section className={CARD}>
        <h2 className="font-semibold">Exam changes the weekly upkeep will apply</h2>
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Each one is taken within 7 days of its date, checked on the official source, and merged.</p>
        {upcoming.shown.length === 0 ? (
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">None.</p>
        ) : (
          <ul className="mt-3 divide-y divide-gray-100 dark:divide-gray-800">
            {upcoming.shown.map((e) => (
              <li key={`${e.exam}|${e.date}`} className="py-2 text-sm">
                <span className="font-medium text-gray-900 dark:text-gray-50">
                  {e.exam}, {e.recheck ? `rechecking ${e.recheck}` : e.date}
                </span>
                <span className="text-gray-600 dark:text-gray-300">: {e.what}</span>
              </li>
            ))}
          </ul>
        )}
        <ShowAllButton hidden={upcoming.hidden} all={upcoming.all} onToggle={upcoming.toggle} />
      </section>
    </div>
  );
}
